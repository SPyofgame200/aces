# Risk Rollback And Next Jobs

## Main Risks

- canonical redirect changes can remove the only reachable hostname during hosting work
- preview policy changes can erase useful review URLs
- source-map cleanup can remove debugging data that someone expected to keep
- HTML cache policy changes can create stale-content confusion on the custom domain
- middleware edits can accidentally interfere with future domain validation

## Rollback Rules

- activate the custom domain before making `pages.dev` redirection mandatory
- change one delivery surface at a time
- validate production `pages.dev`, preview aliases, and custom domain separately
- keep source-map policy changes separate from redirect changes
- verify `/.well-known/acme-challenge/randomstring` behavior before and after middleware changes

## Implementation Queue

1. activate `old.cp4cpp.com`
2. re-test custom domain, production `pages.dev`, and preview alias behavior
3. decide whether production canonical redirect belongs in middleware or Bulk Redirect
4. decide whether preview aliases should stay public, use Access, or remain redirected
5. define static source-map policy and deploy guard behavior
6. define explicit HTML and `.map` cache policy if later validation shows drift or stale content

## New Follow-up Jobs

- job54: audit HTML cache behavior and stale-content risk across `old.cp4cpp.com`, `old-cp4cpp-com.pages.dev`, and preview aliases.
- job55: define a source-map publishing policy for public assets, deploy guards, and optional Cloudflare Functions debugging.
- job56: audit preview workflow policy across public aliases, Access protection, branch review needs, and canonical redirect boundaries.

## Next Research Job

Job 10 should create the final performance release plan with budgets, gates, rollout order, and rollback checks.
