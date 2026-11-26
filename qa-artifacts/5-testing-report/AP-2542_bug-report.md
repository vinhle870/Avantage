# Bug Report

**Project:** AP (Avantage)
**Report ID:** BR-20261119-001
**Test Cycle:** AP-2542 bug re-test — "Opening the "Send compliance documents" form returns HTTP 500 on Dev for every creditor-form setup and both entry points" — run folder no-sprint
**Date:** 2026-11-19
**Reported by:** QA Agent — Bug Reporter Skill (stlc-worker, QA batch 2026-11-19, Wave 2 slot 1)
**Source:** qa-artifacts/3-test-cases/AP2542_TestCases_001-004.md — Execution Log qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2542_2026-11-19.md
**Environment:** Dev (https://v2dev.garantieavantageplus.ca)

| Metric | Value |
|---|:---:|
| Total defects | 1 (AP-2542 itself — the fix is not effective; no new defect) |
| Critical | 1 |
| High | 0 |
| Medium | 0 |
| Low | 0 |
| Tracker tickets created | 0 |

---

## Defect Summary

| Bug ID | TC ID | Title | Severity | Priority | Tracker Ticket | Status |
|---|---|---|:---:|:---:|---|:---:|
| BUG-001 | AP2542_001, AP2542_002, AP2542_003, AP2542_004 | Fix not effective — opening the "Send compliance documents" form still returns HTTP 500 on Dev, from both entry points, when loaded directly, and for every creditor-form setup tried | Critical | P1 | [AP-2542](https://garantieavantageplus.atlassian.net/browse/AP-2542) (existing — the re-tested bug) | Open (re-test failed) |

This is a bug re-test run (pipeline routing §4). A failure here means the fix did not
work, so all four failures are recorded against AP-2542 itself. **No new bug ticket was
filed and no other ticket was commented on by this stage.**

**Gate C decision (applied by reviewer):** file no new bug — record all four FAILs
(AP2542_001–004) in this report against AP-2542 as "fix not effective"; correct-cases
(s4c) skipped because there is no C1 "not a bug" decision — rule: routing §4 (bug re-test
flow, s5 row). Decided by the independent qa-reviewer (R3 round 1, APPROVE, 0 blocker ·
0 major · 3 minor, 2026-11-19T04:14:00Z). The reviewer's duplicate searches found only
AP-2542 for this screen and behaviour; AP-2452 (HTTP 500 on Send with a 256-character
client name) is a different fault. No ticket comment states that the HTTP 500 is intended,
so rule C1 does not apply.

---

## Bug Details

---

### BUG-001 — Fix not effective: the "Send compliance documents" form still answers HTTP 500 on Dev

| Field | Value |
|---|---|
| **Bug ID** | BUG-001 |
| **Test Case** | AP2542_001 (step 2), AP2542_002 (step 2), AP2542_003 (step 1), AP2542_004 (steps 2, 3 and the last clause of step 5) |
| **Requirement** | AP-2542 — Expected: "The form opens with Client name and Client email, and the documents can be sent." |
| **Severity** | Critical — no dealer on Dev can send compliance documents to a client at all, from either entry point and for any creditor-form setup, and there is no workaround (unchanged from the AP-2502 filing of 2026-11-03) |
| **Priority** | P1 (ticket priority Highest, canonical `immediate`) |
| **Environment** | Dev (https://v2dev.garantieavantageplus.ca) · Chromium (Playwright) 1280 × 800 · Windows 11 · App version not shown by the application |
| **Tracker Ticket** | [AP-2542](https://garantieavantageplus.atlassian.net/browse/AP-2542) — the re-tested bug itself, status QC at the time of the re-test |
| **Status** | Open — re-test failed |
| **First found** | 2026-11-03 (AP-2502 run); re-tested and still failing 2026-11-19 |
| **Reproducibility** | Always (5 of 5 loads between 04:05:35Z and 04:08:27Z on 2026-11-19; also confirmed by the reviewer's own probe at 04:12Z) |

**Summary:**
After the fix was moved to QC, clicking "Send compliance documents" on Insurance Quick Quote or on a quote's details page, or opening the send form by its address, still answers HTTP 500, so a dealer still cannot send compliance documents to a client.

**Steps to Reproduce:**

1. Sign in to https://v2dev.garantieavantageplus.ca/login as dealer 1380 ("Test QA staging"), a dealer that sells Chubb creditor insurance (credentials from the Dev Environment section of the QA environment file). Its creditor forms on Dev: account AP0001 with GC6201MQ:PM30, GC6201MQ:PM50 and AVPG:TGGAP selected.
2. Open https://v2dev.garantieavantageplus.ca/quick-insurance-quote (heading "Creditors Insurance Quick Quote") and click the **Send compliance documents** link in the header. Wait 15 seconds.
3. Open https://v2dev.garantieavantageplus.ca/quote/6567/details (heading "#6567 - Rosalie Bouchard AP2502-004 1FAHP35NX8W239204") and click **Send compliance documents**. Wait 15 seconds.
4. Open https://v2dev.garantieavantageplus.ca/compliance-documents/send?redirectUrl=/quick-insurance-quote directly in the address bar.
5. Optional, for the creditor-form setups: sign in to https://v2dev.garantieavantageplus.ca/admin/login with the same account, open https://v2dev.garantieavantageplus.ca/admin/dealer/1380/chubb-insurance, select only "GC960S:S30 — Creditor (Commercial) S30" and click **Save**; repeat step 4. Then deselect every creditor form (keep account AP0001), click **Save** and repeat step 4. Afterwards select GC6201MQ:PM30, GC6201MQ:PM50 and AVPG:TGGAP again and click **Save** to restore the dealer.

**Expected Result:**
At steps 2 and 3 a window opens with the "Client name*" and "Client email*" fields and a Send button (on quote 6567 the Client email is filled in with the quote's client email), and the request to `/compliance-documents/send` answers HTTP 200. At step 4 the full page shows the same form with HTTP 200. At step 5 the form opens the same way with only the GC960 form and with no creditor form assigned. The documents can then be sent.

**Actual Result:**
At steps 2 and 3 the request `GET /compliance-documents/send?redirectUrl=/quick-insurance-quote` (and `…?redirectUrl=/quote/6567/details&clientEmail=…`) answers HTTP 500 and the window stays on "Loading..." after 15 seconds; the browser console shows "Failed to load resource: the server responded with a status of 500". At step 4, and at both setups of step 5, the page answers HTTP 500 and shows the French error page "Erreur — Désolé, l'application éprouve des difficultés techniques. Veuillez recommencer une autre fois." No form field is shown anywhere, so nothing can be sent. Every other Dev page used (login, dashboard, Insurance Quick Quote, quote 6567, the admin Chubb Insurance page, the compliance log) answered normally.

**Evidence:**

| Type | Path / Link |
|---|---|
| Screenshot | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_001-step2-ModalStuckLoading500-Nov19_fail.png` — window stuck on "Loading..." over Insurance Quick Quote |
| Network line | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_001-step2-network-Nov19.txt` |
| Screenshot | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_002-step2-Quote6567ModalStuckLoading500-Nov19_fail.png` — window stuck on "Loading..." over quote 6567 |
| Network line | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_002-step2-network-Nov19.txt` |
| Screenshot | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_003-step1-DirectLoad500ErrorPage-Nov19_fail.png` — "Erreur" page on direct load |
| Network line | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_003-step1-network-Nov19.txt` |
| Screenshot | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_004-step2-GC960S30Only500-Nov19_fail.png` — "Erreur" page with only GC960S:S30 assigned |
| Screenshot | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_004-step3-NoCreditorForm500-Nov19_fail.png` — "Erreur" page with no creditor form assigned |
| Network lines | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_004-step2-3-network-Nov19.txt` — both 500 lines with the time of each admin Save (the two step-2/step-3 screenshots look alike; the setup active at each is proven by these save times and the reopened admin values in the execution log) |
| Console log | "Failed to load resource: the server responded with a status of 500" (AP2542_001 step 2) |

No new screenshot was uploaded to the tracker by this stage; the s7 re-test comment names the evidence.

**Suggested Root Cause:**
Unknown — for developer investigation. Minh Lưu could not reproduce the 500 locally (2026-11-06) and asked for the last CRITICAL lines of `src/app/var/log/prod.log` on Dev right after opening the form, and whether `QPDF_PATH` is set in Dev's `.env` (`which qpdf` should return a path). Neither question has been answered on the ticket, and no comment describes a fix that reached Dev.

**Notes:**
- The behaviour is unchanged from the AP-2502 run of 2026-11-03 and the QA probe of 2026-11-15.
- The ticket's Note also lists a "GC6201 + GC960" setup. That setup is covered by AP2502_003 (AP-2502's re-test), not by this ticket's cases: AP2542_001 runs the GC6201 baseline, AP2542_004 runs GC960S:S30 only and no form.
- AP2542_004 step 5 is FAIL only because of its last clause (steps 2 and 3 answered HTTP 500). The restore of dealer 1380 that the step verifies fully passed: account AP0001 with GC6201MQ:PM30, GC6201MQ:PM50 and AVPG:TGGAP, and the dealer Form drop-down back to PM30/PM50.
- AP-2502 (story, QC) depends on this form; its re-test cannot pass while AP-2542 fails.

---

## Defect Distribution

_How the bugs break down by how serious they are, so the team can see at a glance
whether this is a few big problems or many small ones._

| Severity | Count | Affected TCs |
|---|:---:|---|
| Critical | 1 (AP-2542, existing) | AP2542_001, AP2542_002, AP2542_003, AP2542_004 |
| High | 0 | — |
| Medium | 0 | — |
| Low | 0 | — |

---

## Defects by Requirement

| Requirement | Bug Count | Bug IDs |
|---|:---:|---|
| AP-2542 — the "Send compliance documents" form opens with Client name and Client email, and the documents can be sent | 1 | BUG-001 (= AP-2542, fix not effective) |

---

## Ticket Update Log

> _(Appended by **stlc-ticket-updater** skill. Do not edit manually.)_

**Updated by:** QA Agent — Ticket Updater Skill
**Date:** _(filled by updater)_

| Bug ID | Ticket | Action | New Status | Updated on |
|---|---|---|---|---|
| BUG-001 | AP-2542 (the re-tested bug itself) | _(pending — Gate D §3.2 Any FAIL, after R4: post re-test comment `qa-artifacts/5-testing-report/comments/comment_AP-2542_2026-11-19.md` → move to In Progress → assign to Minh Lưu)_ | _(pending)_ | — |
