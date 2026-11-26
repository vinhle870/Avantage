# Test Cases — AP2536 (File 2 of 4)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2536 — Cancelling a quote's Chubb protection (GAP insurance and creditor insurance contracts)
**Source:** requirements/AP-2536-cancelling-a-quotes-chubb-protection-gap.md · qa-artifacts/1-requirements-analysis/AP-2536_requirements-analysis.md · qa-artifacts/2-test-plan/AP-2536_test-plan.md
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2536_006 to AP2536_010 (5 test cases)
**Coverage:** Functional · UI · Negative

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Once this section is
complete the executor should not need a second file open to run this batch. The four files
of AP2536 share this context; files 2 to 4 repeat it._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer (every case) | `navigation` |
| **Entry route** | `/vehicle/915/details?_locale=en` → **Create quote** → `/quote/new/client?fromVehicleId=915` → `/quote/{id}/details` (the quote page). Never the bare `/quote/new/client`, which leaves a quote with no vehicle that answers HTTP 500. The pages under test are the quote page and the new contract detail page `/quote/{id}/{type}/insurance` | `navigation` → `domain` (quote-creation.md) |
| **Chubb rows on the quote page (Dev, 2026-11-03)** | Right-hand card "Summary of products": Extended warranty · Roadside Protection · **Gap Insurance** · **Creditors insurance** · Esthetic protection, then Subtotal. A GAP or creditor product **without** a contract has a chevron and a **"⋯"** menu: Edit · Generate Contract · Delete. **With** a contract the row showed (before AP-2536) the contract number as plain text (GAP `AVPG0000NN`, creditor `AVP000NNN`), a PDF icon (`target=_blank`) and the chevron; the "⋯" menu is gone | `domain` (quote-creation.md, AP-2504 s4) |
| **Generating a Chubb contract (Dev)** | Row "⋯" → **Generate Contract**: GAP `/quote/{id}/insurance/create-contract/gap` (H1 "GAP insurance"), creditor `/quote/{id}/insurance/create-contract` (H1 "Creditor Insurance"). A full page with every vehicle and owner field pre-filled, a read-only "Financing information" list and a "Program Summary"; the red **"Generate Contract"** button posts it. About 6–8 s later the browser is on `/quote/{id}/details` with "Chubb insurance contract created successfully" (same text for both). No invoice is created. A stale quote can be refused with an `alert` banner containing "HTTP/2 400" and "Contract date entered was at least 10 days older…" — search by the `alert` role or the text "HTTP" | `domain` (quote-creation.md, chubb-insurance.md) |
| **Contract page fallback** | The contract-number link is the feature under test (AC 1), so a case that only needs the contract page must not depend on it. If the contract number on the quote page is not a link, or its link does not open this contract's page, type `/quote/{id}/{type}/insurance` with this quote's id and the `{type}` word recorded by **AP2536_001 step 4 (GAP)** or **AP2536_002 step 4 (creditor)**. If neither recorded one, try `gap` for GAP and `chubb` for creditor — navigation only, taken from the developer's proposal in Minh Lưu's 2026-11-12 comment, never judged. If none of these opens this contract's page, the case is **BLOCKED** naming the AP2536_001 / AP2536_002 bug (the link defect is judged there, not in the case using the fallback). Record which way the page was reached | requirement (Minh Lưu 2026-11-12 comment); R2 round 1 F-3 |
| **Viewport** | 1280 × 800 | registry `admin_viewport` |
| **Environment** | **Dev (v2dev)** — `execution_env` in `tools.md`; portal URL from the `env` source's "Dev Environment" section. Write "Environment: Dev" in the log | `tools.md`; `env` |
| **Login** | The shared dealer account (dealer 1380, "Test QA staging"). Read the login and password from the `env` source's "Dev Environment" section at run time; never write them into the log or this file | `env` |
| **Test data** | Vehicle **915** on Dev — Ford Focus 2008, VIN `1FAHP35NX8W239204`, 5000 km. Only the starting point of **Create quote**; never edited. Several Dev vehicles share this VIN — always start from `/vehicle/915/details`. Dealer 1380's Chubb configuration (account `AP0001`, forms `GC6201MQ:PM30`, `GC6201MQ:PM50`, `AVPG:TGGAP`) is read only. **Forbidden:** never open the Cancel action of, or change, contracts **AVP000169, AVP000170, AVP000171 or AVPG000064**, or any quote or contract this run did not create. Each case works only on the contract it generated, identified by its own quote id | `test-data`; `domain`; R1 review notes |
| **Known defects on Dev** | **AP-2539** (High, Backlog): the GAP PDF `/quote/{id}/gap/insurance/contract-pdf` and the creditor PDF `/quote/{id}/chubb/insurance/contract-pdf` answer HTTP 500. A step that opens or embeds one of them is **BLOCKED by AP-2539** while it still answers 500, never FAIL. **AP-2526 / AP-2527 / AP-2528** (open): the GAP / creditors **add modal** misbehaves once a financing exists — the builds below open the routes as pages to avoid it; if a build is still stopped by one of them, the case is BLOCKED naming it | `domain` (quote-creation.md); AP-2504 test cases |
| **Save rule (Q-007)** | **Never click "Save" in the "Cancel contract" modal while Q-007 is unanswered.** Saving emails a real outside mailbox from Dev. Every step that saves is BLOCKED until Q-007 names a safe destination | analysis Q-007; R1 design notes |
| **Language** | EN for every judgement. `?_locale=en` on any dealer URL switches the session to English; switch back to the language found at the start when the run ends | `domain` |
| **Leaves behind** | Per case: one client (`client.stage.2536NNN@yopmail.com`), one quote, one financing, one or two Chubb quotes and the Chubb contract(s) the case generates (AP2536_004 and AP2536_007 generate none). No invoice. No contract is cancelled by this file unless AP2536_010's empty Save is accepted (only after Q-007 is answered). The `cleanup` source is missing — nothing is removed; record every id | `cleanup` (missing) |

