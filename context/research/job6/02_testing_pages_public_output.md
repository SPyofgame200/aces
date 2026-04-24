# Testing Pages And Public Output

## Current Testing Surface

Source folder:

- `docs/wiki/testing`

Generated folder:

- `site/wiki/testing`

Navigation group:

- `Testing Prototype`

Current Testing Prototype nav entries:

- About.
- Empty.
- SPy Test.
- SPyofgame Test.
- Ref Test.
- References.
- Backup Test.
- Direction Awareness.
- Comparify.
- Sliderify.
- Mermaid.
- Neoteroi.
- Big Long Test.
- Admonition.

## Generated Testing Metrics

Testing generated HTML:

- 14 pages.
- 2,547,306 bytes total.

Total generated HTML:

- 68 pages.
- 5,986,987 bytes total.

Testing share:

- About 42.5 percent of generated HTML bytes.

Largest testing pages:

- `site/wiki/testing/big-long-text/index.html`: 1,293,773 bytes.
- `site/wiki/testing/comparify/index.html`: 277,396 bytes.
- `site/wiki/testing/sliderify/index.html`: 277,307 bytes.
- `site/wiki/testing/neoteroi/index.html`: 82,598 bytes.
- `site/wiki/testing/spyofgame/index.html`: 80,873 bytes.
- `site/wiki/testing/mermaid/index.html`: 70,042 bytes.

Largest testing sources:

- `docs/wiki/testing/big-long-text.md`: 402,540 bytes.
- `docs/wiki/testing/comparify.md`: 48,626 bytes.
- `docs/wiki/testing/sliderify.md`: 48,584 bytes.
- `docs/wiki/testing/neoteroi.md`: 7,514 bytes.
- `docs/wiki/testing/mermaid.md`: 5,050 bytes.

## Public Exposure

Testing pages appear in sitemap:

- `wiki/testing/`
- `wiki/testing/backup/`
- `wiki/testing/big-long-text/`
- `wiki/testing/comparify/`
- `wiki/testing/direction-awareness/`
- `wiki/testing/empty/`
- `wiki/testing/mermaid/`
- `wiki/testing/neoteroi/`
- `wiki/testing/references/`
- `wiki/testing/refs/`
- `wiki/testing/sliderify/`
- `wiki/testing/spy/`
- `wiki/testing/spyofgame/`
- `wiki/testing/test-feature/`

Testing pages appear in public navigation through `Testing Prototype`.

Testing pages are mostly excluded from search, but not from:

- generated HTML;
- sitemap;
- nav;
- direct URL access;
- deploy output.

## Decision Classes

Public:

- A page teaches a stable feature or concept to readers.
- It has a clear title, description, tags when appropriate, and maintained examples.

Lab:

- A page demonstrates an experimental UI or writing pattern that can become public.
- It should be curated and reasonably small.

Testing:

- A page exists for manual QA or plugin experimentation.
- It should be reachable by maintainers, but it should avoid public nav and sitemap unless intentionally exposed.

Archive:

- A page records old experiments or historical behavior.
- It should not be loaded into search, normal nav, or public release unless it has reader value.

Local-only:

- A large fixture or raw stress test.
- It should be excluded from build or moved outside public docs.

## Recommended Later Classification

`big-long-text.md`:

- Candidate: local-only or archive.
- Reason: it is a stress fixture and creates 1.29 MB generated HTML.

`comparify.md`:

- Candidate: lab.
- Reason: useful feature demonstration but too large for testing nav without curation.

`sliderify.md`:

- Candidate: lab or archive after resolving sliderify versus splitify naming.
- Reason: useful for feature work but currently large.

`mermaid.md`:

- Candidate: lab until Job 7 diagram policy is complete.

`neoteroi.md`:

- Candidate: lab if Neoteroi becomes a reusable writing pattern.

`empty.md`, `spy.md`, `backup.md`, `test-feature.md`:

- Candidate: testing or local-only.
- Reason: weak public reader value.

`assets/admonitions/aces-admon.md`:

- Candidate: lab or style reference.
- Reason: useful for visual QA, but should be named as a style reference if public.

## Governance Rule

Search exclusion should not be the only boundary.

Future public-output policy should decide for each testing page:

- included in build;
- included in sitemap;
- included in nav;
- included in search;
- included in tags;
- allowed to exceed normal page budget.
