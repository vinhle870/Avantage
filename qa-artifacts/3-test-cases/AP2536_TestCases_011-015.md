# Test Cases — AP2536 (File 3 of 4)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2536 — Cancelling a quote's Chubb protection (GAP insurance and creditor insurance contracts)
**Source:** requirements/AP-2536-cancelling-a-quotes-chubb-protection-gap.md · qa-artifacts/1-requirements-analysis/AP-2536_requirements-analysis.md · qa-artifacts/2-test-plan/AP-2536_test-plan.md
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2536_011 to AP2536_015 (5 test cases)
**Coverage:** Functional · Edge-case · UI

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
| **Leaves behind** | Per case: one client (`client.stage.2536NNN@yopmail.com`), one quote, one financing, one or two Chubb quotes and the Chubb contract(s) the case generates (AP2536_004 and AP2536_007 generate none). No invoice. Once Q-007 is answered, every case in this file cancels the contract it created (AP2536_015 cancels only its GAP contract and leaves its creditor contract active); a cancelled contract cannot be reused. The `cleanup` source is missing — nothing is removed; record every id | `cleanup` (missing) |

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

> Every case in this file clicks "Save" in the cancel modal, so all five ship **BLOCKED**
> (Q-007). AP2536_011 and _012 are also blocked on their email step (Q-006), and
> AP2536_013 on its expected display (Q-001). Each case consumes the contract it creates:
> a cancelled contract cannot be cancelled again, so a re-run builds a new one.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2536_011 | Saving a reason in the cancel pop-up cancels the GAP contract, shows a success message and emails the request | Functional | High | BLOCKED |
| AP2536_012 | Saving a reason in the cancel pop-up cancels the creditor contract, shows a success message and emails the request | Functional | High | BLOCKED |
| AP2536_013 | After a GAP contract is cancelled, the quote page shows that contract as cancelled | Functional | High | BLOCKED |
| AP2536_014 | A cancelled GAP contract cannot be cancelled a second time, even from a page left open before the cancel | Edge-case | Medium | BLOCKED |
| AP2536_015 | Cancelling the GAP contract of a quote leaves the same quote's creditor contract active | Edge-case | Medium | BLOCKED |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Revisions

| Date | TC ID | Change | Why |
|---|---|---|---|
| 2026-11-19 | All | First design | s3, batch qa-agent 2026-11-19 |
| 2026-11-19 | All | Execution Context: contract-page fallback rule added; shared build names the current consent label and leaves the privacy-policy box unticked; Known blockers row 4 (AP2536_016) | R2 round 1 F-3, F-4; Gate B (B2) by reviewer |
| 2026-11-19 | AP2536_011, AP2536_012 | Step 4: "not observable" outcome added when no page shows the cancellation | R2 round 1 F-5 |
| 2026-11-19 | AP2536_011, AP2536_012 | Step 2: expects the Cancel action offered where AP2536_008 (GAP) / AP2536_009 (creditor) step 2 found it (record where — Q-001), not "Cancel" on the contract page; Contract page fallback named. Status unchanged (BLOCKED) | R2 round 2 F-1 |
| 2026-11-19 | AP2536_014 | Step 2: both tabs open the page where AP2536_008 step 2 found the Cancel action (record where — Q-001), with that action offered; Contract page fallback named. Status unchanged (BLOCKED) | R2 round 2 F-1 |
| 2026-11-19 | AP2536_015 | Step 4: the creditor contract's Cancel action is still offered where AP2536_009 step 2 found it (Q-001), not "its page still offers Cancel". Status unchanged (BLOCKED) | R2 round 2 F-1 |

| 2026-11-23 | All in this file | Status, Executed on, Result and Execution Log filled from the 2026-11-23 Dev run (execution-log_AP-2536_2026-11-23.md); no step text changed | s4, batch qa-agent 2026-11-23 |

---

## Test Cases

---

### AP2536_011 — Saving a reason in the cancel pop-up cancels the GAP contract, shows a success message and emails the request

