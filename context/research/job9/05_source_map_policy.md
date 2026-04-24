# Source Map Policy

## Current Local State

- `wrangler.toml` does not set `upload_source_maps = true`.
- The generated site ships 4 public `.map` files.
- Built JavaScript and CSS files still include `sourceMappingURL` markers.

## Cloudflare Source-Map Facts

- Pages Functions source maps are enabled with `--upload-source-maps` or `upload_source_maps = true`.
- Cloudflare uses those uploaded source maps to deobfuscate stack traces for debugging.
- Cloudflare states those uploaded source maps are not accessible inside the runtime.

## Practical Distinction

Two different source-map concerns exist here:

1. Cloudflare Pages Functions debugging maps
2. public static client-side maps shipped in deploy output

ESACVN currently has the second one, not the first one.

## Risks

- public code disclosure that may reveal source structure beyond what the public site needs
- unnecessary public asset surface
- future confusion where the team believes static `.map` files are required for Cloudflare Functions debugging

## Decision

- Keep `upload_source_maps` disabled until the project actually needs server-side Functions debugging.
- Treat public client-side `.map` files as a deploy-output decision that needs an explicit yes or no.
- Add a later deploy guard that scans for both `*.map` files and `sourceMappingURL` markers if the answer is no.