**Shared build — client, quote and financing (`[Pre-Condition]` "Build quote").** Sign in
to the Dealer portal, open `/vehicle/915/details?_locale=en` and click **Create quote**.
Enter: First name `Chubb`, Last name **as given in the case** (`Cancel2536-NNN`), Email
`client.stage.2536NNN@yopmail.com` (NNN = the case number, e.g. `2536001`; reserved for
AP-2536), Address `200 Rue Test`, City `Montréal`, Province `Québec`, Postal code
`H2X 1Y4`, Home phone `5145550361`, Work phone `5145550362`, tick the consent box "I confirm
that I have provided a copy of FORM-L25, …" and leave the optional "Send a copy of the privacy
policy to the client's email address" box **unticked** → **Save**. The browser lands on `/quote/{id}/details`; record the quote id. Then open
`/quote/{id}/financing` and enter: Date of birth `1985-06-15`, Province `Québec`, Type
"Financing", Net amount financed `25000`, Residual `0`, Payment frequency "Monthly", Term
months `60`, Interest rate `6.99`, Financing company = the **first company listed**
(record its name) → **Save**. Expected: flash "Financing saved" and the quote page shows
the financing.

**Shared build — GAP contract (`[Pre-Condition]` "GAP contract").** Open
`/quote/{id}/gap-insurance?_locale=en` **as a page** (not through the "+" modal); leave any
"Financing" block as it is; in "Gap Insurance Quote" set Rate table "TGGAP", Language
"English", Tax exempt "No", Gap Term `60` → **Get Quote**. Expected: "GAP insurance quote
saved successfully" and a "⋯" menu on the Gap Insurance row. Then Gap Insurance row
**⋯ → Generate Contract**, leave every pre-filled value as it is (if a required field is
empty, fill it with the client values above and record which) → **Generate Contract**,
wait up to 30 s. Expected: `/quote/{id}/details` with "Chubb insurance contract created
successfully". Record the GAP contract number `AVPG…`.

**Shared build — creditor contract (`[Pre-Condition]` "Creditor contract").** Open
`/quote/{id}/insurance?_locale=en` **as a page**; leave any "Financing" block as it is; in
"Creditors Insurance Quote" set Language "English", Tax exempt "No", Form "Monthly
Premium PM30", Life type "Decreasing", Life term `60`, Life for "Borrower", leave Critical
illness and Disability unset → **Get Quote**. Expected: "Chubb insurance quote saved
successfully" and a "⋯" menu on the Creditors insurance row. Then Creditors insurance row
**⋯ → Generate Contract** → **Generate Contract**, wait up to 30 s. Expected:
`/quote/{id}/details` with "Chubb insurance contract created successfully". Record the
creditor contract number `AVP…`.

