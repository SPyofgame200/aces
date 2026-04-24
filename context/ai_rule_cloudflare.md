# AI Rule Cloudflare

Context:

- ESACVN archive deploy target is Cloudflare Pages.
- Pages project name is old-cp4cpp-com.
- Pages URL is old-cp4cpp-com.pages.dev.
- Canonical host is old.cp4cpp.com.
- A Worker with a similar name may exist from an earlier attempt.

MUST:

- MUST keep Pages and Workers distinct.
- MUST treat old-cp4cpp-com.pages.dev as a Pages URL.
- MUST treat old-cp4cpp-com.cpforcpp.workers.dev as a Worker URL.
- MUST use Pages deploy commands for pages.dev hosting.
- MUST keep tokens and secrets out of repo files.
- MUST verify domain and DNS status after deployment changes.

MAY:

- MAY use Wrangler commands after user authorization.
- MAY use Cloudflare API for Pages domains when a token has access.
- MAY leave the accidental Worker alone while Pages works.
- MAY record deployment facts in context.

SHOULD:

- SHOULD deploy site output from the site directory.
- SHOULD attach old.cp4cpp.com as a Pages custom domain.
- SHOULD create DNS CNAME old to old-cp4cpp-com.pages.dev.
- SHOULD verify redirects with curl.

AVOID:

- AVOID using Worker deploy for pages.dev hosting.
- AVOID deleting Cloudflare resources before the working path is verified.
- AVOID placing API tokens in CI files or docs.
- AVOID dashboard-only instructions when commands can do the job.

Guide:

- Build site.
- Create Pages project.
- Deploy site.
- Attach custom domain.
- Add DNS CNAME.
- Verify pages.dev redirect and canonical host.

Example:

- Pages deploy command:
- npx.cmd wrangler pages deploy site --project-name=old-cp4cpp-com --branch=main

TOML summary:

[summary]
rule = "cloudflare"
cave = "Pages for pages.dev. Worker different. Build site. Deploy Pages. DNS old."

[cloudflare]
pages_project = "old-cp4cpp-com"
pages_url = "old-cp4cpp-com.pages.dev"
canonical = "old.cp4cpp.com"
dns_target = "old-cp4cpp-com.pages.dev"
