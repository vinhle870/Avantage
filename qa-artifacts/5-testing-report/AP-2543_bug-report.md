# Bug Report

**Project:** Avantage Plus v2 — Dealer portal, AP-2543: Voiding a quote's Roadside protection
**Report ID:** BR-20261123-AP2543
**Test Cycle:** AP-2543 single-ticket STLC run, run folder no-sprint, batch 2026-11-23 (Wave 2 slot 6). 9 test cases on **Dev** on 2026-11-23: 5 PASS, 0 FAIL, 4 BLOCKED.
**Date:** 2026-11-23
**Reported by:** QA Agent — Bug Reporter Skill (stlc-worker, stage file-bugs)
**Source:** qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2543_2026-11-23.md · qa-artifacts/3-test-cases/AP2543_TestCases_*.md · qa-artifacts/7-reviews/AP-2543_review.md (R3 round 1 APPROVE, 0/0/3)

**Environment: Dev** — `https://v2dev.garantieavantageplus.ca`.

> **DRAFT MODE — nothing in this report was posted to Jira.** No bug was filed, linked or
> commented on. This run made no tracker write at all.

| Metric | Value |
|---|:---:|
| FAILs in this run | 0 |
| New defects | 0 |
| Critical | 0 |
| High | 0 |
| Medium | 0 |
| Low | 0 |
| Existing bugs linked to this run | 0 |
| Tracker tickets created | 0 |

**Gate C (by reviewer — qa-reviewer R3 round 1, 2026-11-23T14:10:00Z, APPROVE):** skipped.
The execution log has no FAIL, so there is nothing to file, link or dismiss (routing §3, Gate C: "Skip it when the
execution log has no FAIL"). Correct-cases (s4c) did not run because there was no "Not a bug" (C1) decision.

---

## Defect Summary

| Bug ID | TC ID | Title | Severity | Priority | Tracker Ticket | Status |
|---|---|---|:---:|:---:|---|:---:|
| — | — | No defect found in this run | — | — | — | — |

Every PASS rests on the text of AC 1 to AC 4, or on an objective check (HTTP status, no error page, no change without "Submit").

---

## Blocked test cases

No known bug caused these. Each one waits on a question or on missing test data.

| TC ID | Blocked steps | Blocked by | What it stops us from proving |
|---|---|---|---|
| AP2543_004 | 2–4 | **Q-004** (test data not on Dev) and **Q-001** | What a contract whose status does not start with `OPEN_` offers instead of "Cancel" (AC 2, AC 4). All 19 Roadside contracts for dealer 1380 read OPEN_SUBMITTED. The only non-`OPEN_` status QA can produce on Dev is `CANCELED_VOID`, and that needs a void, which Q-001 forbids for now. The case should be re-run with AP2543_006's voided contract once Q-001 is settled (R3 F-1) |
| AP2543_006 | 1–5 | **Q-001** (Blocking, Open) | That "Submit" voids the contract and shows a success message, the cancellation info and a red "voided" badge, with "Cancel" gone (AC 4) |
| AP2543_007 | 1–5 | **Q-001** | That the quote page then marks the Roadside contract as cancelled, like a cancelled extended warranty (AC 5) |
| AP2543_008 | 1–5 | **Q-001** | That a second "Submit" from a stale tab gives no error page and no second void |

---

## Observations outside this ticket's scope — record only, for the QA lead

These are not steps of any AP-2543 test case and do not concern the void, so Gate C files nothing (R3 F-2). They are
listed word for word for the QA lead to route to the contract-generation and quote stories (AP-2505 / AP-2518 area).

| # | What was seen | Where | Duplicate search | Evidence |
|---|---|---|---|---|
| O-1 | The embedded PDF of each generated Roadside contract is titled "Protection Hasards Routiers ILLIMITÉ — Contrat de service" on page 1, while the contract page reads Product Name "Protection Hasards PNEU + ROUE", Tier "Standard" — the tier chosen for every contract | Contract pages 2822–2826 (e.g. `/quote/6942/auto-shield-contract/2822`) | duplicate search 2026-11-23: no open bug found (by qa-reviewer R3: `ILLIMITÉ`, `roadside pdf title`, `roadside contract pdf`, `autoshield pdf tier`, `PNEU ROUE`) | `AP2543_001-step5-ContractPageId2822_Nov23_pass.png`, `AP2543_005-step3-CancelModalWithSubmit_Nov23_pass.png` (PDF title visible) |
| O-2 | The quote page's vehicle line shows "Delivery date: Nov 22, 2026", one day earlier than the value saved in the vehicle step (Delivered at 2026-11-23, pre-filled with the run date). The saved value is stated in the execution log only. No screenshot or values file shows it | Quote pages 6942, 6945, 6948 (`/quote/{id}/details`) | duplicate search 2026-11-23: no open bug found (by qa-reviewer R3: `delivery date`, `delivery date day`, `delivered at timezone`, `delivery date quote`) | `AP2543_001-step3-RedContractLinkRow_Nov23_pass.png`, `AP2543_009-step5-QuoteRowNoCancelledMarker_Nov23_pass.png` (shown date) |

## Other observations — not defects

| Where | What was seen | Why it is not filed |
|---|---|---|
| AP2543_003 step 4 | The "page not found" page (HTTP 404) for a wrong or unknown contract address is in French although `?_locale=en` was set | A "not found" answer is accepted by the case. No AP-2543 criterion covers the language of error pages, and this is known Dev behaviour (AP-2535) |
| AP2543_002 step 5 | The contract page shows the AutoShield field list, including "Status Code", rather than image A2's layout (no "Details" tab, no "Quote" button, no "Open PDF in new tab" button) | Recorded for Q-002 (Judgement, Open). AC 2 fixes only the title and the "Cancel" rule |
