# Task 10 - Final Top Ten Recommendation

This artifact is the final output of the ten-task CP4CPP I-header selection
program.

## Planning

Question: what are the best ten README-level `I` headers for CP4CPP, and why?

Inputs:

- Task 01 through Task 09 artifacts
- Current `README.md` outline
- `context/ai_readme.md`
- `ai_readme/00_research_sources.md`
- All 100 candidate headers

Acceptance criteria:

- The final set must cover project definition, reason, intent, problems, value,
  structure, use, connection, identity, and source memory.
- The final set must serve first-time readers and serious contributors.
- The final set must not depend on unsupported claims.
- The final set must keep legal-heavy, technical-heavy, and future-heavy topics
  in better subdocs.

## Research

Source anchors used across the program:

- GitHub README guidance:
  https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes
- GitHub contribution guidelines:
  https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/setting-guidelines-for-repository-contributors
- Diataxis:
  https://diataxis.fr/
- W3C headings and labels:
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

Final selected set:

| README Order | Header | Score | Role |
| ---: | --- | ---: | --- |
| I | INTRODUCTION | 90 | Define CP4CPP. |
| II | INSIGHT | 93 | Explain the core observation. |
| III | INTENT | 94 | State direction and refusal. |
| IV | ISSUES | 89 | Name problems and risks. |
| V | IMPACT | 87 | Define practical value. |
| VI | IMPLEMENTATION | 91 | Explain structure and workflow. |
| VII | INTERACTION | 88 | Explain user and contributor flows. |
| VIII | INTEGRATION | 95 | Connect navs into one system. |
| IX | IDENTITY | 92 | Protect name, tone, and public posture. |
| X | INFLUENCE | 86 | Record lineage, sources, and lessons. |

## Analyze

### I. INTRODUCTION

Purpose: define CP4CPP as a long-term educational infrastructure for
competitive programming in C++.

Why it earns top-level status:

- It answers the first reader question before any acronym, nav, or philosophy.
- It keeps the project from looking like a random collection of docs.
- It can introduce the preservation, teaching, connection, and reuse thesis.

Must include:

- What CP4CPP is.
- Who it serves.
- What it is not.
- Why the eight-nav system exists.

Must not become:

- A full philosophy essay.
- A feature list.
- A claim that CP4CPP replaces existing CP resources.

### II. INSIGHT

Purpose: explain the observation that useful CP knowledge often survives in weak
forms.

Why it earns top-level status:

- It gives the project a reason before rules and structure.
- It turns frustration with scattered knowledge into design evidence.
- It explains why preservation and connection are not optional.

Must include:

- Fragmented notes, dead links, old discussions, templates, editorials, and
  lost explanations.
- The difference between accumulating content and preserving usable knowledge.
- The design consequence of each major observation.

Must not become:

- A complaint list.
- A claim that existing CP resources are bad.

### III. INTENT

Purpose: state what CP4CPP protects, prefers, and refuses.

Why it earns top-level status:

- It gives contributors a way to predict project decisions.
- It explains negative-profit as maintenance reality.
- It makes anti-extraction posture visible without hostile language.

Must include:

- Educational intent.
- Maintenance intent.
- Reuse intent.
- Attribution and anti-extraction intent.

Must not become:

- A legal substitute.
- A slogan section.

### IV. ISSUES

Purpose: name the problems CP4CPP must keep solving.

Why it earns top-level status:

- It keeps risks visible before the project grows too large.
- It makes standards easier to justify.
- It admits internal risks, not only external ecosystem failures.

Must include:

- Learner confusion.
- Writer waste.
- Nav boundary drift.
- Stale links and content decay.
- Quality drift and maintenance debt.

Must not become:

- A negative manifesto.
- A place to blame other projects.

### V. IMPACT

Purpose: define what improves when CP4CPP works.

Why it earns top-level status:

- It gives a non-commercial success frame.
- It explains value for learners, writers, maintainers, and the community.
- It keeps the project practical after the problem section.

Must include:

- Less wasted learner time.
- More reusable writing.
- More inspectable maintenance.
- Stronger community memory.

Must not become:

