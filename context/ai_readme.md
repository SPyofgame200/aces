# CP4CPP Introduction Prompt And Draft

## 2026-04-19 - I-Header Research And Expansion Plan

Working rule from the user:

- Do not write future README planning directly into `README.md`.
- Write README planning and generated drafts into `${ROOT}/context/ai_readme.md`.
- Put research fragments and batch expansion files into `${ROOT}/ai_readme/`.

This section applies that rule. The detailed expansion files are in:

- `ai_readme/00_research_sources.md`
- `ai_readme/01_batch_core_spine.md`
- `ai_readme/02_batch_system_shape.md`
- `ai_readme/03_batch_learning_design.md`
- `ai_readme/04_batch_failure_quality.md`
- `ai_readme/05_batch_workflow_delivery.md`
- `ai_readme/06_batch_governance_community.md`
- `ai_readme/07_batch_knowledge_forms.md`
- `ai_readme/08_batch_stewardship_license.md`
- `ai_readme/09_batch_taxonomy_measurement.md`
- `ai_readme/10_batch_future_growth.md`
- `ai_readme/11_header_selection_task_program.md`

### Improved Prompt

Research and design the next README outline for CP4CPP without editing
`README.md`.

Use the current project outline as the base:

```text
CP4CPP
  0. TL;DR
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

Generate 100 candidate section headers that begin with the letter `I`. Organize
them into 10 batches of 10 words. For every candidate, explain:

- the major purpose of the header
- the minor details it should include
- what the section is about
- why the section matters to CP4CPP
- how the section should be written or implemented
- what the section MUST enforce
- what the section SHOULD prefer
- what the section MAY allow

Use external research only as structure guidance, not as generic filler. Prefer
sources that help with README expectations, documentation architecture,
requirement-language meaning, licensing constraints, contribution standards, and
competitive-programming documentation patterns. Separate source-backed findings
from inferred recommendations.

The final output should not be a raw list of fancy words. It should be a usable
planning system for deciding which sections deserve to become real README
headers, contributor-guide headers, documentation headers, or archived research
fragments.

### Research Anchors Used

The research notes are summarized in `ai_readme/00_research_sources.md`.

The main conclusions are:

- A README should explain what the project does, why it is useful, how to start,
  where to get help, and who maintains or contributes.
- Documentation should not force every user need into one format. CP4CPP's navs
  are justified when each nav serves a different user need.
- MUST, SHOULD, and MAY should be used as requirement levels, not decorative
  emphasis.
- Anti-extraction language should be backed by license choices and contributor
  policy, not only emotional README wording.
- Existing CP resources show useful patterns for references, guided learning,
  and compact template libraries, but CP4CPP should explain its own integrated
  role rather than copying one model.

### Ten Batches Of Ten I-Headers

Batch 01 - Core README Spine:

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

Batch 02 - System Shape:

11. Infrastructure
12. Information
13. Inventory
14. Indexing
15. Interfaces
16. Interoperability
17. Invariants
18. Integrity
19. Isolation
20. Interdependence

Batch 03 - Learning Design:

21. Instruction
22. Intuition
23. Illustration
24. Interpretation
25. Instances
26. Induction
27. Inference
28. Internalization
29. Iteration
30. Improvement

Batch 04 - Failure And Quality:

31. Inspection
32. Investigation
33. Incidents
34. Infractions
35. Impediments
36. Inefficiency
37. Inconsistency
38. Instability
39. Incompleteness
40. Irreversibility

Batch 05 - Workflow And Delivery:

41. Ingestion
42. Importation
43. Installation
44. Initialization
45. Invocation
46. Instrumentation
47. Indicators
48. Intervals
49. Interleaving
50. Interruptions

Batch 06 - Governance And Community:

51. Inclusion
52. Invitation
53. Involvement
54. Initiative
55. Incentives
56. Investment
57. Impartiality
58. Independence
59. Intentionality
60. Imposition

Batch 07 - Knowledge Forms:

61. Ideas
62. Ideation
63. Invention
64. Innovation
65. Imitation
66. Improvisation
67. Incubation
68. Inheritance
69. Intellectualization
70. Institutionalization

Batch 08 - Stewardship And License Pressure:

71. Imprint
72. Identification
73. Incorporation
74. Infringement
75. Impersonation
76. Indemnity
77. Immunity
78. Irresponsibility
79. Interdiction
80. Irreducibility

Batch 09 - Taxonomy And Measurement:

81. Inputs
82. Items
83. Incidence
84. Intersection
85. Isomorphism
86. Intervalization
87. Indexability
88. Inspectability
89. Interlinking
90. Interpretability

Batch 10 - Future Growth:

91. Ignition
92. Immersion
93. Intensification
94. Internationalization
95. Internet
96. Influx
97. Inertia
98. Infinity
99. Indelibility
100. Inversion

### Recommended Immediate README Headers

Do not create all 100 headers in `README.md`. That would make the README
unreadable. Treat the 100 as a controlled vocabulary.

The strongest README-level sequence remains:

```text
0. TL;DR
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

