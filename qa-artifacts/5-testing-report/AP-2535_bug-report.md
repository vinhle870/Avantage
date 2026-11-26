# Bug Report

**Project:** Avantage Plus v2 — Dealer portal, AP-2535: Cancelling a quote's Esthetic protection
**Report ID:** BR-20261123-002
**Test Cycle:** AP-2535 single-ticket STLC run, run folder no-sprint, batch 2026-11-23 (Wave 2). 10 test cases executed on **Dev** on 2026-11-23: 9 PASS, 0 FAIL, 1 BLOCKED.
**Date:** 2026-11-23
**Reported by:** QA Agent — Bug Reporter Skill (stlc-worker, stage file-bugs)
**Source:** qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2535_2026-11-23.md · qa-artifacts/3-test-cases/AP2535_TestCases_*.md · qa-artifacts/7-reviews/AP-2535_review.md (R3 round 1 REWORK, round 2 APPROVE)

**Environment: Dev** — `https://v2dev.garantieavantageplus.ca`.

> **DRAFT MODE — nothing in this report has been posted to Jira.** The session's permission
> check denies Jira writes. The one tracker action below is a draft comment, saved under
> `qa-artifacts/5-testing-report/comments/`, waiting for the QA to post it.

| Metric | Value |
|---|:---:|
| FAILs in this run | 0 |
| New defects | 0 |
| Critical | 0 |
| High | 0 new · 1 existing linked (AP-2512) |
| Medium | 0 |
| Low | 0 |
| Existing bugs linked to this run | 1 (AP-2512, High, Backlog) — blocks AP2535_003; draft comment |
| Tracker tickets created | 0 |

**Gate C (by reviewer — qa-reviewer R3 round 1, 2026-11-23T13:18:00Z; round 2 APPROVE):** skipped.
The execution log has no FAIL, so there is nothing to file, link or dismiss, no duplicate search
was needed, and correct-cases (s4c) did not run (routing §3, Gate C: "Skip it when the execution
log has no FAIL").

---

## Defect Summary

| Bug ID | TC ID | Title | Severity | Priority | Tracker Ticket | Status |
|---|---|---|:---:|:---:|---|:---:|
| — | AP2535_003 (steps 3–5, BLOCKED) | Downloading a Permaplate contract PDF from the quote details page returns an HTTP 500 error page on Dev | High | P1 | [AP-2512](https://garantieavantageplus.atlassian.net/browse/AP-2512) — draft comment `comments/AP-2512_comment-2535_2026-11-23.md` | Open (Backlog) — still reproduces |

No new defect was found. Every PASS rests on the acceptance criteria or on an objective check.
Observations that are not defects are listed at the end.

---

## Blocked test cases

| TC ID | Blocked steps | Blocked by | What it stops us from proving |
|---|---|---|---|
| AP2535_003 | 3, 4, 5 | **AP-2512** (High, Backlog, filed by AP-2428 as BUG-001) | That the contract page shows the contract PDF, both in its embedded viewer and through "Open PDF in new tab" (AC 2, image A4), and which document it is (Q-008). A dealer opening the new page sees the French "Erreur" page where the contract should be |

---

## Existing bug linked to this run

### AP-2512 — Esthetic protection (Permaplate) contract PDF answers HTTP 500 on Dev

| Field | Value |
|---|---|
| **Tracker Ticket** | [AP-2512](https://garantieavantageplus.atlassian.net/browse/AP-2512) — Bug, High, Backlog (read 2026-11-23) |
| **Test Case** | AP2535_003 (BLOCKED, steps 3–5). The same 500 shows in the embedded viewer of every contract page opened in this run (quotes 6925, 6926, 6927, 6932) |
| **Requirement** | REQ-002 — the contract page view (AC 2, image A4) |
| **Severity** | High (the bug's own priority) |
| **Environment** | Dev · Chromium (Playwright MCP) · 1280 × 800 |
| **Reproducibility** | Always (4 of 4 contracts, 2026-11-23) |
| **Stopping bug** | Yes, under routing §3.1. It blocked another case (AP2535_003) and it is High |

**Steps to reproduce (this run):**
1. On the Dealer portal, open quote 6927 (contract PNA-0000000037) at `/quote/6927/permaplate-contract?_locale=en`.
2. Wait for the embedded viewer: `GET /quote/6927/permaplate-contract-download` → **500**, French "Erreur" page in the viewer.
3. Click "Open PDF in new tab": the same address → **500** in the new tab.

**Expected Result:** the viewer and the new tab show this quote's Esthetic protection contract PDF (AC 2, image A4).

**Actual Result:** both answer HTTP 500 with the French "Erreur — Désolé, l'application éprouve des difficultés techniques" page; no PDF.

**New detail for the developer:** the **Admin** contract page `/admin/permaplate-contract/40` renders
the same kind of contract's PDF correctly (`permaplate-40.pdf`, 5 pages, contract PNA-0000000040,
owner Esthetic Cancel2535-006). So the PDF itself can be produced; only the dealer address fails.

**Evidence:**

| Type | Path |
|---|---|
| Screenshot | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_003-step3-EmbeddedPdfHttp500_Nov23_blocked.png` |
| Screenshot | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_003-step4-NewTabPdfHttp500_Nov23_blocked.png` |
| Request lines | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_003-step3-4-PdfNetwork_Nov23_blocked.txt` |
| Screenshot (Admin renders) | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_006-step5-AdminContractNoCancelInfo_Nov23_pass.png` |

**Tracker action (draft, not posted):** comment on AP-2512 that it still reproduces and that Admin
renders the PDF — `qa-artifacts/5-testing-report/comments/AP-2512_comment-2535_2026-11-23.md`. No
status change and no re-assignment: AP-2512 is in Backlog, not in the QA status, and its test case
did not pass. The AP-2428 run's draft `AP-2512_comment_2026-11-23.md` is kept as it is.

---

## Observations — not defects

| Where | What was seen | Why it is not filed |
|---|---|---|
| AP2535_007 step 4 | The cancelled icon is light red (`text-danger`, rgb(248,108,107)); image A3 draws it grey | AC 5 asks for "the same as the Extended Warranty", and a cancelled extended warranty on the same build (quote 6911) uses the identical markup and colour. R3 ruled PASS |
| AP2535_009 step 4 | The 404 page for a quote with no contract is in French although `?_locale=en` was set | A "not found" page is an accepted answer, and no AP-2535 criterion covers the language of error pages. R3 ruled record only |
