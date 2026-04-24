# Task 09 - Narrative Architecture Test

This artifact tests the final headers as a README reading path.

## Planning

Question: what order makes the ten selected headers easiest to read and hardest
to misunderstand?

Inputs:

- Task 01 through Task 08 artifacts
- Current README order
- Reader needs from Task 03
- Score table from Task 08

Order rule:

- The README order should serve understanding, not raw score.
- Early sections must reduce confusion.
- Middle sections must make the project buildable.
- Late sections must protect identity, attribution, and source memory.

## Research

Candidate order A, current order:

1. Introduction
2. Insight
3. Intent
4. Issues
5. Impact
6. Implementation
7. Interaction
8. Integration
9. Identity
10. Influence

Candidate order B, score order:

1. Integration
2. Intent
3. Insight
4. Identity
5. Implementation
6. Introduction
7. Issues
8. Interaction
9. Impact
10. Influence

Candidate order C, implementation-first:

1. Introduction
2. Implementation
3. Integration
4. Interaction
5. Insight
6. Intent
7. Issues
8. Impact
9. Identity
10. Influence

Candidate order D, problem-first:

1. Issues
2. Insight
3. Introduction
4. Intent
5. Impact
6. Implementation
7. Integration
8. Interaction
9. Identity
10. Influence

## Analyze

Order A strengths:

- Starts with definition, which reduces first-contact confusion.
- Moves from reason to direction before listing problems.
- Places impact after issues, so value is an answer to real pain.
- Places implementation before interaction, so flows have concrete parts.
- Places integration after interaction, so the reader sees why flows need
  cross-nav coherence.
- Ends with identity and influence, which protect public posture and source
  memory after the system is understood.

Order B weakness:

- Score order begins with Integration, which is too abstract before the reader
  knows what CP4CPP is.

Order C weakness:

- Implementation arrives before the reader understands why the system exists,
  so navs may look arbitrary.

Order D weakness:

- Problem-first writing can be powerful, but for CP4CPP it delays the project
  definition and may feel like complaint before orientation.

Narrative test:

| Step | Reader Question | Header Answer |
| --- | --- | --- |
| 1 | What is this? | Introduction |
| 2 | Why does it need to exist? | Insight |
| 3 | What is it trying to protect? | Intent |
| 4 | What can go wrong? | Issues |
| 5 | What changes if it works? | Impact |
| 6 | How is it built? | Implementation |
| 7 | How do people use and improve it? | Interaction |
| 8 | How do parts stay connected? | Integration |
| 9 | What kind of project is it publicly? | Identity |
| 10 | What shaped it? | Influence |

## Refine

Final order recommendation:

```text
I. INTRODUCTION
II. INSIGHT
III. INTENT
IV. ISSUES
V. IMPACT
VI. IMPLEMENTATION
VII. INTERACTION
VIII. INTEGRATION
IX. IDENTITY
X. INFLUENCE
```

Section transition rules:

- Introduction should end by making Insight necessary.
- Insight should end by making Intent necessary.
- Intent should end by making Issues honest rather than negative.
- Issues should end by making Impact practical rather than promotional.
- Impact should end by making Implementation credible.
- Implementation should end by making Interaction usable.
- Interaction should end by making Integration necessary.
- Integration should end by making Identity visible.
- Identity should end by making Influence responsible.

Result for Task 10:

- Produce the final top-ten recommendation with score, role, reasoning, and
  placement guidance.