The best supporting headers for future non-README docs are:

- Contributor guide: Inclusion, Invitation, Involvement, Initiative, Incentives,
  Investment, Impartiality, Intentionality, Infractions, Irresponsibility.
- Architecture docs: Infrastructure, Inventory, Indexing, Interfaces,
  Interoperability, Invariants, Integrity, Isolation, Interdependence.
- Learning docs: Instruction, Intuition, Illustration, Interpretation,
  Instances, Induction, Inference, Internalization, Iteration, Improvement.
- Quality docs: Inspection, Investigation, Incidents, Impediments,
  Inefficiency, Inconsistency, Instability, Incompleteness, Irreversibility.
- License and stewardship docs: Imprint, Identification, Incorporation,
  Infringement, Impersonation, Immunity, Interdiction, Irreducibility.
- Taxonomy docs: Inputs, Items, Incidence, Intersection, Isomorphism,
  Indexability, Inspectability, Interlinking, Interpretability.

### Long Step-By-Step Execution Plan

1. Freeze direct README writing unless the user explicitly asks for a README
   patch.

   - Reason: The user wants README planning routed through context files first.
   - Output: Future drafts go into `context/ai_readme.md` or fragment files.
   - MUST: Do not silently patch `README.md`.
   - SHOULD: Mention which context file was updated.
   - MAY: Provide a clean paste-ready section later when requested.

2. Use `context/ai_readme.md` as the main control document.

   - Reason: It already contains README planning and introduction drafting.
   - Output: New prompt improvements, outline decisions, and section plans land
     here.
   - MUST: Keep this file readable as a working design document.
   - SHOULD: Put large repeated expansions into fragment files.
   - MAY: Add an index section for every generated fragment.

3. Use `ai_readme/` as the research-fragment folder.

   - Reason: The user asked for fragments there, and this prevents the main
     context file from becoming too large.
   - Output: One research-source file and ten batch files.
   - MUST: Keep fragments named clearly enough to find later.
   - SHOULD: Make every fragment useful without reading all other fragments.
   - MAY: Add future batch files for non-I headers if requested.

4. Keep the original ten top-level headers as the public README spine.

   - Reason: The existing outline is already coherent and memorable.
   - Output: The 100-word list becomes a planning vocabulary, not a 100-section
     README.
   - MUST: Avoid turning the README into a dictionary of I-words.
   - SHOULD: Promote only headers that solve real reader needs.
   - MAY: Use extra I-headers in later docs, contributor guides, or internal
     planning pages.

5. Define every candidate header by function, not wordplay.

   - Reason: A clever header is useless if it does not govern content.
   - Output: Every candidate has Major, Minor, What, Why, How, MUST, SHOULD, and
     MAY.
   - MUST: Tie each header to CP4CPP's real problems.
   - SHOULD: Mention learner, writer, maintainer, or community impact.
   - MAY: Reject a candidate later if it does not earn a section.

