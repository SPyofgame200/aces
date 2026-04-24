# AI Rule Autonomous Research

Context:

- The user may be busy with design, writing, checking, or decisions.
- The agent needs useful old CP4CPP archive research work during those periods.
- The legacy workspace path is E:\Project\es.ac.vn.
- The canonical public host is old.cp4cpp.com.
- Autonomous research belongs under context.
- Autonomous research uses context/ai_autonomous_research.md as its queue.
- Each research collection uses one root file and one matching folder.

MUST:

- MUST start autonomous research when the user asks for own jobs, background research, continue work, or useful work during busy time.
- MUST keep autonomous research output under context.
- MUST choose the highest value queued old CP4CPP archive research job.
- MUST read current rule files and relevant local files first.
- MUST write progress after each iteration.
- MUST add variants, combinations, or follow-up jobs after each useful finding.
- MUST verify files before finishing.
- MUST scan touched files for credential-like strings.

MAY:

- MAY create a new context collection with matching root file and folder.
- MAY expand a job into variants, combinations, matrices, and checklists.
- MAY use web research for current technical facts and primary sources.
- MAY add new research fragments when a topic becomes large.
- MAY mark one job as active for the next iteration.

SHOULD:

- SHOULD pick jobs that help website design, MkDocs structure, deployment quality, content systems, README writing, or archive stability.
- SHOULD record source links, local files, assumptions, risks, decisions, and next jobs.
- SHOULD leave work in a state another agent can continue.
- SHOULD prefer durable artifacts over temporary notes.

AVOID:

- AVOID work outside context during autonomous research.
- AVOID changing runtime config during autonomous research.
- AVOID deleting old files.
- AVOID repeating completed research.
- AVOID weak claims about current technical facts.
- AVOID unrelated tracks unless the user names that track.

Guide:

- Read this file.
- Read context/ai_autonomous_research.md.
- Pick the active job.
- Read local source files.
- Verify current facts from primary sources.
- Write or update one fragment.
- Update progress and next job.
- Run scans.

Example:

- User says find your own jobs while I design.
- Read this file.
- Open context/ai_autonomous_research.md.
- Execute the next queued research job under context/ai_autonomous_research.

TOML summary:

[summary]
rule = "autonomous research"
cave = "User busy. Agent research. Context only. Pick old CP4CPP archive job. Write progress."

[shape]
root = "context/ai_autonomous_research.md"
folder = "context/ai_autonomous_research"
progress = "context/ai_autonomous_research/progress.md"
