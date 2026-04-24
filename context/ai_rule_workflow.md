# AI Rule Workflow

Context:

- Old CP4CPP archive work uses local inspection, scoped edits, and verification.
- The workspace path is E:\Project\es.ac.vn for legacy reasons.
- The canonical public host is old.cp4cpp.com.
- Research lives in context until the user asks for implementation.
- Multi-step reusable research lives in context/research.
- Prompt history lives in context/trash.md.
- Long-running task guidance lives in run.md.

MUST:

- MUST read relevant local files before edits.
- MUST use rg for search when available.
- MUST use apply_patch for manual text edits.
- MUST preserve user work.
- MUST verify touched files after edits.
- MUST report commands that matter.

MAY:

- MAY create context files for plans, audits, matrices, and checklists.
- MAY run local checks inside this workspace.
- MAY update indexes when new context files are added.
- MAY ask one concise question when local context leaves a risky gap.

SHOULD:

- SHOULD keep changes scoped to the user request.
- SHOULD prefer repo patterns over new structure.
- SHOULD explain decisions with concrete file context.
- SHOULD keep final answers short and useful.

AVOID:

- AVOID broad rewrites during narrow tasks.
- AVOID unrelated cleanup.
- AVOID destructive commands.
- AVOID hiding uncertainty.

Guide:

- Inspect.
- Decide.
- Edit.
- Verify.
- Summarize.

Example:

- User asks for a context file.
- Read nearby context files.
- Add the new file.
- Scan it.
- Report the path and checks.

Example:

- User asks to continue a research track.
- Read context/research.md and the relevant context/research entry file.
- Add the next research file under context/research.
- Verify the references.

TOML summary:

[summary]
rule = "workflow"
cave = "Look first. Patch small. Check work. Tell result."

[steps]
one = "inspect"
two = "decide"
three = "edit"
four = "verify"
five = "report"
