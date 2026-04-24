from __future__ import annotations

import tempfile
from pathlib import Path


def safe_mkdtemp(suffix: str | None = None, prefix: str | None = None, dir: str | None = None) -> str:
    base = Path(dir or tempfile.gettempdir())
    base.mkdir(parents=True, exist_ok=True)

    prefix = "tmp" if prefix is None else prefix
    suffix = "" if suffix is None else suffix

    for name in tempfile._get_candidate_names():
        path = base / f"{prefix}{name}{suffix}"
        try:
            path.mkdir()
        except FileExistsError:
            continue
        return str(path)

    raise FileExistsError("No usable temporary directory name found")


tempfile.mkdtemp = safe_mkdtemp

from mkdocs.__main__ import cli


if __name__ == "__main__":
    cli()
