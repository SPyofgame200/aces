# AI Autonomous Research

Created: 2026-04-20.

Purpose:

- Give Codex useful old CP4CPP archive research work when the user is busy with design, writing, checking, or decisions.
- Keep every autonomous research artifact under context.
- Make each pass cumulative through a queue, progress log, fragments, and follow-up jobs.
- Keep this workspace focused on the old CP4CPP archive website, MkDocs stack, README support, Cloudflare Pages, visual system, and content maintenance.
- Treat ESACVN as a legacy workspace codename only.
- Treat old.cp4cpp.com as the canonical public host.

Reusable prompt:

```text
Read context/ai_rule_index.md, context/ai_rule_research.md,
context/ai_rule_autonomous_research.md, and context/ai_autonomous_research.md.

The user is busy. Pick the highest value queued old CP4CPP archive autonomous research job.
Keep every write under context. Create or update the matching fragment folder.

Use this cycle:
1. Planning: define target, local files, source needs, output path, and risk checks.
2. Research: inspect local files first, then verify current facts from primary sources.
3. Analyze: compare practical choices for the old CP4CPP archive and record rejected options.
4. Refine: update progress, add follow-up jobs, verify file existence, scan for secrets, and leave the next job clear.

Prefer useful research that supports website design, MkDocs structure, archive quality,
README writing, deployment stability, search, navigation, offline output, privacy, and
future implementation decisions.
```

Fragment shape:

- Root explainer: context/ai_autonomous_research.md.
- Fragment folder: context/ai_autonomous_research.
- Progress log: context/ai_autonomous_research/progress.md.
- Job queue: context/ai_autonomous_research/jobs.md.
- Research fragments: context/ai_autonomous_research/*.md.

Current active job:

- AUR-P1-013: Unique idea scoring rubric.

Current completed job:

- AUR-P0-001: Inventory the design-facing MkDocs surface.
- AUR-P0-002: Build the website design research matrix.
- AUR-P0-006: Research CodePen UI ideas for the old CP4CPP archive.
- AUR-P0-007: Build the CodePen UI lab plan.
- AUR-P1-012: Synthesize unique CodePen-inspired old CP4CPP archive ideas.

Operating rules:

- Keep writes under context.
- Preserve old files.
- Add progress after each pass.
- Expand the queue when research finds a useful branch.
- Use primary sources for current package, theme, plugin, deployment, or browser facts.
- Separate local findings, source-backed facts, project decisions, risks, and next jobs.

Initial source links:

- Material setup overview: https://squidfunk.github.io/mkdocs-material/setup/
- Material color configuration: https://squidfunk.github.io/mkdocs-material/setup/changing-the-colors/
- Material navigation configuration: https://squidfunk.github.io/mkdocs-material/setup/setting-up-navigation/
- Material search configuration: https://squidfunk.github.io/mkdocs-material/setup/setting-up-site-search/
- Material privacy setup: https://squidfunk.github.io/mkdocs-material/setup/ensuring-data-privacy/
- Material built-in plugins overview: https://squidfunk.github.io/mkdocs-material/plugins/
- Material offline plugin: https://squidfunk.github.io/mkdocs-material/plugins/offline/
- Material optimize plugin: https://squidfunk.github.io/mkdocs-material/plugins/optimize/
- Material privacy plugin: https://squidfunk.github.io/mkdocs-material/plugins/privacy/
- Material tags plugin: https://squidfunk.github.io/mkdocs-material/plugins/tags/

Next pass protocol:

- Read progress.
- Pick the active job from jobs.
- Add one focused fragment.
- Update progress and active job.
- Add at least three specific follow-up jobs.
- Run existence, wording, and credential scans on touched files.
