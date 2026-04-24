# Iteration 26 - README System, Flow, Integration, And Influence Drafts

## Planning

Goal: draft future README sections `VI`, `VII`, `VIII`, and `X` without editing `README.md`.

Input files:

- `README.md`
- `context/ai_readme.md`
- `ai_readme/21_selection_T10_final_top10.md`
- `ai_readme/22_readme_current_structure_audit.md`
- `ai_readme/23_readme_target_outline_contract.md`
- `ai_readme/24_readme_intro_and_tldr_draft.md`
- `ai_readme/25_readme_problem_value_identity_drafts.md`

Output boundary:

- This file drafts system shape, user flow, integration logic, and source memory.
- This file keeps public prose compact.
- This file does not patch `README.md`.

Non-goals:

- Do not repeat every old project note from the current README.
- Do not list every external resource in full citation format.
- Do not define final license terms.
- Do not promise every interactive idea will be implemented immediately.

Success criteria:

- `VI. IMPLEMENTATION` explains the eight-nav system.
- `VII. INTERACTION` explains how learners, writers, maintainers, and tools move through the system.
- `VIII. INTEGRATION` explains why navs stay connected without losing boundaries.
- `X. INFLUENCE` preserves source memory and failure lessons without crowding the README.

## Research

Current README nav roles:

- `cpp`: contest C++ syntax, idioms, STL, versions, use cases, and pitfalls.
- `doc`: stable algorithm references, proofs, patterns, and reusable explanations.
- `edu`: ordered lessons, prerequisites, exercises, and guided learning paths.
- `fun`: tricks, tips, templates, quick recall, and contest patterns.
- `gen`: generators, validators, checkers, and testcase workflows.
- `sim`: visualizations of states, transitions, graphs, geometry, tables, and algorithms.
- `tag`: taxonomy, topic relations, difficulty, variants, and practice guidance.
- `yps`: personal notes, review systems, visual math notes, and study process.

Current README system ideas:

- Each nav should have one clear job.
- Navs should stay different in purpose but connected in use.
- MICRO means Minimal, Interactive, Consistent, Readable, and Optimizable.
- `SIMP-lified` and `ELAB-orated` modes are future interaction ideas.
- Language switching is a future idea.
- Old projects provide source memory and failure evidence.

Source memory already present:

- CP-Algorithms, USACO Guide, KACTL, AtCoder Library, OI Wiki, VNOI Wiki, CSES, Codeforces EDU, cppreference, and related C++ resources.
- Internal predecessors such as ACES, ES, HAT, C2G2, FUNC, SPYLIB, SIGMA, TYRPESE, and YPS.

## Analyze

Section placement:

- `VI. IMPLEMENTATION` should carry the concrete nav map and standards.
- `VII. INTERACTION` should describe flows, not feature promises.
- `VIII. INTEGRATION` should state the rules that prevent fragmentation inside CP4CPP.
- `X. INFLUENCE` should carry references, old projects, and failure lessons.

Rejected alternatives:

- A full nav encyclopedia inside the README was rejected because it would crowd the root file.
- A pure technical stack section was rejected because CP4CPP is an educational system first.
- Moving all old projects into Identity was rejected because influence and lineage need their own section.
- Treating future UI modes as committed features was rejected because they are still design ideas.

## Refine

Future README draft:

