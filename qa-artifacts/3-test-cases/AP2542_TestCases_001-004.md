# Test Cases — AP2542 (File 1 of 1)

**Project:** Avantage Plus v2
**Requirement:** AP2542 — Opening the "Send compliance documents" form returns HTTP 500 on Dev for every creditor-form setup and both entry points (bug re-test)
**Source:** requirements/AP-2542-opening-the-send-compliance-documents-form.md (bug re-test flow — no requirements analysis or test plan; the steps to reproduce and the Expected line are the requirement)
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2542_001 to AP2542_004 (4 test cases)
**Coverage:** Re-test (Functional) · Regression · Configuration (creditor-form setups)

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Filled in by the
designer from the sources the knowledge registry binds. Once this section is complete the
executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer (all cases). Admin as well for AP2542_004 only, to change and restore dealer 1380's Chubb creditor forms. Both sessions can be held at once in one browser — logging into `/admin/login` does not end the dealer session | `navigation` §1 |
| **Entry route** | Dealer: `/quick-insurance-quote` — Insurance Quick Quote (heading "Creditors Insurance Quick Quote"), whose header carries the **"Send compliance documents"** link to `/compliance-documents/send?redirectUrl=/quick-insurance-quote`. Dealer: `/quote/{id}/details` — Quote Details, whose link goes to `/compliance-documents/send?redirectUrl=/quote/{id}/details&clientEmail={client email}`. The link is an `<a class="btn btn-dark">` (role `link`, not `button`). Clicking it opens the form in a modal; any submit moves to the full page `/compliance-documents/send?...`. Admin: `/admin/dealer/1380/chubb-insurance` (native multi-select `chubb_insurance[creditorForm][]`; **Save** redirects to `/admin/dealer/1380`) | `navigation` §2, `domain` (compliance-documents.md, chubb-insurance.md, quote-creation.md) |
| **Viewport** | 1280 × 800 | `navigation` §1 |
| **Environment** | **Dev** — `https://v2dev.garantieavantageplus.ca` (registry `execution_env: Dev`) | `env` (Dev Environment section) |
| **Login** | Dealer: dealer 1380 account ("Test QA staging") at `/login` — `[SET IN .env: env source, Dev Environment section — dealer login]`. Admin (AP2542_004 only): the same credentials at `/admin/login` (the page renders in French: "Courriel", "Mot de passe", "Se connecter") | `env`, `navigation` §1 |
| **Test data** | Dealer 1380 ("Test QA staging"). Its creditor-form baseline on Dev (2026-11-03, AP-2502 run): account `AP0001`, selected `GC6201MQ:PM30`, `GC6201MQ:PM50`, `AVPG:TGGAP`; the dealer-side Form drop-down then offers `GC6201MQ:PM30` and `GC6201MQ:PM50`. Quote **6567** (vehicle 915, client "Rosalie Bouchard AP2502-004", email `client.stage.2502004@yopmail.com`) — created by the AP-2502 run on 2026-11-03 and left on Dev; its existence is checked at AP2542_002 step 1. Vehicle 915 (Ford Focus 2008, VIN `1FAHP35NX8W239204`, `/vehicle/915/details`) — read only, used only if quote 6567 is gone. Inbox reader: `https://yopmail.com/en/?login=<name>` | `test-data`, `domain` |
| **Language** | Dealer UI in English. The server error page is French ("Erreur — Désolé, l'application éprouve des difficultés techniques…"). The form's validation messages are English-only | `domain` (compliance-documents.md) |
| **Leaves behind** | AP2542_001: one "Compliance documents" email in `client.stage.2542001@yopmail.com` and one row in the dealer's `/insurance-compliance-log`. AP2542_002: one email in `client.stage.2542002@yopmail.com`, one row in `/insurance-compliance-log` and one row in the "Compliance documents sent" section of quote 6567 (or of the replacement quote, whose id goes into the log, if 6567 was gone). AP2542_003: nothing (rejected submissions create no row). AP2542_004: nothing — dealer 1380's creditor forms are restored by the case | `cleanup` — missing; listed here instead |

**Never send to an AP-2502 inbox.** Inboxes `client.stage.2502001` … `client.stage.2502005`
are reserved by AP-2502, and quote 6567's Client email arrives pre-filled with one of them
(`client.stage.2502004`). AP2542_002 replaces it with this ticket's own inbox before Send.

