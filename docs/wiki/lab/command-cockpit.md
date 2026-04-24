---
title: Command Cockpit
tags:
  - Command.Cockpit
---

# Command Cockpit

Command Cockpit is a future control surface for ESACVN. It should help a returning student jump to search, tags, source memory, reading mode, and nearby topics without scanning the whole navigation tree.

This page is only the product contract. The first version should use existing search and tags. A custom command menu should wait until the content model is stable.

## Candidate Commands

| Command | Action | Current source |
| --- | --- | --- |
| Search concept | Open site search with current keyword | Material search |
| Browse tags | Jump to the tags index | Material tags |
| Show source memory | Jump to the page trust block | Source Memory Panel |
| Continue path | Open the next page in a learning route | Future front matter |
| Review mistakes | Jump to common traps and counterexamples | Future pattern cards |

## Constraints

- Keyboard access must work before visual polish.
- Mobile must use the same command list with touch-friendly targets.
- Commands must be useful on static hosting.
- No account, analytics, or remote service should be required.
- Heavy JavaScript should wait until search, tags, and page metadata are stable.

## Next Step

Use the tags index and lab navigation as the first command targets. After several real pages carry Source Memory and pattern metadata, design the command menu around those stable targets.
