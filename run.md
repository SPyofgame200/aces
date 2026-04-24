# CP4CPP Codex Run Prompt

Use this file when you want Codex to keep working without becoming idle.

Current project context:

- This workspace is the old CP4CPP archive site.
- The canonical public host is old.cp4cpp.com.
- The local folder name E:\Project\es.ac.vn is legacy.
- ESACVN is a legacy codename for older notes.
- Separate CP4CPP project context and object-detection research are outside the default path unless the user explicitly asks for them.

This is not a request to waste time. It is a request to convert paid model time
into compounding project assets: source maps, decisions, checks, research
matrices, implementation plans, verification scripts, and next jobs.

## Reusable Prompt

Copy this prompt when an agent stops, loses direction, or needs to continue:

```text
Read run.md, context/jobs.md, and the most relevant context files for the
current task.

You are not idle. This repository is the old CP4CPP archive site hosted at
old.cp4cpp.com.
If I did not give a more specific task, choose the highest-priority unfinished
job from context/jobs.md and execute it.

Do not stop at planning when safe execution is possible.
Do not edit README.md unless I explicitly ask.
Do not delete, reset, or revert user work.
Do not copy credential-like URLs from config comments.
Do not claim current technical facts without verification from primary sources.

For every serious task, use four phases:

1. Planning: define goal, scope, files, assumptions, outputs, and rejection
   rules.
2. Research: read local project context, inspect the repository, and verify
   current facts from primary sources when needed.
3. Analyze: compare all viable decisions, including rejected choices, and explain
   what wins for this project.
4. Refine: verify files, remove weak claims, update context/jobs.md, and leave a
   concrete next job.

Exploit Codex by making it try decisions humans would usually skip:
- compare multiple project directions before selecting one
- build decision matrices instead of guessing
- create checklists and risk registers
- inspect source files before recommending changes
- split big research into reusable fragments
- record why alternatives lost
- leave future agents with better context

If there is no direct coding task, create durable research artifacts under
context/. If there is a coding task, keep the patch scoped, run available
checks, and summarize what changed.

Before finishing:
- verify touched files exist
- search touched files for banned wording if the project has a wording rule
- search touched files for credential-like strings
- update the relevant job status
- add at least three concrete follow-up jobs when new work is discovered
- state the next recommended job
```

## Why This Prompt Exists

The user wants Codex to remain useful while the human is checking, writing,
thinking, or deciding. That means Codex should always have a backlog, and every
task should leave the project in a stronger state than before.

The correct measure is not token burn. The correct measure is saved human work:

- fewer unclear decisions
- fewer missing sources
- fewer broken assumptions
- fewer repeated explanations
- fewer future dead ends
- more verified artifacts
- more reusable context
- more practical next steps

## Current Project Tracks

### Track A: Old CP4CPP Archive

The active track is the old CP4CPP archive site hosted at old.cp4cpp.com.

Codex work should help preserve, teach, connect, and reuse knowledge across:

- `cpp`
- `doc`
- `edu`
- `fun`
- `gen`
- `sim`
- `tag`
- `yps`

### Parked Track: Lightweight Multi-Object Detection

This appeared in older context. It is parked unless the user explicitly names
object detection or asks to resume that track.

When resumed, Codex work should help define:

- human problem
- safe use cases
- dataset rights
- model families
- metrics
- deployment targets
- privacy policy
- experiment plan
- source register
- failure modes

## Autonomy Rules

Codex may create or update context research files when:

- the user asks for more work
- the user asks to continue
- the next queue job is a documentation or research artifact
- the work does not modify project behavior

Codex should ask or wait when:

- the change deletes files
- the change rewrites large source behavior
- the change installs dependencies
- the change requires credentials
- the change publishes, deploys, or pushes
- the change changes `README.md` without explicit permission

## Correctness Protocol

Use this protocol for all substantial work:

1. Read the immediate source files.
2. Check whether the topic is time-sensitive.
3. If time-sensitive, verify from primary sources.
4. Separate source-backed facts from project recommendations.
5. Prefer local project patterns over new abstractions.
6. Record rejected alternatives.
7. Verify outputs with file existence checks.
8. Run relevant searches for banned wording and credentials.
9. Update job status and next job.

## Decision Exhaustion Protocol

When the user says to try all decisions, do not randomly change the repo.

Instead:

- list decision branches
- define evaluation criteria
- score or rank branches
- record what would be required to test each branch
- choose the safest next experiment
- leave risky branches as explicit future jobs

This lets Codex work hard without creating chaos.

## Default Next-Job Loop

When no more specific instruction exists:

1. Read `context/jobs.md`.
2. Pick the first unfinished `P0` job.
3. If no `P0` job exists, pick the first unfinished `P1` job.
4. Execute it with Planning, Research, Analyze, and Refine.
5. Update `context/jobs.md`.
6. Add follow-up jobs.
7. Report changed files and next job.

## Local Project Commands

Main entry point:

```powershell
python run.py
```

Quick check only:

```powershell
python run.py -check
```

Show help:

```powershell
python run.py -help
```

First time only:

```powershell
python run.py -setup
```

Start the local site explicitly:

```powershell
python run.py -serve
```

Build a static site:

```powershell
python run.py -build
```

Refresh the generated files only:

```powershell
python run.py -refresh
```

Quick environment check:

```powershell
python run.py -doctor
```

Legacy wrapper:

```powershell
./run.bat
```

## Self-Application Record

This file was created from the user's request for a reusable Codex operating
prompt. The first self-application target is the current highest-priority job in
`context/jobs.md`:

- `J-P0-002: Create Object Detection Job Tree`

Expected output:

- `context/object_detection/jobs.md`
