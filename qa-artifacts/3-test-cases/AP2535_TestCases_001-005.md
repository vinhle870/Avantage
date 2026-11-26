# Test Cases — AP2535 (File 1 of 2)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2535 — Cancelling a quote's Esthetic protection contract
**Source:** requirements/AP-2535-cancelling-a-quotes-esthetic-protection.md · qa-artifacts/1-requirements-analysis/AP-2535_requirements-analysis.md · qa-artifacts/2-test-plan/AP-2535_test-plan.md
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2535_001 to AP2535_005 (5 test cases)
**Coverage:** Functional · UI · Negative · Regression

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Once this section is
complete the executor should not need a second file open to run this batch. Both files of
AP2535 share this context; file 2 repeats it._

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
| AP2535_001 | The Esthetic protection contract number on the quote page is a red link that opens the contract's own page | Functional | High | PASS |
| AP2535_002 | The Esthetic protection contract page shows its heading, a "Cancel" button, a "Details" tab and the "Quote" and PDF buttons | UI | High | PASS |
| AP2535_003 | The Esthetic protection contract page shows the contract PDF embedded and in a new tab | Functional | Medium | BLOCKED |
| AP2535_004 | Clicking "Cancel" on an active Esthetic protection contract asks for a reason from the five extended-warranty reasons | Functional | High | PASS |
| AP2535_005 | Closing the cancel pop-up without saving leaves the Esthetic protection contract active | Negative | High | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Revisions

| Date | TC ID | Change | Why |
|---|---|---|---|
| 2026-11-19 | All | First design | s3, batch qa-agent 2026-11-19 |
| 2026-11-19 | AP2535_003 | Step 5 made record-only for Q-008: embedded viewer and new tab each recorded (title, contract number, client, page count) and whether they match; FAIL only on an objective fault | R2 round 1 F-1 (qa-artifacts/7-reviews/AP-2535_review.md) — the expected result asserted the answer to Open Q-008 |
| 2026-11-19 | AP2535_005 | Step 3: how the modal is left is recorded for Q-003 (close icon, second button, Escape, click outside, or none → reload); judged part reduced to no success message and contract not cancelled | R2 round 1 F-2 — "The modal closes" judged an Accepted question |

---

## Test Cases

---

### AP2535_001 — The Esthetic protection contract number on the quote page is a red link that opens the contract's own page

| Field | Value |
|---|---|
| **TC ID** | AP2535_001 |
| **Title** | The Esthetic protection contract number on the quote page is a red link that opens the contract's own page |
| **Requirement** | AP2535 — REQ-001 (AC 1: "WHEN a the dealer clicks on the contract number (apply the same style from `CVE-180189` in the screenshot) THEN it will redirect the user to the contract's detail page (`/quote/{quoteId}/permaplate-contract`)"; image A1 note "Add contract number and add link to contract detail") |
| **Route** | `/quote/{id}/details` → Esthetic protection row → contract number → `/quote/{id}/permaplate-contract` |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 · Environment: Dev · execution-log_AP-2535_2026-11-23.md |
| **Result** | PASS |

**Why this matters:** The contract number is the only way into the cancel action. If it is
not a link, or links somewhere else, the dealer cannot cancel at all. The style is judged
against image A1 (red text with an external-link icon, as on the extended-warranty number
`CVE-180188`), because the AC's `CVE-180189` does not match its own image (Q-009, Info).

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2535-001` / `client.stage.2535001@yopmail.com` |
| Quote vehicle | Vehicle 915 (pre-attached), Delivered at = run date, Price `25000` |
| Esthetic protection | First product, first enabled option; Financing company "AutoCapital Canada" |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2535-001`, inbox `client.stage.2535001@yopmail.com`, Delivered at = run date, Price `25000`) | `/quote/{id}/details` shows heading `#{id} - Esthetic Cancel2535-001 …`; the quote id is recorded |
| 2 | [Pre-Condition] Generate contract (shared build: first product, first enabled option → **Save**; row ⋯ → **Generate Contract**, Financing company "AutoCapital Canada" → **Generate Contract**); record the contract number, invoice number and the invoice's Status on `/invoice` | The quote page shows "Esthetic protection contract generated successfully" and "Invoice #N ($X) is created"; the invoice Status does not say paid. Number, invoice and status are recorded |
| 3 | [Verification] On `/quote/{id}/details`, inspect the **Esthetic protection** row of "Summary of products" | The row shows the contract number recorded in step 2 (the same `PNA-…` value, not another one). It is a link whose target is `/quote/{id}/permaplate-contract` with this quote's id, styled like the extended-warranty number in image A1: red text with an external-link icon. Record any other control on the row (e.g. the PDF icon) |
| 4 | Click the contract number | The browser goes to `/quote/{id}/permaplate-contract` with this quote's id. Record whether it opened in the same tab or a new one |
| 5 | [Verification] Inspect the page the click opened | The page loads without an error page or HTTP 5xx, the address is `/quote/{id}/permaplate-contract` for this quote, and it is about this contract (its heading or content names the Esthetic protection contract). Its layout is judged in AP2535_002. Leave the contract uncancelled |

