# Bug Report

> **Filed in Jira 2026-11-26** (drafts posted on the QA's request): BUG-001 → **AP-2589** (Medium), relates AP-2580. Story comment 19623. Read "pending — draft" / "BUG-x (draft)" below as these keys.

**Project:** Avantage Plus v2 — Dealer portal, AP-2546: Standardize the Financing section when generating a contract
**Report ID:** BR-20261123-AP2546
**Test Cycle:** AP-2546 single-ticket STLC run, run folder no-sprint. Executed on **Dev (v2dev)** on 2026-11-23 (UTC), 15:04Z–15:21Z: 11 test cases — 6 PASS, 5 FAIL, 0 BLOCKED (pass rate 54.5%, 6 of 11).
**Date:** 2026-11-23
**Reported by:** QA Agent — Bug Reporter Skill (stlc-worker, batch 2026-11-23, draft mode)
**Source:** qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2546_2026-11-23.md · qa-artifacts/3-test-cases/AP2546_TestCases_001-005.md, AP2546_TestCases_006-010.md, AP2546_TestCases_011-011.md · Gate C decision in qa-artifacts/7-reviews/AP-2546_review.md (R3 round 1, 2026-11-23T15:30:14Z)

**Environment: Dev** — `https://v2dev.garantieavantageplus.ca/`, Dealer portal (dealer 1380, "Test QA staging"). Staging was not checked.

| Metric | Value |
|---|:---:|
| New defects this run | 1 (BUG-001, Medium) |
| Existing defects linked | 1 (AP-2554, High, In Progress — re-check comment) |
| New questions | 1 (Q-012, Blocking, Open) |
| Tracker tickets created | 0 — **draft mode**: no Jira write this batch. BUG-001 is a draft file, "pending — draft" |

**Decisions (Gate C, by the independent reviewer — R3 round 1, APPROVE 0/0/2):**
- **AP2546_001, _002, _003, _004 (step 5) → one new bug, BUG-001, rule C4.** The reviewer searched open bugs with 16 phrasings and found none that names the reveal control on a Generate Contract page. AP-2526 is a different screen: the GAP/creditor add modal. The AP-2504 draft BUG-005 reports the same arrow on the GAP and creditor pages, together with the card's column and the owner heading. That draft is R4-approved and not filed, and it is **not widened**. BUG-001 relates to AP-2546 and to AP-2504 BUG-005 once that is filed (file AP-2504's draft first, unchanged). Not a stopping bug: it is Medium, it blocked no case, and it failed only the last step of each case.
- **AP2546_008 (steps 3–5) → linked to AP-2554, rule C2.** AP-2554 (Bug, High, In Progress) names the same screen and the same wrong behaviour: Purchase type CASH, every financing value editable, and the contract sent as CASH. Contracts 2833 and 2834 going to AutoShield as CASH is that same defect, not a new one. A re-check comment is drafted with no status change. **AP-2554 is a stopping bug for AP-2546's Gate D**, because it is High, open and linked by this run.
- **AP2546_008 step 4, "Financing company can be changed" → BLOCKED by Q-012 (Blocking, Open).** AP-2546 says "All fields are required and read-only except the “Financing company”". AP-2505 AC 3 says "financing is read-only" with no exception. Both Stories are in QC and rank equally, so neither sentence wins and the build is not used to choose. The question is drafted for AP-2546 (inside the story comment) and for AP-2505.
- No C1 "not a bug" decision, so correct-cases (s4c) was skipped.
- Record-only, not bugs: contract 2834's empty lender *name* (the lender is saved by id, 469 = BMO, so REQ-004 passes; the fact goes into the AP-2554 comment), contract 2833's empty lender (Q-011), and the red count on "Financing information" after a refused Esthetic submit (AP-2550 area).

---

## Defect Summary

