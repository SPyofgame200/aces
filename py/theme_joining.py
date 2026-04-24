from __future__ import annotations

from pathlib import Path
from typing import Sequence

from common import read_clean_fragment, write_text_if_changed


ROOT = Path(__file__).resolve().parents[1]
SOURCE_DIR = ROOT / "extra_sass"
OUTPUT_PATH = SOURCE_DIR / "style.css.scss"
SOURCE_FILENAMES = [
    "light.css.scss",
    "slate.css.scss",
    "gradient.css.scss",
    "acesnight.css.scss",
]


def build_theme_stylesheet(source_dir: Path = SOURCE_DIR, filenames: Sequence[str] = SOURCE_FILENAMES) -> str:
    body = "".join(read_clean_fragment(source_dir / filename) for filename in filenames)
    if body and not body.endswith("\n"):
        body += "\n"
    return "@media screen {\n" + body + "}\n"


def write_theme_stylesheet(
    output_path: Path = OUTPUT_PATH,
    source_dir: Path = SOURCE_DIR,
    filenames: Sequence[str] = SOURCE_FILENAMES,
) -> bool:
    return write_text_if_changed(output_path, build_theme_stylesheet(source_dir, filenames))


def main() -> int:
    write_theme_stylesheet()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())