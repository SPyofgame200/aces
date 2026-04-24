from __future__ import annotations

from pathlib import Path


def strip_generated_comments(text: str) -> str:
    normalized = text.replace("\ufeff", "")
    lines = []
    for line in normalized.splitlines():
        if line.lstrip().startswith("##"):
            continue
        lines.append(line)

    cleaned = "\n".join(lines)
    if normalized:
        cleaned += "\n"
    return cleaned


def read_clean_fragment(path: Path) -> str:
    return strip_generated_comments(path.read_text(encoding="utf-8"))


def write_text_if_changed(path: Path, content: str) -> bool:
    normalized = content if not content or content.endswith("\n") else content + "\n"
    if path.exists() and path.read_text(encoding="utf-8") == normalized:
        return False

    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(normalized, encoding="utf-8", newline="\n")
    return True