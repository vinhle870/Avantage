# Bug Report

**Project:** Avantage Plus (AP) — Dealer portal
**Report ID:** BR-20261119-001
**Test Cycle:** AP-2496 — Download all finalized documents from a quote in one click (run folder `no-sprint`), re-run of batch 2026-11-19
**Date:** 2026-11-19
**Reported by:** QA Agent — Bug Reporter Skill (inside stlc-ticket-pipeline, `--from file-bugs --until report`)
**Source:** `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2496_2026-11-19.md` (including *Re-run after rework — AP2496_007*), `qa-artifacts/3-test-cases/AP2496_TestCases_001-005.md`, `qa-artifacts/3-test-cases/AP2496_TestCases_006-010.md`
**Environment:** Dev — https://v2dev.garantieavantageplus.ca/
**Previous report:** 2026-11-02 (BR-20261102-001, filed AP-2519) — replaced by this one; AP-2519 is carried forward as BUG-001.

| Metric | Value |
|---|:---:|
| Total defects | 2 |
| Critical | 0 |
| High | 1 (BUG-001, existing AP-2519) |
| Medium | 1 (BUG-002, new) |
| Low | 0 |
| Tracker tickets created | 1 |
| Existing tickets commented | 1 (AP-2519) |

**Gate C decisions applied (R3 round 1 decided, R3 round 2 APPROVE 0/0/2 — `qa-artifacts/7-reviews/AP-2496_review.md`):**
- **Rule C2, comment on existing AP-2519**: AP2496_004 step 4, AP2496_005 step 4, AP2496_006 step 3, AP2496_007 step 4 and AP2496_008 step 4 all hit `/quote/{id}/documents/download` → HTTP 500, which is the same address and the same wrong behaviour as AP-2519's summary. Not refiled. Status, priority and assignee of AP-2519 left unchanged.
- **Rule C4, file new**: AP2496_005 step 3 (with AP2496_004 step 3 and AP2496_007 step 4) — the roadside download icon `/quote/{id}/road-side-protection-contract-download` returns HTTP 500. AP-2539 names only the Chubb GAP/creditor PDF links, and AP-2512 names only the Esthetic protection link, so neither is a duplicate. Duplicate search re-run at 2026-11-19T08:12Z (`road-side-protection-contract-download`, `roadside download`, `roadside PDF`, `AutoShield PDF`, `Roadside contract download`, plus every bug created in the last 6 hours): no match.

**BLOCKED case not filed:** AP2496_009 — test data not on Dev (no quote id of another dealership). The s7 story comment asks the developers for it.

---

## Defect Summary

