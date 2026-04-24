# CP4CPP Yearly Context Program

Research date: 2026-04-19.

This file improves the user's prompt and records the self-application plan for
categorizing CP4CPP context into yearly folders from 2026 through 2000.

## Improved Prompt

Create a durable yearly context system for CP4CPP.

Do not move or delete existing context files. Preserve the current research
artifacts and build yearly folders that summarize, connect, and operationalize
them.

Create these folders:

```text
context/2026/
context/2025/
context/2024/
...
context/2000/
```

Each folder must contain:

- `summary.md`: what the year contributes to CP4CPP context.
- `checklist.md`: correctness and stability checks for that year.
- `readme.md`: the yearly operating prompt and task cycle.
- `context.md`: major context gathered for that year.
- `topics.md`: topic variants and connections.

Use ten accumulated tasks. Each task must have four phases:

1. Planning phase: define scope, year range, inputs, outputs, and rejection
   rules.
2. Research phase: collect local evidence and source-backed ecosystem evidence.
3. Analyze phase: connect the evidence to CP4CPP decisions.
4. Refine phase: check correctness, remove unsupported claims, and make the
   next task more precise.

The ten tasks must be connected:

1. Build the evidence boundary.
2. Verify MkDocs 2.0 and Zensical status from primary sources.
3. Parse existing MkDocs yearly and monthly research files.
4. Build the 2026 to 2000 directory structure.
5. Populate yearly summaries.
6. Populate yearly checklists.
7. Populate yearly operating readmes.
8. Populate yearly context records.
9. Populate yearly topic maps.
10. Verify coverage, wording, and credential safety.

Recent years need stronger treatment:

- 2026: check each month from January through December. Since the current date
  is 2026-04-19, May through December 2026 are future watch months, not
  confirmed release months.
- 2025, 2024, 2023: check every month from January through December using the
  existing monthly MkDocs ecosystem timeline.

Research posture:

- Treat MkDocs 2.0 as a compatibility and migration risk until stable primary
  sources prove otherwise.
- Treat MkDocs 1.6.1 as the current stable baseline on 2026-04-19.
- Treat Zensical as a relevant compatibility path for MkDocs 2.0 migration
  planning, not as an automatic CP4CPP replacement.
- Prefer conservative CP4CPP decisions: pin, test, document, then migrate.

Do not claim that MkDocs has already fallen. Say "MkDocs 2.0 fracture risk" or
"MkDocs 2.0 migration risk" unless official sources prove a completed collapse.

## Primary Source Anchors

- MkDocs PyPI project:
  https://pypi.org/project/mkdocs/
- MkDocs release notes:
  https://www.mkdocs.org/about/release-notes/
- MkDocs 2.0 discussion:
  https://github.com/mkdocs/mkdocs/discussions/4077
- Material for MkDocs on MkDocs 2.0:
  https://squidfunk.github.io/mkdocs-material/blog/2026/02/18/mkdocs-2.0/
- Zensical compatibility:
  https://zensical.org/compatibility/
- Official MkDocs Catalog:
  https://github.com/mkdocs/catalog

## Self-Application Result

The generated yearly folders are written directly under `context/`. The
generation uses the existing CP4CPP research files plus a refreshed 2026 PyPI
month-level metadata snapshot:

- `context/ai_research_mkdocs_2000_2025_monthly.md`
- `context/ai_research_mkdocs_2000_2025_data.md`
- `context/ai_research_mkdocs_2026.md`
- `context/ai_research_mkdocs_2026_catalog.md`
- `context/ai_research_mkdocs_2026_years.md`
- `context/ai_research_mkdocs_2026_monthly_pypi.json`

The generated files are research infrastructure. They should guide future work
without replacing the original source artifacts.
