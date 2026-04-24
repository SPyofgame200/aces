# Pages Functions Surface

## Current Function Surface

- `functions/_middleware.js` exists at the root `functions/` directory.
- Cloudflare documents that this placement runs middleware for the entire application, including static files.

## Current Middleware Logic

- identify `old-cp4cpp-com.pages.dev`
- identify `*.old-cp4cpp-com.pages.dev`
- when `ENABLE_CANONICAL_REDIRECT === "true"`, return `301` to `old.cp4cpp.com`
- otherwise pass through with `context.next()`

## Why This Matters

- middleware-generated responses do not inherit `_headers`
- `_redirects` does not own middleware-routed requests
- custom-domain verification can fail if redirects or Workers interfere with the validation path

## Delivery Rule

Keep middleware small and specific:

- use it only when request-aware behavior is truly needed
- avoid turning it into the general home for cache, robots, or header policy
- keep validation and recovery paths easy to exempt if hosting work needs them later

## Practical Reading

The current middleware is small, which is good. The main issue is timing and scope, not complexity.
