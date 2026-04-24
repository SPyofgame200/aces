# Render-Blocking Surface

## What The Sources Mean For ESACVN

The web.dev render-blocking CSS guide states that CSS is render-blocking by default. A browser usually waits for the CSS object model before it paints processed content. Media attributes can make CSS non-blocking for the initial viewport when the media query does not match, but the browser can still download that CSS.

The web.dev critical path guide identifies render-blocking CSS in the document head as part of the initial render path. MDN describes render-blocking as a delay in visible UI and interaction readiness.

For ESACVN, this means every extra global stylesheet has a possible initial render cost:

- the request has to be scheduled;
- the resource has to be downloaded or found in cache;
- the CSS has to be parsed;
- the CSS rules enter cascade and style calculation;
- later DOM changes can trigger matching work against loaded rules.

## Current ESACVN Cost Shape

The current home page has 64 stylesheet links.

The largest configured categories are:

- 35 custom admonition stylesheets.
- 16 ACES stylesheets.
- 5 plugin stylesheets.

The site also loads framework and plugin styles:

- Material main stylesheet.
- Material palette stylesheet.
- fonts.
- Markdown Exec styles.
- mkdocstrings styles.
- GLightbox stylesheet.
- mark-as-read stylesheet.

## Risk Ranking

P1: global custom admonition files

- 35 separate CSS files are linked even when most pages use no custom admonition type.
- The byte total is 69,837 bytes, but the larger issue is request count and render-blocking placement.

P1: rare feature CSS

- `neoteroi.css`, `direction-aware.css`, `aces-comparify.css`, `aces-containify.css`, `aces-markmapify.css`, `aces-sliderify.css`, and `aces-lab.css` are globally linked.
- Local markers show low current usage for several of these features.

P2: empty configured CSS

- `aces-toc.css` and `aces-palettify.css` are empty and globally configured.
- Empty files can still add request noise and config noise.

P2: backup CSS in copied asset folders

- `direction-aware-backup.css` and `scrollbar-backup.css` are source files in the assets folder.
- If copied to generated output, they increase deploy surface even if not linked.

P2: selector complexity unknown

- Selector cost should be measured in browser traces before selectors are rewritten.

## Practical Direction

Short term:

- Reduce global request count.
- Consolidate many small custom CSS files into fewer bundles.
- Remove empty configured CSS after validation.
- Keep feature CSS available only where needed.

Medium term:

- Add build-time checks that flag empty configured CSS and unconfigured source CSS.
- Add page group or feature marker rules for rare features.
- Use theme overrides only when the simple `extra_css` model cannot express the policy.

Long term:

- Consider per-page CSS or page-family CSS only if bundle consolidation still leaves the site too heavy.
- Consider `content-visibility` on long pages only after layout and accessibility validation.

## Rejected Immediate Approaches

Critical CSS inlining:

- Rejected for now because ESACVN first needs simpler request reduction.
- Inlining creates maintenance burden and can duplicate CSS if the rest of the stylesheet is still loaded.

Selector rewrites:

- Rejected for now because no Selector Stats trace has shown high Recalculate Style cost.

Blanket `content-visibility`:

- Rejected for now because long educational pages need anchor, search, print, and find-in-page stability.

Per-page CSS generation:

- Rejected for now because the repo needs reliable source detection, generated HTML validation, and theme navigation checks first.