If "TGGAP" or "Monthly Premium PM30" is not offered, record the options and mark the case
**BLOCKED** ("dealer 1380 Chubb configuration changed") — the cases never change it. If
"Generate Contract" fails or is refused, mark the case BLOCKED naming the failure (the
contract is setup, not the step under test). A login failure, a timeout or an HTTP 5xx
before the step under test is BLOCKED (environment) after one retry.

**Known blockers**

| # | Missing fact | Affects | Status |
|---|---|---|---|
| 1 | What the GAP / creditor contract detail page must show — AC 2 names the Esthetic route and page (`/quote/{quoteId}/permaplate-contract`, "Esthetic protection contract"), and AC 5 says "an Esthetic contract" | AP2536_005, AP2536_006, AP2536_013 | Open — Q-001 (Blocking), asked on AP-2536 2026-11-19 (comment 19593) |
| 2 | A safe destination for the cancellation email on Dev — every Save in the cancel modal would email a real outside mailbox | AP2536_010, AP2536_011, AP2536_012, AP2536_013, AP2536_014, AP2536_015 | Open — Q-007 (Blocking), asked on AP-2536 2026-11-19 (comment 19593) |
| 3 | Who receives the cancellation email and what it contains — AC 4 reads "[TO COMPLETE]" | AP2536_011, AP2536_012 (email checks) | Open — Q-006 (Blocking), asked on AP-2536 2026-11-19 (comment 19593) |
| 4 | A dealer user of **another** dealership whose login no other ticket reserves (the only known one, dealer user 110 / dealer 1510, is reserved for AP-2441) | AP2536_016 | Open — test data not on Dev |

> In this file AP2536_006 ships **BLOCKED** (Q-001) and AP2536_010 ships **BLOCKED**
> (Q-007). AP2536_007, _008 and _009 are `Not Run`; none of them clicks "Save" in the
> cancel modal.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2536_006 | The creditor insurance contract page shows the agreed contract view with a "Cancel" button | UI | High | BLOCKED |
| AP2536_007 | Opening the contract page address for a quote with no contract, or an unknown quote, shows no error and no contract | Negative | Medium | PASS |
| AP2536_008 | Clicking "Cancel" on an active GAP contract asks for a reason from the five extended-warranty reasons | Functional | High | PASS |
| AP2536_009 | Closing the cancel pop-up of a creditor contract without saving leaves the contract active | Negative | High | PASS |
| AP2536_010 | Saving the cancel pop-up without choosing a reason does not cancel the GAP contract | Negative | High | BLOCKED |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Revisions

| Date | TC ID | Change | Why |
|---|---|---|---|
| 2026-11-19 | All | First design | s3, batch qa-agent 2026-11-19 |
| 2026-11-19 | All | Execution Context: contract-page fallback rule added; shared build names the current consent label and leaves the privacy-policy box unticked; Known blockers row 4 (AP2536_016) | R2 round 1 F-3, F-4; Gate B (B2) by reviewer |
| 2026-11-19 | AP2536_007 | Step 2: FAIL only on HTTP 5xx / error page, data not of this quote or a contract created; a Cancel action shown is record-only. Blocked-by and Test Data point at the Contract page fallback rule | R2 round 1 F-2, F-3 |
| 2026-11-19 | AP2536_008, AP2536_009 | Step 2: record where the Cancel action is offered (Q-001); FAIL only if none exists anywhere for the active contract; fallback route named | R2 round 1 F-1, F-3 |
| 2026-11-19 | AP2536_008, AP2536_009 | Step 5: expects the Cancel action recorded in step 2 still offered where step 2 found it (wherever it is offered — Q-001), not "Cancel" on the contract page | R2 round 2 F-1 |
| 2026-11-19 | AP2536_010 | Step 2: expects the Cancel action offered where AP2536_008 step 2 found it (record where — Q-001), not "Cancel" on the contract page; Contract page fallback named. Status unchanged (BLOCKED) | R2 round 2 F-1 |

| 2026-11-23 | All in this file | Status, Executed on, Result and Execution Log filled from the 2026-11-23 Dev run (execution-log_AP-2536_2026-11-23.md); no step text changed | s4, batch qa-agent 2026-11-23 |

---

## Test Cases

---

### AP2536_006 — The creditor insurance contract page shows the agreed contract view with a "Cancel" button

