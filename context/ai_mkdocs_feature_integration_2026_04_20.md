# MkDocs Feature Integration Pass

Date: 2026-04-20.

Scope: ESACVN website, old CP4CPP archive, MkDocs and Material feature integration.

## Improved Working Prompt

Read the current MkDocs source config under `yml/`, the generated `mkdocs.yml`, `requirements.txt`, `run.py`, and the research notes under `context/`.

Research missing, disabled, duplicated, risky, and underused MkDocs features from primary sources only. Prefer built-in Material features when they solve the same problem as a third-party plugin. Integrate only features that improve the current website without adding native dependencies, external services, fragile JavaScript, or large migration risk. Keep changes in source config, content pages, and context notes. Regenerate generated files through `python run.py -refresh`, then verify with the project check command.

## Sources Checked

- Material tags plugin: https://squidfunk.github.io/mkdocs-material/plugins/tags/
- Material meta plugin: https://squidfunk.github.io/mkdocs-material/plugins/meta/
- Material search plugin: https://squidfunk.github.io/mkdocs-material/plugins/search/
- Material privacy plugin: https://squidfunk.github.io/mkdocs-material/plugins/privacy/
- Material offline plugin: https://squidfunk.github.io/mkdocs-material/plugins/offline/
- Material optimize plugin: https://squidfunk.github.io/mkdocs-material/plugins/optimize/
- Material group plugin: https://squidfunk.github.io/mkdocs-material/plugins/group/
- Material info plugin: https://squidfunk.github.io/mkdocs-material/plugins/info/
- Material typeset plugin: https://squidfunk.github.io/mkdocs-material/plugins/typeset/
- MkDocs GLightbox: https://blueswen.github.io/mkdocs-glightbox/
- mkdocs-build-plantuml-plugin: https://pypi.org/project/mkdocs-build-plantuml-plugin/

## Integrated Now

### Material tags

Decision: enable.

Reasoning:

- It is built into Material and requires no new package.
- The existing project already had `docs/tags.md`, page tags, and a commented tags config.
- The official docs state that tags are read from page metadata and can render listings through `<!-- material/tags -->`.
- A controlled `tags_allowed` list catches typo drift as the archive grows.
- Hierarchical tags are useful for ESACVN labels such as `UI.Lab` and `Source.Memory`.

Files changed:

- `yml/plugins_website.yml`
- `docs/tags.md`
- `docs/wiki/dp/dp_bitmask/dp_bitmask.md`
- `docs/wiki/dp/dp_sos/dp_sos.md`
- `yml/toc.yml`

### Meta plus lab tags

Decision: use lightly.

Reasoning:

- The meta plugin is already enabled.
- The official docs show `.meta.yml` as the folder-level metadata mechanism.
- A lab folder-level tag reduces repeated metadata and tests the meta plus tags workflow.

Files changed:

- `docs/wiki/lab/.meta.yml`

### Feature Lab

Decision: add static lab pages.

Reasoning:

- Current CodePen research produced several interface ideas, but the safest integration is static documentation first.
- Static lab pages give the website real navigation targets without committing to custom JavaScript.
- The pages connect tags, future source memory, problem pattern cards, proof ladders, and command navigation.

Files changed:

- `docs/wiki/lab/index.md`
- `docs/wiki/lab/source-memory.md`
- `docs/wiki/lab/problem-pattern-cards.md`
- `docs/wiki/lab/proof-ladder.md`
- `docs/wiki/lab/command-cockpit.md`
- `docs/assets/styles/aces-lab.css`
- `yml/css.yml`
- `yml/toc.yml`

### GLightbox duplicate key

Decision: fix.

Reasoning:

- The current config defined `skip_classes` twice.
- YAML keeps the later key, so `custom-skip-class-name` was effectively lost.
- The plugin docs define `skip_classes` as a list, so both values belong in one list.

Files changed:

- `yml/plugins_visualization.yml`

### Comment hygiene

Decision: sanitize.

Reasoning:

- A commented encryption plugin example contained a password-like literal.
- The value was inactive, but comments still move through source control and generated config.
- The comment now uses an environment-oriented placeholder.

Files changed:

- `yml/plugins_website.yml`

## Deferred

### Material group

Decision: defer.

Reasoning:

- Useful for local, CI, release, archive, and offline build modes.
- Refactoring plugin order into groups can change build behavior.
- Do this after the current build is stable.

### Material info

Decision: defer.

Reasoning:

- Useful for bug reports and minimal reproductions.
- It is not a reader-facing feature and should be invoked only when debugging.

### Material optimize and social

Decision: defer.

Reasoning:

- Optimize and social cards need image processing dependencies.
- Social card support has native graphics requirements on Windows and CI.
- Keep `optimize` env-gated until release builds define an image pipeline.

### Offline release mode

Decision: defer.

Reasoning:

- Offline is already env-gated.
- The official docs warn about features that use browser fetch behavior.
- ESACVN still has remote chart and math assets, so offline distribution needs an asset policy first.

### PlantUML config

Decision: defer and inspect.

Reasoning:

- Primary docs expect `render: server` or `render: local`.
- Current config uses a URL in `render`, which looks wrong.
- This plugin also depends on Java and PlantUML for local mode, or external network for server mode.
- Fix after confirming whether ESACVN uses generated PlantUML files.

### Material typeset

Decision: keep for now, review later.

Reasoning:

- It is already enabled and drop-in.
- The official docs now mark it deprecated and state known issues will not be fixed.
- Disable only after checking whether current navigation depends on formatted headings.

### RSS, i18n, versioning, PDF, LLM text, strict link checks

Decision: keep as research candidates.

Reasoning:

- Each can be useful later, but each needs a content or release policy.
- Enabling them now would increase maintenance before the archive structure is stable.

## Next Practical Jobs

- Apply Source Memory to one real DP page and one special page.
- Create a small pattern-card index for DP Bitmask and DP SOS.
- Review PlantUML usage and fix `render` only if generated diagrams are still required.
- Define local, CI, archive, and offline build modes before enabling `group`.
- Audit remote JavaScript against privacy and offline goals.

## Validation Follow-up

A review pass on the same date found two integration edge cases and fixed them:

- Existing wiki tag directives were changed to scoped listings, so the wiki and
  DP index pages no longer render broad global tag indexes.
- The Feature Lab nav index label was changed from `About` to `Feature Lab`, so
  generated tag listings have a meaningful page title.

Detailed validation notes are in `context/ai_mkdocs_feature_validation_2026_04_20.md`.
