# Bug Report

**Project:** AP (Avantage)
**Report ID:** BR-20261119-001
**Test Cycle:** AP-2553 bug re-test — "The roadside contract page shows "Product Summary" and "Owner identification" and has no "Financing information" section in the left column" — run folder no-sprint
**Date:** 2026-11-19
**Reported by:** QA Agent — Bug Reporter Skill (stlc-worker, QA batch 2026-11-19, plan P12 bug re-test, Wave 2 slot 3)
**Source:** qa-artifacts/3-test-cases/AP2553_TestCases_001-003.md — Execution Log qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2553_2026-11-19.md (first run + "Re-run (s4c)")
**Environment:** Dev (https://v2dev.garantieavantageplus.ca)

| Metric | Value |
|---|:---:|
| Total defects | 0 |
| Critical | 0 |
| High | 0 |
| Medium | 0 |
| Low | 0 |
| Tracker tickets created | 0 |

---

## Defect Summary

| Bug ID | TC ID | Title | Severity | Priority | Tracker Ticket | Status |
|---|---|---|:---:|:---:|---|:---:|
| — | — | No defects. After the correct-cases re-run, all 3 test cases passed on Dev and none failed or was blocked, so there is nothing to file. | — | — | — | — |

**Gate C decisions (applied by reviewer):**

- **R3 round 1 (2026-11-19T05:22:14Z), rule C1 — Not a bug** for AP2553_001 step 4 (c),
  AP2553_002 step 4 (c) and AP2553_003 step 4 (b). The first run failed all three cases
  only because the product section is headed "Program Summary" where the cases expected
  "Product Summary". The C1 quote is the bug's own Expected line (requirement capture):
  _"AP-2505 AC 2: left column "Owner information" and "Financing information"; right column
  "Vehicle identification" and "Program Summary" with the Generate Contract button."_ The
  Product/Program naming conflict is AP-2550 question Q-013 (open), judged on AP-2544 /
  AP-2550, not on this bug. Correct-cases rewrote the three conditions to expect
  "Program Summary" and re-ran step 4 read-only on quotes 6874–6876: 3 PASS.
- **R3 round 2 (2026-11-19T05:29:54Z) — no FAIL remains** after the correction
  (3 PASS · 0 FAIL · 0 BLOCKED, 100%). Nothing to file or link; no C rule applies, since
  C1–C4 are decided per FAIL. No tracker search, new ticket or comment was made by this stage.

**Bug re-test flow (routing.md §4).** AP-2553 is itself the bug under re-test. A FAIL here
would have been recorded against AP-2553, never filed as a new bug. None remains: the
roadside contract page now shows "Owner information" (never "Owner identification") on all
three quotes, a "Financing information" card on the quotes with a financing (6874, 6875),
and the right-column section headed "Program Summary" with the Generate Contract button.

---

## Bug Details

None. No test case failed after correction.

**Observations that are not defects of this run** (recorded, not judged — each belongs to
another ticket or to an open question):

- **Financing card on a roadside-only financed quote (quote 6874).** The "Financing
  information" card is shown on a quote with a financing but no GAP or Creditor insurance.
  AP-2546 ("use the current financing form and prefill the fields") and AP-2559 ("without a
  GAP/Creditor insurance … the “Financing information” card is not visible") disagree on
  this; the conflict is for those stories.
- **Bare "Financing information" label on the no-financing quote (quote 6876).** An empty
  "Financing information" legend, marked required, with no fields under it, sits at the
  bottom left of the page.
- **Program Summary financing fields differ from the quote's financing (quotes 6874, 6875).**
  Purchase type reads CASH and Financing company reads "Choose" (AutoCapital Canada not in
  the list), while the quote is financed by AutoCapital Canada. This is AP-2554 (High, In
  Progress); Ken Nguyen accepted on 2026-11-17 that the dealer enters the lender for now.
- **The quote page's top "Generate Contract" link** goes to `/quote/{id}/checkout` (the
  redesigned check-out page); the Roadside row's ⋯ menu still opens
  `/quote/{id}/road-side-protection-create-contract`.

---

## Ticket Update Log

| Date | Ticket | Action | Result |
|---|---|---|---|
| 2026-11-19 | — | None — no FAIL to file or link | — |

The re-test outcome for AP-2553 itself (comment and status) is posted at update-ticket, not here.
