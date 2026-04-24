# Job 11 Repeatable Visual And Runtime Marker Audit Plan

Date: 2026-04-22
Workspace: ESACVN old CP4CPP project
Scope: research only

## Improved Prompt Applied

Design a repeatable audit plan for ESACVN generated output so later jobs can re-measure scripts, styles, remote URLs, feature markers, and page classes without drifting. Use current local output as the first source of truth, then use primary docs only where they improve audit validity. Keep all output under `context/research`, avoid project config edits, and write the plan so future iterations can detect stale assumptions and false positives early.

## Planning

Goal:

- Define a canonical generated-output audit that later jobs can rerun.
- Separate content-page counts from asset-side HTML and other noisy paths.
- Separate true feature markers from false positives caused by global asset names.
- Define command rules, page classes, validation rules, and historical-drift rules.

Input files:

- `context/research/job1.md`
- `context/research/job3.md`
- `context/research/job5.md`
- `context/research/job6.md`
- `context/research/job7.md`
- `context/research/job8.md`
- `context/research/job9.md`
- `context/research/job10.md`
- `context/research/job_context.md`
- `context/research/job_backlog.md`
- `yml/js.yml`
- `yml/css.yml`
- generated HTML under `site`
- generated search output under `site/search`

Output boundary:

- Create this report and fragments under `context/research/job11`.
- Update `context/research.md`.
- Update `context/research/job_context.md`.
- Update `context/research/job_backlog.md`.

Non-goals:

- No edits to `yml`, `docs`, `functions`, `py`, or `site`.
- No new implementation script yet.
- No claim that a marker audit replaces browser-level validation.

## Research

Current local audit baseline:

- `Get-ChildItem site -Recurse -File -Filter *.html` reports 68 HTML files.
- `rg --files` under-counted HTML earlier because hidden-path handling differs, so canonical file counts should come from PowerShell path enumeration, not from fast file listing alone.
- Current `site/.tmp_check` does not exist anymore, so older `.tmp_check` findings are historical, not current-state facts.
- The generated site currently still ships 4 public `.map` files under `site/assets`.
- `site/search/search_index.json` is still 163,388 bytes.

Current page-level marker evidence:

- `pre class="mermaid"` appears on 3 generated HTML pages.
- `mkdocs-markmap` appears on 5 generated HTML pages.
- `arithmatex` appears on 18 generated HTML pages.
- `details class="comparify"` appears on 3 generated HTML pages.
- `class="containify"` appears on 3 generated HTML pages.
- `details class="splitify"` appears on 1 generated HTML page.
- `details class="sliderify"` appears on 0 generated HTML pages.
- `cursorify-arrow`, `footer-bubble`, and `focusify-wrapper` appear on 68 generated HTML pages.

Current global asset and external-domain evidence:

- `tablesort.min.js`, `d3.min.js`, `tex-mml-chtml.js`, `vega-embed@6`, `jquery.min.js`, `aces-mermaid.js`, `aces-markmapify.js`, and `aces-cursorify.js` appear on 66 content HTML pages.
- `https://unpkg.com`, `https://cdn.jsdelivr.net`, `https://fonts.bunny.net`, `https://fonts.gstatic.com`, and `https://www.googletagmanager.com` all appear on 68 generated HTML pages.
- `https://kroki.io` appears on 3 generated HTML pages.

Current noise and false-positive evidence:

- Broad string searches for `comparify`, `containify`, and `sliderify` falsely matched all 68 pages because those names also exist in global asset URLs.
- Two HTML files under `site/assets` do not behave like normal content pages:
  - `site/assets/index.html`
  - `site/assets/admonitions/aces-admon/index.html`
- Those asset-side HTML files explain why some global stylesheet counts show 66 pages instead of 68.

Representative current content pages confirmed by local output:

- Home: `site/index.html`
- Stable article: `site/wiki/dp/dp_bitmask/dp_bitmask/index.html`
- Math and containify: `site/wiki/dp/dp_sos/dp_sos/index.html`
- Markmap pages: the DP SOS bruteforce pages and `site/wiki/testing/neoteroi/index.html`
- Comparify pages: `site/wiki/testing/comparify/index.html`, `site/wiki/testing/neoteroi/index.html`, `site/wiki/testing/spyofgame/index.html`
- Large fixture page: `site/wiki/testing/big-long-text/index.html`
- Tags page: `site/tags/index.html`

Primary source findings:

- Material for MkDocs documents `document$.subscribe(...)` as the correct custom-JavaScript lifecycle hook, which matters because generated HTML audits alone do not cover instant-navigation re-initialization.
- Chrome Lighthouse documents request counts, transfer size, and third-party breakdown as useful diagnostics, but not as a direct replacement for user-facing metrics.
- Chrome also documents third-party code as a performance risk category, which supports keeping external-domain counts in the audit.

Sources are listed in `context/research/job11/00_source_register.md`.

## Analyze

The main purpose of this job is audit validity. Jobs 1 through 10 already showed that ESACVN has broad global loading and content-governance issues. The next risk is measurement drift: later jobs could keep repeating old numbers, count the wrong files, or treat a substring hit as a real feature hit.

The strongest validity rule is that canonical counts must come from current local output, not from historical notes. The `.tmp_check` example proves this directly. It was a real older finding, but it is not present in the current workspace. Future jobs should keep the historical note, but they must restate the current state every time that finding matters.

The second validity rule is that broad substring scans are only for exploration. They are too noisy for decision-making when feature names also appear in global script or stylesheet URLs. Future jobs should use exact generated-HTML signatures such as `details class="comparify"` or `pre class="mermaid"` before treating a feature as present on a page.

The third validity rule is that content pages and asset-side HTML must be counted separately. ESACVN currently has two HTML files under `site/assets`, and they distort page-distribution summaries if they stay mixed with real content pages.

The fourth validity rule is that generated-output audits and browser audits are different layers. Generated HTML can prove whether assets, markers, and remote URLs are emitted, but it cannot prove runtime behavior under Material instant navigation, blocked network paths, reduced-motion mode, or real browser request waterfalls.

## Refine

Recommended audit contract:

- Use PowerShell path enumeration for canonical file counts.
- Separate content HTML, asset-side HTML, search JSON, and static assets into different audit surfaces.
- Use exact feature signatures for decision counts.
- Treat broad substring scans as exploratory only.
- Record current-state counts and historical-drift notes separately.
- Keep one fixed representative page set for future validation.
- Keep remote-domain counts as part of the release audit because third-party scope is a current broad cost.

Later implementation order:

1. Freeze the representative page registry.
2. Freeze the marker taxonomy and exact-match rules.
3. Turn the command contract into a reusable audit script or checklist.
4. Use this contract before and after every later performance implementation wave.
5. Add browser and network validation only after the generated-output audit stays stable.

Next iteration should tighten the page-weight and request-count budgets by page class in job12.
