# Validation Matrix

| Concern | Local evidence | False-positive risk | Validate before patching |
| --- | --- | --- | --- |
| Production `pages.dev` redirect | `curl -I https://old-cp4cpp-com.pages.dev/` returns `301` to `old.cp4cpp.com` | redirect may change if env var changes | verify env value, then recheck after custom domain activation |
| Preview alias reachability | `curl -I https://6cb03396.old-cp4cpp-com.pages.dev/` returns `301` to `old.cp4cpp.com` | tested alias may expire later | test both a hash alias and the branch alias closest to active work |
| Custom-domain activation | `curl -I https://old.cp4cpp.com/` fails DNS resolution | local DNS cache can lag behind real activation | use `nslookup`, `curl -I`, and Pages domain status together |
| Static header ownership | `_headers` defines cache and robots rules | static rules may look correct even when middleware returns the response | test both a static asset URL and a middleware-generated redirect |
| Redirect ownership | `_redirects` contains only path normalization | a future function route can bypass `_redirects` expectations | keep host redirects and path redirects in separate validation checks |
| Public source maps | 4 `.map` files shipped and `sourceMappingURL` markers present | a later build may change filenames | scan for both file extension and marker comments on every deploy check |
| HTML cache policy | no explicit rule written in `_headers` | Cloudflare defaults can still be acceptable | inspect headers on final live HTML responses after domain activation |
| Validation-path safety | Cloudflare docs warn redirects and Workers can block verification | issue can hide until a new domain or certificate action | test `/.well-known/acme-challenge/randomstring` before changing validation-sensitive routing |
