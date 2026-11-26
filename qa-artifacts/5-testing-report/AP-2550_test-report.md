# Test Execution Report — AP-2550

> **Filed in Jira 2026-11-26** (drafts posted on the QA's request): BUG-001 → **AP-2590** (Medium). Story comment 19624; AP-2550 moved to Ready for release, assigned Ken Nguyen. Read "pending — draft" / "BUG-x (draft)" below as these keys.

**Project:** Avantage Plus v2 — Dealer portal
**Ticket:** AP-2550 — Update the checkout ux (Story, Medium, status QC)
**Test cycle:** first execution, batch 2026-11-23 (Wave 2 slot 10), run folder no-sprint
**Environment:** Dev (https://v2dev.garantieavantageplus.ca/, dealer 1380)
**Date:** 2026-11-23 · Executed 15:33Z–15:55Z; review rework 16:06Z
**Prepared by:** QA Agent — Test Reporter Skill
**Reviews:** R1 APPROVE (round 2), R2 APPROVE (round 2), R3 APPROVE (round 2, 2026-11-23T16:08:34Z, after a round-1 rework)

---

## Verdict

**PASS** — 13 of 14 test cases passed (92.9%), meeting the 90% threshold. One new Medium bug (draft, not filed) and no Blocking question open. AP-2550 can move to Ready for release.

---

## Executive Summary

AP-2550 changes the five quote products' Generate Contract pages (Extended warranty, Esthetic protection, GAP, Creditor and Roadside) in four ways:
- the VIN is always required and can be changed;
- each card shows an error count, and a hidden input with an error is shown without a click;
- each product's contract fields are in the right-hand summary;
- the owner and co-owner can always be edited.

On Dev all four work on all five pages:
- An empty VIN is refused. The hidden vehicle card opens by itself with the error and a count "1", and no contract is made.
- The listed contract fields sit in the summary.
- A VIN changed on the page is saved on the inventory vehicle. Owner edits reach the quote's client, and co-owner edits reach the quote's co-applicant.
- Six contracts were created this way.

One fault was found. When the summary's Financing company is left empty on a financed warranty quote, the collapsed "Financing information" card also shows a red "1" although it holds no error. The same error is counted on two cards (BUG-001). A dealer is pointed to a card with nothing to fix. The submit is still refused correctly.

---

## Test Metrics

| Metric | Value |
|---|---|
| Requirements covered | 6 of 6 |
| Total test cases | 14 |
| Passed | 13 (92.9%) |
| Failed | 1 (7.1%) |
| Blocked | 0 |
| Skipped | 0 |
| **Pass rate** | **92.9% (13 of 14)** |
| Pass rate threshold | 90% |
| Threshold met? | ✅ Yes |

| Severity | Open | Resolved | Total Found |
|---|:---:|:---:|:---:|
| Critical | 0 | 0 | 0 |
| High | 0 | 0 | 0 |
| Medium | 1 | 0 | 1 |
| Low | 0 | 0 | 0 |
| **Total** | **1** | **0** | **1** |

---

## Exit Criteria Assessment

| Criterion | Target | Actual | Met? |
|---|---|---|:---:|
| All High-priority TCs executed | 100% | 100% (11 of 11) | ✅ |
| Pass rate | ≥ 90% | 92.9% (13/14) | ✅ |
| Critical bugs open | 0 | 0 | ✅ |
| High bugs open | 0 | 0 | ✅ |
| Blocking questions open | 0 | 0 (Q-001, Q-007 Blocking but Answered) | ✅ |
| Test report generated | Yes | Yes | ✅ |

---

## Results by Test Case

| TC ID | Title (short) | Priority | Result | Bug / note |
|---|---|:---:|:---:|---|
| AP2550_001 | Warranty: summary fields; empty VIN refused, shown, counted | High | ✅ PASS | Start Date input and Sale Price in "Product Summary" |
| AP2550_002 | Esthetic: summary fields; empty VIN refused | High | ✅ PASS | All five AP-2506 fields in "Product Summary" |
| AP2550_003 | GAP: summary exists; empty VIN refused | High | ✅ PASS | "Program Summary" content recorded |
| AP2550_004 | Creditor: summary exists; empty VIN refused | High | ✅ PASS | "Program Summary" content recorded |
| AP2550_005 | Roadside: dates in the summary; empty VIN refused | High | ✅ PASS | No AutoShield contract made |
| AP2550_006 | Warranty contract saves changed VIN and owner | High | ✅ PASS | APOP01-863 |
| AP2550_007 | Esthetic contract saves changed VIN and owner | High | ✅ PASS | PNA-0000000049 |
| AP2550_008 | GAP contract: VIN, owner, co-owner | High | ✅ PASS | AVPG000093 |
| AP2550_009 | Creditor contract: VIN, owner, co-owner | High | ✅ PASS | AVP000200 |
| AP2550_010 | Roadside contract saves changed VIN and owner | High | ✅ PASS | AutoShield #2836 |
| AP2550_011 | Errors in three cards: each card's own count | High | ❌ FAIL | BUG-001 — Financing information card shows "1" with no error |
| AP2550_012 | Changed VIN kept through a refused submit | Medium | ✅ PASS | APOP01-864 |
| AP2550_013 | Contract addresses after the contract exists | Low | ✅ PASS | Recorded for Q-010; no error page |
| AP2550_014 | Owner and co-owner errors, one count each | Medium | ✅ PASS | |

---

## Requirement Coverage

| Requirement | Test Cases | Passed | Failed | Blocked | Coverage |
|---|---|:---:|:---:|:---:|---|
| REQ-001 — VIN always required | 001–005, 011 | 5 | 1 (011, for its count) | 0 | ✅ VIN refusal proven on all five pages |
| REQ-002 — VIN can be changed and is saved | 006–010, 012 | 6 | 0 | 0 | ✅ judged on `/vehicle/{id}/details` |
| REQ-003 — an error count on each card | 001–005, 011, 012, 014 | 7 | 1 (011) | 0 | ❌ BUG-001 (extra count on the Financing information card) |
| REQ-004 — a hidden input is shown with its error | 001–005, 011 | 5 | 0 (011 opened the VIN) | 0 | ✅ |
| REQ-005 — contract fields in the summary | 001–005 | 5 | 0 | 0 | ✅ (GAP / Creditor content recorded, Q-007) |
| REQ-006 — owner and co-owner always editable | 006–010, 012–014 | 8 | 0 | 0 | ✅ (after a contract: recorded, Q-010) |
| **Total (cases)** | **14** | **13** | **1** | **0** | **92.9%** |

---

## Defect Summary

| Bug ID | Title | Severity | Priority | Requirement | Tracker | Status |
|---|---|:---:|:---:|---|---|:---:|
| BUG-001 | Extended warranty Generate Contract page: an empty Financing company is counted on both “Product Summary” and the collapsed “Financing information” card, which shows “1” with no error in it | Medium | P3 | REQ-003 | pending — draft | Draft |

**Known, not filed and not linked (out of scope — no AP-2550 step failed on them):**
- The quote page's co-applicant block shows the birth date one day early (March 19 for 1987-03-20) — known **AP-2541**.
- The same block shows an email and phone nobody entered (`ken@nekken.ca`, 514-690-6330) — known **AP-2558**.
- Every warranty page shows "The delivery date has passed the acceptable timeframe…" with a same-day delivery date — known **AP-2489** (closed, not a bug).

---

## Questions

No question is Blocking and Open. The open Judgement and Info questions only record behaviour; no result depends on them:

| ID | Impact | Status | What this run recorded |
|---|---|---|---|
| Q-008 | Judgement | Open | Summary heading: "Product Summary" on warranty and Esthetic, "Program Summary" on GAP, Creditor and Roadside |
| Q-010 | Judgement | Open | After a contract: the warranty page still opens with an editable owner and a live Generate Contract button; the other four redirect |
| Q-013 | Info | Open | "Product summary" (AP-2550, AP-2544) vs "Program Summary" (AP-2504, AP-2505, Dev) — the sibling heading conflict (batch "Q-015") |
| Q-014 | Info | Open | No result depends on it |
| Q-015 | Info | Open | Warranty delivery date sits in the vehicle card, not the summary (AP-2503 vs AP-2544) |

---

## Test Artifacts

| Artifact | Location | Generated on |
|---|---|---|
| Requirement capture | `requirements/AP-2550-update-the-checkout-ux.md` | 2026-11-19 |
| Requirements Analysis | `qa-artifacts/1-requirements-analysis/AP-2550_requirements-analysis.md` | 2026-11-19 |
| Test Plan | `qa-artifacts/2-test-plan/AP-2550_test-plan.md` | 2026-11-19 |
| Test Cases | `qa-artifacts/3-test-cases/AP2550_TestCases_001-005.md`, `_006-010.md`, `_011-014.md` | 2026-11-19 (results 2026-11-23) |
| Execution Log | `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2550_2026-11-23.md` | 2026-11-23 |
| Bug Report | `qa-artifacts/5-testing-report/AP-2550_bug-report.md` | 2026-11-23 |
| Drafts | `qa-artifacts/5-testing-report/comments/AP-2550_newbug-001_2026-11-23.md`, `AP-2550_story-comment_2026-11-23.md` | 2026-11-23 |
| Screenshots | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/` (60 PNG incl. 3 question highlights, 6 values .txt) | 2026-11-23 |
| Review record | `qa-artifacts/7-reviews/AP-2550_review.md` | 2026-11-23 |
| **This Report** | `qa-artifacts/5-testing-report/AP-2550_test-report.md` | 2026-11-23 |

---

## Risks and Observations

- **Left behind on Dev** (the `cleanup` source is missing):
  - Vehicles 1427–1439 and quotes 6989–7001.
  - Contracts: warranty APOP01-863 (invoice #990) and APOP01-864 (#992), Esthetic PNA-0000000049 (#991), GAP AVPG000093, creditor AVP000200, AutoShield #2836 (RHTWQ-2836). All are open; nothing was voided.
  - Vehicles 1432–1436 and 1438 now carry the changed VINs `2T1BURHE0NC5509NN`.
- **AutoShield (AP-2543 Q-001):** one contract was created. Its PDF is in the AutoShield test storage, and nothing named a production server.
- **Warranty page after a contract (Q-010):** the page stays editable and submittable after its contract exists. A second submit was not tried, so no fault is claimed.
- **Roadside delivery date:** quote 6998's delivery date was saved one day early (Nov 22 for 2026-11-23). This is AP-2544's draft bug, not an AP-2550 step.

---

## Recommendations

1. Fix BUG-001, then re-run AP2550_011. Also check the Esthetic page (AP-2546 saw the same count).
2. Product owner: answer Q-013 / the sibling heading question so the summary heading is the same on all five pages.
3. Product owner: confirm Q-010 — whether the warranty contract page should stay open after its contract exists, as the other four products redirect.

---

## Outcome plan (Gate D — for R4)

Rule §3.1 (story). All three checks hold:
- the pass rate is 92.9%, at least 90%;
- there is no stopping bug (BUG-001 is Medium, on the last step of one case);
- no Blocking question is open.

Plan:
- **Story comment:** post `comments/AP-2550_story-comment_2026-11-23.md`. It lists no Judgement or Info question (F-3) and has no mentions.
- **Move AP-2550 → Ready for release** (`story_pass_status`) and **assign it to Ken Nguyen** (`story_pass_assign`, accountId 5ae11c42b076312e0e25c600).
- **New bug:** BUG-001 (Medium), a draft that relates to AP-2550.
- **Automation gate:** met — 92.9% ≥ 90% and no open High or Highest bug. s8 may automate the 13 PASSED cases (not AP2550_011).
- **Draft mode:** no Jira write in this run. The comment, the move and the bug are draft actions for the QA.

---

## Sign-off

| Role | Name | Decision | Signature | Date |
|---|---|---|---|---|
| QA Agent | QA Agent (Automated) | PASS | _(automated)_ | 2026-11-23 |
| QA Lead | — | Pending | | |
| Development Lead | — | Pending | | |
| Product Owner | Nicolas-Eric Tain (reporter) | Pending | | |
