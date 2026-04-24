# Task 03 - Reader Need Research

This artifact tests the candidate spine against README readers.

## Planning

Question: what must different readers learn from the top-level README before
they can use or judge CP4CPP correctly?

Inputs:

- Task 01 evidence boundary
- Task 02 candidate inventory
- GitHub README and contribution guidance
- Diataxis
- W3C heading guidance

Reader roles:

- First-time learner
- Strong CP student
- Writer
- Maintainer
- Contributor
- Skeptical reader
- License and attribution reader
- Future tool builder

## Research

Source-backed needs:

- GitHub README guidance supports a README that explains what the project does,
  why it is useful, how to begin, where to get help, and who maintains or
  contributes.
- GitHub contribution guidance supports clear expectations that save maintainer
  time and improve submissions.
- Diataxis supports separating user needs instead of forcing tutorial,
  reference, explanation, and how-to content into one shape.
- W3C heading guidance supports headers that describe topic or purpose.

CP4CPP reader needs:

| Reader | Needs From README | Header Support |
| --- | --- | --- |
| First-time learner | What this is, why it exists, where to start. | Introduction, Insight, Implementation |
| Strong CP student | Why this is not just another list of algorithms. | Insight, Integration, Impact |
| Writer | Where each kind of explanation belongs. | Implementation, Integration |
| Maintainer | What standards and risks matter. | Issues, Intent, Identity |
| Contributor | What the project accepts, rejects, and protects. | Intent, Interaction, Identity |
| Skeptical reader | Why the project is honest about failure and cost. | Issues, Impact, Influence |
| License reader | How reuse, attribution, and extraction are framed. | Identity, Influence |
| Tool builder | How docs, tags, generators, simulators, and workflows connect. | Implementation, Interaction, Integration |

## Analyze

Reader need coverage:

| Header | Main Reader Need | Risk If Missing |
| --- | --- | --- |
| Introduction | Orientation | The project looks like a pile of acronyms. |
| Insight | Rationale | The project looks arbitrary or redundant. |
| Intent | Direction | Contributors cannot predict tradeoffs. |
| Issues | Honesty | Standards look controlling instead of necessary. |
| Impact | Value | The project has no inspectable success definition. |
| Implementation | Structure | The vision sounds unbuildable. |
| Interaction | Flow | Users cannot see how to move through the system. |
| Integration | Coherence | Navs become isolated subprojects. |
| Identity | Public boundary | Attribution, tone, and anti-extraction drift. |
| Influence | Lineage | The project looks disconnected from prior work. |

Reader-order pressure:

1. A reader needs definition before philosophy.
2. A reader needs insight before intent, because rules without reasons feel
   arbitrary.
3. A reader needs issues before impact, because impact answers real problems.
4. A reader needs implementation before interaction, because flows require
   parts to exist.
5. A reader needs integration after interaction, because integration explains
   how flows cross boundaries.
6. A reader needs identity before influence, because attribution and lineage
   depend on a stable project identity.

## Refine

Rejected reader traps:

- Starting with Implementation: too technical before the project reason is
  known.
- Starting with Impact: sounds promotional without the problem and method.
- Replacing Issues with Imperfection: too broad and philosophical for readers
  looking for concrete risks.
- Replacing Influence with Inspiration: too soft for attribution and lineage.
- Replacing Identity with Imprint: too narrow and brand-focused.

Task 03 result:

- The ten-header spine covers all major README reader roles.
- The order should remain definition, observation, direction, problems, value,
  structure, flows, connection, identity, lineage.
- Task 04 must compare CP4CPP against real CP resource types to confirm that
  the headers are not only internally pleasing.