6. Use research as constraint, not decoration.

   - Reason: External sources should improve decisions, not pad the document.
   - Output: Research notes summarize only what affects README structure,
     docs architecture, contribution standards, and licensing pressure.
   - MUST: Avoid copying long source text.
   - SHOULD: Preserve links to primary sources.
   - MAY: Add source-specific notes for CP docs or license decisions later.

7. Separate project culture from legal enforcement.

   - Reason: README language can explain values, but license files define legal
     permissions.
   - Output: Anti-extraction language should point toward license and policy
     choices.
   - MUST: Avoid claiming non-commercial restrictions if the license does not
     enforce them.
   - SHOULD: Use "forking with responsibility" and "extraction without
     responsibility" as the main tone.
   - MAY: Draft separate `LICENSE`, content-license, and brand-policy notes
     later.

8. Make negative-profit concrete.

   - Reason: "Negative-profit" can sound like emotion unless the burdens are
     named.
   - Output: Future sections should mention time, hosting, review, cleanup,
     failed prototypes, attribution, and community expectations.
   - MUST: State that there is no hidden commercial promise.
   - SHOULD: Explain the cost without romanticizing burnout.
   - MAY: Include a maintenance-burden table later.

9. Preserve failure as design evidence.

   - Reason: CP4CPP is built from failed, stalled, and unfinished projects.
   - Output: Future influence and incident sections should record what survived
     from failure.
   - MUST: Keep useful lessons from old attempts.
   - SHOULD: Separate inherited value from inherited debt.
   - MAY: Maintain a failure ledger outside the README.

10. Turn the 100 headers into a decision map.

    - Reason: The list is too large for public structure but useful for future
      drafting.
    - Output: Headers become candidates for README, contributor docs,
      architecture docs, taxonomy docs, and research notes.
    - MUST: Promote headers only when they solve a real content need.
    - SHOULD: Keep the top-level README compact.
    - MAY: Create specialized docs from specific batches.

11. Use the core ten sections to write the next README draft.

    - Reason: The root README should stay navigable.
    - Output: Each section can later be drafted with a short major statement and
      practical bullets.
    - MUST: Keep CP4CPP as one system, not eight unrelated products.
    - SHOULD: Cross-link to deeper docs instead of embedding everything.
    - MAY: Include a generated table of contents after the structure stabilizes.

12. Review the current README before applying any future patch.

    - Reason: The README currently contains old and new material together.
    - Output: A structure audit should identify duplicate or misplaced sections.
    - MUST: Avoid broad rewrites without confirming scope.
    - SHOULD: Move mature planning from context files only after review.
    - MAY: Create `context/readme_structure_audit.md` as the next safe step.

### Best Next Action

The next safest task is now to execute Task 01 from
`ai_readme/11_header_selection_task_program.md`.

Use this prompt:

```text
Execute Task 01 from ai_readme/11_header_selection_task_program.md.
Do not edit README.md.
Create ai_readme/12_selection_T01_corpus_map.md.
Use the four phases: Planning, Research, Analyze, Refine.
Make the artifact detailed enough for Task 02 to consume.
```

The older one-shot audit task is still valid, but the ten-task program is
better because it accumulates evidence before choosing the final ten headers:

```text
Read README.md, context/ai_readme.md, and all files under ai_readme/.
Do not edit README.md.
Write context/readme_structure_audit.md that decides which of the 100 I-headers
belong in the root README, which belong in contributor docs, which belong in
architecture docs, and which should stay as research-only vocabulary.
```

This file improves the requested prompt, then applies it to the old
conversation context.

## Improved Prompt

Analyze the old CP4CPP conversation context and write a stronger project
introduction using the fixed outline below:

