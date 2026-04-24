# CP4CPP I-Header Selection Task Program

This file improves the user's prompt, then self-applies it by creating ten
accumulated tasks. The goal is to find the best ten `I` headers for CP4CPP with
strong reasoning, not to decorate the README with clever words.

## Improved Prompt

Design a ten-task research and reasoning program for selecting the best ten
README-level section headers for CP4CPP from the existing set of 100 candidate
headers that begin with `I`.

The program must not edit `README.md`. It must use:

- `context/ai_readme.md` as the main planning record
- `ai_readme/00_research_sources.md` as the research-source anchor
- `ai_readme/01_batch_core_spine.md` through
  `ai_readme/10_batch_future_growth.md` as the candidate pool
- future fragment files under `ai_readme/` for intermediate outputs

Each task must have four required phases:

1. Planning phase: define the exact question, scope, inputs, output file,
   assumptions, and rejection rules.
2. Research phase: gather evidence from local CP4CPP context and external
   sources where useful.
3. Analyze phase: compare evidence against CP4CPP's needs, score or rank
   candidates, and record tradeoffs.
4. Refine phase: correct weak reasoning, remove generic claims, verify
   source-backed statements, and produce a clean output for the next task.

The ten tasks must be cumulative. Each task must consume the artifacts produced
before it and make the next task more precise. The final task must produce a
ranked list of the best ten `I` headers, with reasoning for each header, a
rejected-candidate summary, and a README-placement recommendation.

The selection must consider:

- CP4CPP's real purpose: preserving, teaching, connecting, and reusing
  competitive-programming knowledge in C++
- the eight-nav system: `cpp`, `doc`, `edu`, `fun`, `gen`, `sim`, `tag`, `yps`
- the negative-profit and anti-extraction stance
- failure as design evidence
- writer and learner effort
- maintainability and long-term reuse
- README usefulness for first-time readers
- contributor usefulness for serious participants
- heading clarity and accessibility
- MUST/SHOULD/MAY discipline

Use expensive reasoning where it helps: matrix scoring, pairwise comparison,
counterargument passes, contradiction checks, and final narrative testing. Do
not spend depth on filler, decorative phrasing, or invented certainty.

## Research Constraints

These are the research constraints that should guide every task:

- GitHub README guidance says a README should explain what the project does, why
  it is useful, how users get started, where users get help, and who maintains
  or contributes. It also says longer documentation is better outside the
  README.
- Diataxis says documentation should be organized around user needs: tutorial,
  how-to, reference, and explanation. This supports CP4CPP's nav-boundary
  reasoning.
- RFC 2119 says MUST, SHOULD, and MAY are requirement levels and should be used
  carefully, especially where behavior affects interoperability or harm.
- W3C accessibility guidance says headings and labels should describe topic or
  purpose, helping readers understand organization and find information.
- CP4CPP's internal context says the project is a negative-profit educational
  system built from failures, not a commercial product or unrelated bundle of
  navs.

## Global Scoring Rubric

Each candidate header should eventually receive a score out of 100.

| Criterion | Points | Question |
| --- | ---: | --- |
| README clarity | 12 | Does the header tell a first-time reader what section purpose follows? |
| CP4CPP specificity | 12 | Does it fit CP4CPP's actual project thesis rather than any generic project? |
| Structural necessity | 12 | Would the README lose important logic if this header disappeared? |
| Nav-system support | 10 | Does it help explain the eight-nav system as one system? |
| Learner value | 8 | Does it clarify how learners benefit or move through the system? |
| Writer/contributor value | 8 | Does it clarify contribution, reuse, standards, or maintenance? |
| Negative-profit honesty | 8 | Does it help express cost, non-commercial purpose, or anti-extraction burden? |
| Failure-awareness | 6 | Does it preserve failure as design evidence? |
| Requirement-language fit | 6 | Can it use MUST/SHOULD/MAY meaningfully without forced rules? |
| Non-overlap | 6 | Is it distinct from other top candidates? |
| Public tone | 6 | Does it sound serious, not hostile, gimmicky, or over-abstract? |
| Future extensibility | 6 | Can it link to deeper docs without becoming bloated? |

Thresholds:

- `85-100`: strong README-level candidate
- `75-84`: possible README-level candidate if the narrative needs it
- `60-74`: better for contributor docs, architecture docs, or subpages
- `0-59`: research-only, glossary-only, or rejected

## Accumulated Artifact Chain

Each task should create one file:

