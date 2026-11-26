# Test Cases — AP2535 (File 2 of 2)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2535 — Cancelling a quote's Esthetic protection contract
**Source:** requirements/AP-2535-cancelling-a-quotes-esthetic-protection.md · qa-artifacts/1-requirements-analysis/AP-2535_requirements-analysis.md · qa-artifacts/2-test-plan/AP-2535_test-plan.md
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2535_006 to AP2535_010 (5 test cases)
**Coverage:** Functional · Negative · Edge-case · Regression

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Once this section is
complete the executor should not need a second file open to run this batch. Both files of
AP2535 share this context; this is the same text as file 1._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer (every case). AP2535_010 also uses the Admin portal for one setup step | `navigation` |
| **Entry route** | `/vehicle/915/details?_locale=en` → **Create quote** → `/quote/new/client?fromVehicleId=915` → `/quote/{id}/details` (the quote page). Never the bare `/quote/new/client`, which leaves a quote with no vehicle that answers HTTP 500. The pages under test are the quote page and the contract page `/quote/{id}/permaplate-contract` | `navigation` → `domain` (quote-creation.md) |
| **Esthetic protection on a quote (Dev)** | Quote page → **Esthetic protection** row → its "+" (or `/quote/{id}/permaplate`): heading "Permaplate Quote", card "Esthetic protection Quote". Dealer 1380 has one product, **3 "10 ans"**; its radio is covered by its label — click `label[for=permaplate_3]`. For vehicle 915 the first enabled option is **20 "Antirouille – Rust+Sound (combo)" 80$**; option checkboxes are covered by their labels (`label[for=option_{id}]`). **Save** → quote page with "Esthetic protection quote saved successfully" | `domain` (quote-creation.md, Dev 2026-11-08 and 2026-11-15) |
| **Generating the contract (Dev)** | Quote page → Esthetic protection row → **⋯** → **Generate Contract** → `/quote/{id}/permaplate-create-contract` (H1 "Esthetic protection Contract"; left "Vehicle identification" with a collapsed "Vehicle details" toggle and "Owner identification" pre-filled from the client; right "Product Summary" with the **Financing company** select `#permaplate_contract_financingInformation_financingCompany`). A blank Financing company is refused ("This value should not be blank."). Choose **"AutoCapital Canada"** → **Generate Contract** → quote page with "Esthetic protection contract generated successfully" and "Invoice #N ($X) is created". The header's "Generate Contract" goes to the checkout page `/quote/{id}/checkout` — **not** the Esthetic contract; do not use it | `domain` (quote-creation.md, Dev 2026-11-08, 2026-11-15) |
| **After a contract exists (Dev, 2026-11-08)** | The Esthetic protection row shows the contract number as a link to `/quote/{id}/permaplate-contract` beside a PDF icon (`/quote/{id}/permaplate-contract-download`); the ⋯ menu is gone | `domain` (quote-creation.md, AP-2506 s4) |
| **Invoices** | Dealer list `/invoice` (columns Invoice ID · Description · Amount · Created at · **Status**; newest first; the Invoice ID cell links `#PNA-…` to the contract PDF — click another cell of the row to open `/invoice/{id}`). Admin invoice page `/admin/invoice/{id}` has **Add payment** (not yet mapped on Dev) | `domain` (billing-invoices.md) |
| **Viewport** | 1280 × 800 | registry `admin_viewport` |
| **Environment** | **Dev (v2dev)** — `execution_env` in `tools.md`; portal URLs from the `env` source's "Dev Environment" section. Write "Environment: Dev" in the log | `tools.md`; `env` |
| **Login** | The shared dealer account (dealer 1380, "Test QA staging"); the same account opens the Admin portal. Read the login and password from the `env` source's "Dev Environment" section at run time; never write them into the log or this file | `env` |
| **Test data** | Vehicle **915** on Dev — Ford Focus 2008, VIN `1FAHP35NX8W239204`, 5000 km. Only the starting point of **Create quote**; never edited. Several Dev vehicles share this VIN — always start from `/vehicle/915/details`. **Forbidden:** never open the Cancel action of, or change, contracts **PNA-0000000007, -16, -17, -18, -19, -20, -21, -22 or -28** (other tickets' records) or any quote of another ticket. Each case cancels only the contract it generated, identified by its own quote id | `test-data`; `domain`; R1 review notes |
| **Known defects on Dev** | **AP-2512** (High, Backlog): the Esthetic protection contract PDF (`/quote/{id}/permaplate-contract-download`) answers HTTP 500. A step that needs that PDF — the embedded viewer's content, "Open PDF in new tab" — is **BLOCKED by AP-2512** while it still answers 500, never FAIL. Gate C compares any other FAIL with AP-2513, AP-2514, AP-2516 (older Esthetic form bugs) before filing | `domain` (quote-creation.md, billing-invoices.md) |
| **Language** | EN for every judgement. `?_locale=en` on any dealer URL switches the session to English; switch back to the language found at the start when the run ends | `domain` |
| **Leaves behind** | Per case: one client (`client.stage.2535NNN@yopmail.com`), one quote, one Esthetic protection contract and its invoice — cancelled in AP2535_005 (only if its step 5 saves), _006, _007, _008 and possibly _010. AP2535_009 leaves a quote with a product and no contract. AP2535_010 also leaves a payment recorded on its own invoice. The `cleanup` source is missing — nothing is removed; record every id | `cleanup` (missing) |

**Shared build — client and quote (`[Pre-Condition]` "Build quote").** Sign in to the
Dealer portal, open `/vehicle/915/details?_locale=en` and click **Create quote**. Enter:
First name `Esthetic`, Last name **as given in the case** (`Cancel2535-NNN`), Email
`client.stage.2535NNN@yopmail.com` (NNN = the case number, e.g. `2535001`; reserved for
AP-2535), Address `200 Rue Test`, City `Montréal`, Province `Québec`, Postal code
`H2X 1Y4`, Home phone `5145550301`, Work phone `5145550302`, tick "I agree to the policy"
→ **Save**. The browser lands on `/quote/{id}/details`; record the quote id. Then at
`/quote/{id}/vehicle` keep the pre-attached vehicle, set Delivered at = **the run date**,
Price `25000` → **Save**.

**Shared build — Esthetic protection contract (`[Pre-Condition]` "Generate contract").**
On the quote page open the Esthetic protection row's "+" (or `/quote/{id}/permaplate`),
click the label of the **first product radio** and tick the **first enabled option** →
**Save**; record the product, every option ticked and the Cost. Then Esthetic protection
row **⋯ → Generate Contract**, choose Financing company **"AutoCapital Canada"**, leave
every pre-filled value as it is (if another required field is empty, fill it with the
client values above and record which) → **Generate Contract**. Record the contract number
`PNA-…` and the invoice number from "Invoice #N ($X) is created". Then open `/invoice`,
find the row whose Invoice ID shows that `#PNA-…` and **record its Status exactly**. The
case continues only when the Status does not say the invoice is paid; if it does, the
case is BLOCKED "new contract's invoice already paid — Q-001 precondition not met" and the
status is recorded for Q-001.

If no product radio is offered, record the page text and mark the case **BLOCKED** ("no
Esthetic protection product linked to dealer 1380") — dealer configuration, not a fault of
AP-2535; the cases never change it. If "Generate Contract" fails, mark the case BLOCKED
naming the failure (the contract is setup, not the step under test).

**Known blockers** — None at design time. Steps that open the contract PDF may become
BLOCKED at run time by AP-2512 (above); the paid case AP2535_010 may become BLOCKED "test
data not on Dev" (Q-011). Both are decided by the executor, so the cases ship `Not Run`.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2535_006 | Saving a cancellation reason cancels the Esthetic protection contract and shows a success message | Functional | High | PASS |
| AP2535_007 | After a cancellation, the quote page marks the Esthetic protection contract "Cancelled" like a cancelled extended warranty | Functional | High | PASS |
| AP2535_008 | A second cancel from a contract page opened before the first cancel does not reactivate the contract or crash | Edge-case | Medium | PASS |
| AP2535_009 | Opening the contract page address for a quote with Esthetic protection but no contract shows no error and changes nothing | Negative | Medium | PASS |
| AP2535_010 | What the contract page offers for a paid Esthetic protection contract is recorded (paid rule, record-only) | Edge-case | Medium | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Revisions

| Date | TC ID | Change | Why |
|---|---|---|---|
| 2026-11-19 | All | First design | s3, batch qa-agent 2026-11-19 |
| 2026-11-19 | AP2535_006 | Step 4: the shown date is accepted if it matches the step 3 cancel time in UTC or Montréal time (record which) | R2 round 1 F-3 — step 3 records UTC, the portal may show Montréal time |

---

## Test Cases

---

### AP2535_006 — Saving a cancellation reason cancels the Esthetic protection contract and shows a success message

| Field | Value |
|---|---|
| **TC ID** | AP2535_006 |
| **Title** | Saving a cancellation reason cancels the Esthetic protection contract and shows a success message |
| **Requirement** | AP2535 — REQ-004 (AC 4: "GIVEN the dealer select a reason of cancellation WHEN the dealer click on “Save” THEN saves the following information to the `permaplate_contract` table: `cancelled_at` … `cancel_reason` … `cancelled_by_id` … THEN is shows a successful flash message"). Flash text and landing page: Q-004 (Accepted) — record-and-accept. Contract page after a cancel: Q-006 (Accepted) — record-and-accept. Which saved fields any screen shows: Q-005 (Judgement, Open) — record-only |
| **Route** | `/quote/{id}/permaplate-contract` → "Cancel" → "Save" |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 · Environment: Dev · execution-log_AP-2535_2026-11-23.md |
| **Result** | PASS |

**Why this matters:** This is the purpose of the story. A cancel that shows a success
message but is not saved leaves the dealer believing the contract is withdrawn while it
stays active. QA cannot read the database (Q-005), so the save is proved through the
screens: the contract page after a reload, the quote page and the Admin contract page. A
reason, date or user that a screen shows must match what was done here.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2535-006` / `client.stage.2535006@yopmail.com` |
| Quote vehicle | Vehicle 915, Delivered at = run date, Price `25000` |
| Esthetic protection | First product, first enabled option; Financing company "AutoCapital Canada" |
| Cancellation reason | `Warranty created in error` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2535-006`, inbox `client.stage.2535006@yopmail.com`, Delivered at = run date, Price `25000`) | The new quote's id is recorded |
| 2 | [Pre-Condition] Generate contract (shared build, Financing company "AutoCapital Canada"); record the contract number, invoice number and invoice Status | Contract generated, invoice Status not paid; values recorded |
| 3 | Open `/quote/{id}/permaplate-contract?_locale=en`, click **"Cancel"**, select **"Warranty created in error"**, click **"Save"**; record the time (UTC) | A success flash message appears (record its exact text and the page it is shown on — Q-004, record-and-accept). No error message, error page or HTTP 5xx. No message, or an error message, is a FAIL |
| 4 | [Verification] Reload `/quote/{id}/permaplate-contract` | The page loads without an error. Record, for Q-006: whether "Cancel" is gone, disabled or still offered; any "Cancelled" badge; and whether a cancellation date, reason or user is shown. Any value shown must match this cancel — reason "Warranty created in error", date = the date of the cancel time recorded in step 3 in either UTC or Montréal time (record which one matches), user = the dealer account; a date matching neither, or another reason or user, is a FAIL |
| 5 | [Verification] Open `/quote/{id}/details`, then on the Admin portal open `/admin/invoice/{invoiceId}` and follow its footer link to `/admin/permaplate-contract/{n}` | At least one screen shows this contract as cancelled; if none does after the success message, the cancel was not saved — FAIL. For Q-005 record which of cancellation time, reason and cancelling user any screen shows, and mark each one not shown as "not observable" |

---

### AP2535_007 — After a cancellation, the quote page marks the Esthetic protection contract "Cancelled" like a cancelled extended warranty

| Field | Value |
|---|---|
| **TC ID** | AP2535_007 |
| **Title** | After a cancellation, the quote page marks the Esthetic protection contract "Cancelled" like a cancelled extended warranty |
| **Requirement** | AP2535 — REQ-005 (AC 5: "GIVEN an Esthetic contract is cancelled WHEN the dealer is on the quote’s detail page THEN it shows that the contract is cancelled (apply the same as the Extended Warranty)"; image A3: grey circled-minus icon with "Cancelled", note "Add contract status if cancelled"). Link, PDF icon and "Download all documents" after a cancel: Q-010 (Accepted) — record-and-accept. Invoice after a cancel: Q-007 (Judgement, Open) — record-only |
| **Route** | `/quote/{id}/permaplate-contract` → "Cancel" → "Save" → `/quote/{id}/details` · `/invoice` |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 · Environment: Dev · execution-log_AP-2535_2026-11-23.md |
| **Result** | PASS |

**Why this matters:** The quote page is where the dealer sees the state of every product.
Without the marker a cancelled contract looks active and could be sold or delivered as if
valid. The "same process as an Extended warranty" may also cancel the unpaid invoice
(AP-898), but the AC does not say so (Q-007) — the invoice is recorded before and after,
never judged.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2535-007` / `client.stage.2535007@yopmail.com` |
| Quote vehicle | Vehicle 915, Delivered at = run date, Price `25000` |
| Esthetic protection | First product, first enabled option; Financing company "AutoCapital Canada" |
| Cancellation reason | `Warranty refused by the vehicle owner` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2535-007`, inbox `client.stage.2535007@yopmail.com`, Delivered at = run date, Price `25000`) | The new quote's id is recorded |
| 2 | [Pre-Condition] Generate contract (shared build, Financing company "AutoCapital Canada"); record the contract number, invoice number, invoice Status and Amount on `/invoice` (the "before" values) | Contract generated, invoice Status not paid; values recorded |
| 3 | On the quote page click the contract number, then **"Cancel"**, select **"Warranty refused by the vehicle owner"**, click **"Save"** | A success message appears (text recorded); no error page |
| 4 | [Verification] Open `/quote/{id}/details` and inspect the **Esthetic protection** row; compare it with image A3 | The row shows that the contract is cancelled the way image A3 shows a cancelled extended warranty: a grey circled-minus icon with **"Cancelled"** under the product. Record (Q-010): whether the contract-number link and the PDF icon remain, and whether "Download all documents" is still shown under Subtotal |
| 5 | [Verification] Open `/invoice` and find the row with this contract's `#PNA-…` | Record the row's Status and Amount against the "before" values, and any new row (e.g. a credit memo) naming this contract — Q-007, record-only. FAIL only on an error page or HTTP 5xx |

