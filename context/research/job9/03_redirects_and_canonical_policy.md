# Redirects And Canonical Policy

## What `_redirects` Currently Owns

- `/index.html / 301`
- `/*/index.html /:splat/ 301`

## Cloudflare Constraints

- `_redirects` does not support domain-level redirects.
- `_redirects` does not apply to requests served by Pages Functions.
- Redirects execute before headers when both match.
- Cloudflare recommends Bulk Redirects when you want the production `*.pages.dev` hostname redirected to a custom domain.

## ESACVN Current State

- Domain-level canonicalization is implemented in `functions/_middleware.js`.
- That redirect currently fires for both the production `pages.dev` hostname and all preview aliases.
- The custom domain is still pending, so the redirect currently sends users to a hostname that does not resolve.

## Practical Decision

- Keep `_redirects` for path normalization and similar static rules.
- Treat production host canonicalization as a separate delivery concern.
- Prefer Bulk Redirect for the production `old-cp4cpp-com.pages.dev` hostname after `old.cp4cpp.com` is active.
- Do not decide preview-alias redirection by accident through production middleware defaults.

## Implementation Boundary

If the project keeps middleware-based host redirects later, the middleware should be narrow, validation-safe, and easy to disable during domain activation or recovery.