1. `ai_readme/12_selection_T01_corpus_map.md`
2. `ai_readme/13_selection_T02_candidate_inventory.md`
3. `ai_readme/14_selection_T03_reader_need_research.md`
4. `ai_readme/15_selection_T04_cp_ecosystem_research.md`
5. `ai_readme/16_selection_T05_cp4cpp_thesis_extraction.md`
6. `ai_readme/17_selection_T06_header_need_matrix.md`
7. `ai_readme/18_selection_T07_stewardship_filter.md`
8. `ai_readme/19_selection_T08_scoring_elimination.md`
9. `ai_readme/20_selection_T09_narrative_architecture.md`
10. `ai_readme/21_selection_T10_final_top10.md`

Do not skip artifact files. The value of this program is accumulation: every
task should leave evidence that later tasks can inspect.

## Task 01 - Corpus Map And Evidence Boundary

Purpose: Build the evidence map before judging any header.

Output file: `ai_readme/12_selection_T01_corpus_map.md`

Inputs:

- `README.md`
- `context/ai.md`
- `context/ai_readme.md`
- `context/ai_introduction.md`
- `ai_readme/00_research_sources.md`
- all 100-header batch files

### Planning Phase

- Define the question: "What evidence is allowed to influence the final ten
  headers?"
- Decide which files are source evidence, draft evidence, research evidence, or
  generated candidate evidence.
- Define exclusion rules for stale, contradictory, or unsupported claims.
- Define how to mark source-backed findings versus inferred recommendations.
- Decide how to handle the previous accidental `README.md` edit: read it as
  current context, but do not treat it as the only source of truth.

### Research Phase

- Read the local files listed above.
- Extract repeated CP4CPP ideas: fragmentation, eight navs, negative-profit,
  failure, reuse, writer burden, learner confusion, anti-extraction, and
  long-term maintenance.
- Extract external research anchors from `00_research_sources.md`.
- Note which claims would require more research before becoming public README
  statements.

### Analyze Phase

- Group evidence into categories: project thesis, audience, nav structure,
  contribution, stewardship, failure, implementation, and influence.
- Identify conflicts between current README structure and context planning.
- Identify which evidence categories must be represented by the final top ten.
- Write a "minimum viable README logic" list.

### Refine Phase

- Remove duplicate evidence.
- Mark every high-risk claim as either source-backed, local-context-backed, or
  inference.
- Produce a clean evidence boundary for Task 02.
- Add a "do not use" list for claims that sound attractive but lack support.

## Task 02 - Candidate Inventory And Semantic Deduplication

Purpose: Turn the 100 headers into a clean candidate inventory.

Output file: `ai_readme/13_selection_T02_candidate_inventory.md`

Inputs:

- Task 01 artifact
- `ai_readme/01_batch_core_spine.md` through
  `ai_readme/10_batch_future_growth.md`

### Planning Phase

- Define the question: "What does each candidate header actually mean in this
  project?"
- Create a candidate table schema: word, batch, one-line meaning, likely doc
  home, overlap group, initial risk, and initial promise.
- Define semantic duplicate rules.
- Define public-tone rejection rules for words that are too legalistic,
  abstract, hostile, or obscure for README-level headings.

### Research Phase

- Parse all 100 candidate entries.
- Capture each candidate's Major, Minor, What, Why, How, MUST, SHOULD, and MAY.
- Group candidates by semantic family: thesis, architecture, learning,
  quality, workflow, community, knowledge, legal/stewardship, taxonomy, future.
- Compare candidates against the evidence categories from Task 01.

### Analyze Phase

- Identify candidates that are near-duplicates.
- Identify candidates that are strong but probably belong outside README.
- Identify candidates that would confuse first-time readers despite being useful
  internally.
- Produce a first-pass shortlist of 25-35 candidates.

### Refine Phase

- For each rejected candidate, write a short reason: too narrow, too internal,
  too legal, too abstract, duplicate, or not CP4CPP-specific enough.
- Merge duplicate meanings into the strongest word.
- Produce the candidate inventory and shortlist for Task 03.

## Task 03 - Reader Need Research

Purpose: Judge headers against what README readers need first.

Output file: `ai_readme/14_selection_T03_reader_need_research.md`

Inputs:

- Task 01 artifact
- Task 02 artifact
- GitHub README research
- W3C heading-purpose research

### Planning Phase

- Define reader groups: first-time learner, CP writer, contributor, maintainer,
  skeptical forker, project reviewer, and future self.
- Define the question: "Which headers help these readers orient quickly?"
- Define the difference between README-level information and deeper docs.
- Define how heading clarity will be judged.

### Research Phase

- Revisit GitHub README guidance about usefulness, getting started, help, and
  maintainers.