---

### AP2535_002 — The Esthetic protection contract page shows its heading, a "Cancel" button, a "Details" tab and the "Quote" and PDF buttons

| Field | Value |
|---|---|
| **TC ID** | AP2535_002 |
| **Title** | The Esthetic protection contract page shows its heading, a "Cancel" button, a "Details" tab and the "Quote" and PDF buttons |
| **Requirement** | AP2535 — REQ-002 (AC 2: "GIVEN the dealer visits `/quote/{quoteId}/permaplate-contract` WHEN the page render THEN the dealer see the following view" — image A4). Where "Quote" leads is Q-008 (Judgement, Open) — record-only |
| **Route** | `/quote/{id}/permaplate-contract` |
| **Type** | UI |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 · Environment: Dev · execution-log_AP-2535_2026-11-23.md |
| **Result** | PASS |

**Why this matters:** The view is defined only by image A4. This case judges the elements
the image shows — heading "Esthetic protection contract", a red "Cancel" button at the top
right, a "Details" tab, red "Quote" and "Open PDF in new tab" buttons and an embedded PDF
viewer below them. What the viewer and the PDF button show is in AP2535_003 (blocked by
AP-2512 while the PDF answers 500). The image embeds a warranty PDF, so the target of
"Quote" is recorded, not judged (Q-008).

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2535-002` / `client.stage.2535002@yopmail.com` |
| Quote vehicle | Vehicle 915, Delivered at = run date, Price `25000` |
| Esthetic protection | First product, first enabled option; Financing company "AutoCapital Canada" |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2535-002`, inbox `client.stage.2535002@yopmail.com`, Delivered at = run date, Price `25000`) | `/quote/{id}/details` shows the new quote; the quote id is recorded |
| 2 | [Pre-Condition] Generate contract (shared build, Financing company "AutoCapital Canada"); record the contract number, invoice number and invoice Status | Contract generated, invoice raised, its Status not paid; values recorded |
| 3 | Type `/quote/{id}/permaplate-contract?_locale=en` (this quote's id) in the address bar and press Enter | The page loads without an error page or HTTP 5xx |
| 4 | [Verification] Compare the page with image A4 | The page shows: the heading **"Esthetic protection contract"**; a red **"Cancel"** button at the top right; a **"Details"** tab; red buttons **"Quote"** and **"Open PDF in new tab"**; and an embedded PDF viewer area below them (its content is judged in AP2535_003). Record any element on the page that image A4 does not show, and whether the contract number appears anywhere on the page |
| 5 | [Verification] Click **"Quote"** and inspect where it leads, then go back | Record the address and heading it opens (Q-008 — record-only). It fails only on an objective fault: an error page or HTTP 5xx, or a quote other than this one |

---

### AP2535_003 — The Esthetic protection contract page shows the contract PDF embedded and in a new tab

| Field | Value |
|---|---|
| **TC ID** | AP2535_003 |
| **Title** | The Esthetic protection contract page shows the contract PDF embedded and in a new tab |
| **Requirement** | AP2535 — REQ-002 (AC 2, image A4: embedded PDF viewer and "Open PDF in new tab"). Which PDF the page must show is Q-008 (Judgement, Open) — record which document opens |
| **Route** | `/quote/{id}/permaplate-contract` → embedded viewer · "Open PDF in new tab" |
| **Type** | Functional |
| **Priority** | Medium |
| **Status** | BLOCKED |
| **Blocked by** | AP-2512 (Esthetic protection PDF HTTP 500 on Dev, 2026-11-23) |
| **Executed on** | 2026-11-23 · Environment: Dev · execution-log_AP-2535_2026-11-23.md |
| **Result** | BLOCKED by AP-2512 — the Esthetic protection PDF answers HTTP 500 in the viewer and the new tab |

**Why this matters:** The PDF is the contract the dealer gives the client; the page exists
partly to show it. On Dev the Esthetic protection PDF has answered HTTP 500 for every
contract since 2026-11-02 (AP-2512, open). When it still does, steps 3 and 4 are BLOCKED
by AP-2512 — a known bug, not a new failure of AP-2535 — and the network line (method, URL,
status) is saved as evidence.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2535-003` / `client.stage.2535003@yopmail.com` |
| Quote vehicle | Vehicle 915, Delivered at = run date, Price `25000` |
| Esthetic protection | First product, first enabled option; Financing company "AutoCapital Canada" |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2535-003`, inbox `client.stage.2535003@yopmail.com`, Delivered at = run date, Price `25000`) | The new quote's id is recorded |
| 2 | [Pre-Condition] Generate contract (shared build, Financing company "AutoCapital Canada"); record the contract number, invoice number and invoice Status | Contract generated, invoice Status not paid; values recorded |
| 3 | Open `/quote/{id}/permaplate-contract?_locale=en` and wait for the embedded viewer to finish loading; record the address the viewer loads (network line) and its HTTP status | The viewer shows a PDF document, not an error page. If the viewer's request answers HTTP 500, this step is **BLOCKED by AP-2512** |
| 4 | Click **"Open PDF in new tab"**; record the new tab's address and HTTP status | A new tab opens and shows a PDF document. If it answers HTTP 500, this step is **BLOCKED by AP-2512**. Close the new tab |
| 5 | [Verification] Inspect the PDF shown in steps 3 and 4 | Record-only for Q-008 (Judgement, Open — which document the page embeds and what "Open PDF in new tab" opens). For the embedded viewer and for the new tab separately, record the document's title, the contract number it shows, the client name it shows and its page count; then record whether the two are the same document. FAIL only on an objective fault: an error page or HTTP 5xx other than the AP-2512 HTTP 500 (that one stays **BLOCKED by AP-2512**), or a document that names another client (not `Esthetic Cancel2535-003`) or another quote's contract number |

