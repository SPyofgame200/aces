from __future__ import annotations

import subprocess
import sys
from pathlib import Path
from typing import Iterable, Sequence

from common import write_text_if_changed


ROOT = Path(__file__).resolve().parents[1]
OUTPUT_PATH = ROOT / "version.txt"


def collect_frozen_requirements() -> list[str]:
    completed = subprocess.run(
        [sys.executable, "-m", "pip", "freeze", "--local"],
        check=True,
        capture_output=True,
        text=True,
    )
    return [line.strip() for line in completed.stdout.splitlines() if line.strip()]


def render_versions(requirements: Iterable[str]) -> str:
    lines = [requirement.strip() for requirement in requirements if requirement.strip()]
    if not lines:
        return ""
    return "\n".join(lines) + "\n"


def write_version_file(output_path: Path = OUTPUT_PATH, requirements: Sequence[str] | None = None) -> bool:
    content = render_versions(requirements if requirements is not None else collect_frozen_requirements())
    return write_text_if_changed(output_path, content)


def main() -> int:
    write_version_file()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())