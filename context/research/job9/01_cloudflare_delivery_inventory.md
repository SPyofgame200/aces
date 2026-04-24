# Cloudflare Delivery Inventory

## Current Local Surfaces

- `wrangler.toml` selects Pages project `old-cp4cpp-com` and build output `./site`.
- `py/cloudflare_config.py` is the generator for `_headers`, `_redirects`, and `wrangler.toml`.
- `docs/_headers` and `site/_headers` are identical generated policy files.
- `docs/_redirects` and `site/_redirects` are identical generated policy files.
- `functions/_middleware.js` is the only active Pages Function surface currently present.

## Current Behavior Map

- Path normalization:
  - `/index.html -> /`
  - `/*/index.html -> /:splat/`
- Static response headers:
  - security headers on `/*`
  - immutable cache on `/assets/*`, `/css/*`, `/js/*`
  - short cache on `/mark-as-read/*`
  - short cache on `/search/search_index.json`
  - `X-Robots-Tag: noindex` for absolute `pages.dev` URL patterns
- Host canonicalization:
  - `old-cp4cpp-com.pages.dev -> old.cp4cpp.com`
  - `*.old-cp4cpp-com.pages.dev -> old.cp4cpp.com`
  - only when `ENABLE_CANONICAL_REDIRECT === "true"`

## Observed Runtime State

- Production `pages.dev` hostname returns `301`.
- Preview alias hostname returns `301`.
- Custom domain does not resolve yet.
- Generated site includes 4 public `.map` files in shipped assets.

## Practical Reading

The project currently has a real delivery split:

- static paths and static headers are generator-owned
- host redirection is middleware-owned
- custom-domain activation is dashboard and DNS-owned

That split is manageable, but it needs sharper ownership rules before implementation work starts.
