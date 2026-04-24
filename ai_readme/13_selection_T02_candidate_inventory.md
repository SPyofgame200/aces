# Task 02 - Candidate Inventory And Semantic Deduplication

This artifact consumes Task 01 and turns the 100 `I` headers into a candidate
inventory.

## Planning

Question: which of the 100 candidate headers are true README-level sections,
which are subtopics, and which are only research vocabulary?

Inputs:

- `ai_readme/12_selection_T01_corpus_map.md`
- `ai_readme/01_batch_core_spine.md` through
  `ai_readme/10_batch_future_growth.md`

Method:

- Group candidates by semantic job, not alphabetical order.
- Preserve candidates that clarify CP4CPP, even if they lose top-level status.
- Reject candidates that require a section to become defensive, abstract, or
  legal-heavy too early in the README.
- Carry strong rejected candidates into later docs instead of discarding them.

## Research

Candidate groups:

| Group | Candidate Examples | Best Use |
| --- | --- | --- |
| Public spine | Introduction, Insight, Intent, Issues, Impact, Implementation, Interaction, Integration, Identity, Influence | README top level |
| System architecture | Infrastructure, Information, Inventory, Indexing, Interfaces, Interoperability, Invariants, Integrity, Isolation, Interdependence | Architecture docs, contributor docs |
| Learning design | Instruction, Intuition, Iteration, Imitation, Inquiry, Illustration, Internalization, Interpretation, Investigation, Improvement | `edu` and pedagogy docs |
| Failure and quality | Imperfection, Instability, Incompleteness, Inaccuracy, Inconsistency, Inflation, Inattention, Inspection, Intervention, Improvement | Maintenance, review, quality policy |
| Workflow and delivery | Installation, Initialization, Importing, Ingestion, Input, Iteration, Instrumentation, Inspection, Issueflow, Iterative Release | Contributor guide, tool docs |
| Governance and community | Inclusion, Invitation, Involvement, Initiative, Incentives, Investment, Impartiality, Independence, Intentionality, Imposition | Community docs, governance notes |
| Knowledge forms | Idea, Item, Instance, Illustration, Implementation, Idiom, Insight, Invariant, Intuition, Index | Content model docs |
| Stewardship and license | Imprint, Identification, Incorporation, Infringement, Impersonation, Indemnity, Immunity, Irresponsibility, Interdiction, Irreducibility | License, attribution, brand policy |
| Taxonomy and measurement | Inputs, Items, Incidence, Intersection, Isomorphism, Intervalization, Indexability, Inspectability, Interlinking, Interpretability | `tag`, analytics, metadata docs |
| Future growth | Ignition, Immersion, Intensification, Internationalization, Internet, Influx, Inertia, Infinity, Indelibility, Inversion | Roadmap and future research |

Semantic duplicates:

- Introduction and Identity overlap on "what CP4CPP is", but Introduction
  defines the project while Identity protects name, tone, and public posture.
- Insight and Influence overlap on origin evidence, but Insight explains the
  core observation while Influence records lineage.
- Intent and Intentionality overlap, but Intent is public and directional while
  Intentionality is a contributor behavior.
- Issues, Imperfection, Instability, Incompleteness, Inaccuracy, and
  Inconsistency all describe failure. Issues is the only broad README header.
- Implementation appears in both core spine and knowledge forms. It stays
  top-level because it must connect purpose to structure.
- Integration, Interoperability, Interdependence, and Interlinking all describe
  connection. Integration is the public umbrella.

## Analyze

Top-level candidates:

| Header | Decision | Reason |
| --- | --- | --- |
| Introduction | Keep | Necessary opening definition. |
| Insight | Keep | Explains the project observation before rules and navs. |
| Intent | Keep | States direction, refusals, and serious tradeoffs. |
| Issues | Keep | Makes problems and project risks explicit. |
| Impact | Keep | Defines value without commercial metrics. |
| Implementation | Keep | Makes the system buildable and navigable. |
| Interaction | Keep | Explains learner, writer, maintainer, and tool flows. |
| Integration | Keep | Directly answers fragmentation. |
| Identity | Keep | Protects naming, tone, attribution, and public posture. |
| Influence | Keep | Records lineage and external learning. |

High-value secondary candidates:

- Infrastructure: belongs inside Implementation or technical docs.
- Information: belongs in content model docs.
- Indexing: belongs in `tag` and MkDocs search/navigation docs.
- Interoperability: belongs in architecture docs.
- Invariants: belongs in contributor standards.
- Integrity: belongs in quality and attribution policy.
- Instruction: belongs in `edu`.
- Intuition: belongs in `edu` and explanation pages.
- Inspection: belongs in review policy.
- Internationalization: belongs in future language policy.
- Interpretability: belongs in `tag`, analytics, and learning feedback.

Rejected as top-level README headers:

- Indemnity, Immunity, Interdiction: too legal-heavy for the public spine.
- Infinity, Inversion, Ignition: too abstract or poetic for the README spine.
- Infringement and Impersonation: important but better under license and
  identity policy.
- Inconsistency and Inaccuracy: useful quality risks, but covered by Issues and
  future review standards.
- Input and Items: too generic outside a technical content-model page.

## Refine

Deduplicated public spine:

1. Introduction
2. Insight
3. Intent
4. Issues
5. Impact
6. Implementation
7. Interaction
8. Integration
9. Identity
10. Influence

Inventory rule for later work:

- A candidate earns README-level status only if it changes what a first-time
  reader understands about CP4CPP as a whole.
- A candidate earns contributor-doc status if it changes how maintainers accept,
  review, connect, or revise work.
- A candidate earns nav-doc status if it clarifies one nav role.
- A candidate earns glossary status if it is useful vocabulary but not a
  section promise.

Result for Task 03:

- The final ten are still the leading candidates, but they must now be tested
  against real reader needs before becoming final.