```markdown
## VI. IMPLEMENTATION

### VI.1: Navigation Roles

CP4CPP is implemented as coordinated navs, each with a different educational job.
- `cpp` keeps contest-useful C++ syntax, STL, idioms, versions, use cases, and pitfalls close to practice
- `doc` stores stable algorithm references, proofs, patterns, variants, and reusable explanations
- `edu` builds ordered lessons with prerequisites, examples, exercises, and progression
- `fun` preserves tricks, tips, compact templates, memorable patterns, and contest recall notes
- `gen` supports generators, validators, checkers, subtasks, edge cases, and testcase workflows
- `sim` explains state, movement, transition, geometry, tables, graphs, and algorithm flow through visual inspection
- `tag` organizes topics, relations, variants, difficulty, and practice guidance
- `yps` supports personal notes, review loops, training habits, and visual study systems

The navs are not separate products.
- Each nav has one primary job
- Each nav should be useful alone
- Each nav should become stronger when connected to the others
- Each nav should avoid swallowing the job of another nav

### VI.2: Content Standards

The shared base standard is MICRO: Minimal, Interactive, Consistent, Readable, and Optimizable.
- Minimal means content needs clear value, scope, and reason
- Interactive means action or feedback should improve understanding when interaction is used
- Consistent means names, tags, hierarchy, formats, and rules should align
- Readable means normal learners should understand the page before expert-only detail appears
- Optimizable means pages and tools should remain revisable, reusable, and maintainable

Requirement words carry real meaning.
- MUST marks a rule that protects structure, trust, readability, or maintainability
- SHOULD marks a strong default that can be changed with a clear reason
- MAY marks optional freedom that is allowed when useful
- These words should not be used as decoration

### VI.3: Workflow

CP4CPP content should move from idea to reusable asset through review.
- A note can start as raw context
- A useful explanation can become a draft
- A stable concept can become canonical reference
- A guided sequence can become lesson material
- A mature relation can become taxonomy or review guidance

The workflow should make maintenance easier over time.
- Each accepted page should have a scope
- Each example should have a purpose
- Each cross-link should explain why the relation matters
- Each tool should have an educational role beyond novelty

### VI.4: Tooling Boundaries

Tools are part of CP4CPP only when they support learning, writing, testing, or review.
- A generator matters when it improves testcase reasoning
- A simulator matters when it explains state or transition
- A taxonomy tool matters when it helps learners choose what to study next
- A personal system matters when it turns practice into visible review

Tooling should not replace explanation.
- A visual demo still needs context
- A template still needs assumptions
- A metric still needs interpretation
- A workflow still needs human review

## VII. INTERACTION

### VII.1: Learner Flow

A learner should be able to move through CP4CPP by need.
- Use `cpp` when C++ details block implementation
- Use `doc` when a stable explanation, proof, or implementation is needed
- Use `edu` when topic order and prerequisites matter
- Use `fun` when compact recall or a contest pattern is enough
- Use `tag` and `yps` when review, relation, and future planning matter

The learner flow should support return.
- First contact should be clear
- Practice should connect to the skill being trained
- Review should point back to the original idea
- Related pages should help without forcing a single route

### VII.2: Writer Flow

A writer should know which form their contribution needs.
- A durable concept belongs in `doc`
- A teaching path belongs in `edu`
- A compact trick belongs in `fun`
- A testcase method belongs in `gen`
- A visual explanation belongs in `sim`
- A relation or classification belongs in `tag`

The writer flow should reduce repeated work.
- Canonical pages should be reused by lessons
- Lessons should link back to references
- Tricks should point to limits and assumptions
- Simulations and generators should support concepts already named elsewhere

### VII.3: Maintainer Flow

Maintainers should review by role, scope, and long-term cost.
- Does the page have a clear audience
- Does it belong in this nav
- Does it duplicate another page for a good reason
- Does it preserve source memory
- Does it create maintenance burden worth carrying

Maintainer decisions should be predictable.
- Reject unclear scope before content grows around it
- Move content when another nav fits better
- Merge duplicates when they share the same job
- Keep controlled duplication when different forms serve different users

### VII.4: Tool Flow

Interactive tools should serve a clear learning action.
- Readers may inspect a state
- Learners may compare variants
- Writers may demonstrate a transition
- Setters may test edge cases
- Maintainers may use generated structure for review

Future interface ideas should stay subordinate to purpose.
- Simplified and elaborated reading modes may help if they reduce cognitive load
- Language switching may help if translation quality and maintenance are real
- Visual blocks may help if they explain something text alone handles poorly
- New interaction should be accepted only when it improves understanding

## VIII. INTEGRATION

### VIII.1: Canonical Homes

Every reusable concept needs a canonical home.
- A canonical home explains where the main truth lives
- Other pages may teach, summarize, test, simulate, or review the same concept
- Cross-links should point back to the canonical home when deeper context is needed
- Canonical homes reduce drift when the concept changes

### VIII.2: Controlled Reuse

Reuse is allowed when forms have different jobs.
- A dynamic programming concept may have reference in `doc`
- The same concept may have a guided path in `edu`
- It may have a compact shortcut in `fun`
- It may have testcase pressure in `gen`
- It may have a relation map in `tag`

Reuse becomes harmful when it hides confusion.
- Repeating the same explanation without a new role adds weight
- Copying code without assumptions weakens learning
- Forking a page without source context weakens attribution
- Adding a nav entry without a boundary weakens the whole system

### VIII.3: Cross-Links

Cross-links should explain relations, not only move readers.
- A prerequisite link should say what knowledge is needed
- A variant link should say what changes
- A practice link should say what skill is trained
- A review link should say what memory should be kept

Good links make the system readable.
- They help learners choose next steps
- They help writers avoid repeated explanation
- They help maintainers find affected pages
- They keep separate navs from becoming isolated islands

### VIII.4: Shared Taxonomy

The taxonomy layer should hold names, relations, variants, and difficulty signals.
- Topic names should be stable enough for search and review
- Variants should be grouped by real relation, not surface similarity
- Difficulty should help planning without pretending to be exact
- Tags should explain connection instead of becoming decoration

Shared taxonomy is the main defense against internal fragmentation.
- It connects lessons to references
- It connects tricks to underlying concepts
- It connects generators and simulations to the ideas they test or display
- It connects personal review to public knowledge

## X. INFLUENCE

### X.1: External Influences

CP4CPP learns from existing competitive-programming resources without claiming to replace them.
- Reference projects show the value of stable algorithm explanations
- Guide projects show the value of ordered learning paths
- Template libraries show the value of compact contest material
- Official library docs show the value of precise implementation contracts
- Community wikis show the value and cost of shared maintenance

External influences should be credited as influences, sources, or patterns.
- CP-Algorithms, USACO Guide, KACTL, AtCoder Library, OI Wiki, VNOI Wiki, CSES, and Codeforces EDU are important comparison anchors
- C++ resources such as cppreference and Compiler Explorer inform the `cpp` nav role
- Full citations and detailed comparison notes should live in deeper reference files
- The root README should keep this section compact

### X.2: Internal Predecessors

CP4CPP also inherits from earlier internal projects.
- ACES and ES shaped the handbook and editorial direction
- C2G2 and related teaching notes shaped guided learning
- FUNC and template notes shaped compact contest recall
- SPYLIB and related tools shaped testcase generation
- SIGMA shaped simulation and visual inspection
- TYRPESE shaped taxonomy and topic relation thinking
- YPS shaped personal notes and review systems

These predecessors should be treated as source memory.
- They explain why the navs exist
- They show which ideas survived earlier failures
- They prevent false originality
- They keep old work inspectable without forcing every detail into the root README

### X.3: Failure Lessons

Failure is design evidence for CP4CPP.
- Earlier projects failed when scope grew faster than structure
- Some tools proved useful ideas while failing as durable products
- Some notes preserved strong insight but lacked a public home
- Some systems became heavy because standards were unclear

CP4CPP should preserve the lesson without preserving every old mistake.
- Keep the useful idea
- Record why the earlier form failed
- Move mature parts into the right nav
- Leave unfinished or fragile detail in context until it earns public status

### X.4: References

References should support claims and source memory.
- Public claims about external projects should have links
- Borrowed structure should be credited
- Internal project history should name the older source when it affects design
- License-sensitive claims should point to license or policy files when those files exist

The root README should not become a full bibliography.
- Keep the main references compact
- Move long source lists to dedicated reference files
- Separate citation, dependency, influence, and internal history
- Keep source memory useful for future maintainers

### X.5: Future Memory

CP4CPP should keep future changes inspectable.
- New navs should explain why existing navs were not enough
- Major rewrites should preserve the reason for change
- Failed experiments should record what was learned
- Archived context should remain findable when it explains current design

Future memory protects the project from repeating its own mistakes.
- It helps maintainers understand why choices were made
- It helps contributors avoid old dead ends
- It helps readers trust that revision is part of the project
- It keeps CP4CPP honest about the cost of long-term educational work
```

Next step:

- Use iterations 22 through 26 as the future README rewrite package.
- Patch `README.md` only when explicitly requested.
- When patching later, use the target outline from iteration 23 and the draft prose from iterations 24 through 26.