---

### AP2535_008 — A second cancel from a contract page opened before the first cancel does not reactivate the contract or crash

| Field | Value |
|---|---|
| **TC ID** | AP2535_008 |
| **Title** | A second cancel from a contract page opened before the first cancel does not reactivate the contract or crash |
| **Requirement** | AP2535 — REQ-004 (AC 4) and REQ-003 (AC 3 offers "Cancel" when "the contract is not cancelled"). Behaviour on an already-cancelled contract: Q-006 (Accepted) — record-and-accept |
| **Route** | `/quote/{id}/permaplate-contract` in two browser tabs |
| **Type** | Edge-case |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 · Environment: Dev · execution-log_AP-2535_2026-11-23.md |
| **Result** | PASS |

**Why this matters:** Two people at a dealership can have the same contract open. When one
cancels, the other's page is out of date and still shows "Cancel". A second save must not
crash the page or turn the contract back to active. Whether it is refused or overwrites
the reason is not written down, so that part is recorded.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2535-008` / `client.stage.2535008@yopmail.com` |
| Quote vehicle | Vehicle 915, Delivered at = run date, Price `25000` |
| Esthetic protection | First product, first enabled option; Financing company "AutoCapital Canada" |
| First reason (tab A) | `Vehicle not delivered` |
| Second reason (tab B) | `Warranty created in error` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2535-008`, inbox `client.stage.2535008@yopmail.com`, Delivered at = run date, Price `25000`) | The new quote's id is recorded |
| 2 | [Pre-Condition] Generate contract (shared build, Financing company "AutoCapital Canada"); record the contract number, invoice number and invoice Status. Open `/quote/{id}/permaplate-contract?_locale=en` in tab A and the same address in a new tab B | Contract generated, invoice Status not paid; both tabs show the contract page with "Cancel" |
| 3 | In tab A click **"Cancel"**, select **"Vehicle not delivered"**, click **"Save"** | A success message appears in tab A; no error page |
| 4 | In tab B, without reloading, click **"Cancel"**; if the modal opens, select **"Warranty created in error"** and click **"Save"** | Record what happens (a refusal message, a redirect, a second success message) and its text — Q-006, record-and-accept. No error page or HTTP 5xx |
| 5 | [Verification] Reload the contract page and open `/quote/{id}/details` | The contract is still cancelled — never shown as active again — and the quote row shows one "Cancelled" marker. Record which reason and time any screen now shows (first or second cancel). An error page, HTTP 5xx or a reactivated contract is a FAIL. Close tab B |