| Field | Value |
|---|---|
| **TC ID** | AP2536_011 |
| **Title** | Saving a reason in the cancel pop-up cancels the GAP contract, shows a success message and emails the request |
| **Requirement** | AP2536 — REQ-004 (AC 4: "GIVEN the dealer select a reason of cancellation WHEN the dealer click on "Save" THEN email is sent to [TO COMPLETE] to provided answers. THEN saves the following information to … `quote_financing_insurance_gap` if type is `gap`: `cancelled_at` … `cancel_reason` … `cancelled_by_id` … THEN is shows a successful flash message."); Q-008 and Q-009 Accepted (record) |
| **Route** | `/quote/{id}/{type}/insurance` → "Cancel" → reason → "Save" |
| **Type** | Functional |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | Q-007 (Blocking — unanswered): Save would email a real outside mailbox from Dev. Q-006 (Blocking — unanswered): email recipient and content (step 5) |
| **Executed on** | 2026-11-23, Dev |
| **Result** | BLOCKED — Q-007 and Q-006 still unanswered on 2026-11-23 (comment 19593); not run |

**Why this matters:** This is the feature itself. If the save fails, or the request email is
not sent, Chubb keeps insuring — and billing — a contract the dealer believes is cancelled.
The three stored fields cannot be read without database access, so they are proved through
what the screens show (Q-009).

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2536-011` / `client.stage.2536011@yopmail.com` |
| GAP quote | TGGAP, English, Tax exempt No, Gap Term 60 |
| Reason | "Vehicle not delivered" |
| Email destination | The safe test destination named in the answer to Q-007 — **Not known — Q-007** |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2536-011`, inbox `client.stage.2536011@yopmail.com`) | The quote page shows the quote and the financing; the quote id is recorded |
| 2 | [Pre-Condition] GAP contract (shared build); record the `AVPG…` number and the run time; click the contract number (if it is not a link, use the Contract page fallback in the Execution Context); confirm the Q-007 safe email destination is in place | The Cancel action for this contract is offered where AP2536_008 step 2 found it (wherever it is offered — record where, Q-001); the Q-007 answer is applied (otherwise stop: BLOCKED) |
| 3 | Click "Cancel", choose "Vehicle not delivered", click "Save" | No error page, no HTTP 5xx, no error banner. A **success** flash message is shown (AC 4). Record its exact text (Q-008) and the address landed on |
| 4 | [Verification] Reload the contract page and open `/quote/{id}/details`; look for the reason, the user who cancelled and the date anywhere on both pages | The contract is recorded as cancelled (the evidence the build shows — e.g. a cancelled marker or Cancel no longer offered; record which). Any reason shown is "Vehicle not delivered", any user shown is the signed-in dealer user, any date shown is the run date; record each field as shown or "not observable" (Q-009). A different reason, user or date is a FAIL. If neither page shows any sign of the cancellation, record "not observable"; the cancelled display is judged in AP2536_013 (GAP) once Q-001 is answered |
| 5 | [Verification] At the Q-007 destination, open the email sent for this cancellation | Exactly one email for contract `AVPG…` arrived. Recipient and content: **Not known — Q-006** (judge against the answer once given; until then record the recipient, subject and body) |

---

### AP2536_012 — Saving a reason in the cancel pop-up cancels the creditor contract, shows a success message and emails the request

| Field | Value |
|---|---|
| **TC ID** | AP2536_012 |
| **Title** | Saving a reason in the cancel pop-up cancels the creditor contract, shows a success message and emails the request |
| **Requirement** | AP2536 — REQ-004 (AC 4, as quoted in AP2536_011; creditor data in `quote_financing_insurance_chubb`); Q-008 and Q-009 Accepted (record) |
| **Route** | `/quote/{id}/{type}/insurance` → "Cancel" → reason → "Save" |
| **Type** | Functional |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | Q-007 (Blocking — unanswered): Save would email a real outside mailbox from Dev. Q-006 (Blocking — unanswered): email recipient and content (step 5) |
| **Executed on** | 2026-11-23, Dev |
| **Result** | BLOCKED — Q-007 and Q-006 still unanswered on 2026-11-23 (comment 19593); not run |

