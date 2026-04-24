# Job 2 Source Register

Status: completed as research
Scope: visualization, collapsibles, lazy initialization, and deploy hygiene

## Local Sources

- `yml/js.yml`
- `yml/css.yml`
- `yml/extension.yml`
- `yml/plugins_visualization.yml`
- `docs/assets/javascripts/aces-mermaid.js`
- `docs/assets/javascripts/aces-markmapify.js`
- `docs/assets/javascripts/aces-comparify.js`
- `docs/assets/javascripts/aces-sliderify.js`
- `docs/assets/javascripts/aces-containify.js`
- `docs/assets/javascripts/aces-table-sorter.js`
- `docs/assets/javascripts/progress-bar.js`
- `docs/assets/styles/aces-comparify.css`
- `docs/assets/styles/aces-sliderify.css`
- `docs/assets/styles/aces-containify.css`
- `docs/assets/styles/aces-markmapify.css`
- `docs/wiki/testing/comparify.md`
- `docs/wiki/testing/spyofgame.md`
- `docs/wiki/testing/neoteroi.md`
- `docs/wiki/testing/mermaid.md`
- `docs/wiki/dp/dp_sos/bruteforce_iterative.md`
- `docs/wiki/dp/dp_sos/bruteforce_recursive.md`
- `docs/wiki/dp/dp_sos/bruteforce_recursive_diagram.md`
- `docs/wiki/dp/dp_sos/main_figure.md`
- `site/` generated output

## External Primary Sources

- MDN details element: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details
- MDN content-visibility: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/content-visibility
- MDN contain-intrinsic-size: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/contain-intrinsic-size
- web.dev content visibility article: https://web.dev/articles/content-visibility
- MDN IntersectionObserver API: https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
- Mermaid usage docs: https://mermaid.js.org/config/usage.html
- Markmap autoloader docs: https://markmap.js.org/docs/packages--markmap-autoloader
- MathJax dynamic content docs: https://docs.mathjax.org/en/latest/advanced/typeset.html
- Vega-Embed docs: https://vega.github.io/vega-embed/
- Vega-Lite embed docs: https://vega.github.io/vega-lite/usage/embed.html
- Cloudflare Pages headers docs: https://developers.cloudflare.com/pages/configuration/headers/

## Source Takeaways

- Native details already gives disclosure, keyboard operation, open state, grouped accordions through `name`, and the `toggle` event.
- `content-visibility: auto` can reduce offscreen rendering work, while `contain-intrinsic-size` is needed to keep layout stable.
- IntersectionObserver is the right browser API for viewport-triggered lazy initialization.
- Mermaid supports controlled rendering with `startOnLoad: false` and `mermaid.run`.
- Markmap autoloader supports manual render mode and `renderAll`.
- MathJax should use promise-based typesetting for dynamic content.
- Vega-Embed exposes `finalize`, useful for cleanup if content is later replaced.

## Reliability Notes

- Library docs evolve, so implementation should pin versions or use locally hosted packages.
- Browser support for native details is broad, but the details `name` accordion attribute still needs manual cross-browser verification in the target browser set.
- `content-visibility` is now a practical candidate, but it remains a measured optimization rather than a default for every section.
