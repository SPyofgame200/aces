# Task 05 - CP4CPP Thesis Extraction

This artifact extracts the internal thesis that the final ten headers must
protect.

## Planning

Question: what does CP4CPP claim to be, and what must its README headers keep
visible?

Inputs:

- Task 01 through Task 04 artifacts
- `README.md`
- `context/ai.md`
- `context/ai_readme.md`
- `context/trash.md`
- Current nav names: `cpp`, `doc`, `edu`, `fun`, `gen`, `sim`, `tag`, `yps`

Extraction method:

- Keep repeated claims.
- Separate thesis from slogans.
- Convert abstract goals into section responsibilities.
- Keep the user's professional tone constraints.

## Research

Stable thesis statements from local context:

- CP4CPP is a long-term educational infrastructure for competitive programming
  in C++.
- CP4CPP exists to preserve, teach, connect, and reuse knowledge.
- CP4CPP treats scattered CP knowledge as a structural problem.
- CP4CPP is not only a wiki, course, toolbox, or template pile.
- CP4CPP accepts maintenance burden because useful knowledge otherwise decays.
- CP4CPP must support learners, writers, mentors, contributors, maintainers,
  and future tool builders.
- CP4CPP should keep failure as design evidence.

Eight-nav role map:

| Nav | Role |
| --- | --- |
| `cpp` | Contest C++ reference, idioms, STL, versions, pitfalls. |
| `doc` | Stable algorithm references, proofs, patterns, reusable explanations. |
| `edu` | Ordered lessons, prerequisites, exercises, guided study. |
| `fun` | Tricks, tips, templates, compact contest recall. |
| `gen` | Testcase generation, validators, checkers, adversarial cases. |
| `sim` | Simulations, interactive math, state transitions, visual learning. |
| `tag` | Taxonomy, metadata, relations, analytics, guidance. |
| `yps` | Personal study system, review loops, memory, planning. |

Design principles:

- MICRO: Minimal, Interactive, Consistent, Readable, Optimizable.
- Controlled reuse: one concept may have several forms when each form has a
  distinct job.
- Sustainable imperfection: revision is normal work, not proof of failure.
- Negative-profit: the project measures value through durable usefulness, not
  through direct profit.

## Analyze

Header duties from the thesis:

| Thesis Need | Header Duty |
| --- | --- |
| Define the project plainly. | Introduction |
| Explain why scattered knowledge is not acceptable. | Insight |
| State what the project protects and refuses. | Intent |
| Name risks that can destroy the system. | Issues |
| Explain practical value for each reader group. | Impact |
| Turn the thesis into navs, workflow, and standards. | Implementation |
| Explain how users and contributors move through the system. | Interaction |
| Keep navs connected instead of fragmented. | Integration |
| Protect name, tone, attribution, and public stance. | Identity |
| Record what shaped the project and what it learned. | Influence |

Core contradiction to manage:

- CP4CPP wants breadth, but breadth can become clutter.
- CP4CPP wants preservation, but preservation can become hoarding.
- CP4CPP wants reuse, but reuse can become blind copying.
- CP4CPP wants community work, but community work can become inconsistent.
- CP4CPP wants identity, but identity can become branding without substance.

The final ten headers should make these contradictions visible enough to manage.

## Refine

Thesis sentence for later drafts:

CP4CPP is a long-term educational infrastructure for competitive programming in
C++ that preserves, teaches, connects, and reuses knowledge through clear nav
roles, controlled reuse, and sustainable maintenance.

Rejected thesis phrasings:

- CP4CPP is the ultimate CP platform.
- CP4CPP is a complete replacement for existing CP resources.
- CP4CPP is only a documentation site.
- CP4CPP is only a personal project archive.
- CP4CPP is an open-ended collection of everything useful.

Result for Task 06:

- Build a header-to-need matrix using this extracted thesis and the reader
  needs from Task 03.