| Field | Value |
|---|---|
| **TC ID** | AP2536_006 |
| **Title** | The creditor insurance contract page shows the agreed contract view with a "Cancel" button |
| **Requirement** | AP2536 — REQ-002 (AC 2, as quoted in AP2536_005 — the image shows the "Esthetic protection contract" page) |
| **Route** | `/quote/{id}/{type}/insurance` (reached from the Creditors insurance contract number) |
| **Type** | UI |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | Q-001 (Blocking — unanswered): the view expected for a creditor contract is not known |
| **Executed on** | 2026-11-23, Dev |
| **Result** | BLOCKED — Q-001 still unanswered on 2026-11-23 (comment 19593); not run |

**Why this matters:** Same as AP2536_005 for the second Chubb product; the creditor page may
differ from the GAP page because the data comes from another table.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2536-006` / `client.stage.2536006@yopmail.com` |
| Creditor quote | English, Tax exempt No, Monthly Premium PM30, Life Decreasing / 60 / Borrower |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2536-006`, inbox `client.stage.2536006@yopmail.com`) | The quote page shows the quote and the financing; the quote id is recorded |
| 2 | [Pre-Condition] Creditor contract (shared build); record the `AVP…` number | "Chubb insurance contract created successfully"; number recorded |
| 3 | Click the Creditors insurance contract number | The browser is on `/quote/{id}/{type}/insurance` for this quote, HTTP 200 |
| 4 | [Verification] Compare the page with the view the answer to Q-001 defines (heading, "Cancel" button, tabs, buttons) | Not known — Q-001. Until answered: record the heading, buttons and tabs shown; an error page or HTTP 5xx stays a fault |
| 5 | [Verification] Check the embedded contract PDF and "Open PDF in new tab" if present | Not known — Q-001 (whether the page embeds the PDF). If it does, the PDF must display; while it answers HTTP 500 the check is **BLOCKED by AP-2539** |

---

### AP2536_007 — Opening the contract page address for a quote with no contract, or an unknown quote, shows no error and no contract