- Revisit W3C guidance that headings should describe topic or purpose.
- Review CP4CPP context for the first questions a reader will ask:
  "What is this?", "Why exist?", "Why so many navs?", "Can I reuse it?", "What
  does negative-profit mean?", "How do I join?", "What failed before?"

### Analyze Phase

- Make a reader-question matrix.
- Map the 25-35 shortlisted candidates to reader questions.
- Penalize candidates that require explanation before they help.
- Identify the headers that answer the most important early-reader questions.

### Refine Phase

- Rewrite weak candidate rationales in plain language.
- Remove candidates whose value only appears after deep internal knowledge.
- Produce a reader-ranked shortlist of 18-25 candidates for Task 04.

## Task 04 - Competitive Programming Ecosystem Research

Purpose: Compare candidate headers against the CP documentation ecosystem.

Output file: `ai_readme/15_selection_T04_cp_ecosystem_research.md`

Inputs:

- Task 03 artifact
- CP-Algorithms
- USACO Guide
- KACTL
- AtCoder Library docs or other official CP-library references

### Planning Phase

- Define the question: "Which headers distinguish CP4CPP from existing CP
  resources without making false superiority claims?"
- Define comparison dimensions: reference, guided learning, templates,
  problems, tooling, taxonomy, maintenance, and community.
- Define what counts as an external influence versus a gap CP4CPP addresses.

### Research Phase

- Review representative CP resources for structure and purpose.
- Extract patterns: reference-heavy docs, roadmap learning, compact template
  libraries, official library docs, and problemset-driven learning.
- Record what CP4CPP should learn from each.
- Record what CP4CPP should avoid claiming.

### Analyze Phase

- Map shortlisted headers to ecosystem gaps.
- Identify which headers explain CP4CPP's difference best:
  one-system nav design, failure memory, negative-profit stewardship, and writer
  reuse.
- Penalize headers that sound generic in the ecosystem.
- Keep headers that explain why CP4CPP is not only another CP wiki.

### Refine Phase

- Replace comparative claims with careful language.
- Mark sources used for each external observation.
- Produce an ecosystem-adjusted shortlist of 16-22 candidates for Task 05.

## Task 05 - CP4CPP Thesis Extraction

Purpose: Extract the irreducible CP4CPP story before scoring headers.

Output file: `ai_readme/16_selection_T05_cp4cpp_thesis_extraction.md`

Inputs:

- Task 01 through Task 04 artifacts
- `context/ai.md`
- `context/ai_readme.md`
- `context/ai_introduction.md`

### Planning Phase

- Define the question: "What must the final ten headers collectively say?"
- Define the minimum CP4CPP story in ten or fewer logical moves.
- Define the difference between top-level README thesis and subpage detail.
- Define hard constraints from the user: negative-profit, no commercial purpose,
  anti-extraction, suffering/cost, failure history, and future failure.

### Research Phase

- Re-read CP4CPP local context for recurring phrases and project decisions.
- Extract the eight-nav reason: one format cannot carry all educational jobs.
- Extract the writer/learner dual audience.
- Extract the failure lineage and negative-profit stance.

### Analyze Phase

- Write three candidate thesis arcs:
  1. problem-first arc
  2. system-first arc
  3. stewardship-first arc
- Test each arc against reader questions from Task 03.
- Test each arc against ecosystem distinctions from Task 04.
- Decide which arc best supports CP4CPP's public README.

### Refine Phase

- Produce a final "ten moves" thesis outline.
- Mark required header slots: opening, problem, purpose, risks, value,
  mechanism, usage, connection, identity, lineage.
- Carry the required slots into Task 06.

## Task 06 - Header-To-Need Matrix

Purpose: Match candidate headers to the thesis slots and reader needs.

Output file: `ai_readme/17_selection_T06_header_need_matrix.md`

Inputs:

- Task 02 candidate inventory
- Task 03 reader need research
- Task 04 ecosystem research
- Task 05 thesis extraction

### Planning Phase

- Define the question: "Which candidate best names each required README slot?"
- Define matrix axes:
  - thesis slot
  - reader need
  - ecosystem distinction
  - CP4CPP evidence
  - tone risk
  - overlap risk
- Define the rule that one header cannot be selected only because it sounds
  elegant.

### Research Phase

- Pull candidate definitions from the batch files.
- Pull reader-question priorities from Task 03.
- Pull CP ecosystem comparisons from Task 04.
- Pull required thesis slots from Task 05.

### Analyze Phase

- Fill the matrix for all remaining candidates.
- Identify best candidate per slot and runner-up candidates.
- Identify slots with weak candidate names.
- Identify candidates that cover multiple slots too broadly.

