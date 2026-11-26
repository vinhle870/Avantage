# Bug Report

**Project:** Avantage Plus v2 — Dealer portal, AP-2536: Cancelling a quote's Chubb protection (GAP / creditor insurance)
**Report ID:** BR-20261123-AP2536
**Test Cycle:** AP-2536 single-ticket STLC run, run folder no-sprint, batch 2026-11-23 (Wave 2 slot 5). 16 test cases on **Dev** on 2026-11-23: 6 PASS, 0 FAIL, 10 BLOCKED.
**Date:** 2026-11-23
**Reported by:** QA Agent — Bug Reporter Skill (stlc-worker, stage file-bugs)
**Source:** qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2536_2026-11-23.md · qa-artifacts/3-test-cases/AP2536_TestCases_*.md · qa-artifacts/7-reviews/AP-2536_review.md (R3 round 1 APPROVE 0/0/3)

**Environment: Dev** — `https://v2dev.garantieavantageplus.ca`.

> **DRAFT MODE — nothing in this report has been posted to Jira.** The batch is in draft mode
> (no Jira writes). The one tracker action below is a draft comment, saved under
> `qa-artifacts/5-testing-report/comments/`, waiting for the QA to post it.

| Metric | Value |
|---|:---:|
| FAILs in this run | 0 |
| New defects | 0 |
| Critical | 0 |
| High | 0 new · 1 existing linked (AP-2539) |
| Medium | 0 |
| Low | 0 |
| Existing bugs linked to this run | 1 (AP-2539, High, Backlog) — blocks AP2536_003; draft comment |
| Tracker tickets created | 0 |

**Gate C (by reviewer — qa-reviewer R3 round 1, 2026-11-23T13:41:13Z, APPROVE 0/0/3):** skipped.
The execution log has no FAIL, so nothing is filed, linked as a duplicate or dismissed, and
correct-cases (s4c) did not run (routing §3, Gate C: "Skip it when the execution log has no FAIL").

---

## Defect Summary

| Bug ID | TC ID | Title | Severity | Priority | Tracker Ticket | Status |
|---|---|---|:---:|:---:|---|:---:|
| — (existing) | AP2536_003 (step 5, BLOCKED) | GAP and creditor (Chubb) contract PDF links answer HTTP 500 on Dev instead of the contract PDF | High | P1 | [AP-2539](https://garantieavantageplus.atlassian.net/browse/AP-2539) — draft comment `comments/AP-2539_comment-2536_2026-11-23.md` | Open (Backlog) — still reproduces |

No new defect was found. Every PASS rests on the acceptance criteria or on an objective check.

---

## Blocked test cases

| TC ID | Blocked steps | Blocked by | What it stops us from proving |
|---|---|---|---|
| AP2536_003 | 5 | **AP-2539** (High, Backlog) | That the download icon kept beside each contract link opens the contract PDF. A dealer clicking it sees the French "Erreur" page instead of the contract to print |
| AP2536_005, 006 | all | Q-001 (Blocking, Open — asked in comment 19593) | What the GAP / creditor contract page must show |
| AP2536_010, 014, 015 | all | Q-007 (Blocking, Open — 19593) | Any cancellation Save — it would email a real outside mailbox from Dev |
| AP2536_011, 012 | all | Q-007 and Q-006 (Blocking, Open — 19593) | Save, success message and the cancellation email (recipient and content) |
| AP2536_013 | all | Q-001 and Q-007 (Blocking, Open — 19593) | How the quote page shows a cancelled contract |
| AP2536_016 | all | Test data not on Dev | That another dealership cannot see the contract or cancel it (no unreserved second-dealer login) |

Only AP2536_003 is blocked by a defect; the other nine are blocked by open questions or data, not by bugs.

---

## Existing bug linked to this run

### AP-2539 — GAP and creditor (Chubb) contract PDF links answer HTTP 500 on Dev

| Field | Value |
|---|---|
| **Tracker Ticket** | [AP-2539](https://garantieavantageplus.atlassian.net/browse/AP-2539) — Bug, High, Backlog, assignee Ken Nguyen (read 2026-11-23) |
| **Test Case** | AP2536_003 (BLOCKED, step 5). The same 500 shows in the embedded PDF frame of every contract page opened in this run (quotes 6935, 6936, 6940, 6941) |
| **Requirement** | REQ-001 AC 3 (download icon kept) and REQ-002 (contract page embeds the PDF) |
| **Severity** | High (the bug's own priority) |
| **Environment** | Dev · Chromium (Playwright MCP) · 1280 × 800 |
| **Reproducibility** | Always (6 of 6 contracts, 2026-11-23) |
| **Stopping bug** | Yes, under routing §3.1: it is High, open, and it blocked AP2536_003 |

**Steps to reproduce (this run):**
1. On the Dealer portal (dealer 1380), open quote 6937 at `/quote/6937/details`.
2. Click the download icon of the Gap Insurance row (contract AVPG000089): new tab `GET /quote/6937/gap/insurance/contract-pdf` → **500**.
3. Click the download icon of the Creditors insurance row (contract AVP000196): new tab `GET /quote/6937/chubb/insurance/contract-pdf` → **500**.

**Expected Result:** each icon opens that contract's PDF so the dealer can print it for the client.

**Actual Result:** both answer HTTP 500 with the French "Erreur — Désolé, l'application éprouve des difficultés techniques" page; no PDF.

**Evidence:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_003-step5a-Nov23-GapPdfHttp500AP2539_blocked.png`
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_003-step5b-Nov23-CreditorPdfHttp500AP2539_blocked.png`
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_003-step5-Nov23-network.txt` (method, URL, status)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_001-step5-Nov23-network.txt` (contract pages 200, embedded PDFs 500)

**Tracker action:** draft "still reproduces" comment `qa-artifacts/5-testing-report/comments/AP-2539_comment-2536_2026-11-23.md`. No status change and no re-assignment — the bug is in Backlog, not handed to QA for re-test. Not posted (draft mode).

---

## Observations (not defects)

- The contract pages do not show the contract number as text; only the PDF (which fails) would. Recorded against Q-001, not judged.
- "Summary of products" on Dev now lists Esthetic protection before Roadside Protection. Not judged by any case.