---

### AP2535_004 — Clicking "Cancel" on an active Esthetic protection contract asks for a reason from the five extended-warranty reasons

| Field | Value |
|---|---|
| **TC ID** | AP2535_004 |
| **Title** | Clicking "Cancel" on an active Esthetic protection contract asks for a reason from the five extended-warranty reasons |
| **Requirement** | AP2535 — REQ-003 (AC 3: "GIVEN the contract is not cancelled and the “Cancel” button is available WHEN the dealer click on “Cancel” THEN a confirmation modal is show and ask the dealer to provide a reason of cancellation. (use the same option as the Extended warranty contract"; image A2). Reasons per Q-002 (Answered) — AP-1875 *Change to*: "Vehicle not delivered · Warranty refused by the vehicle owner · Warranty refused by the creditor or financial institution · Warranty created in error · Warranty is a test and not valid for sale"; AP-2312: its four extra reasons "are only visible on the admin site". Default value and whether a reason is required: Q-003 (Accepted) — record-and-accept |
| **Route** | `/quote/{id}/permaplate-contract` → "Cancel" |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 · Environment: Dev · execution-log_AP-2535_2026-11-23.md |
| **Result** | PASS |

**Why this matters:** The reason is what the business keeps about why a contract was
withdrawn; the ticket asks for exactly the extended-warranty list. The contract is new and
its invoice unpaid, so the "Cancel" button must be available under both readings of the
paid rule (Q-001). This case does **not** save — the contract stays active.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2535-004` / `client.stage.2535004@yopmail.com` |
| Quote vehicle | Vehicle 915, Delivered at = run date, Price `25000` |
| Esthetic protection | First product, first enabled option; Financing company "AutoCapital Canada" |
| Expected reasons (EN) | Vehicle not delivered · Warranty refused by the vehicle owner · Warranty refused by the creditor or financial institution · Warranty created in error · Warranty is a test and not valid for sale |
| Reasons that must not appear | Duplicate · Maximum claims reached · Vehicle resold · Contract reimbursed |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2535-004`, inbox `client.stage.2535004@yopmail.com`, Delivered at = run date, Price `25000`) | The new quote's id is recorded |
| 2 | [Pre-Condition] Generate contract (shared build, Financing company "AutoCapital Canada"); record the contract number, invoice number and invoice Status | Contract generated, invoice Status not paid; values recorded |
| 3 | On the quote page click the Esthetic protection contract number, then on `/quote/{id}/permaplate-contract` click **"Cancel"** | A modal (pop-up over the page) opens; the contract page stays behind it |
| 4 | [Verification] Compare the modal with image A2 | The modal is titled **"Cancel contract"**, has the label **"Please provide a reason for cancellation*"**, a select and a red **"Save"** button. Record the select's default value, whether an empty choice exists, and every control that closes the modal (Q-003 — record-and-accept) |
| 5 | [Verification] Open the select and read every option | The select offers exactly the five expected reasons (any order) and none of the four admin-only reasons. Record the order. Then close the modal **without** clicking "Save" and leave the contract active |

