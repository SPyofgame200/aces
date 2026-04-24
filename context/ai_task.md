# Useful Codex Tasks While Writing README.md

This file lists practical tasks you can ask Codex to do while you continue
writing `README.md`.

The tasks are meant to take enough time to produce real project progress. They
are not tiny wording edits. Most of them involve reading the repository,
checking consistency, producing a concrete file, or making a safe patch.

## How To Use This File

Copy one task prompt from this file and send it to Codex.

Good task shape:

```text
Do task T-01 from context/ai_task.md.
Read the relevant files first, then apply the changes.
Write a short summary when done.
```

If you want Codex to only analyze and not edit:

```text
Do task T-01 from context/ai_task.md, but do not edit files.
Write findings into context/task_T-01.md.
```

If you want Codex to patch the repo:

```text
Do task T-01 from context/ai_task.md and apply the safe changes.
Do not rewrite unrelated sections.
```

## Task Selection Guide

Use these when you are actively writing the README:

- T-01 if you want the README structure cleaned up
- T-02 if you want the introduction inserted or refined
- T-03 if you want nav roles made consistent
- T-04 if you want the README checked for contradictions
- T-05 if you want a project glossary and acronym table
- T-06 if you want a strong contributor-facing philosophy
- T-07 if you want README claims matched against project files
- T-08 if you want the old context converted into usable notes

Use these when you want project implementation progress:

- T-09 if you want MkDocs config and local run workflow checked
- T-10 if you want domain rename issues found
- T-11 if you want docs navigation audited
- T-12 if you want link, asset, and path problems found
- T-13 if you want tests or validation scripts improved
- T-14 if you want CI or deployment files reviewed
- T-15 if you want page templates created
- T-16 if you want repo cleanup recommendations

## README Writing Tasks

### T-01: README Structure Audit And Cleanup Plan

Prompt:

```text
Read README.md, context/ai.md, and context/ai_introduction.md.
Audit the README structure against the intended CP4CPP outline.
Find duplicated sections, outdated headings, spelling mistakes, misplaced
content, and sections that conflict with the current introduction direction.
Write the result into context/readme_structure_audit.md.
Do not edit README.md unless I explicitly ask.
```

Useful because:

- README currently mixes the new `I. INTRODUCTION` outline with older `I. General`
  and `II. Objectives` material
- the table of contents contains `Foundatons`, which should become `Foundations`
- a structure audit prevents the README from becoming a stitched document

Expected output:

- heading map
- detected inconsistencies
- recommended final structure
- safe edit order
- sections to keep, move, rewrite, or delete

### T-02: Apply The Introduction Draft Into README

Prompt:

```text
Read README.md and context/ai_introduction.md.
Insert or rewrite the `I. INTRODUCTION` section using the final six headers:
Abstract, Background, Challenges, Downsides, Expectations, Foundations.
Keep the four-major-sentence structure under each header.
Do not touch unrelated README sections.
```

Useful because:

- the introduction is already drafted in context
- README still needs a clean, coherent version
- this lets you keep writing other sections while Codex handles careful merging

Expected output:

- patched README introduction
- corrected table of contents spelling
- summary of exact sections changed

### T-03: Nav Role Consistency Pass

Prompt:

```text
Read README.md and context/ai.md.
Check every mention of `cpp`, `doc`, `edu`, `fun`, `gen`, `sim`, `tag`, and
`yps`.
Make the nav names, roles, boundaries, and descriptions consistent.
Write findings first, then apply safe wording fixes only if they are local and
unambiguous.
```

Useful because:

- the nav system is the backbone of CP4CPP
- older conversations used `viz`, `oai`, `sim`, and other names inconsistently
- every nav must be easy to explain and hard to confuse with another nav

Expected output:

- consistency report
- patched role descriptions if safe
- list of unresolved naming decisions

### T-04: README Contradiction And Drift Review

Prompt:

```text
Review README.md as a strict project reviewer.
Find contradictions, repeated ideas, old naming, vague claims, broken logic,
and places where the document drifts away from CP4CPP's real vision.
Prioritize correctness and maintainability over nicer wording.
Do not edit files. Write findings into context/readme_drift_review.md.
```

Useful because:

- CP4CPP has many old drafts and generated variants
- some old ideas may still be useful, but not all belong in the final README
- this catches confusion before the README becomes harder to maintain

Expected output:

- prioritized findings
- file and line references
- suggested fix direction for each issue
- short list of high-risk sections

### T-05: Glossary And Acronym Table

Prompt:

```text
Read README.md, context/ai.md, and context/ai_introduction.md.
Create a glossary and acronym table for CP4CPP terms.
Include navs, MICRO, TAG, SIM, YPS, OAI, SIGMA, SPYLIB, FINSEQ, MONSEQ, SPOG,
TEMP, and any other repeated project terms.
Write the result into context/glossary.md.
```

