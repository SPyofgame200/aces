# Task 08 - Scoring, Pairwise Elimination, And Counterargument

This artifact scores candidate headers and records why strong alternatives lose.

## Planning

Question: after reader, ecosystem, thesis, matrix, and stewardship checks, what
are the ten strongest README-level headers?

Inputs:

- Task 01 through Task 07 artifacts
- Global scoring rubric in `ai_readme/11_header_selection_task_program.md`
- 100 candidate headers

Method:

- Score top contenders out of 100.
- Compare near-duplicates in pairs.
- Record counterarguments and answers.
- Assign rejected strong candidates to better homes.

## Research

Primary top-ten score table:

| Header | Score | Decision |
| --- | ---: | --- |
| Integration | 95 | Keep |
| Intent | 94 | Keep |
| Insight | 93 | Keep |
| Identity | 92 | Keep |
| Implementation | 91 | Keep |
| Introduction | 90 | Keep |
| Issues | 89 | Keep |
| Interaction | 88 | Keep |
| Impact | 87 | Keep |
| Influence | 86 | Keep |

Score note:

- Score rank is not README order. Introduction should still appear first even
  if Integration scores higher as a structural concept.

Strong alternative score table:

| Header | Score | Better Home |
| --- | ---: | --- |
| Integrity | 84 | Contributor standards, attribution policy |
| Infrastructure | 83 | Implementation subpage |
| Interoperability | 82 | Architecture docs |
| Invariants | 81 | Contributor rules |
| Instruction | 80 | `edu` docs |
| Indexing | 79 | `tag` docs, search docs |
| Inspectability | 78 | Review and quality docs |
| Internationalization | 76 | Future language policy |
| Interpretability | 75 | `tag` and analytics docs |
| Information | 74 | Content model docs |

Rejected or narrow candidates:

| Header | Reason |
| --- | --- |
| Indemnity | Legal-heavy and not a top README reader need. |
| Immunity | Ambiguous and defensive. |
| Interdiction | Too prohibitive for public project posture. |
| Infinity | Too abstract. |
| Ignition | Sounds like launch copy rather than structure. |
| Input | Too generic. |
| Items | Too generic. |
| Inversion | Too clever and not necessary. |

## Analyze

Pairwise eliminations:

- Integration beats Interoperability because CP4CPP needs educational and
  structural connection, not only technical compatibility.
- Identity beats Imprint because identity includes name, tone, attribution,
  public posture, and anti-extraction stance.
- Issues beats Imperfection because issues can name concrete problems,
  consequences, and responses.
- Intent beats Intentionality because intent is a public project direction,
  while intentionality is a contributor habit.
- Implementation beats Infrastructure because implementation covers navs,
  workflow, standards, and tools, while infrastructure is only the technical
  substrate.
- Influence beats Inspiration because influence can include sources, failures,
  and rejected patterns, not only positive admiration.
- Impact beats Incentives because impact can define value without suggesting
  personal reward is the main frame.
- Interaction beats Interfaces because interaction includes humans, tools,
  review loops, and learning paths.

Counterarguments:

- "The top ten are already in README, so this adds nothing."
  Answer: the artifacts provide defensible reasons, reject alternatives, and
  define what each section must contain.
- "Infrastructure sounds more concrete than Intent."
  Answer: infrastructure is concrete, but public direction must come before
  technical substrate in a README.
- "Integrity should be top-level because quality matters."
  Answer: quality matters, but it is better enforced through Intent, Issues,
  Identity, and contributor standards.
- "Internationalization matters for Vietnamese and English publishing."
  Answer: it matters later, but it is a future policy, not a core project
  definition header.

## Refine

Final score decision:

- Keep the current ten-header spine.
- Use score rank for confidence, not public order.
- Promote Integrity, Infrastructure, Interoperability, Invariants, Instruction,
  Indexing, Inspectability, Internationalization, Interpretability, and
  Information into future subdocs rather than README top-level sections.

Result for Task 09:

- Test the final order as a narrative, not as a score table.

