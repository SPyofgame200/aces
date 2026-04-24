# Job 2 - Visualization And Collapsible Performance

Created: 2026-04-20
Status: completed as research
Mode: context-only, no implementation

## Improved Prompt Applied

Deep analyze ESACVN visual and collapsible performance. Focus on Mermaid, Markmap, Vega, MathJax, table sorting, containify, comparify, sliderify, and native details behavior. Use local repo evidence first, then check primary sources for browser and library behavior. Create a practical plan that preserves useful teaching features while reducing global payload, repeated event handlers, layout work, and remote script risk. Keep all output inside context/research and avoid changing site behavior.

## Planning Phase

Goal:

- Identify which visualization and collapsible features are actually used.
- Separate content features from runtime code that loads on every page.
- Define a demand-loading policy for heavy libraries.
- Define a collapsible policy that keeps native accessibility and avoids unnecessary DOM replacement.
- Produce an implementation queue for later, with validation gates before any code changes.

Core question:

- Which features deserve global support, and which should activate only on pages that contain matching markup?

Short answer:

- Base details, tabs, and normal admonitions can stay part of the normal page model.
- Mermaid, Markmap, Vega, MathJax, table sorting, comparify, sliderify, and custom Markmap polish should activate by feature detection.
- Containify should be redesigned around native details and CSS-first behavior before more usage is added.

## Repo Evidence

Global JavaScript is configured in `yml/js.yml`.

- Remote dependencies load globally: tablesort, D3, MathJax, Vega, Vega-Lite, Vega-Embed.
- Local dependencies load globally: jQuery, tippy, progress bar, all ACES feature scripts.
- Visualization scripts load globally: `aces-mermaid.js`, `aces-markmapify.js`.
- Collapsible or interactive scripts load globally: `aces-sliderify.js`, `aces-comparify.js`, `aces-containify.js`, `aces-table-sorter.js`.

Global CSS is configured in `yml/css.yml`.

- Feature styles load globally: sliderify, comparify, containify, markmapify.
- Empty styles are still configured: `aces-toc.css`, `aces-palettify.css`.
- Many admonition styles load globally even though most pages use only a subset.

Feature usage found in source Markdown:

- Mermaid appears in `docs/wiki/testing/mermaid.md` and `docs/wiki/dp/dp_sos/main_figure.md`.
- Markmap appears in `docs/wiki/dp/dp_sos/bruteforce_iterative.md`, `docs/wiki/dp/dp_sos/bruteforce_recursive_diagram.md`, and `docs/wiki/testing/neoteroi.md`.
- Containify appears in `docs/wiki/dp/dp_sos/bruteforce_recursive.md` and `docs/wiki/dp/dp_sos/bruteforce_iterative.md`.
- Comparify appears in testing pages only, mainly `docs/wiki/testing/comparify.md`, `docs/wiki/testing/spyofgame.md`, and `docs/wiki/testing/neoteroi.md`.
- Sliderify has no matching source block from the current source scan, while its JS and CSS are still global. The file named `docs/wiki/testing/sliderify.md` begins with splitify test content, so this may be a naming drift rather than active sliderify usage.
- Splitify appears heavily in `docs/wiki/testing/sliderify.md`. `aces-splitify.js` and `aces-splitify.css` exist, but current global config includes sliderify assets instead of splitify assets.

Largest relevant generated outputs:

- `site/wiki/testing/big-long-text/index.html`: 1,293,773 bytes.
- `site/wiki/testing/comparify/index.html`: 277,396 bytes.
- `site/wiki/testing/sliderify/index.html`: 277,307 bytes.
- `site/wiki/dp/dp_sos/dp_sos/index.html`: 205,176 bytes.
- `site/wiki/dp/dp_sos/dp_sos-bruteforces-recursive.svg`: 127,941 bytes.
- `site/wiki/dp/dp_sos/dp_sos-bruteforces-iterative.svg`: 112,596 bytes.

Largest local custom or related feature files:

- `docs/assets/javascripts/aces-cursorify.js`: 15,290 bytes.
- `docs/assets/javascripts/aces-comparify.js`: 8,526 bytes.
- `docs/assets/javascripts/aces-markmapify.js`: 8,484 bytes.
- `docs/assets/javascripts/aces-mermaid.js`: 5,261 bytes.
- `docs/assets/javascripts/aces-sliderify.js`: 3,501 bytes.
- `docs/assets/styles/aces-comparify.css`: 12,348 bytes.
- `docs/assets/styles/aces-sliderify.css`: 6,586 bytes.
- `docs/assets/styles/aces-markmapify.css`: 4,171 bytes.
- `docs/assets/styles/aces-containify.css`: 2,071 bytes.

