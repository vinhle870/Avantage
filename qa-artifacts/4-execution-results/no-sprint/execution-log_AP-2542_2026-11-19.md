# Execution Log — AP-2542 (bug re-test)

---

## Execution Summary

**Executed by:** QA Agent — Manual Executor Skill (stlc-worker, QA batch 2026-11-19, Wave 2 slot 1)
**Environment:** Dev
**Date:** 2026-11-19
**Base URL:** https://v2dev.garantieavantageplus.ca/
**Browser:** Chromium (Playwright), viewport 1280 × 800
**Duration:** 2026-11-19T04:05:03Z → 2026-11-19T04:08:40Z
**Test cases:** qa-artifacts/3-test-cases/AP2542_TestCases_001-004.md
**Account:** dealer 1380 ("Test QA staging") in the Dealer portal; the same account in the Admin portal for AP2542_004 — credentials from the `env` source, Dev Environment section
**Environment check:** the `env-check` source is `missing`; the orchestrator's health check of Dev passed at 04:04Z, and the Dealer and Admin logins both succeeded in this run
**Gate B:** decided by qa-reviewer (R2 round 2), rule B3 — execute the current cases. Its executor note for AP2542_001 step 4 (Sent At judged against the send's date in Eastern time) was not reached, because the case failed at step 2

| Metric | Value |
|---|:---:|
| Total test cases | 4 |
| Passed | 0 |
| Failed | 4 |
| Blocked | 0 |
| Skipped | 0 |
| **Pass rate** | **0% (0 of 4)** |

**Verdict for the bug: the fix is not on Dev.** The send form still answers HTTP 500 from both entry points, when loaded directly, and for every creditor-form setup tried (GC6201 + GAP baseline, GC960S:S30 only, none). The behaviour is unchanged from the AP-2502 run of 2026-11-03 and the probe of 2026-11-15.

---

## Result Overview

| TC ID | Title | Priority | Result | Steps Passed | Steps Failed | Screenshot | Comment |
|---|---|:---:|:---:|:---:|:---:|---|---|
| AP2542_001 | From Insurance Quick Quote, "Send compliance documents" opens the client form and the documents are sent | High | ❌ | 1 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_001-step2-ModalStuckLoading500-Nov19_fail.png` | GET /compliance-documents/send answered HTTP 500; modal stuck on "Loading..."; steps 3–5 could not run |
| AP2542_002 | From a quote's details page, "Send compliance documents" opens the form with the email filled and sends | High | ❌ | 1 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_002-step2-Quote6567ModalStuckLoading500-Nov19_fail.png` | Quote 6567 exists; its send link answered HTTP 500; modal stuck on "Loading..."; steps 3–5 could not run |
| AP2542_003 | The send form, opened directly by its address, still rejects empty and malformed input without an error page | Medium | ❌ | 0 | 1 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_003-step1-DirectLoad500ErrorPage-Nov19_fail.png` | Direct load answered HTTP 500 with the French error page; validation could not be reached |
| AP2542_004 | The send form opens when the dealer has only a GC960 creditor form, and when it has none | High | ❌ | 2 | 3 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_004-step5-DealerFormDropdownRestored-Nov19_fail.png` | HTTP 500 with GC960S:S30 only and with no form; dealer 1380's creditor forms restored and verified |

> Result icons: ✅ PASS · ❌ FAIL · 🚫 BLOCKED · ⏭️ SKIPPED

---

## Step-by-Step Results

### AP2542_001 — From Insurance Quick Quote, "Send compliance documents" opens the client form and the documents are sent — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Log in as dealer 1380, open `/quick-insurance-quote`, record the Form drop-down's values | Heading "Creditors Insurance Quick Quote" and a "Send compliance documents" link in the header | URL = /quick-insurance-quote; heading = "Creditors Insurance Quick Quote"; link "Send compliance documents" visible = true, href = /compliance-documents/send?redirectUrl=/quick-insurance-quote, class = "btn btn-dark". Form drop-down options = GC6201MQ:PM30, GC6201MQ:PM50 | ✅ | Login succeeded on the first try; the dealer's usual GC6201 setup was left as it was |
| 2 | Click "Send compliance documents", wait up to 15 s, record the request status | Modal shows "Client name*" and "Client email*" and a Send button; the request answers HTTP 200 | GET /compliance-documents/send?redirectUrl=/quick-insurance-quote status = 500; modal body text after 15 s = "Loading..."; fields "Client name*" / "Client email*" visible = false | ❌ | The bug reproduces unchanged: the form never loads, so the dealer cannot send the compliance documents. Console: "Failed to load resource: the server responded with a status of 500". Network line saved |
| 3 | Type the client name and email, click Send | Return to /quick-insurance-quote with "Compliance documents have been sent." | Not run — the form never appeared, so there was nothing to type into | 🚫 | Could not run: step 2 failed (the defect under re-test) |
| 4 | Open `/insurance-compliance-log`, record Sent At | Newest row is Marie Tremblay AP2542-001 with a Sent At on the send's date (Eastern) | Not run — nothing was sent. Newest log row at 04:08:20Z = Log ID 24, Oct 2, 2026 (unchanged) | 🚫 | Could not run: step 2 failed. The reviewer's Eastern-date note was therefore not applied to any value |
| 5 `[Verification]` | Open the client.stage.2542001 Yopmail inbox | One "Compliance documents" email with at least one PDF | Not run — no send happened, so no email could arrive | 🚫 | Could not run: step 2 failed. Final-state screenshot is the step-2 failure |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_001-step2-ModalStuckLoading500-Nov19_fail.png` — the send modal still showing "Loading..." 15 seconds after the click on Insurance Quick Quote
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_001-step2-network-Nov19.txt` — request line: GET …/compliance-documents/send?redirectUrl=/quick-insurance-quote => 500

### AP2542_002 — From a quote's details page, "Send compliance documents" opens the form with the email filled and sends — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Open `/quote/6567/details` (replacement quote only if it is gone) | Heading starts "#6567" and a "Send compliance documents" link is shown; record client name and email | URL = /quote/6567/details; heading = "#6567 - Rosalie Bouchard AP2502-004 1FAHP35NX8W239204"; link "Send compliance documents" href = /compliance-documents/send?redirectUrl=/quote/6567/details&clientEmail=client.stage.2502004@yopmail.com; client = Rosalie Bouchard AP2502-004, client.stage.2502004@yopmail.com; "Compliance documents sent" section = "No entities found" | ✅ | Quote 6567 is still on Dev; no replacement quote was created |
| 2 | Click "Send compliance documents", wait up to 15 s, record the request status | Modal shows the form with Client email pre-filled; request answers HTTP 200 | GET /compliance-documents/send?redirectUrl=/quote/6567/details&clientEmail=client.stage.2502004@yopmail.com status = 500; modal body text after 15 s = "Loading..."; form fields visible = false | ❌ | The second entry point is still broken: a dealer cannot send the documents from a quote. Network line saved |
| 3 | Replace the email with client.stage.2542002, type the name, click Send | Return to the quote with "Compliance documents have been sent." and a row in its section | Not run — the form never appeared | 🚫 | Could not run: step 2 failed. Nothing was sent to any inbox (the AP-2502 inbox was not touched) |
| 4 | Open `/insurance-compliance-log` | Newest row is Rosalie Bouchard AP2542-002 | Not run — nothing was sent; newest row still Log ID 24 | 🚫 | Could not run: step 2 failed |
| 5 `[Verification]` | Open the client.stage.2542002 Yopmail inbox | One "Compliance documents" email with at least one PDF | Not run — no send happened | 🚫 | Could not run: step 2 failed. Final-state screenshot is the step-2 failure |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_002-step2-Quote6567ModalStuckLoading500-Nov19_fail.png` — the send modal over quote 6567 still showing "Loading..." after 15 seconds
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_002-step2-network-Nov19.txt` — request line: GET …/compliance-documents/send?redirectUrl=/quote/6567/details&clientEmail=… => 500

### AP2542_003 — The send form, opened directly by its address, still rejects empty and malformed input without an error page — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Record the newest Log ID, then open `/compliance-documents/send?redirectUrl=/quick-insurance-quote` directly | Full page answers HTTP 200 with "Client name*", "Client email*" and Send | Newest Log ID = 24 (Oct 2, 2026, 12:22 PM). Direct load: HTTP status = 500; page heading = "Erreur"; text = "Désolé, l'application éprouve des difficultés techniques. Veuillez recommencer une autre fois."; form fields visible = false | ❌ | Opening the form is the step under test for this bug, so the HTTP 500 is a FAIL, not an environment fault (the dashboard, quote and log pages all loaded) |
| 2 | Submit with both fields empty | "This value should not be blank." under both fields | Not run — no form on the page | 🚫 | Could not run: step 1 failed |
| 3 | Submit with a name and `client-at-example` | "This value is not a valid email address." | Not run — no form on the page | 🚫 | Could not run: step 1 failed |
| 4 `[Verification]` | Open `/insurance-compliance-log` | No row for Luc Gagnon AP2542-003; newest Log ID still 24 | Not run as a check — no submission was made. The log's newest row was Log ID 24 before and after the run | 🚫 | Could not run: steps 2–3 never submitted anything. Final-state screenshot is the step-1 failure |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_003-step1-DirectLoad500ErrorPage-Nov19_fail.png` — the French "Erreur" page shown in place of the send form
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_003-step1-network-Nov19.txt` — request line: GET …/compliance-documents/send?redirectUrl=/quick-insurance-quote => 500, and the newest Log ID before the load

### AP2542_004 — The send form opens when the dealer has only a GC960 creditor form, and when it has none — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Confirm no AP-2502 case runs; log in to Admin, open `/admin/dealer/1380/chubb-insurance`, record the selection | The account number and multi-select are shown; selection recorded | No other ticket used the browser (orchestrator: AP-2502 runs in a later slot). Admin login succeeded. creditorAccountNumber = "AP0001"; selected = GC6201MQ:PM30 "Creditor Monthly PM30", GC6201MQ:PM50 "Creditor Monthly PM50", AVPG:TGGAP "GAP"; option GC960S:S30 "Creditor (Commercial) S30" present = true | ✅ | Matches the expected baseline from the AP-2502 run |
| 2 | Select only GC960S:S30, Save; then open the send page in the Dealer portal | Save redirects to /admin/dealer/1380; send page answers HTTP 200 with the form | Save redirected to /admin/dealer/1380 (04:07:18Z); reopened admin page selected = GC960S:S30 only. Send page: HTTP status = 500; heading = "Erreur"; form fields visible = false | ❌ | The form fails for a dealer with only the GC960 form, so AP-2502's GC960 re-test cannot proceed either |
| 3 | Deselect every form (keep AP0001), Save; reload the send page | Save redirects to /admin/dealer/1380; send page answers HTTP 200 with the form | Save redirected to /admin/dealer/1380 (04:07:37Z); reopened admin page selected = none, account = "AP0001". Send page: HTTP status = 500; heading = "Erreur"; form fields visible = false | ❌ | The form also fails with no creditor form assigned |
| 4 | Select exactly the step-1 forms, keep AP0001, Save | Save redirects to /admin/dealer/1380 | Selected GC6201MQ:PM30, GC6201MQ:PM50, AVPG:TGGAP; Save redirected to /admin/dealer/1380 (04:07:53Z) with no error | ✅ | Restore done before anything else ran |
| 5 `[Verification]` | Reopen the admin page, then open `/quick-insurance-quote` | Admin page shows exactly the step-1 selection and AP0001; dealer Form drop-down offers GC6201MQ:PM30 and GC6201MQ:PM50; steps 2 and 3 both answered HTTP 200 | Admin: creditorAccountNumber = "AP0001"; selected = GC6201MQ:PM30, GC6201MQ:PM50, AVPG:TGGAP (identical to step 1). Dealer: Form options = GC6201MQ:PM30, GC6201MQ:PM50 (same as before the case). Steps 2 and 3 answered HTTP 500, not 200 | ❌ | Restore part of the check passed; the step fails only on its last clause (steps 2 and 3 answered HTTP 500). Values file saved |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_004-step2-GC960S30Only500-Nov19_fail.png` — the "Erreur" page shown in place of the send form with only GC960S:S30 assigned
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_004-step3-NoCreditorForm500-Nov19_fail.png` — the same "Erreur" page with no creditor form assigned
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_004-step2-3-network-Nov19.txt` — both request lines (status 500) with the time of each admin Save
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_004-step5-AdminRestoredBaseline-Nov19_fail.png` — admin Chubb Insurance page after the restore: AP0001 and "Creditor Monthly PM30, Creditor Monthly PM50, GAP"
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_004-step5-DealerFormDropdownRestored-Nov19_fail.png` — final state: dealer Insurance Quick Quote with the Form drop-down back to the PM30/PM50 options
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_004-step5-values-Nov19.txt` — values read after the restore, compared with the step-1 baseline

---

## Blocked / Skipped Test Cases

No test case is BLOCKED or SKIPPED. The 🚫 rows above are steps that could not run inside failed cases, because the form they depend on never loaded.

---

## Environment Observations

- **Environment: Dev.** Dealer login, Admin login, the dashboard, Insurance Quick Quote, quote 6567, the admin Chubb Insurance page and the compliance log all loaded normally. Only `GET /compliance-documents/send?…` answered HTTP 500, every time (5 loads between 04:05:35Z and 04:08:27Z), so the failure is the defect under re-test, not an environment outage.
- No developer comment on AP-2542 describes a fix, and the behaviour is the same as on 2026-11-03 and 2026-11-15.
- **Test data left behind:** none. No email was sent, no compliance-log row was created (newest Log ID still 24), no quote was created. Dealer 1380's creditor forms were changed twice by AP2542_004 and restored to AP0001; GC6201MQ:PM30, GC6201MQ:PM50, AVPG:TGGAP — verified at 04:07:56Z.
- Quote 6567 (AP-2502 data) still exists on Dev with an empty "Compliance documents sent" section.
- Knowledge gaps: none — every page touched has a row in the `navigation` index (compliance-documents, chubb-insurance, admin-portal, quote-creation).