**Why this matters:** The creditor contract is saved in a different table from GAP, so its
cancellation can break on its own. A different reason is used here so that a reason
shown on screen can be traced to this case.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2536-012` / `client.stage.2536012@yopmail.com` |
| Creditor quote | English, Tax exempt No, Monthly Premium PM30, Life Decreasing / 60 / Borrower |
| Reason | "Warranty refused by the creditor or financial institution" |
| Email destination | **Not known — Q-007** |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2536-012`, inbox `client.stage.2536012@yopmail.com`) | The quote page shows the quote and the financing; the quote id is recorded |
| 2 | [Pre-Condition] Creditor contract (shared build); record the `AVP…` number and the run time; click the contract number (if it is not a link, use the Contract page fallback in the Execution Context); confirm the Q-007 safe email destination is in place | The Cancel action for this contract is offered where AP2536_009 step 2 found it (wherever it is offered — record where, Q-001); the Q-007 answer is applied (otherwise stop: BLOCKED) |
| 3 | Click "Cancel", choose "Warranty refused by the creditor or financial institution", click "Save" | No error page, no HTTP 5xx, no error banner. A **success** flash message is shown. Record its text (Q-008) and the address landed on |
| 4 | [Verification] Reload the contract page and open `/quote/{id}/details`; look for the reason, user and date | The contract is recorded as cancelled (record the evidence). Any reason shown is the one chosen in step 3, any user is the signed-in dealer user, any date is the run date; record each as shown or "not observable" (Q-009). A different value is a FAIL. If neither page shows any sign of the cancellation, record "not observable"; the cancelled display is judged in AP2536_013 (GAP) once Q-001 is answered (the creditor display waits for the Q-001 re-run — ReviewFindings Pass 1 gap 1) |
| 5 | [Verification] At the Q-007 destination, open the email sent for this cancellation | Exactly one email for contract `AVP…` arrived. Recipient and content: **Not known — Q-006** (record recipient, subject and body until answered) |

---

### AP2536_013 — After a GAP contract is cancelled, the quote page shows that contract as cancelled

| Field | Value |
|---|---|
| **TC ID** | AP2536_013 |
| **Title** | After a GAP contract is cancelled, the quote page shows that contract as cancelled |
| **Requirement** | AP2536 — REQ-005 (AC 5: "GIVEN an Esthetic contract is cancelled WHEN the dealer is on the quote's detail page THEN it shows that the contract is cancelled (apply the same as the Extended Warranty)" + image of the extended-warranty "⊖ Cancelled" marker) |
| **Route** | `/quote/{id}/details` → Gap Insurance row |
| **Type** | Functional |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | Q-001 (Blocking — unanswered): AC 5 names an Esthetic contract, so the display expected for GAP is not known. Q-007 (Blocking — unanswered): reaching a cancelled contract needs a Save |
| **Executed on** | 2026-11-23, Dev |
| **Result** | BLOCKED — Q-001 and Q-007 still unanswered on 2026-11-23 (comment 19593); not run |

**Why this matters:** The quote page is where the dealer sees what the client holds. If a
cancelled contract still looks active there, the dealer may tell the client they are
insured when they are not.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2536-013` / `client.stage.2536013@yopmail.com` |
| GAP quote | TGGAP, English, Tax exempt No, Gap Term 60 |
| Reason | "Warranty created in error" |
| Email destination | **Not known — Q-007** |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2536-013`, inbox `client.stage.2536013@yopmail.com`) | The quote page shows the quote and the financing; the quote id is recorded |
| 2 | [Pre-Condition] GAP contract (shared build); record the `AVPG…` number and the Subtotal shown on the quote page; confirm the Q-007 safe email destination is in place | Contract created; Subtotal recorded; the Q-007 answer is applied (otherwise stop: BLOCKED) |
| 3 | Click the contract number, click "Cancel", choose "Warranty created in error", click "Save" | A success flash message; no error |
| 4 | Open `/quote/{id}/details` and expand the Gap Insurance row | The page loads without error. Record the row exactly as shown, and the Subtotal (Q-012, Info) |
| 5 | [Verification] Compare the Gap Insurance row with the display the answer to Q-001 defines | **Not known — Q-001** (whether GAP shows the extended-warranty "⊖ Cancelled" marker or something else). A row that still looks exactly as before the cancel stays a fault of AC 5's THEN |

---

### AP2536_014 — A cancelled GAP contract cannot be cancelled a second time, even from a page left open before the cancel

| Field | Value |
|---|---|
| **TC ID** | AP2536_014 |
| **Title** | A cancelled GAP contract cannot be cancelled a second time, even from a page left open before the cancel |
| **Requirement** | AP2536 — REQ-003 (AC 3: "GIVEN the contract is not cancelled and the "Cancel" button is available"); Q-005 Accepted — record whether "Cancel" is hidden or refused; a contract cancelled twice stays a fault |
| **Route** | `/quote/{id}/{type}/insurance` in two tabs |
| **Type** | Edge-case |
| **Priority** | Medium |
| **Status** | BLOCKED |
| **Blocked by** | Q-007 (Blocking — unanswered): needs a Save, which would email a real outside mailbox from Dev |
| **Executed on** | 2026-11-23, Dev |
| **Result** | BLOCKED — Q-007 still unanswered on 2026-11-23 (comment 19593); not run |