**How the result is judged — the HTTP 500 is the bug, not an environment fault.** Every case
opens the send form at the step under test. If `GET /compliance-documents/send?...` returns
HTTP 500, or the modal stays on "Loading...", that step **FAILS** — the fix did not work on
Dev. Do not retry around it or mark it BLOCKED. Take a screenshot of the failing state and
save the network line (method, URL, status only) to a `.txt` next to it. A login failure, a
timeout or an HTTP 5xx **before** the step under test (for example on `/login` or the admin
page) is an environment fault: retry once, then BLOCKED.

**Configuration restore (AP2542_004).** The case writes the creditor account number and
every selected creditor form (label and value) into the execution log at step 1, and
restores exactly that selection at step 4. If the case stops early for any reason, restore
the step-1 selection by hand before anything else runs. AP2542_004 must never run while
AP-2502's cases run — both change dealer 1380's creditor forms.

**Known blockers** — None. No question is open on this bug, and the one unverified fact
(quote 6567 still on Dev) is checked read-only at AP2542_002 step 1, with a replacement
quote created in the same step when it is gone.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2542_001 | From Insurance Quick Quote, "Send compliance documents" opens the client form and the documents are sent | Functional (re-test) | High | FAIL |
| AP2542_002 | From a quote's details page, "Send compliance documents" opens the form with the email filled and sends | Functional (re-test) | High | FAIL |
| AP2542_003 | The send form, opened directly by its address, still rejects empty and malformed input without an error page | Regression | Medium | FAIL |
| AP2542_004 | The send form opens when the dealer has only a GC960 creditor form, and when it has none | Configuration | High | FAIL |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2542_001 — From Insurance Quick Quote, "Send compliance documents" opens the client form and the documents are sent

| Field | Value |
|---|---|
| **TC ID** | AP2542_001 |
| **Title** | From Insurance Quick Quote, "Send compliance documents" opens the client form and the documents are sent |
| **Requirement** | AP2542 — ticket steps 1–2 and Expected: "The form opens with Client name and Client email, and the documents can be sent." |
| **Route** | `/login` → `/quick-insurance-quote` → `/insurance-compliance-log` → Yopmail |
| **Type** | Functional (re-test) |
| **Priority** | High |
| **Status** | FAIL |
| **Blocked by** | — |
| **Executed on** | 2026-11-19, Dev |
| **Result** | FAIL — step 2: GET /compliance-documents/send?redirectUrl=/quick-insurance-quote answered HTTP 500; modal stuck on "Loading..." |

**Why this matters:** this is the bug's first entry point, with the dealer's usual GC6201 setup left as it is. While the form returns HTTP 500, no Quebec client of any dealer can be sent the compliance documents the dealer must hand over before selling creditor insurance. Derived directly from the raw requirement — no formal requirements analysis exists for a bug re-test.

**Test Data:**

| Variable | Value |
|---|---|
| Creditor forms | Unchanged — dealer 1380's current assignment (read only, never edited here) |
| Client name | `Marie Tremblay AP2542-001` |
| Client email | `client.stage.2542001@yopmail.com` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal on Dev (`/login`) as dealer 1380 and open `/quick-insurance-quote`. Write the **Form** drop-down's option values into the execution log (record-only; nothing is changed) | The page shows the heading "Creditors Insurance Quick Quote" and a **"Send compliance documents"** link in its header |
| 2 | Click **"Send compliance documents"** and wait up to 15 seconds. Write the status of the request `GET /compliance-documents/send?redirectUrl=/quick-insurance-quote` into the log | The modal replaces "Loading..." with a form showing the fields **"Client name*"** and **"Client email*"** (both empty) and a **"Send"** button. The request returns HTTP 200 — not HTTP 500, and no "Erreur — Désolé, l'application éprouve des difficultés techniques…" page |
| 3 | Type Client name `Marie Tremblay AP2542-001` and Client email `client.stage.2542001@yopmail.com`, then click **"Send"** | The browser returns to `/quick-insurance-quote` with the alert "Compliance documents have been sent."; no error page and no HTTP 5xx |
| 4 | Open `/insurance-compliance-log`. Write the newest row's Sent At and its offset from UTC (send time from `date -u` vs. the displayed time) into the log (record-only — the ticket states no time zone, so the hour is not judged) | The newest row shows Client Name `Marie Tremblay AP2542-001` and Client Email `client.stage.2542001@yopmail.com` with a Sent At on the send's date |
| 5 | [Verification] Open `https://yopmail.com/en/?login=client.stage.2542001` and open the "Compliance documents" email (allow up to 2 minutes, refreshing). Write the attachment names and count into the log (record-only — the documents' content is AP-2502's scope) | One "Compliance documents" email from Systeme Avantage Plus is in the inbox, greeting "Bonjour Marie Tremblay AP2542-001," / "Hello Marie Tremblay AP2542-001,", with at least one PDF attachment |

