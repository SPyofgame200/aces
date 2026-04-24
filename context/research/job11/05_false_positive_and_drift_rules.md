# False Positive And Drift Rules

## False Positive Rules

- broad substring hits do not prove feature usage
- feature names that also exist in asset URLs need exact generated-HTML signatures
- asset-side HTML should not be mixed into content-page budget counts
- global asset hits do not prove local page need

## Historical Drift Rules

- every reused metric must be rechecked against the current workspace before it is repeated as a live finding
- older findings can stay in the research history, but they must be marked as historical when current state differs
- removed blockers should remain in the history and leave behind a guard rule, not a stale active finding

## Current Example

- earlier research recorded `site/.tmp_check` as a real deploy-surface risk
- current workspace check shows `site/.tmp_check` is absent
- correct reading:
  - historical risk: real
  - current state: absent
  - future rule: keep a guard against its return
