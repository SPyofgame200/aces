# AI Rule Index

Context:

- This file is the project rule index for the old CP4CPP archive work.
- The workspace lives at E:\Project\es.ac.vn.
- The folder name is legacy.
- The active public host is old.cp4cpp.com.
- ESACVN is a legacy codename for this workspace and older context files.
- Detailed rules live in context/ai_rule_*.md.
- AGENT.md stays small and points here.
- Autonomous research rule lives in context/ai_rule_autonomous_research.md.

MUST:

- MUST read this index before each old CP4CPP archive task.
- MUST choose the relevant rule files before acting.
- MUST keep the old CP4CPP archive as the active project.
- MUST treat old.cp4cpp.com as the canonical public host.
- MUST use context rule files as the project rule source.
- MUST treat platform, safety, and direct user instructions as higher authority.
- MUST use ai_rule_autonomous_research.md when the user asks for own research jobs.

MAY:

- MAY create more ai_rule files when a repeated rule area appears.
- MAY update this index when a new rule file is added.
- MAY use this file as the first recovery point after context loss.
- MAY route broad continue prompts to context/ai_autonomous_research.md.

SHOULD:

- SHOULD keep rule files short enough for every agent pass.
- SHOULD keep examples local to the old CP4CPP archive workspace.
- SHOULD record project facts in rule files only after local verification.

AVOID:

- AVOID reading separate CP4CPP project contexts during old CP4CPP archive tasks.
- AVOID treating es.ac.vn as the current public deployment target.
- AVOID mixing unrelated tracks into old CP4CPP archive work.
- AVOID placing project rules outside context except AGENT.md.

Guide:

- Start with this file.
- Pick one or more detail files.
- Read local source files.
- Act on the user request.
- Verify touched files.
- Report the result.

Example:

- User asks for MkDocs research.
- Read ai_rule_index.md, ai_rule_project.md, ai_rule_research.md, and ai_rule_mkdocs.md.
- Write research under context.

Example:

- User asks for useful own research while busy.
- Read ai_rule_index.md, ai_rule_research.md, and ai_rule_autonomous_research.md.
- Continue from context/ai_autonomous_research.md.

TOML summary:

[summary]
rule = "index"
cave = "Read index first. Pick rule file. Old CP4CPP archive. Host old.cp4cpp.com."

[priority]
one = "platform"
two = "safety"
three = "user"
four = "AGENT.md"
five = "context ai rules"
