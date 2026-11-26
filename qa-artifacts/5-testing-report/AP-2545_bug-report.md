# Bug Report

> **Filed in Jira 2026-11-26** (drafts posted on the QA's request): BUG-A → **AP-2585** · BUG-B → **AP-2586** · BUG-C → **AP-2587** · BUG-D → **AP-2588** (all Medium) · "AP-2504 BUG-005" → **AP-2580**. Story comment 19622. Read "pending — draft" / "BUG-x (draft)" below as these keys.

**Project:** Avantage Plus v2 — Dealer portal, AP-2545: Standardize the owner form when generating a contract
**Report ID:** BR-20261123-2545
**Test Cycle:** AP-2545 single-ticket STLC run, run folder no-sprint. Executed on **Dev (v2dev)** on 2026-11-23 (UTC): 12 test cases — 7 PASS, 5 FAIL, 0 BLOCKED (pass rate 58.3%, 7 of 12).
**Date:** 2026-11-23
**Reported by:** QA Agent — Bug Reporter Skill (batch 2026-11-23, draft mode)
**Source:** qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2545_2026-11-23.md · qa-artifacts/3-test-cases/AP2545_TestCases_001-005.md, AP2545_TestCases_006-010.md, AP2545_TestCases_011-012.md · Gate C decision in qa-artifacts/7-reviews/AP-2545_review.md (R3 round 1, 2026-11-23T15:00:50Z)

**Environment: Dev** — `https://v2dev.garantieavantageplus.ca/`, Dealer portal (dealer 1380, "Test QA staging"). Staging was not checked.

| Metric | Value |
|---|:---:|
| New defects this run | 4 (BUG-A, BUG-B, BUG-C, BUG-D — all Medium) |
| Existing defects linked | 2 — AP-2555 (comment draft), AP-2504 BUG-005 (itself a draft, no key yet) |
| Tracker tickets created | 0 — **draft mode**: no Jira writes in this batch. Every item is a draft file, "pending — draft" |

**Decisions:**
- Gate C was decided by the independent reviewer (R3 round 1, APPROVE 0/0/3). Duplicate search: 15 phrasings of `type = Bug AND statusCategory != Done AND text ~ "…"`; the only open bug naming the owner card is AP-2555 (Esthetic heading). C1 applies to no FAIL (0 comments on AP-2545; the capture states no actual result as intended), so correct-cases was skipped.
- **One bug per page** (GAP and creditor together — one shared form, identical field set): each page shows a different wrong set of inputs, and per-page bugs map one to one onto the re-test cases 001, 003, 005/007 and 009.
- **Headings:** 003 (Esthetic) → comment on **AP-2555** (rule C2). 005/007 (GAP, creditor) → **Linked — AP-2504 BUG-005, pending — draft** (`qa-artifacts/5-testing-report/comments/AP-2504_newbug-005_2026-11-23.md`), rule C2; no new bug and no comment. 001 (warranty) → inside BUG-A (rule C3 → reviewer rule E2: AP-2555 names the same heading on another page).
- Sibling Stories AP-2503–AP-2506 set no different owner-card rule, so no FAIL point is a two-way conflict and none is BLOCKED.

---

## Defect Summary

| Bug ID | TC ID | Title | Severity | Priority | Tracker Ticket | Status |
|---|---|---|:---:|:---:|---|:---:|
| BUG-A | AP2545_001 | Warranty contract page: owner card is headed "Owner identification", shows Indian status certificate and Drivers license, and has no Distributor name | Medium | P2 | pending — draft (`comments/AP-2545_newbug-A_2026-11-23.md`) | Draft |
| BUG-B | AP2545_003 | Esthetic protection contract page: owner card has no Address 2 and no Distributor name | Medium | P2 | pending — draft (`comments/AP-2545_newbug-B_2026-11-23.md`) | Draft |
| BUG-C | AP2545_005, AP2545_007 | GAP and creditor contract pages: owner card shows Indian status certificate and Drivers license and adds a required Date of birth | Medium | P2 | pending — draft (`comments/AP-2545_newbug-C_2026-11-23.md`) | Draft |
| BUG-D | AP2545_009 | Roadside contract page: owner card shows Drivers license and Tax exemption band and has no Company, Distributor name or Work phone | Medium | P2 | pending — draft (`comments/AP-2545_newbug-D_2026-11-23.md`) | Draft |
| — | AP2545_003 step 4 | Esthetic owner card headed "Owner identification" | Medium | — | [AP-2555](https://garantieavantageplus.atlassian.net/browse/AP-2555) — comment draft (`comments/AP-2555_comment-2545_2026-11-23.md`) | Backlog — still reproduces (quote 6967) |
| — | AP2545_005, AP2545_007 step 4 | GAP and creditor owner cards headed "Owner identification" | Medium | — | Linked — AP-2504 BUG-005, pending — draft (`qa-artifacts/5-testing-report/comments/AP-2504_newbug-005_2026-11-23.md`) | Draft (AP-2504 run) |

---

## Bug Details

### BUG-A — Warranty contract page: owner card is headed "Owner identification", shows Indian status certificate and Drivers license, and has no Distributor name

| Field | Value |
|---|---|
| **Bug ID** | BUG-A |
| **Tracker summary** | [BUG-A][AP2545_001] — Warranty contract page: owner card is headed "Owner identification", shows Indian status certificate and Drivers license, and has no Distributor name |
| **Test cases** | AP2545_001 steps 4 and 5 |
| **Requirements** | AP-2545 AC 1: "the “Owner information” card show the same input from `/quote/{quoteId}/client`. The `Indian status certificate`, `Drivers license`, and the 2 checkboxes are not shown." (REQ-001, REQ-002, REQ-003) |
| **Severity / Priority** | Medium / P2 (canonical `medium`) |
| **Environment** | Dev (v2dev), Dealer portal, Chromium 1280 × 800 |
| **Frequency** | Always — quote 6965 (warranty pages of quotes 6966, 6975 and 6976 showed the same card) |
| **Gate C** | C4 (ISC/DL, Distributor name) + C3 → E2 (heading; AP-2555 is the Esthetic page) — R3 round 1 |
| **Links** | Relates → AP-2545 · Relates → AP-2555 |

**Expected:** card headed "Owner information" with the client form's inputs, without Indian status certificate and Drivers license.
**Actual:** H4 "Owner identification"; inputs First name, Last name, Company, Address, Address 2, City, Province, Postal code, Email, Home phone, Work phone, **Indian status certificate** (`ISC2545001`), **Drivers license** (`DL2545001`); no Distributor name (client value `Distrib2545`).

**Why it matters:** the warranty is the product dealers sell most; the dealer is asked for values AP-2545 says belong only to the client form and cannot see or correct the Distributor name before the contract is issued.

**Note:** relates to AP-2555 — same heading, warranty page not Esthetic.

**Evidence** (`qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/`)

| File | Shows | Attach |
|---|---|:---:|
| `AP2545_001-step4-WarrantyOwnerIdentificationHeadingIscDl_Nov23_fail.png` | Heading and the ISC / DL inputs | Embed |
| `AP2545_001-step5-WarrantyOwnerCardNoDistributor_Nov23_fail.png` | Whole page — no Distributor name | Yes |
| `AP2545_001-step3-network_Nov23.txt` | GET line of the page (200) | Yes |
| `AP2545_001-step5-values_Nov23.txt` | Every input on the page | No (bug report only) |

### BUG-B — Esthetic protection contract page: owner card has no Address 2 and no Distributor name

| Field | Value |
|---|---|
| **Bug ID** | BUG-B |
| **Tracker summary** | [BUG-B][AP2545_003] — Esthetic protection contract page: owner card has no Address 2 and no Distributor name |
| **Test cases** | AP2545_003 step 5 |
| **Requirements** | AP-2545 AC 1: "show the same input from `/quote/{quoteId}/client`" (REQ-002) |
| **Severity / Priority** | Medium / P2 |
| **Environment** | Dev (v2dev), Dealer portal, Chromium 1280 × 800 |
| **Frequency** | Always — quote 6967 (also quotes 6968 and 6976) |
| **Gate C** | C4 — R3 round 1. The heading (step 4) is AP-2555, not this bug |
| **Links** | Relates → AP-2545 |

**Expected:** the owner card shows the client form's inputs, Address2 and Distributor name included.
**Actual:** First name, Last name, Company, Address, City, Province (select), Postal code, Email, Home phone, Work phone — no Address 2 (client `Bureau 5`) and no Distributor name (client `Distrib2545`).

**Why it matters:** a dealer cannot see or correct the second address line or the distributor before issuing the Esthetic contract. AP2545_004 shows the missing values are kept on the client, so nothing is lost — they are just not reachable here.

**Evidence:** `AP2545_003-step5-EstheticOwnerCardNoAddress2NoDistributor_Nov23_fail.png` (embed) · `AP2545_003-step2-ClientFormReference_Nov23_pass.png` (attach) · `AP2545_003-step5-values_Nov23.txt` (report only).

### BUG-C — GAP and creditor contract pages: owner card shows Indian status certificate and Drivers license and adds a required Date of birth

| Field | Value |
|---|---|
| **Bug ID** | BUG-C |
| **Tracker summary** | [BUG-C][AP2545_005, AP2545_007] — GAP and creditor contract pages: owner card shows Indian status certificate and Drivers license and adds a required Date of birth |
| **Test cases** | AP2545_005 steps 4–5 · AP2545_007 steps 4–5 |
| **Requirements** | AP-2545 AC 1 (REQ-002, REQ-003); Q-005 Answered — an input the client form lacks is not "the same input"; AP-2550 "all specific field for the contract are shown in the “Product summary”" |
| **Severity / Priority** | Medium / P2 |
| **Environment** | Dev (v2dev), Dealer portal, Chromium 1280 × 800 |
| **Frequency** | Always — GAP quote 6969 (also 6970), creditor quote 6971 (also 6972) |
| **Gate C** | C4 — R3 round 1. The heading is Linked — AP-2504 BUG-005, pending — draft |
| **Links** | Relates → AP-2545 · Relates → AP-2504 BUG-005 once it has a key |

**Expected:** the client form's inputs only — no Indian status certificate, no Drivers license, nothing extra.
**Actual:** the card has every client input (Distributor name and Address 2 included) plus **Indian status certificate**, **Drivers license** and a required **Date of birth** (date input, `1985-06-15`, taken from the financing applicant).

**Why it matters:** the dealer is asked for two client-only values and a date of birth the owner form should not carry; if the date of birth is needed by Chubb, the Story places such fields in the Product summary.

**Note:** same on the creditor page. Heading: relates to AP-2504 BUG-005 (pending key).

**Evidence:** `AP2545_005-step5-GapOwnerCardDateOfBirth_Nov23_fail.png` (embed) · `AP2545_005-step4-GapOwnerIdentificationHeadingIscDl_Nov23_fail.png` · `AP2545_007-step5-CreditorOwnerCardDateOfBirth_Nov23_fail.png` (attach) · `AP2545_005-step5-values_Nov23.txt`, `AP2545_007-step5-values_Nov23.txt` (report only).

### BUG-D — Roadside contract page: owner card shows Drivers license and Tax exemption band and has no Company, Distributor name or Work phone

| Field | Value |
|---|---|
| **Bug ID** | BUG-D |
| **Tracker summary** | [BUG-D][AP2545_009] — Roadside contract page: owner card shows Drivers license and Tax exemption band and has no Company, Distributor name or Work phone |
| **Test cases** | AP2545_009 steps 4–5 |
| **Requirements** | AP-2545 AC 1 (REQ-002, REQ-003); Q-005 Answered (Tax exemption band is not a client-form input) |
| **Severity / Priority** | Medium / P2 |
| **Environment** | Dev (v2dev), Dealer portal, Chromium 1280 × 800 |
| **Frequency** | Always — quote 6973 (also 6974) |
| **Gate C** | C4 — R3 round 1 |
| **Links** | Relates → AP-2545 · Relates → AP-2505 |

**Expected:** the client form's inputs (Company, Distributor name and Work phone included), no Drivers license, nothing extra.
**Actual:** H4 "Owner information" (correct); First name, Last name, Address, Address 2, City, Province, Postal code, Email, Home phone, **Drivers license** (`DL2545009`), **Tax exemption band** (empty); no Company (client `Societe2545-009`), no Distributor name, no Work phone (client `514-555-2009`).

**Why it matters:** a dealer cannot record or correct the buyer's company or work phone on a roadside contract (AP2545_010 confirms they stay unchanged on the client).

**Evidence:** `AP2545_009-step4-RoadsideOwnerInformationDriversLicense_Nov23_fail.png` (embed) · `AP2545_009-step5-RoadsideOwnerCardNoWorkPhoneTaxBand_Nov23_fail.png` · `AP2545_009-step2-ClientFormReference_Nov23_pass.png` (attach) · `AP2545_009-step5-values_Nov23.txt` (report only).

---

## Linked existing defects

| Ref | FAIL point | Action |
|---|---|---|
| AP-2555 (Backlog) | AP2545_003 step 4 — Esthetic heading "Owner identification" (quote 6967) | Comment draft `qa-artifacts/5-testing-report/comments/AP-2555_comment-2545_2026-11-23.md` (still reproduces). No status change. The AP-2428 run's draft `AP-2555_comment_2026-11-23.md` is separate and was not touched |
| Linked — AP-2504 BUG-005, pending — draft (`qa-artifacts/5-testing-report/comments/AP-2504_newbug-005_2026-11-23.md`) | AP2545_005 and AP2545_007 step 4 — GAP and creditor heading "Owner identification" | No new bug, no comment. When BUG-005 is filed: replace this placeholder with its key here, in BUG-C's Note line and in the story comment, and add the links BUG-005 → AP-2545 and BUG-C → BUG-005 |

Record only (not FAILs): AP-2490 ("Nanavut" in both province lists); AP-2512 / AP-2539 / AP-2563 (no PDF or preview opened).

---

## Defect Distribution

| Severity | Open | Affected TCs this run |
|---|:---:|---|
| Critical | 0 | — |
| High | 0 | — |
| Medium | 4 new drafts (BUG-A–D) + AP-2555 + AP-2504 BUG-005 (draft) | AP2545_001, _003, _005, _007, _009 |
| Low | 0 | — |

## Defects by Requirement

| Requirement | Bug Count | Bug IDs |
|---|:---:|---|
| REQ-001 — heading "Owner information" on the five pages | 3 | BUG-A (warranty), AP-2555 (Esthetic), AP-2504 BUG-005 draft (GAP, creditor) |
| REQ-002 — same inputs as the client form, nothing extra | 4 | BUG-A, BUG-B, BUG-C, BUG-D |
| REQ-003 — four client-only items not shown | 3 | BUG-A, BUG-C, BUG-D |
| REQ-004 — successful generation updates the client | 0 | — (all five update cases, 011 and 012 PASS) |

---

## Ticket Update Log

> _(Appended by **stlc-ticket-updater** skill. Do not edit manually.)_

**2026-11-23 — draft mode, no Jira write made.** Drafts in `qa-artifacts/5-testing-report/comments/`:

| Item | Draft file | Planned action | Planned at |
|---|---|---|---|
| BUG-A | `AP-2545_newbug-A_2026-11-23.md` | Create Bug, Medium, Minh Lưu, labels qa-agent + stlc-automated, relates AP-2545 / AP-2555, 3 attachments | s5 (filed when Jira posts are allowed) |
| BUG-B | `AP-2545_newbug-B_2026-11-23.md` | Create Bug, Medium, Minh Lưu, labels, relates AP-2545, 2 attachments | s5 |
| BUG-C | `AP-2545_newbug-C_2026-11-23.md` | Create Bug, Medium, Minh Lưu, labels, relates AP-2545 (+ AP-2504 BUG-005 once keyed), 3 attachments | s5 |
| BUG-D | `AP-2545_newbug-D_2026-11-23.md` | Create Bug, Medium, Minh Lưu, labels, relates AP-2545 / AP-2505, 3 attachments | s5 |
| AP-2555 | `AP-2555_comment-2545_2026-11-23.md` | "Still reproduces" comment, no status change | s5 |
| AP-2545 | `AP-2545_comment_2026-11-23.md` | Story result comment, status stays QC, assignee unchanged | s7, after R4 |
