# Bug Report

> **Filed in Jira 2026-11-26** (drafts posted on the QA's request): BUG-005 → **AP-2580** (Medium). Story comment 19610. Read "pending — draft" / "BUG-x (draft)" below as these keys.

**Project:** Avantage Plus v2 — Dealer portal, AP-2504: Generate contract for a quote's GAP/Creditor Insurance product
**Report ID:** BR-20261123-001 (replaces BR-20261103-001; its four bugs are kept below as AP-2538 – AP-2541)
**Test Cycle:** AP-2504 single-ticket STLC run, run folder no-sprint. Executed on **Dev (v2dev)** on 2026-11-23 (UTC): 11 test cases — 7 PASS, 3 FAIL, 1 BLOCKED (pass rate 63.6%).
**Date:** 2026-11-23
**Reported by:** QA Agent — Bug Reporter Skill (batch 2026-11-23, draft mode)
**Source:** qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2504_2026-11-23.md · qa-artifacts/3-test-cases/AP2504_TestCases_001-005.md, AP2504_TestCases_006-010.md, AP2504_TestCases_011-011.md · Gate C decision in qa-artifacts/7-reviews/AP-2504_review.md (R3 round 2, 2026-11-23T12:56:55Z)

**Environment: Dev** — `https://v2dev.garantieavantageplus.ca/`, Dealer portal (dealer 1380, "Test QA staging"). Staging was not checked.

| Metric | Value |
|---|:---:|
| New defects this run | 1 (BUG-005, Medium) |
| Earlier defects re-checked | 4 (AP-2538, AP-2539, AP-2540, AP-2541) |
| Tracker tickets created | 0 — **draft mode**: the session permission check denies Jira posts. BUG-005 is a draft file, "pending — draft" |

**Decisions:**
- Gate C was decided by the independent reviewer (R3 round 2, APPROVE 0/0/2). The three FAILs — AP2504_003 step 3, AP2504_006 step 3 and AP2504_010 step 4 — are **one** new bug, BUG-005: rule **C4** for the financing card's column and its control (no open bug names them; 11 duplicate searches) and rule **C3 → reviewer rule E2** for the owner heading, because AP-2555 reports the same "Owner identification" heading on the Esthetic protection page. BUG-005 is linked *relates to* AP-2504, AP-2546 and AP-2555.
- **Left out of BUG-005:** the headings "Vehicle identification" and "Program Summary". They are AP-2504 AC 2's own words, but AP-2544 / AP-2550 name them "Vehicle information" / "Product summary" — a two-way conflict. Those checks are BLOCKED by the new Blocking question **Q-015** (draft). C1 was rejected, so correct-cases was skipped.
- Known bugs are record-only this run (not FAILs): AP-2539 (High), AP-2540 and AP-2541 still reproduce; AP-2538's raw-code half no longer reproduces and its French-label half was not re-checked. A draft observation comment for AP-2538 is planned at s7, with no status change.
- AP2504_002 is BLOCKED by the open question Q-001, not by a bug.

---

## Defect Summary

| Bug ID | TC ID | Title | Severity | Priority | Tracker Ticket | Status |
|---|---|---|:---:|:---:|---|:---:|
| BUG-005 | AP2504_003, AP2504_006, AP2504_010 | GAP and creditor contract pages show "Financing information" in the right column, open its detail with an unlabelled arrow instead of "More", and head the owner card "Owner identification" | Medium | P2 | pending — draft (`comments/AP-2504_newbug-005_2026-11-23.md`) | Draft |
| BUG-001 | AP2504_006 (2026-11-03) | Financing information shows FREQUENCY_MONTHLY / TYPE_FINANCING; five labels stay English in French | Medium | P2 | [AP-2538](https://garantieavantageplus.atlassian.net/browse/AP-2538) | Backlog — raw-code half no longer reproduces 2026-11-23; French-label half not re-checked |
| BUG-002 | AP2504_007, AP2504_011 (record-only) | GAP and creditor (Chubb) contract PDF links answer HTTP 500 | High | P2 | [AP-2539](https://garantieavantageplus.atlassian.net/browse/AP-2539) | Backlog — still reproduces (quotes 6922, 6924) |
| BUG-003 | AP2504_009 (record-only) | GAP page of a quote with a GAP contract redirects with "Creditor insurance already created" | Low | P4 | [AP-2540](https://garantieavantageplus.atlassian.net/browse/AP-2540) | Backlog — still reproduces (quote 6922) |
| BUG-004 | AP2504_004 (side observation) | Quote page shows the co-applicant's date of birth one day early | Low | P4 | [AP-2541](https://garantieavantageplus.atlassian.net/browse/AP-2541) | Backlog — still reproduces (quote 6921) |

---

## Bug Details

### BUG-005 — GAP and creditor contract pages show "Financing information" in the right column, open its detail with an unlabelled arrow instead of "More", and head the owner card "Owner identification"

| Field | Value |
|---|---|
| **Bug ID** | BUG-005 |
| **Tracker summary** | [BUG-005][AP2504_003, AP2504_006, AP2504_010] — GAP and creditor contract pages show "Financing information" in the right column, open its detail with an unlabelled arrow instead of "More", and head the owner card "Owner identification" |
| **Test cases** | AP2504_003 step 3 · AP2504_006 step 3 · AP2504_010 step 4 |
| **Requirements** | AP-2504 AC 2: "“Financing information” in a left column" and "“Owner information”" · AP-2546 AC: "**WHEN** the dealer click on “More” **THEN** the content is revealed" · AP-2545 AC: "the “Owner information” card" |
| **Severity / Priority** | Medium / P2 (canonical `medium`) |
| **Environment** | Dev (v2dev), Dealer portal, Chromium 1280 × 800 |
| **Frequency** | Always — GAP pages of quotes 6920 and 6921, creditor page of quote 6924 |
| **Assignee (draft)** | Minh Lưu (`bug_new_assign`) |
| **Labels** | qa-agent, stlc-automated |
| **Links** | Relates → AP-2504, AP-2546, AP-2555 |
| **Gate C** | C4 (column, control) + C3 → E2 (owner heading) — reviewer R3 round 2 |
| **Tracker ticket** | pending — draft |

**Steps to reproduce**
1. Sign in to the Dealer portal on Dev as the QA dealer (dealer 1380).
2. Open `/quote/6920/details` — a quote with a financing and a GAP quote, no contract.
3. On the Gap Insurance row click ⋯ → **Generate Contract** (`/quote/6920/insurance/create-contract/gap`).
4. Look at the two columns, the card headings and the control on "Financing information".

**Expected:** "Financing information" in the left column, its detail revealed by "More", owner card headed "Owner information" (AP-2504 AC 2 and the check-out stories).
**Actual:** "Financing information" is the first card of the right column (x = 808, above "Program Summary"); its detail opens with an unlabelled chevron whose accessible name is "Financing details"; the owner card is headed "Owner identification". Same on the creditor page `/quote/6924/insurance/create-contract`. The values themselves are correct and read-only.

**Why it matters:** the page that produces the insurance contract does not follow the layout and labels the stories set; a dealer looking for "More" finds an unlabelled arrow. On 2026-11-03 the financing card was in the left column and the owner card was "Owner information", so this changed with a later deploy.

**Note:** Same on the creditor page (`/quote/6924/insurance/create-contract`). Requirements: AP-2546 (“More”), AP-2545 (owner heading); relates to AP-2555, the same “Owner identification” heading on the Esthetic protection page.

**Not included:** "Vehicle identification" and "Program Summary" — parked on Q-015 (two-way conflict between AP-2504 AC 2 and AP-2544 / AP-2550).

**Evidence** (`qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2504/`)

| File | Shows | Attach |
|---|---|:---:|
| `AP2504_003-step3-LayoutFaultsHighlighted-Nov23_fail.png` | GAP page, quote 6920 — right-column financing card, its arrow and the owner heading outlined in red | Embed |
| `AP2504_003-step3-FinancingCardInRightColumn-Nov23_fail.png` | Same page, unmarked | Yes |
| `AP2504_010-step4-CreditorPageFinancingRightColumn-Nov23_fail.png` | Creditor page, quote 6924 — same layout | Yes |
| `AP2504_PageAndPdfResponses-Nov23_network.txt` | Addresses and HTTP status of the pages (method, URL, status only) | Yes |

Draft for Jira: `qa-artifacts/5-testing-report/comments/AP-2504_newbug-005_2026-11-23.md` (bug description shape).

---

## Defect Distribution

_One new defect fails AP-2504's acceptance criteria this run (BUG-005). The four earlier bugs are record-only: one serious but older than this change (AP-2539), two small text and display faults, and AP-2538 partly no longer reproducing._

| Severity | Open | Affected TCs this run |
|---|:---:|---|
| Critical | 0 | — |
| High | 1 (AP-2539) | AP2504_007, AP2504_011 step 5 (record-only) |
| Medium | 2 (BUG-005 draft, AP-2538) | AP2504_003, AP2504_006, AP2504_010 (BUG-005) |
| Low | 2 (AP-2540, AP-2541) | AP2504_009 (record-only), AP2504_004 (side observation) |

---

## Defects by Requirement

| Requirement | Bug Count | Bug IDs |
|---|:---:|---|
| REQ-001 — GAP Generate Contract opens a dedicated page | 1 | AP-2540 (message on reopening the page) |
| REQ-002 — Two-column layout, card names | 1 | BUG-005 (financing column, owner heading); headings Q-015 |
| REQ-003 — Pre-filled values, read-only financing | 2 | BUG-005 ("More" control), AP-2538 (French-label half not re-checked) |
| REQ-004 — Submit creates the contract | 0 | — |
| REQ-005 — Creditor insurance page | 1 | BUG-005 (same layout on the creditor page) |
| Outside AP-2504 | 2 | AP-2539 (Chubb contract PDFs), AP-2541 (co-applicant date of birth) |

---

## Ticket Update Log

> _(Appended by **stlc-ticket-updater** skill. Do not edit manually.)_

**2026-11-23 — draft mode, no Jira write made.** Drafts in `qa-artifacts/5-testing-report/comments/`:

| Item | Draft file | Planned action | Planned at |
|---|---|---|---|
| BUG-005 | `AP-2504_newbug-005_2026-11-23.md` | Create Bug, Medium, Minh Lưu, labels qa-agent + stlc-automated, relates AP-2504 / AP-2546 / AP-2555, 4 attachments | s5 (filed when Jira posts are allowed) |
| Q-015 | `AP-2504_question-Q-015_2026-11-23.md` | Question comment on AP-2504 (same question to AP-2544 and AP-2550 via the orchestrator) | s5 / s7 — post once, or inside the story comment |
| AP-2538 | `AP-2538_comment_2026-11-23.md` | Observation comment, no status change | s7, after R4 |
| AP-2504 | `AP-2504_comment_2026-11-23.md` | Story result comment, status stays QC | s7, after R4 |

**2026-11-03 (history):** BUG-001 – BUG-004 filed in s5 as AP-2538, AP-2539, AP-2540, AP-2541 (Backlog, assigned to Ken Nguyen, linked to AP-2504; AP-2539 also to AP-2519 and AP-2512); story comment 19462 posted, status QC unchanged. Full 2026-11-03 bug details are in the git history of this file.