| Bug ID | TC ID | Title | Severity | Priority | Tracker Ticket | Status |
|---|---|---|:---:|:---:|---|:---:|
| BUG-001 | AP2496_004, 005, 006, 007, 008 | "Download all documents" (`/quote/{id}/documents/download`) still returns an HTTP 500 error page on Dev | High | P1 | [AP-2519](https://garantieavantageplus.atlassian.net/browse/AP-2519) (existing — commented) | Open |
| BUG-002 | AP2496_005 (also 004, 007) | The roadside download icon on the quote page (`/quote/{id}/road-side-protection-contract-download`) returns an HTTP 500 error page on Dev | Medium | P2 | [AP-2569](https://garantieavantageplus.atlassian.net/browse/AP-2569) | Open |

---

## Bug Details

---

### BUG-001 — "Download all documents" still returns an HTTP 500 error page (existing AP-2519)

| Field | Value |
|---|---|
| **Bug ID** | BUG-001 |
| **Test Case** | AP2496_004 step 4, AP2496_005 step 4, AP2496_006 step 3, AP2496_007 step 4 (re-run), AP2496_008 step 4 |
| **Requirement** | REQ-003 — one concatenated PDF is returned (AC 3); REQ-004 cannot be checked while it fails |
| **Severity** | High — the story's only purpose, downloading every document of a quote in one click, gives a French technical-error page instead of a file |
| **Priority** | P1 |
| **Environment** | Dev — https://v2dev.garantieavantageplus.ca/ · Chromium (Playwright) 1280 × 800 |
| **Tracker Ticket** | [AP-2519](https://garantieavantageplus.atlassian.net/browse/AP-2519) — existing (Backlog, High); comment added 2026-11-19, see Ticket Update Log |
| **Status** | Open |
| **Reproducibility** | Always — 9 of 9 requests on 2026-11-19, on quotes 6906, 6908, 6909, 6910 and 6913 |

**Summary:** On the Dev Dealer portal, the "Download all documents" link under Subtotal on a quote's page opens `/quote/{id}/documents/download`, which returns HTTP 500 and the page "Erreur — Désolé, l'application éprouve des difficultés techniques." instead of one merged PDF.

**Steps to Reproduce:**
1. Sign in to the Dealer portal at https://v2dev.garantieavantageplus.ca/login with the shared QA dealer account (dealer 1380, "Test QA staging").
2. Open https://v2dev.garantieavantageplus.ca/quote/6909/details (quote with warranty contract 26df1-854 and roadside contract #2805).
3. In "Summary of products", directly under "Subtotal", click "Download all documents". It opens `/quote/6909/documents/download` in a new tab.
4. Look at the new tab and its response status in the browser's developer tools (Network tab).

**Expected Result:** HTTP 200 with one PDF (`application/pdf`) whose file name contains the quote id and which holds the pages of every contract on the quote (AC 3).

**Actual Result:** HTTP 500 (`text/html; charset=UTF-8`) with the French "Erreur" page; no file. Same on quotes 6906 (warranty only), 6908 (no product), 6910 (warranty, Esthetic protection cancelled) and 6913 (cancelled warranty plus roadside).

**Evidence:**

| Type | Path |
|---|---|
| Screenshot | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_004-step4-DownloadAll500-Q6909_Nov19_fail.png` |
| Screenshot | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_007-step4-DownloadAllClick500-Q6913_Nov19R2_fail.png` |
| Network requests | `…/AP2496_004-step3-4-NetworkRequests-6909_Nov19_fail.txt`, `…/AP2496_006-step3-NetworkRequests-6910_Nov19_fail.txt`, `…/AP2496_008-step3-4-NetworkRequests-6908_Nov19_fail.txt`, `…/AP2496_007-rerun-Fingerprint-NetworkRequests-6913_Nov19R2_fail.txt` |

**Suggested Root Cause:** Unknown — for developer investigation. It fails with no document (6908), with one warranty (6906) and with several documents, so the merge action itself fails.

**Notes:**
- The page counts in AP-2519's 2026-11-02 description (5 and 6 pages) were taken by counting raw `/Type /Page` objects, which over-counts; the same method read 5 pages for a 3-page warranty PDF on 2026-11-19. The comment says so.

---

### BUG-002 — The roadside download icon on the quote page returns an HTTP 500 error page

| Field | Value |
|---|---|
| **Bug ID** | BUG-002 |
| **Test Case** | AP2496_005 step 3 (lead); AP2496_004 step 3; AP2496_007 step 4 (re-run) |
| **Requirement** | AP-2496 description: "download every finalized contract/document that belongs to a quote with a single action, instead of opening each product's individual download link" — the individual links must keep working (AP2496_005); the roadside download icon itself comes from AP-2505 |
| **Severity** | Medium — a dealer cannot download a roadside contract from the quote page; a workaround exists (the contract details page's "en" / "fr" links open the PDF) |
| **Priority** | P2 |
| **Environment** | Dev — https://v2dev.garantieavantageplus.ca/ · Chromium (Playwright) 1280 × 800 |
| **Tracker Ticket** | [AP-2569](https://garantieavantageplus.atlassian.net/browse/AP-2569) — new (Backlog, Medium), linked *relates to* AP-2496, AP-2505, AP-2512, AP-2539; assigned Minh Lưu (`bug_new_assign`); labels `qa-agent`, `stlc-automated` |
| **Status** | Open |
| **Reproducibility** | Always — 8 of 8 requests on 5 quotes (6909 ×3, 6913 ×2 on 2026-11-19, 6899, 6856, 6597) |

**Summary:** On the Dev Dealer portal, the download icon next to "Contract #N" on a quote's Roadside Protection row opens `/quote/{id}/road-side-protection-contract-download`, which returns HTTP 500 and the French "Erreur" page instead of the roadside contract PDF.

**Steps to Reproduce:**
1. Sign in to the Dealer portal at https://v2dev.garantieavantageplus.ca/login with the shared QA dealer account (dealer 1380, "Test QA staging").
2. Open https://v2dev.garantieavantageplus.ca/quote/6909/details. The Roadside Protection row shows "Contract #2805 CA$250.00" and a download icon.
3. Click the download icon on the Roadside Protection row (it opens `/quote/6909/road-side-protection-contract-download`).
4. Look at the page and its response status in the browser's developer tools (Network tab).
5. For comparison, click "Contract #2805" (`/quote/6909/auto-shield-contract/2805`) and click the "en" link: the roadside PDF opens.

**Expected Result:** The icon returns the roadside contract PDF (HTTP 200, `application/pdf`), like the warranty row's PDF icon (`/warranty/854/pdf`, 200) on the same quote.

**Actual Result:** HTTP 500 (`text/html; charset=UTF-8`) with "Erreur — Désolé, l'application éprouve des difficultés techniques."; no file. The "en" link on the contract details page returns the same contract's PDF (200, `application/pdf`, `autoShield.pdf`, from the AutoShield test container).

**Evidence:**

| Type | Path |
|---|---|
| Screenshot | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_005-step3-RoadsideIndividualDownload500-Q6909_Nov19_fail.png` |
| Screenshot | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_007-step4-RoadsideDownload500-Q6913_Nov19R2_fail.png` |
| Network requests | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_004-step3-4-NetworkRequests-6909_Nov19_fail.txt` (6909, 6899, 6856, 6597) |
| Network requests | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_007-rerun-Fingerprint-NetworkRequests-6913_Nov19R2_fail.txt` (6913) |

**Suggested Root Cause:** Unknown — for developer investigation. The PDF exists in AutoShield storage (the details page link serves it), so the row download route fails before or while fetching it.

**Notes:**
- Further occurrences: quote 6913 (contract #2806, AP2496_007 step 4), and existing quotes 6899 (#2803), 6856 (#2793), 6597 (#2782).
- Related: AP-2505 (roadside contract story), AP-2512 (Esthetic protection PDF 500), AP-2539 (Chubb PDF 500) — other contract-PDF HTTP 500s that may share a cause.

---

## Defect Distribution

| Severity | Count | Affected TCs |
|---|:---:|---|
| Critical | 0 | — |
| High | 1 | AP2496_004, 005, 006, 007, 008 (BUG-001 / AP-2519) |
| Medium | 1 | AP2496_005, 004, 007 (BUG-002) |
| Low | 0 | — |

---

## Defects by Requirement

| Requirement | Bug Count | Bug IDs |
|---|:---:|---|
| REQ-003 — One concatenated PDF is returned | 2 | BUG-001, BUG-002 |
| REQ-004 — Removed / cancelled items excluded (cannot be checked) | 1 | BUG-001 |

---

## Blocked test cases (not filed)

| TC ID | Blocked by | Note |
|---|---|---|
| AP2496_009 | Test data not on Dev | No other dealership's quote id is shown in the Admin portal (warranties 842, 838, 833, 835); asked for in the s7 comment |

---

## Ticket Update Log

> _(Appended by **stlc-bug-reporter** / **stlc-ticket-updater**. Do not edit manually.)_

| Bug ID | Ticket | Action | New Status | Updated on |
|---|---|---|---|---|
| BUG-001 | AP-2519 | Gate C rule C2: re-test comment **19604** posted (v2 wiki markup) and read back on v3 — 1 table (5 quotes, 9 requests, all HTTP 500), the page-count correction sentence; status Backlog, priority High, assignee Minh Lưu unchanged | Backlog (unchanged) | 2026-11-19T08:15:35Z |
| BUG-002 | AP-2569 | Gate C rule C4: created (Bug, Medium, labels qa-agent / stlc-automated); description written as v2 wiki markup in the bug description shape (PUT 204); 4 evidence files attached (2 PNG, 2 TXT) — 1 image embedded and 2 request files linked, 3 media nodes resolved on v3 read-back; assigned Minh Lưu; linked Relates → AP-2496, AP-2505, AP-2512, AP-2539. Duplicate search re-run 08:12Z: no match | Backlog | 2026-11-19T08:15:35Z |