| Field | Value |
|---|---|
| **TC ID** | AP2536_007 |
| **Title** | Opening the contract page address for a quote with no contract, or an unknown quote, shows no error and no contract |
| **Requirement** | AP2536 — REQ-002 (negative; Q-011 Accepted — record-and-accept: "An HTTP 5xx, or a page showing another dealer's contract, stays a fault") |
| **Route** | `/quote/{id}/{type}/insurance` typed in the address bar |
| **Type** | Negative |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — (needs the GAP `{type}` word: follow the **Contract page fallback** rule in the Execution Context — the word recorded by AP2536_001 step 4, else `gap`. If neither opens AP2536_001's own GAP contract page, this case is BLOCKED naming the AP2536_001 bug) |
| **Executed on** | 2026-11-23, Dev |
| **Result** | PASS — both typed addresses answer HTTP 404 "Page non trouvée", no contract data, no Cancel, nothing created (Q-011 record) |

**Why this matters:** The page offers a destructive action. An address typed by hand must
never show a contract that does not belong to the quote, never offer Cancel where there is
no contract, and never crash.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2536-007` / `client.stage.2536007@yopmail.com` |
| GAP quote | TGGAP, English, Tax exempt No, Gap Term 60 — **no contract** |
| Unknown quote id | `99999999` |
| `{type}` | The GAP word recorded by AP2536_001 step 4, else `gap` (Contract page fallback rule) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2536-007`, inbox `client.stage.2536007@yopmail.com`), then save the GAP quote only (shared GAP build up to **Get Quote**, no Generate Contract) | "GAP insurance quote saved successfully"; the Gap Insurance row has a premium and a "⋯" menu; the quote id is recorded |
| 2 | Type `/quote/{id}/{type}/insurance` with this quote's id and the GAP `{type}` word | No HTTP 5xx and no technical error page. No contract number, contract PDF or client data that does not belong to this quote is shown, and the visit creates no contract (checked in step 5). Record the address landed on, the status and any message (Q-011), and whether any "Cancel" action is offered — record only; it is judged only if it acts on a real contract |
| 3 | Type `/quote/99999999/{type}/insurance` | No HTTP 5xx and no technical error page; no contract is shown. Record the status (e.g. 404) and any message (Q-011) |
| 4 | Open `/quote/{id}/details` (this case's quote) | The page loads; the Gap Insurance row still shows its premium and "⋯" menu |
| 5 | [Verification] Inspect the Gap Insurance row | No contract number appeared and nothing was created by visiting the addresses in steps 2–3 |

---

### AP2536_008 — Clicking "Cancel" on an active GAP contract asks for a reason from the five extended-warranty reasons

| Field | Value |
|---|---|
| **TC ID** | AP2536_008 |
| **Title** | Clicking "Cancel" on an active GAP contract asks for a reason from the five extended-warranty reasons |
| **Requirement** | AP2536 — REQ-003 (AC 3: "GIVEN the contract is not cancelled and the "Cancel" button is available WHEN the dealer click on "Cancel" THEN a confirmation modal is shown and ask the dealer to provide: [TO COMPLETE]" + AC 3 image); Q-003 Answered — AP-1875 reasons, AP-917 label "Please provide a reason for cancellation" |
| **Route** | `/quote/{id}/{type}/insurance` → "Cancel" |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev |
| **Result** | PASS — Cancel in the contract page header (Q-001 record); modal lists exactly the five AP-1875 reasons; Escape closes it; not saved |

**Why this matters:** The reason is what the cancellation request tells Chubb. A wrong list
(or the admin-only reasons of AP-2312) would send reasons the business did not agree for
dealers. **Do not click "Save"** — Q-007.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2536-008` / `client.stage.2536008@yopmail.com` |
| GAP quote | TGGAP, English, Tax exempt No, Gap Term 60 |
| Expected reasons (AP-1875, EN) | "Vehicle not delivered" · "Warranty refused by the vehicle owner" · "Warranty refused by the creditor or financial institution" · "Warranty created in error" · "Warranty is a test and not valid for sale" |
| Must not appear (admin only, AP-2312) | "Duplicate" · "Maximum claims reached" · "Vehicle resold" · "Contract reimbursed" |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2536-008`, inbox `client.stage.2536008@yopmail.com`) | The quote page shows the quote and the financing; the quote id is recorded |
| 2 | [Pre-Condition] GAP contract (shared build); record the `AVPG…` number; click the contract number (if it is not a link, use the Contract page fallback in the Execution Context) | The browser is on `/quote/{id}/{type}/insurance` for this quote. Record where a Cancel action for this contract is offered (detail page, quote-page row, or elsewhere — Q-001). If one is offered anywhere, use it for the next step. Only if no Cancel action exists anywhere for this active contract is it a FAIL of the description sentence "A dealer can cancel an existing GAP/Creditor insurance contract" |
| 3 | Click "Cancel" | A modal opens over the page titled "Cancel contract" (AC 3 image), with the label "Please provide a reason for cancellation" (marked required "*"), a reason drop-down and a "Save" button. The contract is not cancelled by this click |
| 4 | Open the reason drop-down and read every option (do **not** click "Save") | The options are exactly the five AP-1875 reasons in the Test Data table (wording may differ only in letter case or punctuation); none of the four admin-only reasons is offered. Record the default selection and any placeholder |
| 5 | [Verification] Press Escape (if the modal stays open, click outside it; if it still stays open, reload the page) and record which way closed it (Q-004); then reload the page | No success or error message appears; after the reload the Cancel action recorded in step 2 is still offered where step 2 found it (wherever it is offered — Q-001) and nothing on the page says the contract is cancelled |

---

### AP2536_009 — Closing the cancel pop-up of a creditor contract without saving leaves the contract active

| Field | Value |
|---|---|
| **TC ID** | AP2536_009 |
| **Title** | Closing the cancel pop-up of a creditor contract without saving leaves the contract active |
| **Requirement** | AP2536 — REQ-003 (AC 3) and REQ-004 (AC 4: the cancellation is saved only "WHEN the dealer click on "Save""); Q-003 Answered (reasons); Q-004 Accepted — record how the modal can be closed |
| **Route** | `/quote/{id}/{type}/insurance` → "Cancel" → close |
| **Type** | Negative |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev |
| **Result** | PASS — modal closed by an outside click without Save (no × icon, Q-004); creditor contract still active |