```text
I. INTRODUCTION
  I.1: Abstract
  I.2: Background
  I.3: Challenges
  I.4: Downsides
  I.5: Expectations
  I.6: Foundations
```

Use the old conversations as design evidence, especially the repeated points
about fragmented competitive-programming knowledge, writer and learner waste,
the eight-nav structure, failed earlier projects, negative-profit maintenance,
and the belief that perfection means less removable weight rather than endless
addition.

Each header must contain exactly four major sentences. Each major sentence must
be followed by bullets that explain the concrete context, reasoning, and
practical decision behind it. The writing must be professional, direct, and
usable in a serious GitHub README or project document. It must avoid generic
filler, sales language, decorative transitions, and vague claims. Every claim
should have a clear reason from the project context.

Use `Foundations` as the corrected spelling for section I.6.

## Writing Decisions

- Keep the ABCDEF outline because it fits the README structure already chosen.
- Use four major statements per section to make each part complete but bounded.
- Keep bullets specific, so every sentence explains a real project decision.
- Explain CP4CPP as one system, not as a list of unrelated navs.
- Keep the tone serious and practical, with visible cost and maintenance burden.
- Preserve the project motive: knowledge should not keep dying in weak forms.
- Explain both sides of the system: learners and writers.
- Treat failure as design evidence, not as shame or decoration.
- Put standards and nav boundaries in `Foundations`, not only in later docs.

## Self-Applied Introduction


CP4CPP is a long-term educational system for competitive programming in C++.
It exists because useful CP knowledge is scattered across notes, editorials, code snippets, old discussions, failed drafts, and half-finished tools that are easy to lose and hard to revisit.

CP4CPP turns those fragments into one connected learning system.
It helps writers spend effort where structure, reuse, and clarity matter most, while helping learners study with less confusion.
Its navigations are not separate products, but coordinated roles inside one larger educational purpose.
Forking is allowed, but extraction without responsibility is not the spirit of the project.
Anyone who reuses CP4CPP should carry the attribution, context, maintenance burden, and community expectations that come with it.
The project exists for the community, from the community, with the community, and by the community.

CP4CPP is built from earlier failed, stalled, and unfinished projects.
It treats failure as design evidence, not wasted effort.
It has failed before, it will fail again in new ways, and each serious failure should make the system clearer, stronger, and more reusable.

### I.1: Abstract

CP4CPP is a long-term educational infrastructure for competitive programming in C++, built to preserve, teach, connect, and reuse knowledge.
- It treats competitive-programming knowledge as something worth keeping after one contest or season
- It serves learners, writers, mentors, contributors, and maintainers who need durable clarity
- It is not only a wiki, course, toolbox, notebook, or solved-problem archive
- It turns hard-won knowledge into material that remains teachable and reusable later
- It gives scattered ideas a stronger home than old posts, screenshots, and links

CP4CPP exists because useful CP knowledge often survives in forms that are correct but still weak.
- Correct explanations can still be buried, disconnected, or impossible to revisit
- Good tricks can still become folklore when no shared structure preserves them
- Strong templates can still fail learners when their limits are not explained
- Valuable practice can still lose meaning when no review path records progress
- A project can still grow large while becoming harder to trust and maintain

CP4CPP makes a practical promise: preserve useful knowledge, shape it for learning, and keep it connected over time.
- Preserved material should become readable reference, not only an old saved note
- Good explanations should become reusable assets, not one-time answers to one problem
- Learners should find clearer paths instead of stitching unrelated resources alone
- Writers should reuse strong work instead of rewriting the same idea repeatedly
- One concept should support lookup, teaching, practice, review, and personal study

CP4CPP takes a long-term stance because short-lived convenience cannot carry this kind of project.
- The project expects revision, cleanup, replacement, and failed branches over time
- It is built for students returning after contests, breaks, mistakes, and new goals
- It accepts maintenance cost as part of protecting knowledge from being wasted
- It values continuity, clarity, integrity, and usefulness more than quick expansion
- Its real beginning is the refusal to let good CP knowledge decay again

