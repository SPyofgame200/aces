# MkDocs 2000-2025 Monthly Research Plan

Research date: 2026-04-19.

## Improved Prompt

```text
Read the MkDocs research pack and produce a year-by-year, month-by-month
research timeline from 2025 down to 2000. Use official primary sources first:
MkDocs Catalog, MkDocs docs, Material docs, Python-Markdown docs, PyMdown docs,
PyPI JSON metadata, and project repositories. Include every month from Jan to
Dec even when no release activity is found. Distinguish catalog-backed package
release evidence from foundation package evidence and from unknown source-only
entries. Never copy credential-like URLs from local project comments.

For every month, show the package activity that can be proven from PyPI release
files. For every year, summarize project meaning for CP4CPP: maturity, risks,
new plugin categories, stale package risk, and decisions for the current site.

End with verification: source counts, package counts, no credential leaks, and
clear limits where data cannot be proven from primary sources.
```

## Ten Task Execution Plan

1. Freeze scope and source hierarchy.
   - Use 2025 through 2000, inclusive.
   - Include Jan through Dec for every year.
   - Use the official MkDocs Catalog as the plugin/theme/extension baseline.
   - Add foundation packages that control MkDocs behavior but are not catalog entries.

2. Inspect the local CP4CPP research base.
   - Read existing MkDocs research files.
   - Preserve existing fragment files instead of replacing them.
   - Use local config only to classify CP4CPP decisions, not as external truth.

3. Fetch and parse the official ecosystem catalog.
   - Parse categories, labels, plugin keys, Markdown extension keys, theme keys, PyPI ids, and source repositories.
   - Keep source-only entries with unknown release months instead of dropping them.

4. Query PyPI release metadata.
   - Query every catalog entry with a PyPI package id.
   - Query foundation packages such as MkDocs, Python-Markdown, PyMdown, Material helpers, Jinja2, PyYAML, Click, watchdog, ghp-import, and Pygments.
   - Use the first upload date per version to avoid counting wheels and sdists as separate releases.

5. Normalize evidence into month records.
   - Convert release dates into YYYY-MM buckets.
   - Keep exact upload day where available.
   - Attach category, package name, version, decision class, and evidence source kind.

6. Build year and month summaries.
   - Generate 26 years from 2025 to 2000.
   - Generate all 12 months for each year.
   - Mark empty months explicitly.

7. Apply CP4CPP decision classes.
   - Mark current stack packages separately.
   - Mark governance, navigation, i18n, visual, AI-docs, heavy export, and rejected-security-model candidates.
   - Reject or defer packages that duplicate existing project responsibilities.

8. Write durable research artifacts.
   - Write the professional plan.
   - Write the full monthly timeline.
   - Write a compact data summary for packages and coverage gaps.

9. Update the reusable research index.
   - Add the new files to `context/ai_research_mkdocs.md`.
   - Keep the older 2026 catalog and fragment files intact.

10. Verify safety and correctness.
    - Check generated files exist and have content.
    - Search for banned wording and dash characters.
    - Search for credential-like token patterns.
    - Report package counts, month counts, and known evidence limits.

## Execution Status

- Task 1: completed.
- Task 2: completed.
- Task 3: completed.
- Task 4: completed.
- Task 5: completed.
- Task 6: completed.
- Task 7: completed.
- Task 8: completed.
- Task 9: completed.
- Task 10: completed after verification.

## Data Limits

- PyPI release months prove package upload activity, not project design history.
- Source-only catalog entries without PyPI ids cannot be assigned reliable monthly release dates from PyPI.
- Git commit history was not treated as release history because package releases are the comparable ecosystem signal.
- A package being active in a month does not mean CP4CPP should use it.
