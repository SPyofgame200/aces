from __future__ import annotations

import argparse
import base64
from pathlib import Path
from typing import Sequence


ROOT = Path(__file__).resolve().parents[1]
DEFAULT_FONT_PATH = ROOT / "docs" / "assets" / "fonts" / "Virgil.woff2"


def build_data_url(font_path: Path, media_type: str = "font/woff2") -> str:
    encoded_font = base64.b64encode(font_path.read_bytes()).decode("ascii")
    return f"data:{media_type};base64,{encoded_font}"


def parse_args(argv: Sequence[str] | None = None) -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Print a data URL for a font file.")
    parser.add_argument(
        "font_path",
        nargs="?",
        default=str(DEFAULT_FONT_PATH),
        help="Path to the font file.",
    )
    parser.add_argument(
        "--media-type",
        default="font/woff2",
        help="MIME type used in the data URL.",
    )
    return parser.parse_args(list(argv) if argv is not None else None)


def main(argv: Sequence[str] | None = None) -> int:
    args = parse_args(argv)
    print(build_data_url(Path(args.font_path), args.media_type))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())