---

### AP2542_002 — From a quote's details page, "Send compliance documents" opens the form with the email filled and sends

| Field | Value |
|---|---|
| **TC ID** | AP2542_002 |
| **Title** | From a quote's details page, "Send compliance documents" opens the form with the email filled and sends |
| **Requirement** | AP2542 — ticket step 3 ("open https://v2dev.garantieavantageplus.ca/quote/6567/details and click **Send compliance documents**") and Expected |
| **Route** | `/quote/6567/details` (or the replacement quote) → `/insurance-compliance-log` → Yopmail |
| **Type** | Functional (re-test) |
| **Priority** | High |
| **Status** | FAIL |
| **Blocked by** | — (BLOCKED at step 1 only if quote 6567 is gone **and** the replacement quote cannot be created) |
| **Executed on** | 2026-11-19, Dev |
| **Result** | FAIL — step 2: quote 6567 send link answered HTTP 500; modal stuck on "Loading..." |

**Why this matters:** most sends happen from a quote, where the client email is pre-filled. The bug report saw the modal stuck on "Loading..." here too, so the fix must cover this second entry point. Derived directly from the raw requirement — no formal requirements analysis exists for a bug re-test.

**Test Data:**

| Variable | Value |
|---|---|
| Quote | `6567` (static, created by the AP-2502 run). Replacement only if it is gone — created in step 1 with the client below |
| Replacement quote client | First name `Rosalie`, Last name `Bouchard AP2542-002`, Email `client.stage.2542002@yopmail.com`, Address `100 rue Principale`, City `Québec`, Province `Québec`, Postal code `G1R 2B5`, Home phone `418-555-0104`, Work phone `418-555-0204` |
| Client name for the send | `Rosalie Bouchard AP2542-002` |
| Client email for the send | `client.stage.2542002@yopmail.com` (replaces the pre-filled AP-2502 inbox) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Logged in to the Dealer portal as dealer 1380, open `/quote/6567/details`. **If it does not open as dealer 1380's quote** (HTTP 404, an error page, or a heading not starting "#6567"), write "quote 6567 not on Dev" into the log and create a replacement: open `/vehicle/915/details`, click **"Create quote"** (opens `/quote/new/client?fromVehicleId=915`), enter the replacement client from Test Data, tick the policy-agreement checkbox (`isAgreePolicy`), click **"Save"**, and write the new quote id into the log — use that id in place of 6567 in every later step. If the replacement cannot be saved, stop: BLOCKED "test data not on Dev: quote 6567, and no replacement quote could be created" | The quote details page opens with a heading starting "#6567" (or "#{new id}") and shows a **"Send compliance documents"** link. Record the quote's client name and email |
| 2 | Click **"Send compliance documents"** and wait up to 15 seconds. Write the status of the request `GET /compliance-documents/send?redirectUrl=/quote/6567/details&clientEmail=…` into the log | The modal replaces "Loading..." with the form: **"Client name*"** empty and **"Client email*"** pre-filled with the quote's client email (`client.stage.2502004@yopmail.com` for quote 6567). The request returns HTTP 200 — not HTTP 500, and no "Erreur — Désolé…" page |
| 3 | Clear **"Client email"** and type `client.stage.2542002@yopmail.com` (never send to the AP-2502 inbox); type Client name `Rosalie Bouchard AP2542-002`; click **"Send"** | The browser returns to `/quote/6567/details` (or the replacement quote's page) with the alert "Compliance documents have been sent."; its "Compliance documents sent" section lists `Rosalie Bouchard AP2542-002` / `client.stage.2542002@yopmail.com`; no error page and no HTTP 5xx |
| 4 | Open `/insurance-compliance-log` | The newest row shows Client Name `Rosalie Bouchard AP2542-002` and Client Email `client.stage.2542002@yopmail.com` |
| 5 | [Verification] Open `https://yopmail.com/en/?login=client.stage.2542002` and open the "Compliance documents" email (allow up to 2 minutes, refreshing). Write the attachment names and count into the log (record-only) | One "Compliance documents" email from Systeme Avantage Plus is in the inbox, greeting "Hello Rosalie Bouchard AP2542-002,", with at least one PDF attachment |

---

### AP2542_003 — The send form, opened directly by its address, still rejects empty and malformed input without an error page

| Field | Value |
|---|---|
| **TC ID** | AP2542_003 |
| **Title** | The send form, opened directly by its address, still rejects empty and malformed input without an error page |
| **Requirement** | AP2542 — regression near the fix: the bug evidence "Send form loaded directly, unchanged GC6201 setup — HTTP 500"; validation behaviour from the AP-2436 send feature (`domain` compliance-documents.md: "Either field empty → This value should not be blank."; "Malformed address → This value is not a valid email address."; "Rejected submissions create no row") |
| **Route** | `/compliance-documents/send?redirectUrl=/quick-insurance-quote` (full page) → `/insurance-compliance-log` |
| **Type** | Regression |
| **Priority** | Medium |
| **Status** | FAIL |
| **Blocked by** | — |
| **Executed on** | 2026-11-19, Dev |
| **Result** | FAIL — step 1: direct load answered HTTP 500 ("Erreur" page) |

**Why this matters:** a fix to the form's loading code can break what the form already did right. A dealer who leaves a field empty or mistypes the email must see a message, not an error page, and nothing must be sent. Derived directly from the raw requirement — no formal requirements analysis exists for a bug re-test.

**Test Data:**

| Variable | Value |
|---|---|
| Client name (step 3) | `Luc Gagnon AP2542-003` |
| Malformed client email (step 3) | `client-at-example` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Logged in to the Dealer portal as dealer 1380, open `/insurance-compliance-log` and write the newest Log ID into the log. Then type `https://v2dev.garantieavantageplus.ca/compliance-documents/send?redirectUrl=/quick-insurance-quote` into the address bar and open it. Write the response status into the log | The full page answers HTTP 200 and shows the **"Client name*"** and **"Client email*"** fields and a **"Send"** button — not the "Erreur — Désolé…" page |
| 2 | Leave both fields empty and click **"Send"** | The page stays on `/compliance-documents/send?...` and shows "This value should not be blank." under both fields; no error page and no HTTP 5xx |
| 3 | Type Client name `Luc Gagnon AP2542-003` and Client email `client-at-example`, click **"Send"**. Write whether the typed name is still in Client name after the submit into the log (record-only — neither the ticket nor the domain source states this behaviour) | The page stays on the form and shows "This value is not a valid email address." under Client email; no error page and no HTTP 5xx |
| 4 | [Verification] Open `/insurance-compliance-log` | No row with Client Name `Luc Gagnon AP2542-003` exists, and the newest Log ID is still the one written into the log at step 1 — the rejected submissions created no row |

---

### AP2542_004 — The send form opens when the dealer has only a GC960 creditor form, and when it has none

| Field | Value |
|---|---|
| **TC ID** | AP2542_004 |
| **Title** | The send form opens when the dealer has only a GC960 creditor form, and when it has none |
| **Requirement** | AP2542 — ticket Note: "Same result with only GC960S:S30, GC6201 + GC960, or no creditor form assigned", against the Expected "The form opens with Client name and Client email" (the GC6201 setup is AP2542_001; GC6201 + GC960 is exercised by AP2502_003) |
| **Route** | `/admin/dealer/1380/chubb-insurance` → `/compliance-documents/send?redirectUrl=/quick-insurance-quote` → `/admin/dealer/1380/chubb-insurance` |
| **Type** | Configuration (decision table — creditor-form setups) |
| **Priority** | High |
| **Status** | FAIL |
| **Blocked by** | — (BLOCKED at step 1 if the admin multi-select has no `GC960S:S30` option) |
| **Executed on** | 2026-11-19, Dev |
| **Result** | FAIL — steps 2 and 3: HTTP 500 with GC960S:S30 only and with no form; creditor forms restored and verified |

**Why this matters:** the bug was seen for every creditor-form setup, and AP-2502 (the GC960 document change) needs the form to open for a GC960 dealer before its own re-test can mean anything. This case only opens the form — it sends nothing — so it reserves no inbox and leaves the documents' content to AP-2502. Derived directly from the raw requirement — no formal requirements analysis exists for a bug re-test.

**Test Data:**

| Variable | Value |
|---|---|
| Creditor forms — setup A | Only `GC960S:S30` "Creditor (Commercial) S30" |
| Creditor forms — setup B | None selected (creditor account number kept) |
| Restore to | Exactly the selection written into the log at step 1 (expected baseline: `AP0001`; `GC6201MQ:PM30`, `GC6201MQ:PM50`, `AVPG:TGGAP`) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Confirm no AP-2502 case is running. Log in to the Admin portal on Dev (`/admin/login`) and open `/admin/dealer/1380/chubb-insurance`. Write the creditor account number and the label and value of every selected creditor form into the log. If no option has the value `GC960S:S30`, change nothing and stop: BLOCKED "test data not on Dev: no GC960S:S30 creditor form" | The page shows the creditor account number and the creditor-form multi-select; the step-1 selection is recorded |
| 2 | Deselect every creditor form, select only `GC960S:S30`, click **Save**. Then, in the Dealer portal (logged in as dealer 1380), open `https://v2dev.garantieavantageplus.ca/compliance-documents/send?redirectUrl=/quick-insurance-quote` and write its response status into the log. Do not click **"Send"** | Save redirects to `/admin/dealer/1380` without an error. The send page answers HTTP 200 and shows **"Client name*"** and **"Client email*"** — not HTTP 500 or the "Erreur — Désolé…" page. (If it fails, take the evidence, then still run step 4) |
| 3 | In `/admin/dealer/1380/chubb-insurance` deselect every creditor form (keep the account number), click **Save**. Then reload the same send page in the Dealer portal and write its response status into the log. Do not click **"Send"** | Save redirects to `/admin/dealer/1380` without an error (an empty selection is accepted). The send page answers HTTP 200 and shows **"Client name*"** and **"Client email*"** — not HTTP 500. (If it fails, take the evidence, then still run step 4) |
| 4 | In `/admin/dealer/1380/chubb-insurance` select exactly the creditor forms written into the log at step 1 (and no others), keep the account number, click **Save** | Save redirects to `/admin/dealer/1380` without an error |
| 5 | [Verification] Reopen `/admin/dealer/1380/chubb-insurance`, then open `/quick-insurance-quote` in the Dealer portal | The admin page shows exactly the step-1 selection and the same creditor account number, and the dealer's **Form** drop-down offers the same values as before the case (for the baseline, `GC6201MQ:PM30` and `GC6201MQ:PM50`). Steps 2 and 3 both answered HTTP 200 with the form |

---

## Coverage Matrix

_Which test cases check which requirement. A requirement with no test case beside it is
one we currently have no way of proving works._

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| Expected — the form opens with Client name and Client email (Insurance Quick Quote, ticket step 2) | AP2542_001 | — | — | AP2542_003 |
| Expected — the form opens (Quote Details of quote 6567, ticket step 3) | AP2542_002 | — | — | — |
| Expected — the documents can be sent | AP2542_001, AP2542_002 | AP2542_003 | — | — |
| Note — every creditor-form setup (GC6201; GC960 only; none) | AP2542_001 (GC6201) | — | AP2542_004 (GC960 only, none) | — |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2542_001 | FAIL | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_001-step2-ModalStuckLoading500-Nov19_fail.png` |
| AP2542_002 | FAIL | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_002-step2-Quote6567ModalStuckLoading500-Nov19_fail.png` |
| AP2542_003 | FAIL | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_003-step1-DirectLoad500ErrorPage-Nov19_fail.png` |
| AP2542_004 | FAIL | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/AP2542_004-step5-DealerFormDropdownRestored-Nov19_fail.png` |

---

## Revisions

| Date | Change | By |
|---|---|---|
| 2026-11-19 | Created (4 cases: 2 re-test, 1 regression, 1 configuration) from the AP-2542 capture — bug re-test flow, no analysis or plan | stlc-worker (Wave 1, s3) |
| 2026-11-19 | Gate B REWORK round 1 (qa-reviewer): F-1 — AP2542_001 step 4 no longer judges the Sent At hour or a UTC−4 offset (stale daylight-time note; Eastern is UTC−5 in November); expects a Sent At on the send's date and records the observed time and offset. F-2 — AP2542_003 step 3 "typed name is kept" made record-only (not stated by the ticket or `domain`) | stlc-worker (Wave 1, s3 rework) |
