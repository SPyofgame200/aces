# AI Rule Style

Context:

- ESACVN docs and context files use direct professional language.
- Rule files stay simple for repeated agent reads.
- The user prefers positive wording and practical decisions.

MUST:

- MUST keep rule files readable.
- MUST use MUST, MAY, SHOULD, and AVOID for rule strength.
- MUST keep examples short.
- MUST scan touched rule files for rejected wording.
- MUST scan touched rule files for common negation words.

MAY:

- MAY use plain headings and bullets.
- MAY use simple TOML summaries inside rule files.
- MAY summarize long prompts into compact records.

SHOULD:

- SHOULD write in clear practical language.
- SHOULD keep final reports concise.
- SHOULD use absolute file paths in final file references.
- SHOULD keep TOML summaries short and plain.

AVOID:

- AVOID bold formatting.
- AVOID decorative symbols.
- AVOID em dash and en dash characters.
- AVOID known rejected AI phrases.
- AVOID common negation words in rule files.
- AVOID long abstract phrasing.

Guide:

- Use simple Markdown.
- Use short bullets.
- Use compact examples.
- Use TOML summary at the end.

Example:

- Good: MUST read local files before claims.
- Better for cave summary: Read file. Know repo. Patch small.

TOML summary:

[summary]
rule = "style"
cave = "Plain words. Short rules. No fancy marks. Check text."

[checks]
rejected_words = "known rejected AI phrases"
dash_chars = "em dash, en dash"
format = "simple markdown plus toml summary"
