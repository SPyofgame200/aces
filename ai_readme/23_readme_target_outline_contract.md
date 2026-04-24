# Iteration 23 - README Target Outline Contract

## Planning

Goal: define the final README outline contract before drafting prose.

Input files:

- `ai_readme/21_selection_T10_final_top10.md`
- `ai_readme/22_readme_current_structure_audit.md`
- `context/ai_readme.md`
- `README.md`

Output boundary:

- This file defines the target structure.
- This file does not edit `README.md`.
- This file does not draft every final paragraph.

Non-goals:

- Do not expand the README into one hundred `I` headers.
- Do not preserve old section numbers when they conflict with the selected spine.
- Do not include every nav lineage entry in the root README.

Success criteria:

- Each final section has a clear job.
- Each final section has exact subheaders.
- Every current README source block has a destination.
- The next draft artifacts can write prose without choosing structure again.

## Research

The final top-level headers are already selected:

```text
Ø. TL;DR
I. INTRODUCTION
II. INSIGHT
III. INTENT
IV. ISSUES
V. IMPACT
VI. IMPLEMENTATION
VII. INTERACTION
VIII. INTEGRATION
IX. IDENTITY
X. INFLUENCE
```

The current README needs these corrections:

- Replace `Foundatons` with `Foundations`.
- Remove the old public sequence `I. General`, `II. Objectives`, and `III. Ideas`.
- Resolve duplicate `I.1` meanings.
- Merge duplicate table-of-contents blocks.
- Move aliases into Identity.
- Move long nav lineage into Influence or deeper docs.
- Keep the eight-nav system visible under Implementation.

The final README should satisfy these reader needs:

- A first-time reader can understand what CP4CPP is.
- A learner can understand why it has many navs.
- A writer can understand where content belongs.
- A maintainer can understand standards and boundaries.
- A forker can understand responsibility and attribution expectations.
- A future contributor can understand which details belong outside the root README.

## Analyze

Final target outline:

```text
Project CP4CPP - Competitive Programming For C++ Programmers

Ø. TL;DR
  Ø.0: Table of Contents
  Ø.1: Project Summary
  Ø.2: Public Stance
  Ø.3: Reading Guide

I. INTRODUCTION
  I.1: Abstract
  I.2: Background
  I.3: Challenges
  I.4: Downsides
  I.5: Expectations
  I.6: Foundations

II. INSIGHT
  II.1: Fragmented Knowledge
  II.2: Weak Continuity
  II.3: Learner Waste
  II.4: Writer Waste

III. INTENT
  III.1: Preservation
  III.2: Education
  III.3: Reuse
  III.4: Responsibility

IV. ISSUES
  IV.1: Content Decay
  IV.2: Boundary Drift
  IV.3: Maintenance Debt
  IV.4: Quality Risk
  IV.5: Attribution Risk

V. IMPACT
  V.1: Learners
  V.2: Writers
  V.3: Maintainers
  V.4: Community

VI. IMPLEMENTATION
  VI.1: Navigation Roles
  VI.2: Content Standards
  VI.3: Workflow
  VI.4: Tooling Boundaries

VII. INTERACTION
  VII.1: Learner Flow
  VII.2: Writer Flow
  VII.3: Maintainer Flow
  VII.4: Tool Flow

VIII. INTEGRATION
  VIII.1: Canonical Homes
  VIII.2: Controlled Reuse
  VIII.3: Cross-Links
  VIII.4: Shared Taxonomy

IX. IDENTITY
  IX.1: Name
  IX.2: Aliases
  IX.3: Tone
  IX.4: Negative-Profit
  IX.5: Forking And Attribution

X. INFLUENCE
  X.1: External Influences
  X.2: Internal Predecessors
  X.3: Failure Lessons
  X.4: References
  X.5: Future Memory
```

Section contract:

| Section | MUST contain | SHOULD prefer | MAY allow | Avoid |
| --- | --- | --- | --- | --- |
| `Ø. TL;DR` | Short definition, purpose, stance, reading path | Direct bullets | One compact table of contents | Long history |
| `I. INTRODUCTION` | Definition, background, challenges, expectations, foundations | Four major statements per subsection where useful | Compact bullets | Feature dump |
| `II. INSIGHT` | Fragmentation and waste thesis | Evidence-based claims | CP ecosystem references | Attacking existing resources |
| `III. INTENT` | What CP4CPP protects and refuses | Practical stewardship language | Policy links later | Legal overclaims |
| `IV. ISSUES` | Internal and external risks | Honest limits | Maintenance examples | Negative manifesto |
| `V. IMPACT` | Value by audience | Non-commercial success measures | Later metrics | Marketing claims |
| `VI. IMPLEMENTATION` | Eight-nav roles and standards | Role clarity | Short workflow notes | Config dump |
| `VII. INTERACTION` | How people and tools use the system | Reader journeys | Future UI ideas after filtering | UI wishlist |
| `VIII. INTEGRATION` | How navs connect | Canonical homes and cross-links | Controlled duplication examples | Blurred boundaries |
| `IX. IDENTITY` | Name, aliases, tone, attribution, negative-profit | Responsible forkability | Brand notes | Hostile wording |
| `X. INFLUENCE` | Sources, predecessors, failures, references | Compact source memory | Links to deeper ledgers | Name-dropping |

Subheader decisions:

- Keep `I.1` through `I.6` from the introduction draft because the structure is already mature.
- Use `VI. IMPLEMENTATION` as the home for `cpp`, `doc`, `edu`, `fun`, `gen`, `sim`, `tag`, and `yps`.
- Use `VIII. INTEGRATION` to explain why those navs are connected but not interchangeable.
- Use `IX. IDENTITY` for aliases and negative-profit public posture.
- Use `X. INFLUENCE` for old projects and references.

## Refine

Drafting order:

1. `Ø. TL;DR` and `I. INTRODUCTION`
2. `II. INSIGHT`, `III. INTENT`, `IV. ISSUES`, `V. IMPACT`, and `IX. IDENTITY`
3. `VI. IMPLEMENTATION`, `VII. INTERACTION`, `VIII. INTEGRATION`, and `X. INFLUENCE`

Final outline rules:

- The README should use one top-level spine only.
- The detailed table of contents should match this contract exactly.
- Old nav history should be source evidence, not repeated prose.
- Requirement words MUST, SHOULD, and MAY should stay meaningful.
- Public prose should use direct claims that can be traced to local context or source notes.

Next iteration should draft `Ø. TL;DR` and `I. INTRODUCTION` from this contract.