---

### AP2535_005 — Closing the cancel pop-up without saving leaves the Esthetic protection contract active

| Field | Value |
|---|---|
| **TC ID** | AP2535_005 |
| **Title** | Closing the cancel pop-up without saving leaves the Esthetic protection contract active |
| **Requirement** | AP2535 — REQ-003 / REQ-004 (AC 4: "GIVEN the dealer select a reason of cancellation WHEN the dealer click on “Save” THEN saves …" — a cancel is saved only by "Save"). How the dealer leaves the modal and whether a reason is required: Q-003 (Accepted) — record-and-accept |
| **Route** | `/quote/{id}/permaplate-contract` → "Cancel" → close · `/quote/{id}/details` |
| **Type** | Negative |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 · Environment: Dev · execution-log_AP-2535_2026-11-23.md |
| **Result** | PASS |

**Why this matters:** A dealer who opens the pop-up by mistake and closes it must not lose
the contract — a cancel cannot be undone from the dealer portal. The case also records
whether "Save" without a reason is refused (the label carries "*", but no rule is written
— Q-003). That attempt runs only after the "no cancel without Save" result has been judged, so the main result
does not depend on it.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2535-005` / `client.stage.2535005@yopmail.com` |
| Quote vehicle | Vehicle 915, Delivered at = run date, Price `25000` |
| Esthetic protection | First product, first enabled option; Financing company "AutoCapital Canada" |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2535-005`, inbox `client.stage.2535005@yopmail.com`, Delivered at = run date, Price `25000`) | The new quote's id is recorded |
| 2 | [Pre-Condition] Generate contract (shared build, Financing company "AutoCapital Canada"); record the contract number, invoice number and invoice Status | Contract generated, invoice Status not paid; values recorded |
| 3 | Open `/quote/{id}/permaplate-contract?_locale=en`, click **"Cancel"**, change the reason to "Warranty created in error", then try to leave the modal without clicking "Save": a close icon, a second button, Escape, then a click outside the modal, stopping at the first that closes it. If none closes it, reload `/quote/{id}/permaplate-contract` to leave it | Record for Q-003 (Accepted — record-and-accept) which control closed the modal, or "the modal cannot be left without Save" if none did (the reload was used). Judged: no success message appears and the contract is not cancelled. FAIL only on an error page, HTTP 5xx, or a success message shown without "Save" being clicked |
| 4 | [Verification] Reload `/quote/{id}/permaplate-contract`, then open `/quote/{id}/details` | The contract is still active: the contract page still offers "Cancel", and the quote page's Esthetic protection row shows **no** "Cancelled" marker. A contract shown as cancelled here is a FAIL — it was cancelled without "Save" |
| 5 | [Verification] Back on the contract page click **"Cancel"** again; if the select offers an empty choice, choose it and click **"Save"**; otherwise record that a reason is always pre-selected and close the modal | Record the outcome for Q-003 (record-and-accept): a validation message (record its text) or a saved cancel with no reason (record it, and record what the quote row then shows). FAIL only on an objective fault — an error page or HTTP 5xx |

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
| AP2535_001 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_001-step5-ContractPageOpened_Nov23_pass.png` |
| AP2535_002 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_002-step4-ContractPageMatchesA4_Nov23_pass.png` |
| AP2535_003 | 🚫 BLOCKED | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_003-step3-EmbeddedPdfHttp500_Nov23_blocked.png` |
| AP2535_004 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_004-step5-FiveReasonsListed_Nov23_pass.png` |
| AP2535_005 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2535/AP2535_005-step4-RowStillActiveNoCancelled_Nov23_pass.png` |
