---
title: Source Memory Panel
tags:
  - Source.Memory
  - Archive.Health
---

# Source Memory Panel

A Source Memory Panel records the trust context of an old page. It helps a reader know whether the material is original, recovered, adapted, stable, or still waiting for review.

This is useful for ESACVN because the archive is old, mixed, and educational. A recovered explanation can still be valuable, but the page should tell readers what confidence level it has.

<div class="aces-source-memory" markdown>
<div class="aces-lab-badges">
<span class="aces-lab-badge">Recovered</span>
<span class="aces-lab-badge">Needs Review</span>
<span class="aces-lab-badge">CP Topic</span>
</div>

<dl>
<dt>Origin</dt>
<dd>Old CP4CPP note, recovered into ESACVN.</dd>
<dt>Status</dt>
<dd>Readable, but still needs source cleanup and example verification.</dd>
<dt>Prerequisites</dt>
<dd>Bit operations, basic dynamic programming, subset enumeration.</dd>
<dt>Reuse</dt>
<dd>Reference page, class note, contest review, and prerequisite map.</dd>
</dl>
</div>

## Fields

| Field | Purpose | Required |
| --- | --- | --- |
| Origin | Tell where the page came from | Yes |
| Status | State current confidence | Yes |
| Prerequisites | Connect the page to prior knowledge | Yes |
| Related pages | Point to nearby material | Recommended |
| Last verified | Record the last meaningful check | Recommended |
| Open issues | Keep future cleanup visible | Recommended |

## Practical Use

- Put the panel near the top of long recovered pages.
- Keep the text factual and short.
- Use status labels such as stable, draft, recovered, needs source, needs test, or old style.
- Link the panel to real follow-up work only when that work exists.

## Next Step

Apply this panel to one DP page and one special page. If the pattern stays readable, move it into a reusable include or theme partial.
