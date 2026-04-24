---
title: Feature Lab
tags:
  - Archive.Health
---

# Feature Lab

The Feature Lab is where ESACVN tests website ideas before they become part of the main learning experience.

These pages turn the current research backlog into practical interface patterns for competitive programming education. Each idea starts as static Markdown first, because static pages are easier to audit, preserve, translate, and deploy.

<div class="aces-lab-grid" markdown>

<div class="aces-lab-card" markdown>
### Source Memory

Track where a page came from, why it still matters, and what maintenance state it has.

[Open plan](source-memory.md){ .md-button }
</div>

<div class="aces-lab-card" markdown>
### Problem Pattern Cards

Group problems by technique, failure mode, prerequisite, and reuse value.

[Open plan](problem-pattern-cards.md){ .md-button }
</div>

<div class="aces-lab-card" markdown>
### Proof Ladder

Turn hard explanations into ordered claims, invariants, counterexamples, and checks.

[Open plan](proof-ladder.md){ .md-button }
</div>

<div class="aces-lab-card" markdown>
### Command Cockpit

Plan a keyboard-first control surface for search, navigation, and study modes.

[Open plan](command-cockpit.md){ .md-button }
</div>

</div>

## Promotion Rules

- Start as a lab page.
- Use existing Material and Markdown features first.
- Add custom JavaScript only when static content cannot solve the real task.
- Keep privacy, offline builds, and old archive hosting in scope.
- Promote only after `python run.py -check` passes.

## Current Decision

The first public integration is tags plus these lab pages. The next safe step is to apply Source Memory blocks to a small number of real wiki pages, then decide whether they deserve a template or partial.