<details>
<summary>Evidence commands used</summary>

- `rg -n "```mermaid|```markmap|```vegalite|```diagram|\?\?\?.*containify|\?\?\?.*comparify|\?\?\?.*sliderify" docs --glob "*.md"`
- `rg -l "```mermaid|```markmap|```vegalite|```diagram|\?\?\?.*containify|\?\?\?.*comparify|\?\?\?.*sliderify" docs --glob "*.md"`
- `Get-ChildItem -Path docs\assets\javascripts\*.js | Sort-Object Length -Descending`
- `Get-ChildItem -Path docs\assets\styles\*.css,docs\assets\admonitions\*.css | Sort-Object Length -Descending`
- `Get-ChildItem -Path site -Recurse -File | Where-Object { $_.FullName -notmatch '\\.tmp_check\\' } | Sort-Object Length -Descending | Select-Object -First 25`

</details>

## Primary-Source Research

Sources are recorded in `context/research/job2/00_source_register.md`.

Important facts for this job:

- Native `details` already provides disclosure behavior, a summary label, an `open` attribute, keyboard operation, and a `toggle` event.
- The `name` attribute can group details elements into an accordion without custom JavaScript on current browsers.
- `content-visibility: auto` can let the browser skip rendering work for offscreen content, but sizing must be handled with `contain-intrinsic-size` to avoid layout jumps.
- IntersectionObserver is designed for asynchronous viewport intersection checks and is suitable for lazy feature initialization.
- Mermaid supports `mermaid.initialize({ startOnLoad: false })` and `mermaid.run()` for controlled rendering.
- Markmap autoloader supports manual rendering through `window.markmap.autoLoader.renderAll()`.
- MathJax dynamic content should use `MathJax.typesetPromise()` when async loading or extensions may be involved.
- Vega-Embed returns a result with `finalize`, which matters if visualizations are later removed or rebuilt under instant navigation.

## Analysis Phase

Main finding:

ESACVN currently treats visual features as global page infrastructure even though feature markup appears on a small number of pages. This creates avoidable network, parse, execution, layout, and failure risk for normal pages.

Second finding:

The collapsible layer mixes native details with custom DOM replacement. `aces-containify.js` replaces `details.containify` with divs. That removes the native disclosure widget and makes the block depend on hover styling rather than the browser's built-in open and close state.

Third finding:

The visualization layer does some work in the wrong order. `aces-mermaid.js` and `aces-markmapify.js` load remote libraries before checking whether the page contains matching diagrams. The feature check should happen first.

Fourth finding:

Some experimental features are not production-ready. `aces-sliderify.js` injects fixed demo content and remote Cloudinary images, while the scan found no current `sliderify` Markdown source block. It should be treated as a lab feature until rewritten. The testing navigation labels a page as Sliderify while its content is Splitify, which is a correctness and maintenance risk.

## Performance Map

```mermaid
flowchart TD
    Page[Every generated page] --> GlobalJS[yml/js.yml global JavaScript]
    Page --> GlobalCSS[yml/css.yml global CSS]
    GlobalJS --> Mermaid[Mermaid remote load]
    GlobalJS --> Markmap[Markmap remote load]
    GlobalJS --> MathJax[MathJax global load]
    GlobalJS --> Vega[Vega stack global load]
    GlobalJS --> Compare[Comparify handlers]
    GlobalJS --> Contain[Containify DOM replacement]
    GlobalCSS --> FeatureCSS[Feature styles everywhere]
    Mermaid --> NeedCheck{Mermaid block exists?}
    Markmap --> NeedCheck2{Markmap block exists?}
    MathJax --> NeedCheck3{Math exists?}
    Vega --> NeedCheck4{Chart exists?}
    NeedCheck -->|usually no| Waste[avoidable cost]
    NeedCheck2 -->|usually no| Waste
    NeedCheck3 -->|unknown per page| Waste
    NeedCheck4 -->|unknown per page| Waste
```

## Ranked Findings

P0:

- `aces-mermaid.js` loads Mermaid from unpkg on every page before checking for Mermaid blocks.
- `aces-markmapify.js` loads Markmap libraries from unpkg on every page before checking for Markmap blocks.
- `site/.tmp_check` remains a deploy hygiene risk from job1 and should be guarded before Cloudflare deploys.

