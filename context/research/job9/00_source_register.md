# Source Register

## Local Evidence

- `wrangler.toml`
- `functions/_middleware.js`
- `docs/_headers`
- `docs/_redirects`
- `site/_headers`
- `site/_redirects`
- `py/cloudflare_config.py`
- `site/assets/javascripts/bundle.79ae519e.min.js`
- `site/assets/stylesheets/main.484c7ddc.min.css`
- source-map files under `site/assets`
- `context/research/cloudflare_pages_old_cp4cpp_hosting.md`

## External Sources

- Cloudflare Pages headers: https://developers.cloudflare.com/pages/configuration/headers/
- Cloudflare Pages redirects: https://developers.cloudflare.com/pages/configuration/redirects/
- Cloudflare Pages middleware: https://developers.cloudflare.com/pages/functions/middleware/
- Cloudflare Pages preview deployments: https://developers.cloudflare.com/pages/configuration/preview-deployments/
- Cloudflare Pages custom domains: https://developers.cloudflare.com/pages/configuration/custom-domains/
- Cloudflare Pages debugging: https://developers.cloudflare.com/pages/configuration/debugging-pages/
- Redirect `*.pages.dev` to a custom domain: https://developers.cloudflare.com/pages/how-to/redirect-to-custom-domain/
- Cloudflare Pages Functions source maps: https://developers.cloudflare.com/pages/functions/source-maps/

## Command Evidence

- `Get-Content wrangler.toml`
- `Get-Content functions\\_middleware.js`
- `Get-Content docs\\_headers`
- `Get-Content docs\\_redirects`
- `Get-Content py\\cloudflare_config.py`
- `Get-ChildItem site -Recurse -File *.map | Select-Object FullName,Length`
- `Get-Content site\\assets\\javascripts\\bundle.79ae519e.min.js -Tail 2`
- `Get-Content site\\assets\\stylesheets\\main.484c7ddc.min.css -Tail 2`
- `curl.exe -I https://old-cp4cpp-com.pages.dev/`
- `curl.exe -I https://6cb03396.old-cp4cpp-com.pages.dev/`
- `curl.exe -I https://old.cp4cpp.com/`
