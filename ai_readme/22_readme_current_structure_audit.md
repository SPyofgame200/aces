# Iteration 22 - README Current Structure Audit

## Planning

Goal: audit the current `README.md` against the selected CP4CPP README spine before any rewrite.

Input files:

- `README.md`
- `context/ai_readme.md`
- `ai_readme/21_selection_T10_final_top10.md`
- `ai_readme/12_selection_T01_corpus_map.md` through `ai_readme/20_selection_T09_narrative_architecture.md`

Output boundary:

- This file records structure decisions only.
- This file does not rewrite `README.md`.
- This file classifies current README blocks as keep, rewrite, move, merge, or remove later.

Non-goals:

- Do not patch `README.md`.
- Do not create new policy, license, or contributor files.
- Do not turn the full current README into public prose.
- Do not treat old numbering as final just because it exists in the current file.

Success criteria:

- Every major current README block has a future destination.
- Every conflict with the selected ten-header spine is named.
- The next artifact can define the target outline without rereading the whole README.

## Research

The selected public README spine from `ai_readme/21_selection_T10_final_top10.md` is:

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

The current `README.md` contains these major blocks:

| Current block | Current role | Main issue |
| --- | --- | --- |
| Title and ASCII banner | Project identity | Keep, but title wording needs cleanup. |
| `Ø. TL;DR` | Public summary | Useful, but prose has grammar issues and repeats later ideas. |
| Two table-of-contents blocks | Navigation plan | Duplicate and partly stale. |
| `Ø.1: Philosophies` | MUST, SHOULD, MAY meaning | Useful, but too early unless tied to standards. |
| Stray `#` heading | Empty separator | Remove later. |
| `I.1: Abstract` | Partial introduction draft | Keep as source, rewrite into final introduction. |
| `Aliases` | Name variants | Move to `IX. IDENTITY`. |
| `I. General` | Old project framing and nav definitions | Rename and split across Introduction, Implementation, and Integration. |
| `I.0: Project Axioms` | Forest model, MICRO, nav purpose | Keep as source, rewrite with less internal language. |
| `I.1` through `I.8` nav sections | Eight-nav descriptions and lineage | Move mostly to `VI. IMPLEMENTATION` and `X. INFLUENCE`. |
| `II. Objectives` | Nav objective philosophy and references | Move to Implementation, Integration, and Influence. |
| `III. Ideas` | Future product ideas | Move to future notes or Interaction after filtering. |
| `Others` and old ideas | Failed projects and earlier attempts | Move to `X. INFLUENCE` and context archive. |

Important current conflicts:

- The README uses the selected ten-header spine in the first table of contents, then later uses older headings such as `I. General`, `II. Objectives`, and `III. Ideas`.
- The second table of contents lists `V. INFLUENCE`, but the selected spine places `INFLUENCE` at `X`.
- The second table of contents has `I.6: Foundatons`, which should be `I.6: Foundations`.
- There are two different `I.1` meanings: `I.1: Abstract` and `I.1: cp4cpp.com/cpp`.
- The current README has unfinished bullets, including empty weakness and strength bullets.
- Several lines use informal phrasing that should stay as private notes, not public README text.
- Some reference and history notes are valuable but too long for the root README.

Local evidence from `context/ai_readme.md`:

- Future README planning should go into context or `ai_readme` files until a README patch is explicitly requested.
- The final ten-header selection has already been completed.
- The introduction draft already established the `I.1` through `I.6` introduction outline.
- The older one-shot audit idea has now become this iteration.

## Analyze

Classification of current README blocks:

| Block | Decision | Future destination |
| --- | --- | --- |
| Title | Rewrite | Final README title line. |
| ASCII banner | Keep | Top of README if it does not crowd first-screen clarity. |
| First TL;DR paragraph | Rewrite | `Ø. TL;DR`. |
| Negative-profit TL;DR paragraph | Rewrite | `Ø. TL;DR`, `III. INTENT`, and `IX. IDENTITY`. |
| First table of contents | Keep and update | `Ø.0: Table of Contents`. |
| Second table of contents | Merge | Replace with final detailed outline from iteration 23. |
| MUST, SHOULD, MAY philosophy | Move and rewrite | `VI. IMPLEMENTATION` or an early standards note. |
| Stray empty heading | Remove later | No destination. |
| `I.1: Abstract` current draft | Merge and rewrite | `I. INTRODUCTION`. |
| Aliases | Move | `IX. IDENTITY`. |
| `I. General` | Replace | No final header with this name. |
| `I.0: Project Axioms` | Split | `I. INTRODUCTION`, `VI. IMPLEMENTATION`, `VIII. INTEGRATION`. |
| Nav sections `cpp` to `yps` | Rewrite compactly | `VI. IMPLEMENTATION`; detailed lineage to `X. INFLUENCE`. |
| `II. Objectives` philosophy | Rewrite | `VI. IMPLEMENTATION` and `VIII. INTEGRATION`. |
| External CP references | Compress | `X. INFLUENCE`; full bibliography later. |
| `III. Ideas` | Move | Future design notes, with selected ideas under `VII. INTERACTION`. |
| `Others` old ideas | Rewrite | `X. INFLUENCE`; detailed failure ledger later. |

Placement decisions:

- The root README should not preserve the old `I. General`, `II. Objectives`, and `III. Ideas` sequence.
- The eight-nav explanations should remain public, but should be compact and role-focused.
- Detailed project lineage should not be repeated inside every nav block.
- Failure history is important enough for `X. INFLUENCE`, but not every older project needs a long public entry.
- Requirement language should be explained once, then used carefully.
- The current `MICRO` rule is useful, but it should be described as a project standard rather than a slogan.

Rewrite risks:

- Removing too much history would weaken the reason CP4CPP exists.
- Keeping too much history would make the README hard for first-time readers.
- Moving aliases too late may confuse the title, but putting all aliases early would distract from the main definition.
- The negative-profit stance must stay visible, but the README should avoid claiming legal restrictions that require license files.

## Refine

Clean rewrite map for later artifacts:

| Final header | Current source blocks to consume |
| --- | --- |
| `Ø. TL;DR` | Current TL;DR, final top ten recommendation, introduction draft. |
| `I. INTRODUCTION` | Current `I.1: Abstract`, project axioms, introduction draft. |
| `II. INSIGHT` | Fragmentation claims, learner and writer waste notes, CP ecosystem comparison artifacts. |
| `III. INTENT` | Negative-profit paragraph, anti-extraction notes, preservation thesis. |
| `IV. ISSUES` | Downsides from introduction draft, current weaknesses, unfinished problem notes. |
| `V. IMPACT` | Learner, writer, maintainer, and community expectations. |
| `VI. IMPLEMENTATION` | Eight-nav descriptions, MICRO, requirement language, nav boundaries. |
| `VII. INTERACTION` | Ideas about simplified and elaborated modes, learner and writer flows, tool use. |
| `VIII. INTEGRATION` | Forest model, cross-nav dependency claims, controlled duplication. |
| `IX. IDENTITY` | Aliases, tone, negative-profit stance, forkability, attribution. |
| `X. INFLUENCE` | External references, old projects, failure history, source memory. |

Next iteration should define the target outline contract:

- Exact subheaders for every final top-level section.
- Exact section jobs and boundaries.
- What each section MUST contain, SHOULD prefer, MAY allow, and should avoid.
- How detailed source blocks from the current README are routed into final public prose.