### I.2: Background

Competitive programming already has a large amount of useful material, but much of it lives in scattered and fragile places.
- Editorials often explain one task well but do not preserve the wider technique
- Blogs, chats, paste links, screenshots, and old repositories can disappear or rot
- Team notebooks and private notes often contain value that never becomes reusable
- Many resources survive as fragments, not as one dependable learning structure
- The issue is not empty space, but weak continuity between existing pieces

Common CP resources usually solve one part of learning while leaving other parts disconnected.
- A wiki can preserve facts but does not automatically create learning order
- A course can guide order but depends on stable references behind it
- A trick list helps contest recall but cannot replace explanation and proof
- A simulator can show motion but cannot carry the whole reference burden
- A progress tracker can measure activity without explaining what changed

This background creates real waste for learners because effort is spent finding structure instead of building understanding.
- Learners may find one strong explanation but not the next useful step
- They may solve a problem without naming the observation or abstraction gained
- They may copy a template without knowing its assumptions, variants, or failure cases
- They may revisit a topic later and find no clean review trail prepared
- Their growth can be real while still poorly recorded and weakly reinforced

This background also creates real waste for writers because useful work has no stable place to grow.
- Writers repeat explanations when old material is hard to reuse or link
- Strong notes stay private because no public structure can hold them properly
- Pages become overloaded when reference, lesson, trick, and review are mixed
- Maintenance becomes expensive when boundaries were unclear from the beginning
- Good work dies when the host project loses energy, ownership, or structure

### I.3: Challenges

The first challenge is structural: one format cannot carry every educational job without becoming vague or heavy.
- Reference, lessons, tricks, generators, simulations, taxonomy, and review need different shapes
- A mixed page can weaken each role when it tries to serve every need
- A broad system becomes confusing when roles and boundaries are not explicit
- Content growth adds cost unless the structure explains where each piece belongs
- CP4CPP must keep many functions coordinated without turning them into one pile

The second challenge is educational: learners need order, relation, practice, and return paths at different times.
- First exposure needs simpler language, examples, and a clear starting point
- Deeper study needs proof, variants, constraints, and comparison with related ideas
- Practice needs feedback about what skill was trained, not only accepted code
- Review needs compact recall without losing the original concept behind it
- Personal growth needs a way to revisit weak paths and missing connections

The third challenge is authoring: writers need freedom to create without making the project harder to maintain.
- A writer needs a clear home for reference, lesson, trick, tool, or review content
- Reuse must be allowed when the same concept has different learning purposes
- Duplication must be rejected when it hides confusion or avoids better linking
- Examples should teach assumptions and decisions, not only prove that code runs
- Contributor rules must protect clarity before the project becomes too large

The fourth challenge is survival: older projects show that good ideas can fail when structure cannot carry them.
- Failed projects often had useful parts, but weak long-term organization
- Dead tools prove a need, even when their first implementation did not last
- Large archives can become harder to use when navigation and maintenance drift
- Perfection by endless addition usually creates weight faster than strength
- CP4CPP must expect future failure and design so useful parts can survive

### I.4: Downsides

CP4CPP has real cost because strong structure takes more work than quick posting.
- Curated reference pages require review, examples, version notes, and clear scope
- Guided lessons require order, prerequisites, exercises, and careful progression
- Taxonomy and analytics require consistent naming, tagging, and interpretation rules
- Simulations and tools require maintenance beyond the first working prototype
- Community-facing infrastructure requires patience with slow, repeated cleanup

The nav structure can become a weakness if boundaries are not kept clear.
- `doc` and `edu` can blur when reference pages start teaching full paths
- `fun` can become noise if every small idea is accepted without context
- `tag` can become a tag cloud if guidance and relation are missing
- `sim` can become decoration if it does not explain state or transition clearly
- `yps` can become too personal if shared value is not defined

