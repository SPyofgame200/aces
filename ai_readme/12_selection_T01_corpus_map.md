# Task 01 - Corpus Map And Evidence Boundary

This artifact executes Task 01 from `ai_readme/11_header_selection_task_program.md`.
It defines what evidence can influence the final ten `I` headers.

## Planning

Question: what evidence is allowed to decide the README-level headers for
CP4CPP?

Scope:

- Local project evidence: `README.md`, `context/ai.md`, `context/ai_readme.md`,
  `context/trash.md`, and the existing `ai_readme` batch files.
- Candidate evidence: `ai_readme/01_batch_core_spine.md` through
  `ai_readme/10_batch_future_growth.md`.
- Research evidence: official docs and primary project pages that explain
  README expectations, documentation structure, accessibility, requirement
  language, licensing, and competitive-programming resource patterns.
- Excluded evidence: unsupported claims that CP4CPP is first, best, largest, or
  guaranteed to succeed.

Evidence labels:

- `[source]`: backed by an external primary source.
- `[local]`: backed by current CP4CPP files.
- `[inference]`: reasoned from the project direction, but not a source claim.
- `[reject]`: attractive wording or claim that should not shape README headers.

Rejection rules:

- Reject headers that sound clever but do not create a necessary README section.
- Reject headers that duplicate another selected header without adding a reader
  need.
- Reject claims that need legal certainty unless they are backed by license
  files or official license guidance.
- Reject broad ecosystem claims unless they are framed as comparison, not proof.

## Research

Local source map:

- `README.md`: current public outline already uses the ten-header spine:
  Introduction, Insight, Intent, Issues, Impact, Implementation, Interaction,
  Integration, Identity, Influence.
- `context/ai.md`: records CP4CPP as a long-term educational infrastructure for
  preserving, teaching, connecting, and reusing competitive-programming
  knowledge.
- `context/ai_readme.md`: records the user rule that README planning should be
  written into context files and `ai_readme` artifacts instead of changing
  `README.md` directly.
- `context/trash.md`: keeps older attempts and shows repeated themes:
  fragmented knowledge, unclear nav roles, maintenance burden, and sustainable
  imperfection.
- `ai_readme/00_research_sources.md`: contains the first source-anchor set.
- `ai_readme/01_batch_core_spine.md`: contains the current strongest ten
  header candidates.
- `ai_readme/02_batch_system_shape.md` through
  `ai_readme/10_batch_future_growth.md`: contain ninety secondary candidates
  for deeper docs, contributor policy, taxonomy, measurement, and future
  expansion.

External source anchors:

- GitHub README guidance:
  https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes
- GitHub contribution guidelines:
  https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/setting-guidelines-for-repository-contributors
- Diataxis:
  https://diataxis.fr/
- W3C WCAG headings and labels:
  https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html
- RFC 2119:
  https://www.rfc-editor.org/rfc/rfc2119
- RFC 8174:
  https://www.rfc-editor.org/rfc/rfc8174
- GitHub license guidance:
  https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/adding-a-license-to-a-repository
- Open Source Definition:
  https://opensource.org/osd
- Creative Commons BY-NC-SA 4.0:
  https://creativecommons.org/licenses/by-nc-sa/4.0/
- GNU AGPLv3:
  https://www.gnu.org/licenses/agpl-3.0.en.html
- Open Source Guides legal page:
  https://opensource.guide/legal/
- cp-algorithms:
  https://cp-algorithms.com/
- USACO Guide:
  https://usaco.guide/
- KACTL:
  https://github.com/kth-competitive-programming/kactl
- OI Wiki:
  https://oi-wiki.org/
- VNOI Wiki:
  https://wiki.vnoi.info/
- CSES Problem Set:
  https://cses.fi/problemset/
- Codeforces EDU:
  https://codeforces.com/edu/courses

Repeated CP4CPP evidence:

- `[local]` CP4CPP is not just a wiki, course, or toolbox. It is intended as
  connected infrastructure.
- `[local]` The eight-nav system matters because each nav handles a different
  educational or maintenance role: `cpp`, `doc`, `edu`, `fun`, `gen`, `sim`,
  `tag`, and `yps`.
- `[local]` Negative-profit is not a slogan. It names the maintenance burden
  of preserving knowledge when profit is not the main return.
- `[local]` Failure is part of the project memory. Failed branches should leave
  usable structure, not just abandoned leftovers.
- `[local]` Anti-extraction language must be serious, not hostile.
- `[inference]` The README needs enough structure to make the project legible
  without becoming the full project manual.

## Analyze

Evidence categories that must survive into the final ten:

| Category | Why It Matters | Header Pressure |
| --- | --- | --- |
| Project definition | A reader must know what CP4CPP is before seeing nav details. | Introduction |
| Core observation | The project needs a reason grounded in real CP knowledge failure. | Insight |
| Direction and refusal | Contributors need to know what the project will and will not become. | Intent |
| Risks and problems | Honest issues justify standards and maintenance rules. | Issues |
| Practical value | A negative-profit project still needs a success definition. | Impact |
| Buildable structure | The nav model and workflow must be explainable. | Implementation |
| Reader and contributor flows | Static content becomes useful through paths and feedback. | Interaction |
| Cross-nav connection | Fragmentation is the problem, so connection must be explicit. | Integration |
| Public posture | Name, tone, attribution, and anti-extraction need one home. | Identity |
| Lineage and sources | CP4CPP should show what shaped it and what it learned from. | Influence |

Conflicts found:

- The README already has the desired ten-header top spine, but the later
  sections still mix old nav headings with draft content.
- The current project language is strong, but needs clearer separation between
  public README claims, internal design notes, and future contributor policy.
- Some candidate headers are useful concepts, but too narrow or too legalistic
  for top-level public README sections.

Minimum viable README logic:

1. Define CP4CPP.
2. Explain the failure it answers.
3. State intent and boundaries.
4. Admit problems and project risks.
5. Define success by learner, writer, maintainer, and community value.
6. Explain implementation through the eight-nav system.
7. Explain user and contributor interaction.
8. Explain how navs remain connected.
9. Protect identity, attribution, and tone.
10. Record influences, sources, and inherited lessons.

## Refine

Accepted evidence:

- `[source]` README and contribution guidance can shape what belongs in the
  root README.
- `[source]` Diataxis can shape the reason CP4CPP separates roles across navs.
- `[source]` W3C heading guidance can shape the demand that headers describe
  topic or purpose.
- `[source]` RFC 2119 and RFC 8174 can shape MUST/SHOULD/MAY usage.
- `[source]` License sources can shape careful wording around anti-extraction.
- `[source]` CP resources can serve as comparisons, not as proof that CP4CPP is
  better.
- `[local]` CP4CPP's repeated internal thesis is stable enough to guide the
  final header selection.

Do not use:

- CP4CPP is the first complete CP system.
- CP4CPP will replace existing platforms.
- CP4CPP can preserve all useful knowledge.
- CP4CPP is open source if the content license forbids commercial use without
  explaining the distinction.
- Negative-profit as emotional pressure on contributors.
- Fancy alliteration as evidence.

Result for Task 02:

- The strongest candidate set begins with the existing ten-header spine.
- Secondary candidates should be sorted by role: architecture, learning,
  governance, stewardship, taxonomy, and future expansion.
- The next task should deduplicate the 100 candidates without losing why the
  secondary words matter.

