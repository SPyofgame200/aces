# Job 1 Source Register

Purpose: record the authoritative sources used for performance reasoning.

## MkDocs

- MkDocs configuration
  - https://www.mkdocs.org/user-guide/configuration/
  - Relevant facts: site_dir controls generated output; extra_css and extra_javascript add files to pages; MkDocs 1.5 supports extra_javascript mapping with path, type, async, and defer; JS and CSS files inside docs_dir are copied to output even when they are not linked.

## Material For MkDocs

- Search plugin
  - https://squidfunk.github.io/mkdocs-material/plugins/search/
  - Relevant facts: search scans generated HTML, extracts content, builds a browser-side index, and avoids external search services.

- Offline plugin
  - https://squidfunk.github.io/mkdocs-material/plugins/offline/
  - Relevant facts: offline mode targets downloadable site directories, keeps search working from file URLs, and is best scoped to offline distribution builds.

- Building for offline usage
  - https://squidfunk.github.io/mkdocs-material/setup/building-for-offline-usage/
  - Relevant facts: some features using Fetch API fail from file URLs; offline builds should disable incompatible settings such as instant loading, analytics, repository integration, versioning, and comment systems.

- Optimize plugin
  - https://squidfunk.github.io/mkdocs-material/plugins/optimize/
  - Relevant facts: optimize scans docs media, optimizes images, supports cache, and uses pngquant and Pillow for PNG/JPG paths.

- Building an optimized site
  - https://squidfunk.github.io/mkdocs-material/setup/building-an-optimized-site/
  - Relevant facts: Material is already optimized by default, and the optimize plugin is an additional media optimization layer.

- Privacy plugin
  - https://squidfunk.github.io/mkdocs-material/plugins/privacy/
  - Relevant facts: privacy scans generated HTML for external assets, downloads them into the site directory, rewrites references, and cannot catch dynamically generated external URLs because scripts are not executed.

## Browser Performance

- web.dev browser-level lazy loading
  - https://web.dev/articles/lazy-loading
  - Relevant facts: native loading="lazy" can defer offscreen images; width and height should be present to prevent layout shifts; first-viewport and LCP images should stay eager.

- web.dev lazy loading overuse
  - https://web.dev/articles/lcp-lazy-loading
  - Relevant facts: too much lazy loading can hurt Core Web Vitals; eager loading likely first-viewport images while lazy-loading the rest gives a better tradeoff.

- web.dev optimize long tasks
  - https://web.dev/articles/optimize-long-tasks
  - Relevant facts: long tasks over 50 ms block responsiveness; large scripts and third-party scripts can create long tasks; lower-priority work should be split or yielded.

- MDN requestAnimationFrame
  - https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame
  - Relevant facts: requestAnimationFrame schedules work before repaint, is one-shot, usually pauses in background tabs, and animation progress should use timestamps to behave correctly on high-refresh displays.

## Cloudflare

- Cloudflare Pages headers
  - https://developers.cloudflare.com/pages/configuration/headers/
  - Relevant facts: _headers controls custom headers; aggressive immutable caching is recommended for fingerprinted assets.

- Cloudflare Pages redirects
  - https://developers.cloudflare.com/pages/configuration/redirects/
  - Relevant facts: _redirects belongs in the static asset output and has limits on static and dynamic redirect rules.

- Cloudflare Pages wrangler configuration
  - https://developers.cloudflare.com/pages/functions/wrangler-configuration/
  - Relevant facts: pages_build_output_dir identifies the directory uploaded for Pages deployments.

- Cloudflare Pages middleware
  - https://developers.cloudflare.com/pages/functions/middleware/
  - Relevant facts: functions/_middleware.js can run before static files when placed at project functions root.

## Plugins

- mkdocs-minify-plugin
  - https://pypi.org/project/mkdocs-minify-plugin/
  - Relevant facts: plugin can minify HTML, JS, and CSS; JS and CSS minification require configured file lists.