Useful because:

- the project uses many acronyms
- readers need plain meanings before they can trust the structure
- a glossary reduces README length and prevents repeated explanations

Expected output:

- term
- recommended expansion
- plain meaning
- public or internal status
- where it should be used

### T-06: Contributor Philosophy And Standards Draft

Prompt:

```text
Read README.md and context/ai.md.
Draft a contributor-facing philosophy section for CP4CPP.
It should explain MICRO, MUST/SHOULD/MAY, nav boundaries, controlled reuse,
negative-profit maintenance, and the standard for accepting content.
Write it into context/contributor_philosophy.md.
```

Useful because:

- CP4CPP is community-facing
- contributors need rules before the project grows
- this can later become `CONTRIBUTING.md`

Expected output:

- contribution philosophy
- content acceptance rules
- nav ownership rules
- maintenance expectations
- examples of good and bad additions

### T-07: README Claim Verification Against Repo

Prompt:

```text
Read README.md and inspect the repository.
List claims in README.md that are already supported by files, partly supported,
or not yet supported.
Focus on project structure, navs, docs, scripts, MkDocs setup, deployment files,
tests, and assets.
Write the result into context/readme_claim_check.md.
```

Useful because:

- a README should not promise more than the repo currently supports
- this separates current reality from future vision
- it helps you decide what wording should say "is", "will", or "aims to"

Expected output:

- supported claims
- partial claims
- unsupported claims
- recommended wording changes
- implementation gaps

### T-08: Convert Old AI Context Into Clean Project Notes

Prompt:

```text
Read the files in context/, especially the HTML conversations and trash.md.
Extract only durable project decisions, rejected ideas, open questions, and
useful writing fragments.
Write clean notes into context/project_notes.md.
Do not copy long transcript content.
```

Useful because:

- the HTML files are large and noisy
- important decisions are buried in old conversations
- clean notes are easier to use than full chat exports

Expected output:

- accepted decisions
- rejected or outdated ideas
- open questions
- reusable wording fragments
- source file references

## Implementation And Repo Tasks

### T-09: MkDocs And Run Workflow Audit

Prompt:

```text
Inspect mkdocs.yml, run.py, run.bat if present, py/ scripts, requirements files,
and related config.
Compare the current workflow against the intended behavior in context/ai.md:
plain run command, bootstrap, generated config refresh, YAML fragments, and safe
handling of Sass or plugin failures.
Write findings into context/mkdocs_workflow_audit.md.
Apply small safe fixes only if they are clearly correct.
```

Useful because:

- the old conversation contains real Windows Python and MkDocs setup issues
- a working local docs command is needed before README promises are useful
- this can improve developer experience directly

Expected output:

- current workflow map
- missing files or broken assumptions
- recommended command
- safe patches if obvious
- remaining manual decisions

### T-10: Domain Rename Audit From `es.ac.vn` To `cp4cpp.com`

Prompt:

```text
Search the repo for `es.ac.vn`, old domain references, old project names, and
hard-coded URLs.
Classify each occurrence as safe to replace, needs review, or should stay.
Write the audit into context/domain_rename_audit.md.
Do not edit files unless every replacement is clearly safe.
```

Useful because:

- README and previous context mention moving from `es.ac.vn` to `cp4cpp.com`
- domain changes can break config, links, deployment, and docs
- a cautious audit prevents blind replacements

Expected output:

- occurrence table
- replacement recommendation
- files needing manual review
- safe patch plan

### T-11: MkDocs Navigation And Page Inventory

Prompt:

```text
Inspect docs/, mkdocs.yml, and any generated navigation config.
Create an inventory of existing pages and compare it with the intended eight
navs: cpp, doc, edu, fun, gen, sim, tag, yps.
Write the result into context/nav_inventory.md.
```

Useful because:

- README nav claims should match the real docs tree
- missing or misplaced pages should be known early
- this prepares the project for a cleaner site structure

Expected output:

- docs tree summary
- nav coverage table
- misplaced pages
- missing starter pages
- recommended page moves or stubs

### T-12: Link, Asset, And Path Audit

Prompt:

```text
Scan README.md, docs/, mkdocs.yml, and context Markdown files for local links,
image links, anchors, and paths.
Find broken local references, suspicious absolute paths, external image hotlinks,
and inconsistent path styles.
Write findings into context/link_asset_audit.md.
```

Useful because:

- old drafts include HackMD images and copied links
- broken links damage README trust quickly
- link cleanup is useful while the README is still being written

Expected output:

- broken or suspicious links
- external assets that should be mirrored or removed
- anchor issues
- recommended fixes

### T-13: Validation Script Proposal Or Implementation

Prompt:

```text
Inspect the repo scripts and tests.
Design or implement a small validation command that checks README structure,
required headings, forbidden placeholder text, common spelling mistakes, and
basic link sanity.
Prefer existing project patterns.
Write docs for how to run it.
```

