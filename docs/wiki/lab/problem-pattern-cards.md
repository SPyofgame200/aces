---
title: Problem Pattern Cards
tags:
  - Problem.Pattern
---

# Problem Pattern Cards

Problem Pattern Cards describe how a problem behaves before listing a solution. They help students decide which idea is reusable and which idea is only a one-time trick.

The goal is to turn practice into structured memory. A learner should be able to scan cards, pick a pattern, and know what to review before solving.

<div class="aces-lab-grid" markdown>

<div class="aces-pattern-card" markdown>
### Subset State DP

<div class="aces-lab-badges">
<span class="aces-lab-badge">DP</span>
<span class="aces-lab-badge">Bitmask</span>
</div>

- State is a subset of elements.
- Transition adds, removes, or splits one element.
- Common bug: mixing mask size with element index.
</div>

<div class="aces-pattern-card" markdown>
### Wrong Greedy Trap

<div class="aces-lab-badges">
<span class="aces-lab-badge">Counterexample</span>
<span class="aces-lab-badge">Proof</span>
</div>

- Local choice feels natural.
- A small counterexample breaks it.
- The correct solution needs an invariant or state.
</div>

<div class="aces-pattern-card" markdown>
### SOS Reuse

<div class="aces-lab-badges">
<span class="aces-lab-badge">Template</span>
<span class="aces-lab-badge">Transform</span>
</div>

- Reuse a subset transform.
- Check whether the problem asks over subsets or supersets.
- Common bug: wrong loop order.
</div>

</div>

## Card Fields

| Field | Reason |
| --- | --- |
| Pattern | Name the reusable idea |
| Signal | Describe how to notice it |
| Prerequisite | State what must be known first |
| Failure mode | Show the common wrong path |
| Reuse path | Link to a real explanation or template |

## Next Step

Create cards for DP Bitmask and DP SOS. After that, generate a small pattern index from tags and front matter instead of hand-maintaining every card.