| Bug ID | TC ID | Title | Severity | Priority | Tracker Ticket | Status |
|---|---|---|:---:|:---:|---|:---:|
| BUG-001 | AP2546_001, AP2546_002, AP2546_003, AP2546_004 | Extended warranty, Esthetic protection, GAP and creditor contract pages open the “Financing information” details with an unlabelled arrow instead of “More” | Medium | P2 | pending — draft (`comments/AP-2546_newbug-001_2026-11-23.md`) | Draft |
| BUG-002 | AP2546_008 | Roadside contract page: financing not pre-filled (Purchase type CASH) and every financing value editable; contract sent as CASH | High | P1 | [AP-2554](https://garantieavantageplus.atlassian.net/browse/AP-2554) | In Progress — linked, still reproduces (re-check comment drafted: `comments/AP-2554_comment_2026-11-23.md`) |

---

## Bug Details

### BUG-001 — Extended warranty, Esthetic protection, GAP and creditor contract pages open the “Financing information” details with an unlabelled arrow instead of “More”

| Field | Value |
|---|---|
| **Bug ID** | BUG-001 |
| **Tracker summary** | [BUG-001][AP2546_001–004] — Extended warranty, Esthetic protection, GAP and creditor contract pages open the “Financing information” details with an unlabelled arrow instead of “More” |
| **Test cases** | AP2546_001 step 5 · AP2546_002 step 5 · AP2546_003 step 5 · AP2546_004 step 5 |
| **Requirement** | REQ-002 — AP-2546 AC 2: "**WHEN** the dealer click on “More” **THEN** the content is revealed" (Q-004 Answered: the label must be "More") |
| **Severity / Priority** | Medium / P2 (canonical `medium`) |
| **Environment** | Dev (v2dev), Dealer portal, Chromium 1280 × 800 |
| **Frequency** | Always — quotes 6977 (warranty), 6978 (Esthetic), 6979 (GAP), 6980 (creditor) |
| **Assignee (draft)** | Minh Lưu (`bug_new_assign`) |
| **Labels** | qa-agent, stlc-automated |
| **Links** | Relates → AP-2546 · Relates → AP-2504 BUG-005 (pending key) |
| **Gate C** | C4 — reviewer R3 round 1 |
| **Tracker ticket** | pending — draft |

**Steps to reproduce**
1. Sign in to the Dealer portal on Dev as the QA dealer (dealer 1380).
2. Open `/quote/6977/details` — a quote with a financing and an Extended warranty, no contract.
3. On the Extended warranty row click ⋯ → **Generate Contract** (`/quote/6977/warranty/generate-contract`).
4. Look at the control at the right of the "Financing information" heading, then click it.

**Expected:** The details are revealed by a control labelled "More" (AC 2).
**Actual:** The control is an icon-only arrow (`fal fa-chevron-down`) with no text. Its accessible name and tooltip are "Financing details". It opens the 10 detail rows, and their values are correct.

**Why it matters:** the Story's own wording says the dealer clicks "More". A dealer looking for that word finds only a bare arrow on all four product pages, so the redesigned card does not match what was asked. The resume and the collapse itself work (REQ-001 passes).

**Note:** Same on quotes 6978 (Esthetic), 6979 (GAP), 6980 (creditor). Relates to the AP-2504 GAP/creditor layout draft BUG-005, which reports the same arrow together with the card's column and the owner heading.

**Evidence** (`qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/`)

| File | Shows | Attach |
|---|---|:---:|
| `AP2546_001-step5-WarrantyChevronNotMoreDetailsOpen_Nov23_fail.png` | Warranty page, quote 6977 — details opened by the bare arrow | Embed |
| `AP2546_002-step5-EstheticChevronNotMoreDetailsOpen_Nov23_fail.png` | Esthetic page, quote 6978 | Yes |
| `AP2546_003-step5-GapChevronNotMoreDetailsOpen_Nov23_fail.png` | GAP page, quote 6979 | Yes |
| `AP2546_004-step5-CreditorChevronNotMoreDetailsOpen_Nov23_fail.png` | Creditor page, quote 6980 | Yes |
| `AP2546_PageAndSubmitResponses_Nov23_network.txt` | Addresses and HTTP status of every page (method, URL, status only) | Yes |

Draft for Jira: `qa-artifacts/5-testing-report/comments/AP-2546_newbug-001_2026-11-23.md` (bug description shape).

### BUG-002 — linked: AP-2554 (roadside financing not pre-filled and editable)

| Field | Value |
|---|---|
| **Bug ID** | BUG-002 (local id for the link) |
| **Tracker ticket** | [AP-2554](https://garantieavantageplus.atlassian.net/browse/AP-2554) — Bug, High, In Progress (read 2026-11-23) |
| **Test cases** | AP2546_008 steps 3, 4, 5 |
| **Requirement** | REQ-003 — "The roadside protection, use the current financing form and prefill the fields. All fields are required and read-only except the “Financing company”." |
| **Environment** | Dev (v2dev), quote 6984; contracts 2833 (quote 6985), 2834 (quote 6986) |
| **Gate C** | C2 — reviewer R3 round 1 |
| **Stopping bug** | Yes — High, open, linked by this run |

**Still reproduces:** Purchase type is pre-filled CASH on a quote whose financing type is "Financing". Purchase type, Financed amount and Interest rate all accept changes (CASH → FINANCE, 25000.00 → 25000.009, 6.9900 → 6.99009). Contracts 2833 and 2834 went to AutoShield with purchaseType CASH.
**Changed since filing:** Financing company is now pre-filled from the quote (Desjardins). The lender chosen on the page is saved by id (contract 2834 lenderId 469 = BMO), but the contract page's lender name field is empty.
**Not judged here:** whether Financing company may be changed — that is Q-012.

Draft comment: `qa-artifacts/5-testing-report/comments/AP-2554_comment_2026-11-23.md` (attaches `AP2546_008-step3-RoadsidePurchaseTypeCashOnFinancedQuote_Nov23_fail.png` and `AP2546_010-step5-ContractDetailsLenderId469Bmo_Nov23_pass.png`).

---

## Defect Distribution

_Two defects stop AP-2546 from passing: one Medium label fault across four product pages (new), and the High roadside defect already filed as AP-2554._

| Severity | Open | Affected TCs this run |
|---|:---:|---|
| Critical | 0 | — |
| High | 1 (AP-2554) | AP2546_008 |
| Medium | 1 (BUG-001 draft) | AP2546_001, AP2546_002, AP2546_003, AP2546_004 |
| Low | 0 | — |

---

## Defects by Requirement

| Requirement | Bug Count | Bug IDs |
|---|:---:|---|
| REQ-001 — Financing resume shown, details collapsed (4 products) | 0 | — (passes on all four pages) |
| REQ-002 — "More" reveals the details | 1 | BUG-001 |
| REQ-003 — Roadside financing form pre-filled, read-only except the company | 1 | AP-2554 (company editability: Q-012) |
| REQ-004 — Only the financing company saved with the roadside contract; quote financing unchanged | 0 | — |

---

## Ticket Update Log

> _(Appended by **stlc-ticket-updater** skill. Do not edit manually.)_

**2026-11-23 — draft mode, no Jira write made.** Drafts in `qa-artifacts/5-testing-report/comments/`:

| Item | Draft file | Planned action | Planned at |
|---|---|---|---|
| BUG-001 | `AP-2546_newbug-001_2026-11-23.md` | Create Bug, Medium, Minh Lưu, labels qa-agent + stlc-automated, relates AP-2546 and AP-2504 BUG-005 (file AP-2504's draft first, unchanged), 5 attachments | s5 (filed when Jira posts are allowed) |
| AP-2554 | `AP-2554_comment_2026-11-23.md` | Re-check comment, 2 images, no status or assignee change | s5 (posted when Jira posts are allowed) |
| Q-012 → AP-2505 | `AP-2505_question-Q-012_2026-11-23.md` | Question comment on AP-2505, mentions Nicolas-Eric Tain and Minh Lưu, image `AP-2546_Q-012_highlighted.png` | s5 / s7 |
| AP-2546 | `AP-2546_story-comment_2026-11-23.md` | Story result comment with Q-012, status stays QC, assignee unchanged | s7, after R4 |
