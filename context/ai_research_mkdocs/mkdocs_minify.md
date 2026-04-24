# mkdocs-minify-plugin

Sources:

- https://pypi.org/project/mkdocs-minify-plugin/

## What It Does

Minifies HTML, JS, and CSS files before they are written to disk.

The PyPI docs say:

- HTML minification uses `htmlmin2`
- JS minification uses `jsmin`
- CSS minification uses `csscompressor`

## Current CP4CPP Config

```yaml
minify:
  minify_html: true
  minify_js: true
  minify_css: true
  cache_safe: true
```

## Risk

Minification can break custom JavaScript or inline HTML if the minifier is not
compatible with the output.

`minify_js` and `minify_css` require explicit files to be useful. Empty
`js_files` and `css_files` lists may mean only HTML is meaningfully affected.

## CP4CPP Decision

Good for CI release builds. Consider disabling during local serve for speed and
debuggability.

Recommended:

- enable in CI
- keep source maps or readable source assets for debugging
- test custom JS after minification