### Refine Phase

- Reduce each slot to 2-3 serious candidates.
- Write tradeoff notes for each slot.
- Produce a provisional top 12-15 for Task 07.

## Task 07 - Stewardship And Negative-Profit Filter

Purpose: Ensure the final list can carry CP4CPP's cost, non-commercial purpose,
and anti-extraction stance.

Output file: `ai_readme/18_selection_T07_stewardship_filter.md`

Inputs:

- Task 05 thesis extraction
- Task 06 header matrix
- license and stewardship research from `00_research_sources.md`

### Planning Phase

- Define the question: "Does the header set explain responsibility without
  sounding hostile or legally confused?"
- Define stewardship requirements:
  - no hidden business model
  - forkability with attribution and burden
  - maintenance cost
  - failure history
  - community expectations
- Define legal caution rules: README culture language is not a license.

### Research Phase

- Review license-related research anchors.
- Review CP4CPP negative-profit notes in local context.
- Review candidate headers from Task 06 that can carry stewardship:
  Intent, Identity, Influence, Investment, Integrity, Irreducibility,
  Independence, Invitation, Irresponsibility, Interdiction.

### Analyze Phase

- Test whether the provisional header set has a clear place for:
  - negative-profit explanation
  - anti-extraction wording
  - contributor burden
  - failure lineage
  - attribution
- Penalize sets that hide the hardest project truth in footnotes.
- Penalize sets that make the README sound like a legal threat.

### Refine Phase

- Decide whether stewardship belongs in one top-level header or distributed
  across several.
- Write recommended wording boundaries for the final chosen stewardship headers.
- Produce a stewardship-safe top 12 for Task 08.

## Task 08 - Scoring, Pairwise Elimination, And Counterargument

Purpose: Score candidates rigorously and reduce the list toward ten.

Output file: `ai_readme/19_selection_T08_scoring_elimination.md`

Inputs:

- Task 01 through Task 07 artifacts
- Global scoring rubric in this file

### Planning Phase

- Define scoring rules and tie-breakers.
- Define pairwise comparison rules:
  - compare headers serving the same slot
  - compare public clarity
  - compare CP4CPP specificity
  - compare overlap
  - compare ability to carry MUST/SHOULD/MAY
- Define counterargument rules: every likely winner gets one serious objection.

### Research Phase

- Re-open original candidate definitions for all top 12.
- Re-open reader, ecosystem, thesis, and stewardship artifacts.
- Gather exact evidence used for each candidate's score.

### Analyze Phase

- Score each top-12 candidate out of 100.
- Run pairwise eliminations within overlapping groups.
- Write "why this beats the runner-up" notes.
- Write "why this might still be wrong" counterarguments.
- Decide whether any eliminated candidate should become a subsection instead of
  a top-level header.

### Refine Phase

- Recheck scores for consistency.
- Remove inflated scores caused by liking a word rather than needing a section.
- Produce a provisional top ten plus two alternates for Task 09.

## Task 09 - Narrative Architecture Test

Purpose: Test whether the selected ten headers form a coherent README story.

Output file: `ai_readme/20_selection_T09_narrative_architecture.md`

Inputs:

- Task 08 provisional top ten plus alternates
- Task 05 ten-move thesis outline
- current CP4CPP outline

### Planning Phase

- Define the question: "Can a reader move through these ten headers and
  understand CP4CPP without external explanation?"
- Define tests:
  - first-screen clarity
  - problem-to-purpose flow
  - system-to-interaction flow
  - stewardship visibility
  - influence/failure closure
  - no duplicate section purpose
- Define failure cases for a bad header sequence.

### Research Phase

- Compare the provisional top ten to GitHub README expectations.
- Compare the flow to Diataxis user-need separation.
- Compare heading wording to W3C heading-purpose guidance.
- Re-read the current outline:
  Introduction, Insight, Intent, Issues, Impact, Implementation, Interaction,
  Integration, Identity, Influence.

### Analyze Phase

- Try at least three orderings:
  1. current outline order
  2. reader-question order
  3. stewardship-forward order
- For each ordering, write what the reader learns at each step.
- Identify where the narrative jumps, repeats, or hides important burdens.
- Decide whether any alternate header improves the flow.

### Refine Phase

- Produce the recommended final ordering.
- Write one sentence explaining the job of each selected header.
- Write one sentence explaining why each alternate was not selected.
- Carry the final candidate list into Task 10.

## Task 10 - Final Top Ten Recommendation And README Placement Plan

Purpose: Produce the final best ten headers with reasoning and placement.