**Why this matters:** A second cancellation would overwrite the first reason, user and
date, and send Chubb a second request for the same contract.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2536-014` / `client.stage.2536014@yopmail.com` |
| GAP quote | TGGAP, English, Tax exempt No, Gap Term 60 |
| First reason / second reason | "Vehicle not delivered" / "Warranty is a test and not valid for sale" |
| Email destination | **Not known — Q-007** |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2536-014`, inbox `client.stage.2536014@yopmail.com`) and GAP contract (shared build); record the `AVPG…` number; confirm the Q-007 safe email destination is in place | Contract created; the Q-007 answer is applied (otherwise stop: BLOCKED) |
| 2 | Open the page where AP2536_008 step 2 found the GAP contract's Cancel action (for the contract page: click the contract number; if it is not a link, use the Contract page fallback in the Execution Context) in **tab A**, and the same address in **tab B**; leave tab B untouched | Both tabs show the page where the Cancel action for this contract is offered (wherever it is offered — record where, Q-001), with that action offered |
| 3 | In tab A: "Cancel" → "Vehicle not delivered" → "Save"; then reload tab A | A success message. After reload, record whether "Cancel" is still offered (Q-005) |
| 4 | In tab B (not reloaded): "Cancel" → "Warranty is a test and not valid for sale" → "Save" | The second cancellation is refused or ignored; no HTTP 5xx. Record the message (Q-005) |
| 5 | [Verification] Reload the contract page and check the Q-007 destination | Any reason shown is still "Vehicle not delivered" (the first one), and only **one** cancellation email arrived for this contract. A second email, or the reason changing to the second one, is a FAIL |

---

### AP2536_015 — Cancelling the GAP contract of a quote leaves the same quote's creditor contract active

| Field | Value |
|---|---|
| **TC ID** | AP2536_015 |
| **Title** | Cancelling the GAP contract of a quote leaves the same quote's creditor contract active |
| **Requirement** | AP2536 — REQ-004 / REQ-005 (AC 4 stores the cancellation in "`quote_financing_insurance_chubb` or `quote_financing_insurance_gap` if type is `gap`" — only the cancelled type's table); Q-013 Accepted — the other contract turning cancelled stays a fault |
| **Route** | `/quote/{id}/{type}/insurance` (GAP) → "Cancel" → "Save"; then the creditor contract page |
| **Type** | Edge-case |
| **Priority** | Medium |
| **Status** | BLOCKED |
| **Blocked by** | Q-007 (Blocking — unanswered): needs a Save, which would email a real outside mailbox from Dev |
| **Executed on** | 2026-11-23, Dev |
| **Result** | BLOCKED — Q-007 still unanswered on 2026-11-23 (comment 19593); not run |

**Why this matters:** A client often buys both products on one loan. Cancelling the GAP
cover must not silently end the client's creditor insurance as well.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2536-015` / `client.stage.2536015@yopmail.com` |
| GAP quote / creditor quote | As in the shared builds (GAP first, then creditor) |
| Reason | "Warranty refused by the vehicle owner" |
| Email destination | **Not known — Q-007** |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2536-015`, inbox `client.stage.2536015@yopmail.com`) | The quote page shows the quote and the financing; the quote id is recorded |
| 2 | [Pre-Condition] GAP contract, then creditor contract (both shared builds, on this quote); record both numbers; confirm the Q-007 safe email destination is in place | Both contracts created; the Q-007 answer is applied (otherwise stop: BLOCKED) |
| 3 | Click the **GAP** contract number → "Cancel" → "Warranty refused by the vehicle owner" → "Save" | A success flash message; no error |
| 4 | Open `/quote/{id}/details`, then click the **creditor** contract number | The creditor row still shows its contract number as a link and nothing says it is cancelled; the creditor contract's Cancel action is still offered where AP2536_009 step 2 found it (wherever it is offered — Q-001) |
| 5 | [Verification] Check the Q-007 destination | Exactly one cancellation email arrived, for the GAP contract `AVPG…` only; none for the creditor contract `AVP…` |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2536_011 | BLOCKED | — |
| AP2536_012 | BLOCKED | — |
| AP2536_013 | BLOCKED | — |
| AP2536_014 | BLOCKED | — |
| AP2536_015 | BLOCKED | — |