**Why this matters:** A dealer who opens the pop-up by mistake must be able to back out. A
contract cancelled without Save would end the client's insurance and email Chubb without
the dealer's consent. **Do not click "Save"** — Q-007.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2536-009` / `client.stage.2536009@yopmail.com` |
| Creditor quote | English, Tax exempt No, Monthly Premium PM30, Life Decreasing / 60 / Borrower |
| Reason to pick before closing | "Vehicle not delivered" |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2536-009`, inbox `client.stage.2536009@yopmail.com`) | The quote page shows the quote and the financing; the quote id is recorded |
| 2 | [Pre-Condition] Creditor contract (shared build); record the `AVP…` number; click the contract number (if it is not a link, use the Contract page fallback in the Execution Context) | The browser is on `/quote/{id}/{type}/insurance` for this quote. Record where a Cancel action for this contract is offered (detail page, quote-page row, or elsewhere — Q-001). If one is offered anywhere, use it for the next step. Only if no Cancel action exists anywhere for this active contract is it a FAIL of the description sentence "A dealer can cancel an existing GAP/Creditor insurance contract" |
| 3 | Click "Cancel"; check the reason list; choose "Vehicle not delivered" | The "Cancel contract" modal opens with the five AP-1875 reasons (as listed in AP2536_008) and no admin-only reason; the choice shows "Vehicle not delivered" |
| 4 | Close the modal **without** "Save": use the close (×) icon if there is one, otherwise click outside the modal, otherwise press Escape; record which ways close it (Q-004). If none does, reload the page | No success message and no error appears; the modal is gone (record how) |
| 5 | [Verification] Reload the contract page, then open `/quote/{id}/details` | The Cancel action recorded in step 2 is still offered where step 2 found it (wherever it is offered — Q-001); the Creditors insurance row still shows the contract number as a link and nothing says it is cancelled |

---

### AP2536_010 — Saving the cancel pop-up without choosing a reason does not cancel the GAP contract

| Field | Value |
|---|---|
| **TC ID** | AP2536_010 |
| **Title** | Saving the cancel pop-up without choosing a reason does not cancel the GAP contract |
| **Requirement** | AP2536 — REQ-003 / REQ-004 (AC 4: "GIVEN the dealer select a reason of cancellation WHEN the dealer click on "Save"" and stores `cancel_reason` = "The selected value from the model"); Q-004 Accepted — record-and-accept the message, but a contract cancelled without a reason stays a fault |
| **Route** | `/quote/{id}/{type}/insurance` → "Cancel" → "Save" |
| **Type** | Negative |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | Q-007 (Blocking — unanswered): if the empty Save is accepted, it would email a real outside mailbox from Dev |
| **Executed on** | 2026-11-23, Dev |
| **Result** | BLOCKED — Q-007 still unanswered on 2026-11-23 (comment 19593); not run |

**Why this matters:** AC 4 stores the selected reason. A cancellation with no reason sends
Chubb an incomplete request and leaves no record of why the client lost their cover.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2536-010` / `client.stage.2536010@yopmail.com` |
| GAP quote | TGGAP, English, Tax exempt No, Gap Term 60 |
| Email destination | The safe test destination named in the answer to Q-007 — **Not known — Q-007** |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2536-010`, inbox `client.stage.2536010@yopmail.com`) | The quote page shows the quote and the financing; the quote id is recorded |
| 2 | [Pre-Condition] GAP contract (shared build); record the `AVPG…` number; click the contract number (if it is not a link, use the Contract page fallback in the Execution Context); confirm the Q-007 safe email destination is in place | The Cancel action for this contract is offered where AP2536_008 step 2 found it (wherever it is offered — record where, Q-001); the Q-007 answer is applied (otherwise stop: BLOCKED) |
| 3 | Click "Cancel"; if the drop-down has a default reason selected, record it and switch to the empty or placeholder choice if one exists | The modal shows the reason drop-down; record whether an empty choice exists (Q-004) |
| 4 | Click "Save" with no reason chosen | The modal refuses the save (for example a required-field message) and stays open, **or** — if the drop-down cannot be left empty — record that no empty Save is possible. Record the message (Q-004) |
| 5 | [Verification] Close the modal, reload the contract page and open `/quote/{id}/details` | The contract is not cancelled: "Cancel" is still offered and the Gap Insurance row does not show it as cancelled. No cancellation email reached the Q-007 destination |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2536_006 | BLOCKED | — |
| AP2536_007 | PASS | `AP2536_007-step5-Nov23-GapRowNoContractAfterVisits_pass.png` |
| AP2536_008 | PASS | `AP2536_008-step5-Nov23-AfterEscapeReloadCancelStillOffered_pass.png` |
| AP2536_009 | PASS | `AP2536_009-step5-Nov23-CreditorRowStillActiveAfterClose_pass.png` |
| AP2536_010 | BLOCKED | — |
