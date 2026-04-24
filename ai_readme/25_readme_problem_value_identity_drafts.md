# Iteration 25 - README Problem, Value, And Identity Drafts

## Planning

Goal: draft future README sections `II`, `III`, `IV`, `V`, and `IX` without editing `README.md`.

Input files:

- `README.md`
- `context/ai_readme.md`
- `ai_readme/21_selection_T10_final_top10.md`
- `ai_readme/22_readme_current_structure_audit.md`
- `ai_readme/23_readme_target_outline_contract.md`
- `ai_readme/24_readme_intro_and_tldr_draft.md`

Output boundary:

- This file contains draft public prose for problem, purpose, risk, value, and identity.
- This file avoids implementation detail that belongs in sections `VI`, `VII`, `VIII`, and `X`.
- This file does not patch the root README.

Non-goals:

- Do not write license terms.
- Do not claim legal restrictions that are not backed by a license file.
- Do not compare CP4CPP against other CP resources as a superiority claim.
- Do not list every old project name.

Success criteria:

- `II. INSIGHT` explains why CP4CPP exists.
- `III. INTENT` states what the project protects and refuses.
- `IV. ISSUES` names real risks without becoming a complaint list.
- `V. IMPACT` defines value without marketing language.
- `IX. IDENTITY` handles name, tone, negative-profit, aliases, and responsible reuse.

## Research

Local evidence:

- Current README states that CP4CPP exists because CP knowledge is scattered, fragile, and hard to revisit.
- Current README states that CP4CPP is negative-profit and has no commercial purpose.
- Current README lists aliases: `CP4CP`, `CP4C++`, `CP4CPP`, and `CP4.CPP`.
- Current README describes eight nav roles and the MICRO standard.
- Current README includes references to CP-Algorithms, USACO Guide, KACTL, AtCoder Library, OI Wiki, VNOI Wiki, CSES, and Codeforces EDU.
- `ai_readme/21_selection_T10_final_top10.md` says legal-heavy claims should move to policy or license files.

Drafting constraints from earlier artifacts:

- Keep CP4CPP as one system, not eight unrelated products.
- Keep negative-profit visible.
- Preserve failure as design evidence.
- Avoid hostile anti-fork wording.
- Treat existing CP resources as influences and patterns, not targets.

## Analyze

Section placement:

- `II. INSIGHT` should explain fragmentation and waste before the project states intent.
- `III. INTENT` should state practical commitments and refusals.
- `IV. ISSUES` should name risks CP4CPP must manage, including its own risks.
- `V. IMPACT` should describe value by audience.
- `IX. IDENTITY` should handle public posture, naming, attribution, and reuse boundaries.

Rejected alternatives:

- Moving negative-profit only to Identity was rejected because it also explains Intent.
- Putting all risks in Introduction was rejected because risks need their own durable section.
- Keeping aliases near the top was rejected because aliases distract from the first definition.
- Using legal-style language in Intent was rejected because policy files must carry legal details.

## Refine

Future README draft:

```markdown
## II. INSIGHT

### II.1: Fragmented Knowledge

Competitive-programming knowledge often survives, but it survives in disconnected forms.
- A strong editorial may explain one problem without preserving the reusable idea behind it
- A good code snippet may spread faster than its assumptions, constraints, and failure cases
- A useful discussion may disappear into chat history, paste links, screenshots, or abandoned repositories
- A learner can collect many correct fragments while still lacking a stable path through them

CP4CPP begins from the observation that preservation alone is not enough.
- Saving a link does not make the explanation teachable
- Copying a template does not make the technique understood
- Naming a topic does not explain its variants, prerequisites, or edge cases
- A stable system must keep knowledge findable, connected, reviewable, and reusable

### II.2: Weak Continuity

The hard problem is continuity between learning moments.
- A learner may meet an idea in a lesson, need it in a problem, review it later, and teach it afterward
- A writer may explain the same idea in reference form, guided form, trick form, and testcase form
- A maintainer may need to update one concept without breaking every page that depends on it
- CP4CPP exists to make those transitions explicit instead of accidental

Continuity requires boundaries as much as links.
- A reference page should not pretend to be a full course
- A guided lesson should not replace the canonical explanation behind it
- A trick page should not hide proof or constraints when those are required
- A taxonomy page should connect related ideas without becoming a vague tag list

### II.3: Learner Waste

Learners waste time when the system around the knowledge is weak.
- They spend effort deciding which resource to trust before they can study
- They learn a method without knowing when it applies
- They solve problems without recording the observation they gained
- They return months later and find no clean route back into the idea

CP4CPP should reduce that waste by giving learners different forms for different moments.
- Fast lookup belongs in focused references
- First learning belongs in guided paths
- Contest recall belongs in compact tricks and templates
- Long-term review belongs in personal systems and connected taxonomy

### II.4: Writer Waste

Writers waste effort when useful explanations have no stable home.
- The same explanation gets rewritten because the older version is hard to reuse
- Strong notes stay private because the public structure cannot hold them cleanly
- Pages grow too large when every learning job is forced into one article
- Maintenance becomes harder when boundaries were unclear from the start

CP4CPP should turn writing effort into reusable project assets.
- A canonical explanation should support many later lessons and references
- A guided lesson should point back to stable definitions instead of rewriting everything
- A generator, simulator, or taxonomy page should strengthen the same concept from another angle
- A contribution should improve the system, not only add another isolated page

## III. INTENT

### III.1: Preservation

CP4CPP intends to preserve useful competitive-programming knowledge in forms that can still be used later.
- Preservation means more than storing files
- Preserved knowledge should keep context, authorship, assumptions, examples, and maintenance paths
- Old ideas should remain inspectable even when their first format failed
- Failed attempts can still preserve design lessons worth carrying forward

### III.2: Education

CP4CPP intends to make knowledge teachable, not only available.
- A learner should know where to start and why the next step matters
- A reference should support proof, implementation, variants, and pitfalls
- A lesson should respect prerequisites and progression
- A tool should improve understanding rather than only look impressive

### III.3: Reuse

CP4CPP intends to make strong work reusable across different learning jobs.
- One concept may need a reference page, lesson path, trick note, simulator, generator, and review entry
- Reuse is good when each form has a clear role
- Reuse is harmful when it hides duplication, stale claims, or unclear ownership
- The project should make reuse cheaper without lowering standards

### III.4: Responsibility

CP4CPP intends to stay forkable while making responsibility visible.
- Reuse should preserve attribution and source context
- Forks should respect the maintenance burden carried by the original work
- Public mirrors should avoid stripping away authorship, quality expectations, and project meaning
- README language can state this posture, while license and policy files should carry formal rules

## IV. ISSUES

### IV.1: Content Decay

Content decays when nobody is responsible for its context.
- Links die
- Examples become outdated
- Explanations lose their relation to newer pages
- Code snippets survive without the assumptions that made them safe

CP4CPP must treat decay as a normal maintenance problem.
- Important pages need review paths
- Old references need replacement or archiving
- Broken examples need visible repair work
- Useful failures should be preserved without pretending they are complete

### IV.2: Boundary Drift

The eight-nav system can fail if boundaries drift.
- `doc` and `edu` can blur when reference pages try to become full courses
- `fun` can become noisy if every small observation is accepted
- `tag` can become meaningless if relations are not curated
- `sim` can become decoration if it does not clarify state, action, or transition

Boundary rules must protect the system from becoming a pile.
- Each nav needs a clear primary job
- Overlap must be justified by different user needs
- Canonical homes must be chosen for shared concepts
- Links should connect sections without erasing their purpose

### IV.3: Maintenance Debt

Every accepted page creates future maintenance debt.
- Writers must revise claims when dependencies change
- Examples need testing, review, and cleanup
- Taxonomy requires naming discipline
- Interactive tools require runtime and design care after the first demo works

CP4CPP should accept maintenance only when the value is strong enough.
- A page should have a clear audience
- A tool should have a clear educational job
- A taxonomy entry should improve navigation or review
- A contribution should make later work easier, not harder

### IV.4: Quality Risk

Quality can fall even while the project grows.
- More pages can increase confusion if they are weakly connected
- More navs can confuse readers if their roles are not explained
- More acronyms can make the project harder to enter
- More public promises can damage trust if the project cannot support them

Quality control should favor durable usefulness.
- Keep the root README compact
- Move detailed research to deeper files
- Use requirement words carefully
- Prefer fewer stronger pages over many disconnected entries

### IV.5: Attribution Risk

Attribution risk grows when work is copied without context.
- Competitive-programming knowledge often travels through snippets, screenshots, and edited notes
- Source memory can disappear after several rewrites
- Public mirrors can preserve content while weakening responsibility
- CP4CPP must separate community reuse from extraction without care

Attribution must be handled as project integrity, not only legal formality.
- Sources should be named where they shaped the work
- Internal predecessors should be recorded when they explain design choices
- External influences should be credited without false originality
- Formal restrictions belong in license and policy files

## V. IMPACT

### V.1: Learners

CP4CPP should help learners spend more time understanding and less time reconstructing structure.
- They should find contest C++ support when language details block algorithm expression
- They should find stable references when they need proof or implementation
- They should follow guided paths when order matters
- They should return later and still find a route back into the idea

### V.2: Writers

CP4CPP should help writers turn effort into reusable knowledge.
- A strong explanation can become a canonical reference
- A lesson can reuse that reference instead of rewriting it
- A trick can point back to proof and limits
- A tool can support a concept without becoming the only explanation

### V.3: Maintainers

CP4CPP should help maintainers keep growth inspectable.
- Nav boundaries make review decisions easier
- Shared naming and tags make related content easier to find
- Source memory makes attribution and revision easier
- Clear standards reduce cleanup cost later

### V.4: Community

CP4CPP should create community value without pretending that value is free.
- The project measures success by durable usefulness, not commercial return
- Negative-profit means the maintenance burden is real and visible
- Community reuse should preserve context, quality, and source memory
- The best result is less repeated effort and stronger long-term learning infrastructure

## IX. IDENTITY

### IX.1: Name

CP4CPP means Competitive Programming for C++ Programmers.
- The name keeps the project anchored in competitive programming
- The C++ focus explains why language details and implementation practice matter
- The name should stay practical rather than decorative
- Public writing should define the project before expanding acronyms

### IX.2: Aliases

The current alias list should move here and be cleaned before publication.
- `CP4CPP` is the primary public name
- `CP4C++` can remain a readable alias when the plus signs are acceptable
- `CP4.CPP` can remain a stylized alias if it does not confuse URLs or package names
- `CP4CP` is weaker because it loses the C++ meaning and should not be the main public name

### IX.3: Tone

CP4CPP should speak directly, seriously, and practically.
- It should reject low-quality work through standards, not insults
- It should explain costs without romanticizing exhaustion
- It should credit influences without pretending to replace them
- It should let strong reasoning carry the project posture

### IX.4: Negative-Profit

Negative-profit is a maintenance stance, not a performance slogan.
- The project has no hidden commercial promise
- The work costs time, review, hosting, cleanup, and attention
- The value is educational continuity and community memory
- Public wording should make the burden visible without turning it into drama

### IX.5: Forking And Attribution

CP4CPP should remain reusable, but reuse should carry responsibility.
- Forks should preserve attribution and source context
- Mirrors should preserve the educational meaning of the work
- Reuse should avoid stripping away maintenance expectations
- Formal permissions and restrictions should be handled in license and policy files
```

Next iteration should draft `VI. IMPLEMENTATION`, `VII. INTERACTION`, `VIII. INTEGRATION`, and `X. INFLUENCE`.