---

### AP2535_009 — Opening the contract page address for a quote with Esthetic protection but no contract shows no error and changes nothing

| Field | Value |
|---|---|
| **TC ID** | AP2535_009 |
| **Title** | Opening the contract page address for a quote with Esthetic protection but no contract shows no error and changes nothing |
| **Requirement** | AP2535 — REQ-002 (analysis testability risk: "No behaviour is described for a wrong address … One negative case that records what the page answers") and REQ-001 regression (the row before a contract keeps its ⋯ menu: Edit · Generate Contract · Delete — AP-2493, AP-2506) |
| **Route** | `/quote/{id}/details` · `/quote/{id}/permaplate-contract` (typed) |
| **Type** | Negative |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 · Environment: Dev · execution-log_AP-2535_2026-11-23.md |
| **Result** | PASS |

**Why this matters:** The new page is reachable by address, so it must cope with a quote
that has no contract yet — the common state while a dealer is still quoting. The ticket
does not say what the page should answer, so the answer is recorded; an error page is an
objective fault. Another dealer's quote is not tried: no such quote id is known on Dev.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2535-009` / `client.stage.2535009@yopmail.com` |
| Quote vehicle | Vehicle 915, Delivered at = run date, Price `25000` |
| Esthetic protection | First product, first enabled option — **saved, no contract generated** |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2535-009`, inbox `client.stage.2535009@yopmail.com`, Delivered at = run date, Price `25000`) | The new quote's id is recorded |
| 2 | [Pre-Condition] On the quote page open the Esthetic protection row's "+", click the label of the first product radio, tick the first enabled option → **Save**. Do **not** generate a contract | "Esthetic protection quote saved successfully"; product, options and Cost recorded |
| 3 | [Verification] Inspect the Esthetic protection row on `/quote/{id}/details` | The row shows the product and its cost, no `PNA-…` number and no contract link; its **⋯** menu offers **Edit**, **Generate Contract** and **Delete** (unchanged since AP-2493/AP-2506) |
| 4 | Type `/quote/{id}/permaplate-contract?_locale=en` in the address bar and press Enter | Record what the page answers: a redirect (address and message), a "not found" page, or a page (record its heading and whether it offers "Cancel") |
| 5 | [Verification] Check the answer of step 4, then reopen `/quote/{id}/details` | The answer in step 4 is not an error page or HTTP 5xx. The quote is unchanged: the Esthetic protection row still shows the product, the cost recorded in step 2 and its ⋯ menu, with no contract and no "Cancelled" marker |

---

### AP2535_010 — What the contract page offers for a paid Esthetic protection contract is recorded (paid rule, record-only)

| Field | Value |
|---|---|
| **TC ID** | AP2535_010 |
| **Title** | What the contract page offers for a paid Esthetic protection contract is recorded (paid rule, record-only) |
| **Requirement** | AP2535 — REQ-003, AC 3 as revised only in Ken Nguyen's comment of 2026-11-03: "When an esthetic contract is paid, it can no longer be cancelled … GIVEN the contract is not cancelled and the contract is not paid then the “Cancel” button is available". The AC field does not contain it — **Q-001 (Judgement, Open)**: record-only. Paid test data: **Q-011 (Judgement, Open)** |
| **Route** | `/admin/invoice/{invoiceId}` → "Add payment" · `/quote/{id}/permaplate-contract` |
| **Type** | Edge-case |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — (becomes BLOCKED "test data not on Dev: paid Esthetic protection contract — Q-011" if step 3 cannot record a full payment) |
| **Executed on** | 2026-11-23 · Environment: Dev · execution-log_AP-2535_2026-11-23.md |
| **Result** | PASS |

**Why this matters:** If the paid rule applies, a dealer must not be able to cancel a
contract the business has already been paid for. The ticket reads two ways (Q-001) and
"paid" is not defined, so the case only records what the page offers once the contract's
own invoice is paid in full; it never passes or fails on the answer. For context, the
extended-warranty cancel of AP-1875 is given only for a warranty in "payment pending"
status. The payment is made on this case's own invoice only.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2535-010` / `client.stage.2535010@yopmail.com` |
| Quote vehicle | Vehicle 915, Delivered at = run date, Price `25000` |
| Esthetic protection | First product, first enabled option; Financing company "AutoCapital Canada" |
| Payment | The invoice's full Balance (= Grand Total), dated the run date; the first payment method offered (recorded) |
| Cancellation reason (only if "Cancel" is offered) | `Warranty created in error` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2535-010`, inbox `client.stage.2535010@yopmail.com`, Delivered at = run date, Price `25000`) | The new quote's id is recorded |
| 2 | [Pre-Condition] Generate contract (shared build, Financing company "AutoCapital Canada"); record the contract number, invoice number, Grand Total, Balance and Status | Contract generated, invoice Status not paid; values recorded |
| 3 | [Pre-Condition] On the Admin portal open `/admin/invoice/{invoiceId}` (this case's invoice only), click **"Add payment"**, enter the full Balance, the run date and the first payment method offered → save (record every field of the form). Then open the dealer `/invoice` and read this invoice's Status | The invoice's Balance is 0 and its Status says paid (record the word). If no full payment can be recorded, the case is **BLOCKED "test data not on Dev: paid Esthetic protection contract — Q-011"** and stops here |
| 4 | On the quote page click the contract number. Record whether **"Cancel"** is shown, disabled, or replaced by a message (record its text). If "Cancel" can be clicked, select **"Warranty created in error"** and click **"Save"**; record the result | Record the outcome for Q-001 — not judged. No error page or HTTP 5xx |
| 5 | [Verification] Reload the contract page and open `/quote/{id}/details` | Record whether the contract is shown as cancelled or active. FAIL only on an objective fault: an error page or HTTP 5xx, or a reason or date shown that differs from what was done in step 4 |

---

## Coverage Matrix

_Which test cases check which requirement. A requirement with no test case beside it is
one we currently have no way of proving works._

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| REQ-001 — AC 1: contract number links to the contract page | AP2535_001 | — | — | AP2535_009 (row before a contract keeps its ⋯ menu) |
| REQ-002 — AC 2: contract page view (image A4) | AP2535_002, AP2535_003 | AP2535_009 (address on a quote with no contract) | — | — |
| REQ-003 — AC 3: "Cancel" opens the reason modal, extended-warranty reasons | AP2535_004 | AP2535_005 | AP2535_010 (paid contract, record-only) | AP2535_004 (AP-1875 list, AP-2312 absent) |
| REQ-004 — AC 4: "Save" records the cancel, success message | AP2535_006 | AP2535_005 | AP2535_008 (second cancel from a stale tab) | — |
| REQ-005 — AC 5: quote page shows "Cancelled" | AP2535_007 | AP2535_005 (no marker without Save) | — | AP2535_007 |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2535_006 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_006-step4-ReloadCancelledReasonDate_Nov23_pass.png` |
| AP2535_007 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_007-step4-QuoteRowCancelledMarker_Nov23_pass.png` |
| AP2535_008 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_008-step5-StillCancelledOneMarker_Nov23_pass.png` |
| AP2535_009 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_009-step5-NoContractAddress404_Nov23_pass.png` |
| AP2535_010 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_010-step5-PaidContractNoCancel_Nov23_pass.png` |
