# Batch 04 - Failure And Quality

These headers make failure explicit without turning it into decoration. They
help CP4CPP stay honest about cost, risk, and maintenance debt.

## 031. I. INSPECTION

- Major: Define how content, code, navs, and claims are checked.
- Minor: Include review checklists, source verification, build checks, and
  readability passes.
- What: Inspection is deliberate examination before trust.
- Why: Educational projects decay when nobody checks old claims.
- How: Use reviewer questions tied to CP4CPP standards.
- MUST: Inspect correctness, attribution, and nav fit.
- SHOULD: Check examples against edge cases.
- MAY: Add automated validation where it is reliable.

## 032. I. INVESTIGATION

- Major: Explain how CP4CPP studies problems before choosing a structure.
- Minor: Include ecosystem research, failed attempts, user needs, and comparable
  resources.
- What: Investigation is research before design.
- Why: A nav or tool should not exist only because a name sounds good.
- How: Gather evidence, summarize alternatives, and write the decision.
- MUST: Separate source-backed findings from personal inference.
- SHOULD: Keep research fragments in `ai_readme/` or context files.
- MAY: Promote stable findings into README later.

## 033. I. INCIDENTS

- Major: Record meaningful failures, breakages, and project mistakes.
- Minor: Include what happened, why it mattered, what changed, and what remains
  risky.
- What: Incidents are failures worth learning from.
- Why: CP4CPP claims failure is design evidence, so it needs a place to store
  that evidence.
- How: Use short postmortems with no blame and clear follow-up.
- MUST: Preserve lessons from repeated failure patterns.
- SHOULD: Distinguish technical incidents from content and community incidents.
- MAY: Link incidents to rewritten standards.

## 034. I. INFRACTIONS

- Major: Define actions that violate project standards.
- Minor: Include plagiarism, attribution removal, low-quality generated content,
  misleading claims, and hostile extraction.
- What: Infractions are broken rules, not merely stylistic differences.
- Why: A community project needs boundaries before conflict.
- How: List unacceptable actions and explain the harm.
- MUST: Be clear enough for maintainers to enforce.
- SHOULD: Keep the wording factual rather than angry.
- MAY: Include escalation paths in contributor docs.

## 035. I. IMPEDIMENTS

- Major: Identify barriers that slow or block CP4CPP's progress.
- Minor: Include time, money, review effort, tool maintenance, unclear owners,
  and content debt.
- What: Impediments are obstacles to useful progress.
- Why: Negative-profit is more believable when the burdens are concrete.
- How: Document blocker, cost, current workaround, and desired resolution.
- MUST: Avoid pretending hard work is free.
- SHOULD: Prioritize impediments that affect many navs.
- MAY: Keep a public backlog for major burdens.

## 036. I. INEFFICIENCY

- Major: Explain where effort is wasted and how CP4CPP reduces that waste.
- Minor: Include repeated explanations, duplicated templates, scattered links,
  and unreviewed rewrites.
- What: Inefficiency is unnecessary cost in learning or maintenance.
- Why: The project exists partly to spend writer effort wisely.
- How: Move repeated work into canonical pages and reusable structures.
- MUST: Name the waste before proposing a fix.
- SHOULD: Replace repetition with links when meaning stays the same.
- MAY: Keep purposeful duplication when the user need differs.

## 037. I. INCONSISTENCY

- Major: Track conflicts in names, tags, roles, examples, style, and claims.
- Minor: Include nav naming, acronym drift, hierarchy mismatch, and version
  conflicts.
- What: Inconsistency is a trust and maintenance problem.
- Why: Learners cannot build a map from contradictory signals.
- How: Maintain naming rules and review content against them.
- MUST: Fix conflicts that change meaning.
- SHOULD: Prefer one canonical term per concept.
- MAY: Keep aliases if they redirect clearly.

## 038. I. INSTABILITY

- Major: Identify parts of the project that change too often to be canonical.
- Minor: Include experiments, unfinished tools, volatile APIs, draft taxonomy,
  and unstable visualizations.
- What: Instability is change risk.
- Why: Stable readers should not depend on fragile drafts.
- How: Mark status and keep unstable work away from canonical paths.
- MUST: Label experimental material.
- SHOULD: Define what would make it stable.
- MAY: Publish unstable work as research if clearly marked.

## 039. I. INCOMPLETENESS

- Major: Be honest about missing content, weak coverage, and unfinished ideas.
- Minor: Include topics not covered, pages needing examples, tools not yet
  maintained, and navs still forming.
- What: Incompleteness is known absence.
- Why: Honest gaps build more trust than pretending total coverage.
- How: Mark missing pieces with next action and reason.
- MUST: Avoid claiming completeness where it does not exist.
- SHOULD: Prioritize gaps that block learning paths.
- MAY: Let contributors adopt bounded missing pieces.

## 040. I. IRREVERSIBILITY

- Major: Identify decisions that become costly to undo.
- Minor: Include public URLs, license choices, nav names, canonical IDs, and
  contributor expectations.
- What: Irreversibility is future lock-in.
- Why: Some choices shape the project for years.
- How: Require higher review for decisions that are hard to reverse.
- MUST: Treat licenses, attribution, and public identity as serious decisions.
- SHOULD: Record why irreversible choices were made.
- MAY: Use temporary names before public commitment.
