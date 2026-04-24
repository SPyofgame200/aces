# Task 07 - Stewardship And Negative-Profit Filter

This artifact checks whether the candidate spine can handle license, attribution,
anti-extraction, and long-term stewardship without overloading the README.

## Planning

Question: which headers are required to keep CP4CPP responsible about reuse,
identity, contributor effort, and anti-extraction language?

Inputs:

- Task 01 through Task 06 artifacts
- GitHub license guidance
- Open Source Definition
- Creative Commons BY-NC-SA 4.0
- GNU AGPLv3
- Open Source Guides legal page
- CP4CPP local anti-extraction notes

Stewardship rule:

- The README can explain culture and direction.
- License files define legal permission.
- Contributor docs define participation rules.
- Identity docs define naming, attribution, and brand boundaries.
- No README header should pretend to solve all legal or governance concerns.

## Research

Source-backed stewardship points:

- GitHub license guidance supports adding an explicit license so users know
  what they can do with repository content.
- The Open Source Definition requires permissions that do not discriminate
  against fields of endeavor, which matters if CP4CPP wants non-commercial
  restrictions for content.
- Creative Commons BY-NC-SA supports attribution, non-commercial use, and
  share-alike for creative content.
- GNU AGPLv3 is relevant for software source distribution in network-service
  settings, not for every kind of educational content.
- Open Source Guides separates legal choices from project culture and community
  management.

Local stewardship pressure:

- CP4CPP wants anti-extraction language, but hostile language would reduce
  trust.
- CP4CPP wants forkability, but forkability should carry quality and attribution
  responsibility.
- CP4CPP wants community work, but needs standards to avoid becoming a content
  dump.
- CP4CPP wants source memory, which belongs in Influence and attribution docs.

## Analyze

Header stewardship roles:

| Header | Stewardship Job |
| --- | --- |
| Intent | States what CP4CPP protects and refuses. |
| Issues | Names extraction, stale content, drift, and maintenance debt as risks. |
| Impact | Defines value without commercial promises. |
| Implementation | Points legal and contribution details to proper files. |
| Interaction | Defines contribution and review paths. |
| Integration | Prevents undocumented reuse from scattering responsibility. |
| Identity | Houses naming, tone, attribution, anti-extraction posture. |
| Influence | Records inspirations, borrowed ideas, prior failures, and source credit. |

Candidate filters:

- Indemnity: reject as README top-level. It belongs in license/legal policy only
  if needed.
- Immunity: reject as README top-level. It sounds like legal protection, not a
  reader need.
- Interdiction: reject as README top-level. It sounds prohibitive and can make
  the project hostile.
- Infringement: reject as README top-level. It belongs under license and
  attribution policy.
- Impersonation: reject as README top-level. It belongs under Identity policy.
- Imprint: strong subtopic under Identity, not broader than Identity.
- Integrity: strong contributor standard, not broader than Intent or Issues.

## Refine

Stewardship conclusion:

- Intent, Identity, and Influence are non-negotiable if the README is expected
  to carry negative-profit and anti-extraction ideas responsibly.
- Issues is also necessary because it names internal failure modes, not only
  external misuse.
- Legal-heavy candidates should not replace public-facing headers.

Safe public wording rule:

- Use "anti-extraction" when describing project culture.
- Use "license files" when describing legal permissions.
- Use "attribution" and "source memory" when describing influence.
- Avoid hostile labels for people who copy, fork, or learn from the work.

Result for Task 08:

- Score the final and secondary candidates with stewardship included.