- Marketing copy.
- A promise that every branch will succeed.

### VI. IMPLEMENTATION

Purpose: explain how the project becomes real through navs, docs, standards,
tools, and workflow.

Why it earns top-level status:

- It makes the project buildable.
- It gives the eight-nav system one public explanation.
- It connects purpose to concrete structure.

Must include:

- `cpp`, `doc`, `edu`, `fun`, `gen`, `sim`, `tag`, `yps`.
- Content boundaries.
- MkDocs and repository workflow only where relevant.
- Links to deeper technical files.

Must not become:

- A config dump.
- A technology preference list.

### VII. INTERACTION

Purpose: explain how learners, writers, maintainers, and tools move through the
system.

Why it earns top-level status:

- It turns static content into actual use paths.
- It shows how lookup, learning, practice, simulation, tagging, and review meet.
- It helps contributors understand review and feedback loops.

Must include:

- Learner journeys.
- Writer contribution paths.
- Maintainer review loops.
- Tool interactions where they improve understanding.

Must not become:

- UI decoration.
- A promise to build every interactive idea immediately.

### VIII. INTEGRATION

Purpose: explain how separate navs remain one system.

Why it earns top-level status:

- Fragmentation is the central problem CP4CPP answers.
- The nav system fails if each nav becomes a private island.
- It provides rules for canonical pages, controlled duplication, cross-links,
  and shared tags.

Must include:

- Canonical homes.
- Controlled duplication.
- Cross-nav examples.
- Shared metadata and relation rules.

Must not become:

- A vague claim that everything is connected.
- An excuse to blur nav boundaries.

### IX. IDENTITY

Purpose: define CP4CPP's name, tone, attribution posture, and public boundary.

Why it earns top-level status:

- It protects the project from becoming vague platform language.
- It gives anti-extraction language a responsible home.
- It keeps attribution, naming, and public tone stable.

Must include:

- Name and aliases.
- Public tone.
- Negative-profit stance.
- Attribution expectations.
- What CP4CPP is not.

Must not become:

- Brand performance.
- Hostile anti-fork wording.

### X. INFLUENCE

Purpose: record projects, communities, failures, and earlier work that shaped
CP4CPP.

Why it earns top-level status:

- It prevents false originality.
- It gives credit to sources and predecessors.
- It turns failures into reusable design lessons.

Must include:

- External references.
- Internal predecessors.
- Adopted patterns.
- Rejected patterns.
- Citation and source-memory expectations.

Must not become:

- A name-dropping section.
- A substitute for proper citation files.

## Refine

Final README order:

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

Final decision:

- Keep the current public ten-header spine.
- Do not replace it with score order.
- Use the extra ninety `I` candidates as future subdoc vocabulary.
- Do not expand the README into one hundred sections.

Strong candidates saved for later:

- Infrastructure: Implementation subpage.
- Information: content model docs.
- Indexing: `tag`, search, and navigation docs.
- Interoperability: architecture docs.
- Invariants: contributor standards.
- Integrity: quality and attribution policy.
- Instruction: `edu` docs.
- Intuition: explanation and lesson-writing docs.
- Inspection: review and maintenance docs.
- Internationalization: future language policy.
- Interpretability: taxonomy and analytics docs.

Rejected as public top-level headers:

- Indemnity, Immunity, Interdiction: too legal-heavy.
- Infinity, Ignition, Inversion: too abstract.
- Input, Items: too generic.
- Infringement, Impersonation: important, but better under policy and identity.

README placement recommendation:

- Keep the top-level table of contents as the ten-header spine.
- Build section drafts in `context/ai_readme.md` or future `ai_readme` fragments.
- Patch `README.md` only when the user explicitly asks for a README rewrite.
- When rewriting, keep each top-level section compact and link to deeper docs.

Verification checklist:

- Every selected header maps to at least one required reader need.
- Every selected header has a distinct job.
- Every legal or license-sensitive claim is framed as project policy or sent to
  a license file.
- Every CP ecosystem comparison is framed as an influence or pattern, not a
  superiority claim.
- The final order serves reader comprehension better than score order.