Useful because:

- CP4CPP has strict writing and structure rules
- repeated manual checks are easy to forget
- validation makes README quality easier to preserve

Expected output:

- script or proposal
- list of checks
- command to run
- sample output
- test or manual verification

### T-14: CI And Deployment Review

Prompt:

```text
Inspect .github/, wrangler.toml, mkdocs config, and deployment-related files.
Review whether the current CI and deployment setup matches a MkDocs-based
CP4CPP site.
Find missing checks, risky assumptions, and domain-related problems.
Write findings into context/ci_deploy_review.md.
```

Useful because:

- README may describe a public website
- CI and deployment should support the project claims
- this can catch broken hosting assumptions early

Expected output:

- current CI map
- deployment flow summary
- risks
- recommended checks
- safe fixes if requested

### T-15: Page Template Set For The Eight Navs

Prompt:

```text
Using context/ai.md and README.md, create Markdown page templates for the eight
navs: cpp, doc, edu, fun, gen, sim, tag, yps.
Each template should include purpose, scope, prerequisites, content rules,
examples, cross-links, and maintenance notes.
Write them into context/page_templates.md unless I ask you to create files in
docs/.
```

Useful because:

- templates convert philosophy into authoring practice
- each nav needs a different page shape
- this helps future contributors write consistent pages

Expected output:

- eight page templates
- shared front matter if relevant
- required and optional sections
- acceptance checklist per nav

### T-16: Repo Cleanup And File Ownership Plan

Prompt:

```text
Inspect the repository structure and git status.
Identify generated files, old files, context files, docs files, scripts, tests,
and deployment files.
Propose a file ownership and cleanup plan.
Do not delete anything.
Write the plan into context/repo_cleanup_plan.md.
```

Useful because:

- the repo currently has many changed, deleted, and untracked files
- old context files are useful but should not stay mixed with final docs forever
- cleanup planning reduces accidental deletion or messy commits

Expected output:

- file groups
- keep/move/archive/delete recommendations
- generated file policy
- commit grouping suggestion
- risks before cleanup

## Higher-Value Long Tasks

### T-17: Full README Rewrite Patch

Prompt:

```text
Read README.md, context/ai.md, context/ai_introduction.md, and context/trash.md.
Rewrite README.md into a coherent project document while preserving useful
existing content.
Keep the selected outline, remove duplicated old drafts, fix obvious spelling
issues, and keep nav descriptions consistent.
Apply the patch and summarize all changed sections.
```

Use this when:

- you want Codex to take over the README for a serious cleanup pass
- you are ready for larger edits
- you accept that sections may be moved or rewritten

Expected time:

- long enough for a real structural pass

### T-18: Build A README Quality Checklist

Prompt:

```text
Using README.md and the context files, create a README quality checklist for
CP4CPP.
The checklist should cover structure, tone, nav consistency, claims, links,
licenses, examples, contribution rules, and future maintenance.
Write it into context/readme_quality_checklist.md.
```

Use this when:

- you want a reusable checklist before each README rewrite
- you want standards that are not tied to one draft

Expected time:

- medium to long

### T-19: Design The `CONTRIBUTING.md` File

Prompt:

```text
Read README.md and context/ai.md.
Create a full CONTRIBUTING.md draft for CP4CPP.
Include contribution philosophy, nav ownership, writing rules, content review,
examples, licensing expectations, and maintenance burden.
Write it into CONTRIBUTING.md.
```

Use this when:

- the README has enough project identity
- you want the community-facing rules to become a real repo file

Expected time:

- long enough to create a meaningful contributor document

### T-20: Create A Project Roadmap From README And Context

Prompt:

```text
Read README.md and context/ai.md.
Create a practical project roadmap with phases, deliverables, risks, and
verification steps.
Separate README/documentation work from site implementation work.
Write it into context/roadmap.md.
```

Use this when:

- you want to turn the vision into build order
- you need a realistic next-month or next-release plan

Expected time:

- long enough for meaningful planning and prioritization

## Best First Requests

If you are writing README.md right now, the most useful first requests are:

1. Do T-01 to clean the structure before more writing.
2. Do T-02 to place the introduction draft into README.
3. Do T-03 to make the eight navs consistent.
4. Do T-04 to catch contradictions after your next writing pass.
5. Do T-11 to compare README nav claims with the real docs tree.

## Notes For Codex

When doing any task from this file:

- read the relevant files before editing
- keep edits scoped to the requested task
- do not delete user context files unless explicitly asked
- do not rewrite unrelated README sections during small tasks
- prefer writing analysis into `context/` when the user asks for audit-only work
- use `context/ai.md` as the cleaned project context
- use `context/ai_introduction.md` as the current introduction draft source
- treat `context/trash.md` as a useful but messy old draft source
- keep the project voice practical, direct, and serious
