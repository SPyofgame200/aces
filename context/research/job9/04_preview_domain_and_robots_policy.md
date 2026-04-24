# Preview Domain And Robots Policy

## Cloudflare Preview Facts

- Preview deployments are public by default.
- Hash preview URLs remain accessible.
- Branch aliases also remain accessible and move to the latest commit on that branch.
- Preview deployments include `X-Robots-Tag: noindex` by default.
- Cloudflare Access can protect preview deployments.
- That Access policy does not protect the root project `*.pages.dev` hostname or the custom domain.

## ESACVN Current State

- `functions/_middleware.js` redirects both the production `pages.dev` hostname and preview aliases to `old.cp4cpp.com`.
- `curl -I` on the preview alias currently shows a plain `301` response with no visible `X-Robots-Tag` header in the observed output.

## Inference

Given Cloudflare documents that `_headers` does not apply to Pages Functions responses, and given the middleware is returning the redirect response directly, ESACVN should not rely on static `_headers` rules or default preview noindex behavior as the active control for those current 301 responses.

## Decision

For this project, the cleaner future split is:

- production `old-cp4cpp-com.pages.dev`: redirect to `old.cp4cpp.com` only after activation
- preview aliases: keep reachable for branch review, or protect with Access when needed

Blanket redirection of previews is a valid choice only if the team decides that preview URLs have no review value.
