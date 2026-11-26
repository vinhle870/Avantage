# Test Execution Report

> **Filed in Jira 2026-11-26** (drafts posted on the QA's request): BUG-A → **AP-2585** · BUG-B → **AP-2586** · BUG-C → **AP-2587** · BUG-D → **AP-2588** (all Medium) · "AP-2504 BUG-005" → **AP-2580**. Story comment 19622. Read "pending — draft" / "BUG-x (draft)" below as these keys.

**Report ID:** TR-20261123-2545
**Project:** Avantage Plus v2 — Dealer portal
**Test Cycle:** AP-2545 — Standardize the owner form when generating a contract (single-ticket STLC run, run folder no-sprint; batch 2026-11-23, draft mode)
**Application version:** Not known — Dev does not show a build number
**Date:** 2026-11-23
**Prepared by:** QA Agent — Test Reporter Skill
**Environment:** Dev — `https://v2dev.garantieavantageplus.ca/`, Dealer portal (dealer 1380, "Test QA staging"). Staging was not checked.

---

## Verdict

> # ❌ FAIL — Not Ready for Release

**Rationale:** 7 of 12 test cases passed (58.3%), below the 90% this story needs. All five failures are the owner card itself on the five Generate Contract pages (four new Medium bug drafts, BUG-A to BUG-D, plus AP-2555 and the AP-2504 run's draft BUG-005 for the heading). No High or Highest bug is open and no Blocking question is open. The story stays in QC.

---

## Executive Summary

The QA agent tested on Dev whether the owner card on the five product Generate Contract pages (extended warranty, Esthetic protection, GAP, creditor insurance, roadside protection) now matches the quote's client form, and whether a successful generation writes the edited owner back to the client.

What works:
- On all five products, a successful Generate Contract saves every owner value edited on the page to the quote's client (last name, company, address, city, work phone; on the warranty page also a new province and postal code). The client's Indian status certificate, drivers license and both checkboxes stay unchanged.
- An emptied last name is refused: the error and a count of "1" appear inside the owner card, no contract is created and the client is not changed.
- After one product's contract saves an edited owner, the next product's page pre-fills the new values.
- Every shown owner input is pre-filled and editable, and Province is a drop-down with the client form's list on every page.

What fails — no page's owner card matches the client form yet:
- The heading is "Owner identification" on four pages (warranty, Esthetic, GAP, creditor); only the roadside page says "Owner information".
- The Indian status certificate and/or Drivers license are still shown on the warranty, GAP, creditor and roadside pages.
- Inputs are missing: Distributor name (warranty, Esthetic, roadside), Address 2 (Esthetic), Company and Work phone (roadside).
- Inputs are added that the client form does not have: a required Date of birth (GAP, creditor) and a Tax exemption band (roadside).

Six contracts were created on Dev for the tests (two warranty, one Esthetic, one Chubb GAP, one Chubb creditor, one AutoShield roadside); none was cancelled.

---

## Test Metrics

| Metric | Value |
|---|:---:|
| Test cases designed | 12 |
| Executed | 12 |
| Passed | 7 |
| Failed | 5 |
| Blocked | 0 |
| Skipped | 0 |
| **Pass rate** | **58.3% (7 ÷ (12 − 0 skipped))** |
| New bugs (drafts) | 4 — BUG-A, BUG-B, BUG-C, BUG-D (all Medium) |
| Existing bugs linked | AP-2555 (comment draft) · AP-2504 BUG-005 (draft, not yet filed) |
| Execution window | 2026-11-23T14:38:22Z → 14:51:47Z |

| Priority | Total | Pass | Fail |
|---|:---:|:---:|:---:|
| High | 10 | 5 | 5 |
| Medium | 2 | 2 | 0 |

---

## Exit Criteria Assessment

| Criterion | Target | Actual | Met |
|---|---|---|:---:|
| Pass rate | ≥ 90% (`story_pass_threshold`) | 58.3% | ❌ |
| No open High/Highest bug from this run | 0 | 0 | ✅ |
| No open Blocking question | 0 | 0 (all 10 questions Answered or Accepted) | ✅ |
| Every case executed | 12 | 12 | ✅ |
| Every FAIL filed or linked | 5 | 5 (4 new drafts + 2 links) | ✅ (draft) |

---

## Requirement Coverage

| Requirement | Cases | Result |
|---|---|---|
| REQ-001 — "Owner information" heading on the five pages | 001, 003, 005, 007, 009 | ❌ — correct on roadside only |
| REQ-002 — same inputs as the client form, pre-filled, editable, nothing extra | 001, 003, 005, 007, 009, 012 | ❌ — pre-fill and editing pass on all; the input set is wrong on all five pages |
| REQ-003 — Indian status certificate, Drivers license and the two checkboxes not shown | 001, 003, 005, 007, 009 | ❌ — checkboxes absent everywhere; ISC/DL still shown on four pages (Esthetic passes) |
| REQ-004 — successful generation updates the client; hidden values kept | 002, 004, 006, 008, 010, 011, 012 | ✅ |

---

## Test Case Results

| TC ID | Title (short) | Priority | Result | Bug |
|---|---|:---:|:---:|---|
| AP2545_001 | Warranty page owner card | High | ❌ FAIL | BUG-A (relates AP-2555) |
| AP2545_002 | Warranty generation updates the client | High | ✅ PASS | — |
| AP2545_003 | Esthetic page owner card | High | ❌ FAIL | BUG-B; heading AP-2555 |
| AP2545_004 | Esthetic generation updates the client | High | ✅ PASS | — |
| AP2545_005 | GAP page owner card | High | ❌ FAIL | BUG-C; heading AP-2504 BUG-005 (draft) |
| AP2545_006 | GAP generation updates the client | High | ✅ PASS | — |
| AP2545_007 | Creditor page owner card | High | ❌ FAIL | BUG-C; heading AP-2504 BUG-005 (draft) |
| AP2545_008 | Creditor generation updates the client | High | ✅ PASS | — |
| AP2545_009 | Roadside page owner card | High | ❌ FAIL | BUG-D |
| AP2545_010 | Roadside generation updates the client | High | ✅ PASS | — |
| AP2545_011 | Emptied last name refused in the owner card | Medium | ✅ PASS | — |
| AP2545_012 | Second product pre-fills the edited owner | Medium | ✅ PASS | — |

---

## Defect Summary

| Ref | Title | Severity | Status |
|---|---|:---:|---|
| BUG-A | Warranty contract page: owner card headed "Owner identification", shows ISC and Drivers license, no Distributor name | Medium | pending — draft |
| BUG-B | Esthetic contract page: owner card has no Address 2 and no Distributor name | Medium | pending — draft |
| BUG-C | GAP and creditor contract pages: owner card shows ISC and Drivers license and adds a required Date of birth | Medium | pending — draft |
| BUG-D | Roadside contract page: owner card shows Drivers license and Tax exemption band, no Company, Distributor name or Work phone | Medium | pending — draft |
| AP-2555 | Esthetic owner card headed "Owner identification" | Medium | Backlog — still reproduces; comment draft |
| AP-2504 BUG-005 | GAP/creditor contract layout incl. "Owner identification" heading | Medium | Linked — pending — draft (`qa-artifacts/5-testing-report/comments/AP-2504_newbug-005_2026-11-23.md`) |

Full details: `qa-artifacts/5-testing-report/AP-2545_bug-report.md`.

---

## Outcome Plan (Gate D — for reviewer R4)

| Item | Plan |
|---|---|
| AP-2545 status | **Stays in QC** — pass rate 58.3% < `story_pass_threshold` 90; `story_fail_status` is "—" |
| AP-2545 assignee | Unchanged |
| Stopping bug | None (no High/Highest) |
| Blocking question | None open — nothing posted, no mention in the comment |
| Story comment | Draft `qa-artifacts/5-testing-report/comments/AP-2545_comment_2026-11-23.md` — all 12 cases: 001 → BUG-A; 003 → BUG-B + AP-2555; 005/007 → BUG-C + AP-2504 BUG-005 (draft, not yet filed); 009 → BUG-D; 002, 004, 006, 008, 010–012 PASS |
| Bug writes (s5, drafts) | 4 new bugs (Medium, Minh Lưu, labels qa-agent + stlc-automated, relates AP-2545) and 1 comment on AP-2555 |
| `apply_mode` | automatic — but draft mode: no Jira write this batch |
| Automation | Not eligible — `automation_gate` needs ≥ 90% (58.3%) |

---

## Test Artifacts

- Execution log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2545_2026-11-23.md`
- Evidence: `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/` (`*_Nov23*` — screenshots, values and network files)
- Test cases: `qa-artifacts/3-test-cases/AP2545_TestCases_001-005.md`, `_006-010.md`, `_011-012.md`
- Bug report: `qa-artifacts/5-testing-report/AP-2545_bug-report.md`
- Drafts: `qa-artifacts/5-testing-report/comments/AP-2545_newbug-A_2026-11-23.md`, `-B`, `-C`, `-D`, `AP-2555_comment-2545_2026-11-23.md`, `AP-2545_comment_2026-11-23.md`
- Reviews: `qa-artifacts/7-reviews/AP-2545_review.md` (R1, R2 ×2, R3)
- Run state: `qa-artifacts/.pipeline/AP-2545.md`

---

## Risks and Observations

- **Test data left on Dev:** quotes 6965–6976 (clients `client.stage.2545001`–`2545012@yopmail.com`); contracts 26df1-861 (invoice #986), 26df1-862 (invoice #988), PNA-0000000047 (invoice #987), AVPG000092, AVP000199, AutoShield 2832 (open). Nothing voided.
- The warranty page shows the delivery-date note ("The delivery date has passed the acceptable timeframe…") in a pink alert box on quotes created the same day; generation still works.
- GAP and creditor quote pages show a "No applicant" alert.
- The client form stores the privacy-policy checkbox (ticked before and after every generation).
- "Nanavut" is in both province lists (AP-2490, not an AP-2545 fault).
- The values files were rebuilt at 14:52:12Z from the browser tool's JSON output; each keeps its true capture time (R3 F-2).

---

## Recommendations

1. Fix the owner card per page (BUG-A to BUG-D) so each shows exactly the client form's inputs, without the Indian status certificate and Drivers license; move Date of birth and Tax exemption band to the Product summary if the contract still needs them.
2. Rename the card "Owner information" on the warranty, Esthetic, GAP and creditor pages (BUG-A, AP-2555, AP-2504 BUG-005).
3. Re-run AP2545_001, _003, _005, _007 and _009 after the fixes (re-run data: `NNN` + 100).

---

## Sign-off

| Role | Name | Date |
|---|---|---|
| QA (agent) | QA Agent — stlc-worker | 2026-11-23 |
| Reviewer (R4) | pending | — |