P1:

- `aces-sliderify.js` injects hardcoded demo slides and remote Cloudinary images, while no current source usage was found.
- Splitify test content exists, but splitify assets are not in the current global JS and CSS lists.
- `aces-comparify.js` assumes a very specific tabbed structure and can fail when expected children are missing.
- `aces-comparify.js` adds several document-level and mousemove listeners per slider.
- `aces-containify.js` replaces native details with divs, which sacrifices built-in disclosure semantics.
- `aces-table-sorter.js` assumes `Tablesort` exists after a global remote script loads.
- MathJax and Vega dependencies are global even though chart and math usage should be detected by page.

P2:

- Feature CSS is globally render-blocking even when the page has no matching feature.
- `content-visibility` may help long article sections, but needs careful intrinsic sizing and browser checks.
- Testing pages remain useful for development but should have a production policy.

## Suggested Improvement Families

1. Demand-load visualization libraries

- Check for page markers before loading Mermaid, Markmap, MathJax, Vega, and Tablesort.
- Load libraries once with a small shared script loader that memoizes promises.
- Render only matching nodes after the library resolves.
- Keep fallbacks visible if the library fails.

2. Prefer native collapsibles

- Keep `details` and `summary` in output.
- Use the `toggle` event to initialize expensive content when a details block first opens.
- Use the `name` attribute for accordion behavior where compatible.
- Use CSS for visual styling before using DOM replacement.

3. Make custom widgets progressive

- Comparify should validate its tabbed structure before transformation.
- Comparify should attach document listeners only during active drag or use pointer events on the slider.
- Sliderify should stay in testing or lab output until it uses authored content and local assets.
- Containify should be redesigned as CSS around native details or renamed as a card layout if it is no longer a disclosure.

4. Use rendering containment carefully

- Apply `content-visibility: auto` only to repeated large sections, lower-page feature blocks, or testing/lab sections.
- Pair it with `contain-intrinsic-size`.
- Avoid using it around first-viewport content, search anchors, or content whose height is very hard to estimate.

5. Keep deploy hygiene tied to visual work

- Temporary generated folders, source maps, and testing labs can hide the real benefit of runtime improvements.
- Job3 should split into two implementation plans: deploy guard first, then script gating.

## Validation Phase

Validation already done in this research job:

- Confirmed global JS and CSS configuration.
- Confirmed source feature usage by Markdown scan.
- Confirmed custom script sizes.
- Confirmed feature CSS sizes.
- Confirmed several script-level risks by reading the source.
- Confirmed relevant primary-source guidance for details, content visibility, IntersectionObserver, Mermaid, Markmap, MathJax, and Vega-Embed.

Validation required before implementation:

- Run `python run.py -check` after any source change.
- Build the site and compare generated HTML script tags for a page with no diagrams, one Mermaid page, one Markmap page, one math page, one testing page, and one DP article.
- In a browser, verify console has no errors when remote scripts are blocked.
- In a browser, verify Mermaid and Markmap render only on pages that need them.
- Verify closed details blocks remain keyboard accessible.
- Verify opening a details block initializes deferred content exactly once.
- Verify no content layout jump appears on pages where `content-visibility` is tested.
- Verify Cloudflare deploy input does not include `site/.tmp_check`.

## Edge Cases

- Material instant navigation is disabled now, but future code should support repeated page loads without double initialization.
- MkDocs may copy files even when no page links them, so output file presence alone does not prove runtime use.
- Pages with math may use inline spans, fenced math, or generated `arithmatex` nodes, so the detector must cover all generated forms.
- Mermaid and Markmap can be generated by different plugin paths; the detector should check generated HTML, not only Markdown source.
- A blocked CDN should leave readable source content or a clear fallback, not a broken page.
- `content-visibility` can improve rendering while still causing bad scroll jumps when intrinsic size is wrong.

## Output Fragments

- context/research/job2/00_source_register.md
- context/research/job2/01_feature_surface_inventory.md
- context/research/job2/02_collapsible_policy.md
- context/research/job2/03_visualization_loading_policy.md
- context/research/job2/04_script_specific_findings.md
- context/research/job2/05_build_output_and_deploy_guard.md
- context/research/job2/06_validation_matrix.md
- context/research/job2/07_implementation_candidates.md

## Next Iteration

Job 3 should create a concrete script-gating implementation plan with file-by-file changes, selector contracts, fallback behavior, and browser validation steps. It should still remain context-only unless the user explicitly asks to implement.
