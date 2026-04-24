from __future__ import annotations

from pathlib import Path
from typing import Sequence

from common import read_clean_fragment


ROOT = Path(__file__).resolve().parents[1]
SOURCE_DIR = ROOT / "yml"
OUTPUT_PATH = ROOT / "mkdocs.yml"
SOURCE_FILENAMES = [
    "general.yml",
    "copyright.yml",
    "setting_requirement.yml",
    "setting_icon.yml",
    "setting_theme.yml",
    "config_requirement.yml",
    "config_cookie.yml",
    "config_language.yml",
    "config_statistic.yml",
    "plugins_requirement.yml",
    "plugins_git.yml",
    "plugins_auto.yml",
    "plugins_website.yml",
    "plugins_executer.yml",
    "plugins_interface.yml",
    "plugins_navigation.yml",
    "plugins_web_scraper.yml",
    "plugins_visualization.yml",
    "extension.yml",
    "js.yml",
    "css.yml",
    "api_hooks.yml",
    "validation.yml",
    "toc.yml",
]


def build_mkdocs_yml(source_dir: Path = SOURCE_DIR, filenames: Sequence[str] = SOURCE_FILENAMES) -> str:
    content = "".join(read_clean_fragment(source_dir / filename) for filename in filenames)
    if content and not content.endswith("\n"):
        content += "\n"
    return content


def write_mkdocs_yml(
    output_path: Path = OUTPUT_PATH,
    source_dir: Path = SOURCE_DIR,
    filenames: Sequence[str] = SOURCE_FILENAMES,
) -> bool:
    generated = build_mkdocs_yml(source_dir, filenames)
    if output_path.exists() and output_path.read_text(encoding="utf-8") == generated:
        return False

    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(generated, encoding="utf-8", newline="\n")
    return True


def main() -> int:
    write_mkdocs_yml()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())