The project can become too heavy if ambition grows faster than standards.
- More sections do not automatically mean better learning
- More content can become dead weight when reuse and linking are weak
- More tools can create maintenance debt when ownership is unclear
- More acronyms can confuse readers if plain meaning is not protected
- More public promises can damage trust when the project cannot support them

These downsides are acceptable only if the project stays honest about limits and maintenance.
- CP4CPP cannot cover every topic, tool, and learning path at once
- It cannot promise one perfect route for every learner
- It cannot preserve every useful resource ever seen by the community
- It cannot prevent every future branch from failing or being replaced
- It can only keep building a structure where revision is expected and useful

### I.5: Expectations

Learners should gain clearer growth because the system connects lookup, learning, practice, and review.
- They should find C++ support when language details block algorithm expression
- They should find stable references when they need proof, variants, or implementation
- They should follow guided paths when order matters more than fast lookup
- They should use tricks and templates with context instead of blind copying
- They should return later and still find a path back into the idea

Writers should gain better reuse because each kind of work has a proper home.
- Canonical explanations can live in `doc` without carrying full lesson order
- Guided teaching can live in `edu` without becoming the only source of truth
- Compact contest knowledge can live in `fun` without weakening reference pages
- Testcase thinking can live in `gen` with validators, checkers, and edge cases
- Personal review systems can live in `yps` without replacing shared knowledge

Maintainers should gain a system that can grow without becoming unreadable.
- Each nav should have one clear role that can be explained quickly
- Each accepted page should justify its scope, audience, and maintenance value
- Shared standards should keep naming, tags, hierarchy, and examples aligned
- Cross-links should connect related forms without hiding content boundaries
- Old pages should be revisable without breaking the purpose of the whole system

The community should gain shared infrastructure whose value is measured by usefulness rather than profit.
- CP4CPP exists for the community, from the community, with the community, and by the community
- Negative-profit means the project accepts maintenance burden instead of pretending it is free
- Forkability should include responsibility for quality, continuity, and user expectations
- Contributions should improve clarity, not only add surface area
- The expected return is durable knowledge, better reuse, and less wasted effort

### I.6: Foundations

The first foundation is role clarity: every nav must solve one real problem and keep a clear boundary.
- `cpp` handles contest C++ syntax, STL, idioms, versions, use cases, and pitfalls
- `doc` handles stable algorithm references, proofs, patterns, and reusable explanations
- `edu` handles ordered lessons, prerequisites, exercises, and guided progression
- `fun` handles tricks, quick recall, compact templates, and memorable small patterns
- `gen`, `sim`, `tag`, and `yps` handle testing, movement, structure, and review

The second foundation is MICRO: Minimal, Interactive, Consistent, Readable, and Optimizable.
- Minimal means each part needs clear value, scope, and reason
- Interactive means useful action or feedback should improve understanding
- Consistent means names, tags, hierarchy, formats, and rules must align
- Readable means normal learners should understand without expert-only language
- Optimizable means the system can improve without breaking its own structure

The third foundation is controlled reuse: one concept may appear in many forms, but each form needs a different job.
- A concept may need reference in `doc` and guided order in `edu`
- The same concept may need quick recall in `fun` and structure in `tag`
- It may need state replay in `sim` or testcase pressure in `gen`
- It may need personal review in `yps` after the public explanation is clear
- Reuse is good when it clarifies purpose and bad when it hides confusion

The fourth foundation is sustainable imperfection: the project must improve through revision instead of chasing false completeness.
- Perfection is not when nothing remains to add
- Perfection is closer to when little can be removed without harming purpose
- Failed attempts should leave behind better structure, not only broken leftovers
- Future cleanup should be treated as normal work, not proof that the project failed
- CP4CPP should remain a living system that can change without losing its reason

## 2026-04-19 - Ten-Task Header Selection Self-Application