Output file: `ai_readme/21_selection_T10_final_top10.md`

Inputs:

- All previous task artifacts
- current `context/ai_readme.md`
- current `README.md` only as placement context, not as an edit target

### Planning Phase

- Define the final deliverable:
  - ranked top ten
  - recommended README order
  - one-paragraph reasoning per header
  - MUST/SHOULD/MAY role per header
  - rejected-candidate summary
  - next-step patch plan if the user later asks to edit README
- Define acceptance criteria for final output.
- Define the difference between "ranked by strength" and "ordered by README
  narrative."

### Research Phase

- Re-read all artifacts from Task 01 through Task 09.
- Re-check source links and research claims.
- Re-check local CP4CPP evidence for every selected header.

### Analyze Phase

- Produce final ranking by score.
- Produce final README order.
- Explain any mismatch between score rank and README order.
- For each header, explain:
  - what it covers
  - why CP4CPP needs it
  - what it must not become
  - how it connects to the next header
- Summarize rejected strong candidates and where they belong instead.

### Refine Phase

- Remove vague praise and generic project language.
- Make every selected header defendable against at least one serious objection.
- Verify that the final ten collectively cover:
  - project definition
  - fragmented knowledge
  - intent and values
  - problems and downsides
  - value and impact
  - implementation and navs
  - user/contributor interaction
  - integration across navs
  - identity and negative-profit
  - influences and failure history
- Produce a final recommendation that can later be converted into a README patch
  only if explicitly requested.

## Expected Final Shape

The final answer is likely to keep the existing ten-header spine unless the
task artifacts prove a better replacement:

```text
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

The program is still useful even if the final answer keeps this sequence,
because the reasoning will become much stronger. It will show why each section
exists, what it must contain, what it should avoid, and which rejected headers
belong in deeper docs instead.

## Future Execution Prompt

Use this prompt when executing the program:

```text
Execute Task NN from ai_readme/11_header_selection_task_program.md.
Do not edit README.md.
Read all inputs listed for the task.
Create the task output file exactly where specified.
Use the four phases: Planning, Research, Analyze, Refine.
Make the artifact detailed enough for the next task to consume.
When finished, summarize the main result and the next task.
```

## 2026-04-19 Execution Upgrade Prompt

Use this stronger prompt when the goal is not just to describe the ten-task
program, but to spend serious effort applying it.

```text
Execute the full ten-task CP4CPP I-header selection program.

Do not edit README.md.
Do not replace the existing candidate batches.
Create every missing artifact from Task 01 through Task 10.
Each artifact must have four named phases: Planning, Research, Analyze, Refine.
Each artifact must consume the useful findings of earlier artifacts.
Each artifact must make the next artifact narrower, better sourced, and easier
to verify.

Research more than the local files. Use official or primary sources for:
- README and contribution expectations
- documentation architecture
- heading accessibility
- requirement-language meaning
- license and anti-extraction boundaries
- competitive-programming reference projects
- competitive-programming course projects
- compact template-library projects
- community wiki projects
- problemset and practice-platform projects

For each task, record:
- exact purpose
- input files
- external source anchors used
- evidence accepted
- evidence rejected
- reasoning method
- result for the next task
- verification checklist

Use multiple reasoning passes:
- corpus boundary pass
- semantic deduplication pass
- reader-need pass
- ecosystem comparison pass
- CP4CPP thesis pass
- header-to-need matrix pass
- stewardship and legal-language pass
- scoring and pairwise elimination pass
- narrative-order pass
- final recommendation pass

Do not reward clever words. Reward section headers that protect the README from
confusion, protect contributors from unclear work, and protect learners from
fragmented knowledge.

Final output:
- keep or replace the current ten-header public spine
- explain every selected header
- explain why serious alternatives lost
- state where rejected strong candidates should live instead
- provide the exact artifact list created
- verify banned wording, unsupported claims, and source links
```

Applied output files:

- `ai_readme/12_selection_T01_corpus_map.md`
- `ai_readme/13_selection_T02_candidate_inventory.md`
- `ai_readme/14_selection_T03_reader_need_research.md`
- `ai_readme/15_selection_T04_cp_ecosystem_research.md`
- `ai_readme/16_selection_T05_cp4cpp_thesis_extraction.md`
- `ai_readme/17_selection_T06_header_need_matrix.md`
- `ai_readme/18_selection_T07_stewardship_filter.md`
- `ai_readme/19_selection_T08_scoring_elimination.md`
- `ai_readme/20_selection_T09_narrative_architecture.md`
- `ai_readme/21_selection_T10_final_top10.md`
