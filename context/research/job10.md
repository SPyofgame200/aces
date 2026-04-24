# Job 10 Final Performance Release Plan

Date: 2026-04-22
Workspace: ESACVN old CP4CPP project
Scope: research only

## Improved Prompt Applied

Turn jobs 1 through 9 into a release-grade performance plan for ESACVN. Use accumulated local evidence first, then bring in current primary guidance for performance budgets and field metrics. Produce a practical release plan with measurable budgets, rollout waves, acceptance gates, rollback rules, and next-job mapping. Keep all output under `context/research`, avoid project config edits, and keep the plan realistic for small reversible patches.

## Planning

Goal:

- Convert the first nine research jobs into one measurable release framework.
- Define which budgets are official web thresholds and which are project-owned release targets.
- Sequence the work into small waves that reduce risk instead of chasing a single large rewrite.
- Define acceptance and rollback rules so future implementation jobs stay disciplined.

Input files:

- `context/research/job1.md`
- `context/research/job2.md`
- `context/research/job3.md`
- `context/research/job4.md`
- `context/research/job5.md`
- `context/research/job6.md`
- `context/research/job7.md`
- `context/research/job8.md`
- `context/research/job9.md`
- `context/research/job_context.md`
- `context/research/job_backlog.md`

Output boundary:

- Create this report and fragments under `context/research/job10`.
- Update `context/research.md`.
- Update `context/research/job_context.md`.
- Update `context/research/job_backlog.md`.

Non-goals:

- No changes to `yml`, `docs`, `functions`, `py`, `site`, or deploy settings.
- No synthetic claim that one Lighthouse score alone proves the site is ready.
- No promise that every improvement belongs in the first patch wave.

## Research

Accumulated local baseline from jobs 1 through 9:

- Generated site currently contains 68 HTML pages outside `.tmp_check`.
- Generated HTML totals 5,986,987 bytes.
- Testing pages contribute 2,547,306 bytes, about 42.5 percent of generated HTML bytes.
- The generated home page currently ships 32 external scripts.
- Normal generated pages currently ship 63 or 64 stylesheet links.
- `site/search/search_index.json` is 163,388 bytes with 205 section documents and 55 unique page locations.
- `site/.tmp_check` exists as a duplicate generated-site shape with 230 files totaling 11,491,838 bytes.
- 4 public client-side `.map` files are currently shipped in `site/assets`.
- Vega, Vega-Lite, Vega Embed, D3, and MathJax script URLs appear on all 68 generated HTML pages even though current source has 0 `vegalite` fences, 3 Markmap source files, and 2 Mermaid source files.
- Decorative runtime markers such as `cursorify-arrow`, `cursorify-focus`, `footer-bubble`, and `focusify-wrapper` reach 67 generated pages.
- Current Cloudflare delivery policy already caches fingerprinted assets well, but HTML policy and public static source-map policy remain undecided.

Current primary-source guidance used for release thresholds:

- web.dev defines a performance budget as explicit limits on metrics that affect site performance.
- web.dev defines good LCP as 2.5 seconds or less at the 75th percentile.
- web.dev defines good CLS as 0.1 or less at the 75th percentile.
- web.dev defines good INP as 200 milliseconds or less at the 75th percentile.
- web.dev gives a rough TTFB guide of 0.8 seconds or less, with 1.8 seconds as poor.
- Chrome Lighthouse documentation shows that overall performance score fluctuates and is only a weighted combination of underlying metrics.
- Chrome Lighthouse diagnostics reinforce that request count, transfer size, JavaScript execution time, main-thread work, and excessive DOM size are useful supporting checks, but they should not replace user-facing metric goals.

Sources are listed in `context/research/job10/00_source_register.md`.

## Analyze

The right release strategy for ESACVN is staged reduction of broad waste. The evidence from jobs 1 through 9 points to the same pattern again and again: too much of the site is treated as global baseline even when the feature surface is rare, experimental, or testing-only. That shows up in duplicate deploy output, 32 home-page scripts, 63 or 64 stylesheet links on normal pages, global diagram and chart stacks, large testing pages in public output, and decorative runtime behavior on almost every page.

The strongest release mistake would be to skip straight to micro-optimization. Selector tuning, advanced cache tweaks, and broad rewrite work are all lower value than the already-proven broad issues: deploy hygiene, global JavaScript loading, global CSS loading, public testing output, and site-wide decorative runtime.

The second release mistake would be to use one number as the definition of done. Lighthouse score is useful, but it fluctuates and compresses several distinct risks into one score. ESACVN needs two kinds of gates at the same time:

- official field metric thresholds for real user experience
- project-owned output and request budgets that reflect this repo's actual structure

The third release mistake would be to apply one content policy to every page class. This site already has normal learning pages, feature-lab pages, testing pages, tag pages, search pages, and hosting-specific delivery paths. A good release plan needs separate budgets for those surfaces.

## Refine

Release principles:

- Do deploy-safety work before performance polish.
- Cut global loading before tuning internals.
- Protect educational value while shrinking default cost.
- Measure representative pages, not only the homepage.
- Separate production pages from testing or lab surfaces.
- Keep every patch reversible.

Recommended wave order:

1. deploy safety and baseline guardrails
2. global JavaScript and third-party scope reduction
3. CSS scope reduction
4. content governance and public-output cleanup
5. runtime chrome and motion cleanup
6. delivery hardening and post-activation hosting cleanup

Core field thresholds to adopt:

- LCP p75: 2.5 s or less
- CLS p75: 0.1 or less
- INP p75: 200 ms or less
- TTFB p75 rough guide: 0.8 s or less

Project release targets to adopt:

- no nested generated-site shapes under `site`
- no accidental public `.map` files in the default production build unless explicitly allowlisted
- search index warning at 250 KB and hard review at 500 KB
- normal page HTML warning at 150 KB and hard review at 250 KB
- testing or lab page HTML warning at 300 KB and hard review at 800 KB
- generated HTML total warning at 7 MB and hard review at 10 MB
- plain production page script and stylesheet counts must move down in waves rather than remain at current 32 scripts and 63 or 64 stylesheets

Release success should be judged on:

- representative page set passes
- wave-specific budgets are met
- no lost educational feature behavior
- no hosting regression
- no new deploy-surface leakage

Next iteration should build the repeatable visual and runtime marker audit plan in job11 so later implementation jobs can keep re-measuring exactly the same surfaces.
