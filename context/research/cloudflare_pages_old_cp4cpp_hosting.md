# Cloudflare Pages Hosting For old.cp4cpp.com

Date: 2026-04-21
Project: ESACVN old CP4CPP archive
Goal: make `old.cp4cpp.com` serve the `old-cp4cpp-com` Pages project reliably

## Planning

This note records the current Cloudflare Pages hosting state for ESACVN, the exact blocker keeping `old.cp4cpp.com` offline, and the shortest safe path to fix it.

This is a hosting research note, not an implementation patch to the site itself.

## Local Evidence

Repo state:

- `wrangler.toml` points to the Pages project `old-cp4cpp-com`.
- `functions/_middleware.js` contains a host redirect from `old-cp4cpp-com.pages.dev` to `old.cp4cpp.com`, but only when `ENABLE_CANONICAL_REDIRECT === "true"`.
- `py/cloudflare_config.py` documents that `_redirects` does not handle domain-level redirects and points host redirects to middleware or Cloudflare Bulk Redirects.

Runtime checks:

- `https://old-cp4cpp-com.pages.dev/` returns `301 Location: https://old.cp4cpp.com/`
- the preview alias `https://6cb03396.old-cp4cpp-com.pages.dev/` also returns `301 Location: https://old.cp4cpp.com/`
- `nslookup old.cp4cpp.com` returns `NXDOMAIN`

Cloudflare Pages API state:

- Pages project: `old-cp4cpp-com`
- custom domain: `old.cp4cpp.com`
- status: `pending`
- verification error: `CNAME record not set`

Cloudflare auth state from this machine:

- Wrangler can read Pages project and domain status.
- Wrangler OAuth on this machine does not succeed against the DNS Records API.
- DNS creation attempts from this machine did not complete because DNS write access is missing for the API path used.

## Primary Source Research

Cloudflare Pages custom domains:

- Pages custom domains for subdomains use a CNAME pointing to `<project>.pages.dev`.
- Cloudflare docs say a custom domain must first be associated with the Pages project, then DNS must point the subdomain to the Pages hostname.
- Cloudflare docs also say that if the zone is already on Cloudflare, the CNAME can be added automatically after the custom-domain flow is confirmed.

Cloudflare Pages Domains API:

- Cloudflare exposes `GET`, `POST`, `PATCH`, and `DELETE` endpoints for Pages project domains under `/accounts/{account_id}/pages/projects/{project_name}/domains`.
- A Pages domain can be in states such as `pending` or `active`, and includes `verification_data` and `validation_data`.

Cloudflare DNS API:

- Creating a DNS record uses `POST /zones/{zone_id}/dns_records`.
- Cloudflare API docs state that `DNS Write` permission is required.

Cloudflare `pages.dev` redirects:

- Cloudflare Pages docs recommend using account-level Bulk Redirects to redirect `*.pages.dev` to the custom domain.
- This redirect should happen only after the custom domain is actually live.

Cloudflare domain verification debugging:

- Cloudflare Pages uses HTTP validation for custom domains.
- Cloudflare docs warn that another redirect, Worker, or Access policy can block validation.
- Cloudflare docs also note that if the custom domain has issues while `pages.dev` works, the DNS record can be tested as DNS-only to isolate zone behavior.

Sources:

- https://developers.cloudflare.com/pages/configuration/custom-domains/
- https://developers.cloudflare.com/api/resources/pages/subresources/projects/subresources/domains/
- https://developers.cloudflare.com/api/go/resources/dns/subresources/records/methods/create/
- https://developers.cloudflare.com/pages/how-to/redirect-to-custom-domain/
- https://developers.cloudflare.com/pages/configuration/debugging-pages/

## Analysis

The deployment itself is healthy. The Pages project exists and serves a production deployment.

The live hostname chain is broken because the Pages hostname already redirects to `old.cp4cpp.com`, but `old.cp4cpp.com` still has no DNS record. That makes the project feel offline even though Pages is already serving it.

There are two separate controls here:

1. Custom domain attachment:
   `old.cp4cpp.com` is already attached to the Pages project, but still `pending`.
2. Public redirect policy:
   requests to `old-cp4cpp-com.pages.dev` are already being redirected to the custom domain.

That means the redirect was enabled too early for the current DNS state.

The real blocker for going live on `old.cp4cpp.com` is not MkDocs, not the build, and not the Pages deploy. The blocker is the missing DNS CNAME in the `cp4cpp.com` zone.

The exact DNS record needed is:

```text
Type: CNAME
Name: old
Target: old-cp4cpp-com.pages.dev
Proxy: On
TTL: Auto
```

## Practical Decision

Best production path:

1. Keep the Pages project as-is.
2. Create the DNS CNAME `old -> old-cp4cpp-com.pages.dev`.
3. Wait for the Pages domain to move from `pending` to `active`.
4. Keep the `pages.dev` to custom-domain redirect only after step 3 succeeds.

Best temporary-access path:

1. Leave custom domain setup in place.
2. Disable the `pages.dev` redirect until DNS is live.
3. Re-enable the redirect after `old.cp4cpp.com` is active.

## Validation Checklist

Before calling the host live:

- `nslookup old.cp4cpp.com` returns Cloudflare records instead of `NXDOMAIN`
- `curl -I https://old.cp4cpp.com/` returns a valid HTTP response
- Pages Domains API reports `status: active`
- `curl -I https://old-cp4cpp-com.pages.dev/` redirects to `https://old.cp4cpp.com/`
- `curl -I https://6cb03396.old-cp4cpp-com.pages.dev/` also redirects correctly if preview redirect remains desired

If the domain stays stuck in verification after the CNAME exists:

- check whether a redirect, Worker, Access policy, or another rule intercepts `/.well-known/acme-challenge/*`
- check Cloudflare CAA records if certificate issuance stalls
- temporarily test the DNS record as DNS-only if the custom domain behaves differently from `pages.dev`

## Final Read

The useful conclusion is simple:

- The site is already deployed.
- The custom domain is already attached.
- The only hard blocker to `old.cp4cpp.com` going live is the missing DNS CNAME.
- The current `pages.dev` redirect should be treated as a finalization step, not an early step.
