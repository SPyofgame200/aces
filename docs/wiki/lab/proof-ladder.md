---
title: Proof Ladder
tags:
  - Proof.Ladder
---

# Proof Ladder

A Proof Ladder breaks an explanation into claims that can be checked one at a time. It is meant for topics where students often understand the code before they understand why the code is correct.

The layout should work without animation. Scrolling can help later, but the first version must remain readable as plain content.

<div class="aces-proof-ladder" markdown>

<div class="aces-proof-step" markdown>
### Name The State

Write exactly what the state stores, including the meaning of every index and bit.
</div>

<div class="aces-proof-step" markdown>
### State The Invariant

Explain what stays true before and after every transition.
</div>

<div class="aces-proof-step" markdown>
### Test A Counterexample

Show a tempting wrong interpretation and a small input that breaks it.
</div>

<div class="aces-proof-step" markdown>
### Prove The Transition

Show why every transition preserves the invariant and covers the intended cases.
</div>

<div class="aces-proof-step" markdown>
### Bound The Cost

Count states and transitions from the same definitions used in the proof.
</div>

</div>

## Practical Use

- Use for DP, graph invariants, greedy proofs, and data structure correctness.
- Keep each step short enough to be reviewed in isolation.
- Add code only after the state and invariant are clear.
- Add failure examples before the final proof when the wrong idea is common.

## Next Step

Rewrite one subsection of DP SOS as a Proof Ladder. Keep the original content until the ladder version is verified against examples.
