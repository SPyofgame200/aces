# Batch 02 - System Shape

These headers describe the shape of CP4CPP as infrastructure. They are useful
for README subsections, contributor docs, architecture notes, and nav boundary
rules.

## 011. I. INFRASTRUCTURE

- Major: Present CP4CPP as educational infrastructure, not a one-off document.
- Minor: Cover hosting, navs, content standards, review paths, and long-term
  ownership.
- What: The durable base that lets knowledge survive revision.
- Why: CP knowledge decays when it has no maintained home.
- How: Define stable folders, nav roles, templates, and contribution rules.
- MUST: Tie every infrastructure choice to learning or maintainability.
- SHOULD: Keep build and content workflows visible.
- MAY: Link to technical setup files instead of explaining all tooling inline.

## 012. I. INFORMATION

- Major: Define what information CP4CPP accepts and how it should be shaped.
- Minor: Cover facts, proofs, examples, templates, failures, metadata, and
  source references.
- What: Information is raw knowledge before it becomes a maintained learning
  asset.
- Why: Correct information can still be unusable when it is unstructured.
- How: Require context, scope, assumptions, examples, and links to related
  material.
- MUST: Preserve source and attribution when information is reused.
- SHOULD: Convert isolated notes into connected material.
- MAY: Keep raw notes in context folders before promotion.

## 013. I. INVENTORY

- Major: List what the project already has, what it lacks, and what is waiting
  for cleanup.
- Minor: Include nav pages, old projects, drafts, tools, assets, scripts, and
  abandoned ideas.
- What: Inventory is the project's memory of available material.
- Why: Writers waste effort when old work cannot be found.
- How: Maintain an index with status, owner, source, and next action.
- MUST: Distinguish usable content from draft, stale, or failed content.
- SHOULD: Mark why something exists before moving or deleting it.
- MAY: Include a "graveyard with lessons" for failed attempts.

## 014. I. INDEXING

- Major: Explain how CP4CPP makes knowledge findable.
- Minor: Cover topic tags, nav paths, aliases, IDs, anchors, difficulty, and
  prerequisite links.
- What: Indexing is the lookup layer across all navs.
- Why: A good page still fails if learners cannot rediscover it.
- How: Use stable names, shared tags, redirects, and canonical pages.
- MUST: Prevent duplicate names from pointing to conflicting meanings.
- SHOULD: Keep index entries readable by humans, not only machines.
- MAY: Add generated indexes when metadata becomes consistent enough.

## 015. I. INTERFACES

- Major: Define the boundaries where users, contributors, tools, and content
  meet.
- Minor: Cover UI surfaces, README links, nav pages, templates, issue forms, and
  script commands.
- What: Interfaces are the contact points of the system.
- Why: Bad interfaces make strong content feel unreliable.
- How: Keep each interface small, explicit, and aligned with one user task.
- MUST: Avoid exposing internal complexity before the reader needs it.
- SHOULD: Make common actions obvious: read, learn, contribute, verify, run.
- MAY: Provide advanced controls for maintainers in separate docs.

## 016. I. INTEROPERABILITY

- Major: Explain how CP4CPP content and tools should work across navs, formats,
  and future systems.
- Minor: Include Markdown, MkDocs, code blocks, metadata, generated pages,
  citations, and reusable snippets.
- What: Interoperability lets material move without losing meaning.
- Why: Long-term projects fail when content is locked into one fragile form.
- How: Use plain formats, consistent metadata, and stable references.
- MUST: Avoid hidden assumptions that make pages impossible to migrate.
- SHOULD: Prefer structured metadata where it reduces manual drift.
- MAY: Support exports when a use case justifies maintenance cost.

## 017. I. INVARIANTS

- Major: State the rules that should remain true even as CP4CPP changes.
- Minor: Include nav role clarity, attribution, no low-quality content,
  maintainability, and learner usefulness.
- What: Invariants are non-negotiable design truths.
- Why: A long project needs rules that survive feature changes.
- How: Write them as short testable statements.
- MUST: Protect the one-system identity of CP4CPP.
- SHOULD: Keep invariants few enough to be enforceable.
- MAY: Add examples of changes that would violate each invariant.

## 018. I. INTEGRITY

- Major: Define the standard for trust in content, code, attribution, and
  project claims.
- Minor: Cover citations, tested snippets, version notes, source tracing, and
  honest limitations.
- What: Integrity is the refusal to make convenient but weak claims.
- Why: Educational material becomes dangerous when readers cannot trust it.
- How: Require proof, context, review, or clear uncertainty.
- MUST: Mark unknown, outdated, experimental, or unverified material.
- SHOULD: Prefer first-hand sources when possible.
- MAY: Keep speculative ideas in research fragments until verified.

## 019. I. ISOLATION

- Major: Explain when a nav, page, tool, or experiment should stay separate.
- Minor: Include prototypes, broken drafts, personal notes, incomplete
  simulations, and risky generated content.
- What: Isolation protects the main system from unstable material.
- Why: Integration too early spreads confusion.
- How: Put unstable work in draft, lab, context, or archive areas with status.
- MUST: Keep unreviewed content out of canonical docs.
- SHOULD: Define promotion criteria before moving material into main navs.
- MAY: Use isolated experiments to test future formats.

## 020. I. INTERDEPENDENCE

- Major: Show how navs depend on one another without losing their own roles.
- Minor: Cover `cpp` support for `doc`, `doc` support for `edu`, `tag` support
  for every nav, and `yps` support for personal review.
- What: Interdependence is coordinated usefulness.
- Why: CP4CPP exists to connect material, not merely store it.
- How: Define upstream and downstream links between navs.
- MUST: Keep dependency direction understandable.
- SHOULD: Make shared concepts point to canonical homes.
- MAY: Visualize nav dependencies in a future architecture diagram.