The stronger execution prompt now lives in
`ai_readme/11_header_selection_task_program.md`. It requires ten accumulated
tasks, each with Planning, Research, Analyze, and Refine phases. It also requires
more source anchors, more ways to analyze, and a final decision that can defend
the best ten `I` headers for CP4CPP instead of only listing good-sounding words.

The self-applied artifacts are:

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

The final decision keeps the current public README spine:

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

Reasoning summary:

- `INTRODUCTION` defines CP4CPP before any acronym or nav detail.
- `INSIGHT` explains the knowledge-fragmentation problem.
- `INTENT` states what the project protects and refuses.
- `ISSUES` keeps risks visible before the system grows.
- `IMPACT` defines value without using profit as the main metric.
- `IMPLEMENTATION` explains navs, standards, and workflow.
- `INTERACTION` explains learner, writer, maintainer, and tool flows.
- `INTEGRATION` keeps separate navs from becoming isolated projects.
- `IDENTITY` protects naming, tone, attribution, and anti-extraction posture.
- `INFLUENCE` records sources, failed attempts, and inherited lessons.

The extra ninety `I` candidates are still useful, but mostly as subdoc
vocabulary. Strong examples include `Infrastructure`, `Integrity`,
`Interoperability`, `Invariants`, `Instruction`, `Indexing`,
`Inspectability`, `Internationalization`, and `Interpretability`.

## 2026-04-20 - README Rewrite Package Iterations 22-26

The next README work keeps `README.md` unchanged and continues the context-first
workflow. The goal is to turn the final ten-header decision into a practical
future rewrite package.

New artifacts:

- `ai_readme/22_readme_current_structure_audit.md`
- `ai_readme/23_readme_target_outline_contract.md`
- `ai_readme/24_readme_intro_and_tldr_draft.md`
- `ai_readme/25_readme_problem_value_identity_drafts.md`
- `ai_readme/26_readme_system_flow_influence_drafts.md`

Artifact roles:

- Iteration 22 audits the current README and classifies every major block as
  keep, rewrite, move, merge, or remove later.
- Iteration 23 defines the target outline contract using `Ø` plus
  `I` through `X`.
- Iteration 24 drafts `Ø. TL;DR` and `I. INTRODUCTION`.
- Iteration 25 drafts `II. INSIGHT`, `III. INTENT`, `IV. ISSUES`,
  `V. IMPACT`, and `IX. IDENTITY`.
- Iteration 26 drafts `VI. IMPLEMENTATION`, `VII. INTERACTION`,
  `VIII. INTEGRATION`, and `X. INFLUENCE`.

Current decision:

- The future README should keep the selected public spine:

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

- The old `I. General`, `II. Objectives`, and `III. Ideas` blocks should be
  treated as source material, not final section names.
- The typo `Foundatons` should become `Foundations` in the future README patch.
- Aliases should move to `IX. IDENTITY`.
- Detailed old project history should move to `X. INFLUENCE` or deeper context
  files.

Next safe action:

```text
Use ai_readme/22 through ai_readme/26 as the source package for a future README
rewrite. Do not edit README.md unless explicitly requested.
```

## 2026-04-20 - Iteration 27 Full README Candidate

Created artifact:

- `ai_readme/27_readme_full_rewrite_candidate.md`

Purpose:

- Assemble the future README rewrite into one complete candidate.
- Keep `README.md` unchanged.
- Use iterations 22 through 26 as source material.
- Preserve the selected `Ø` plus `I` through `X` spine.

Current status:

- The full candidate is ready for review.
- It is still a planning artifact, not the public README.
- It removes the old `I. General`, `II. Objectives`, and `III. Ideas` public
  structure from the future candidate.
- It keeps aliases under `IX. IDENTITY`.
- It keeps old project history under `X. INFLUENCE`.

Next safe action:

```text
Review ai_readme/27_readme_full_rewrite_candidate.md against README.md and
create ai_readme/28_readme_patch_checklist.md. Do not edit README.md unless
explicitly requested.
```
