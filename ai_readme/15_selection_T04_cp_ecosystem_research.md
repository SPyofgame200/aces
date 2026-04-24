# Task 04 - Competitive Programming Ecosystem Research

This artifact compares CP4CPP's header needs against competitive-programming
resource patterns.

## Planning

Question: what do existing CP resources teach CP4CPP about public section
headers, and what does CP4CPP need to explain because it combines several
resource roles?

Inputs:

- Task 01 through Task 03 artifacts
- cp-algorithms
- USACO Guide
- KACTL
- OI Wiki
- VNOI Wiki
- CSES Problem Set
- Codeforces EDU

Research rule:

- Use these projects as role examples, not as targets to copy.
- Avoid claiming superiority.
- Extract durable patterns: reference, guided learning, compact templates,
  community wiki, practice set, and course platform.

## Research

Ecosystem roles:

| Project | Main Pattern | CP4CPP Lesson |
| --- | --- | --- |
| cp-algorithms | Algorithm reference with topic organization. | `doc` needs stable reference pages and contributor standards. |
| USACO Guide | Guided progression with modules and problem practice. | `edu` needs order, prerequisites, and learner paths. |
| KACTL | Compact contest library with tested snippets and source tracing. | `fun` and template content need test confidence and context. |
| OI Wiki | Community-maintained topic wiki. | Broad coverage needs governance, consistency, and attribution habits. |
| VNOI Wiki | Community learning and problem-solving notes. | Local community knowledge can be preserved when structure exists. |
| CSES Problem Set | Practice set with topic grouping. | Practice needs topic mapping and problem progression. |
| Codeforces EDU | Course-like learning tied to a contest platform. | Lessons can benefit from platform context and practice loops. |

Resource-type comparison:

- Reference projects answer "what is the idea and how is it implemented?"
- Course projects answer "what should I learn next?"
- Template projects answer "what can I safely reuse under contest pressure?"
- Wiki projects answer "what does the community know and maintain?"
- Problemset projects answer "what should I practice and measure?"
- Platform courses answer "how does learning connect to contest behavior?"

## Analyze

Why CP4CPP needs more explanation than a single-purpose resource:

- It does not only reference algorithms.
- It does not only teach a fixed roadmap.
- It does not only store templates.
- It does not only collect problems.
- It does not only preserve notes.
- It tries to connect all of these roles through explicit nav boundaries.

Header implications:

| Ecosystem Gap | Needed Header |
| --- | --- |
| "Why not just use cp-algorithms?" | Insight, Integration |
| "Why not just use USACO Guide?" | Implementation, Interaction |
| "Why not just use KACTL?" | Intent, Issues |
| "How are community notes controlled?" | Identity, Influence |
| "How do practice and learning connect?" | Interaction, Integration |
| "How do failures become useful?" | Issues, Influence |

Risk comparison:

- Reference projects risk stale or inconsistent explanations.
- Course projects risk fixed paths that do not fit every learner.
- Template libraries risk blind copying without understanding.
- Wikis risk uncontrolled growth and uneven review.
- Problemsets risk weak connection to explanation.
- CP4CPP risks all of the above unless the README explains role boundaries.

## Refine

Ecosystem-backed conclusion:

- CP4CPP should keep a public spine that explains both purpose and coordination.
- The README cannot look like only a docs site, only a course site, or only a
  template collection.
- The ten selected headers should make CP4CPP legible as an integrated system.

Source links for later reuse:

- https://cp-algorithms.com/
- https://usaco.guide/
- https://github.com/kth-competitive-programming/kactl
- https://oi-wiki.org/
- https://wiki.vnoi.info/
- https://cses.fi/problemset/
- https://codeforces.com/edu/courses

Result for Task 05:

- Extract CP4CPP's own thesis from local files and compare it against this
  ecosystem map.

