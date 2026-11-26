# Test Cases — AP2562 (File 2 of 2)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2562 — Quote checkout : Process update (missing VIN and client reported, vehicle and client saved with a confirmation, all contracts generated in one click)
**Source:** requirements/AP-2562-quote-checkout-process-update.md · qa-artifacts/1-requirements-analysis/AP-2562_requirements-analysis.md · qa-artifacts/2-test-plan/AP-2562_test-plan.md (v1.0)
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2562_006 to AP2562_007 (2 test cases)
**Coverage:** Negative · Functional · Regression · UI

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Once this section is
complete the executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` |
| **Entry route** | "Create a quote" form `/quote/new/edit-vehicle?_locale=en` (vehicle-first; saves a quote **without a client**) → `/quote/{id}/details` → header **"Generate Contract"** → the checkout `/quote/{id}/checkout` (H1 "Checkout quote #{id}") or whatever checkout page or step the build shows (recorded). AP2562_007 uses the same vehicle-first form and saves its client on the checkout; the inventory path is its recorded fallback only (see its build values) | `navigation` → `domain` (quote-creation.md, Dev 2026-11-01, 2026-11-07, 2026-11-15) |
| **Page under test** | The quote checkout: its Vehicle part (VIN form), its Client part (client form), and its "Generate contract" control. The per-product Generate Contract pages are not under test (Q-001 Answered) | Requirements analysis Q-001 |
| **Two QC Stories describe this page** | AP-2562 (this ticket: one checkout page with Vehicle and Client cards, forms inside the cards) and the later AP-2567 ("Quote checkout : Add a step wizard": Vehicle step, Client step, Products step, Summary step) read differently. Every expected result below is written to hold under **both**. **Which "Generate contract" is meant (Q-002), where the dealer lands after a save (Q-004) and whether the form is inline or a modal (Q-005) are record-only.** The build never decides which Story is right | Requirements analysis Q-002, Q-004, Q-005; batch decision D-3 |
| **Q-003 (Blocking)** | What the checkout shows after "Generate contract" on a quote with no VIN and no client — one page with both (AP-2562) or the Vehicle step then the Client step (AP-2567) — is BLOCKED until the author answers (posted on AP-2562 on 2026-11-19, comment 19600). Only AP2562_001 asserts it. AP2562_002 judges the objective checks of the same click and records the layout as an observation | Requirements analysis Q-003; Gate A rule A2 |
| **Record-only rule** | A step marked *record-only* (Judgement + Open — Q-002, Q-004, Q-005) records what the build shows and passes unless there is an **objective fault**: an HTTP 5xx, an error page, a value lost, a value stored or shown different from what was typed, a value nobody typed, or a contract created by a refused click | Requirements analysis Step 1c; checklist 2.5 |
| **Record-and-accept rule** | A step marked *record-and-accept* (Accepted — Q-007 client required list, Q-008 flash wording, Q-011 success message, Q-013 product fields, Q-015 where the VIN is saved) records what the build shows and accepts it. It fails only on an objective fault, or where AP-2562's AC text states a different result. **Set-up is judged on saved state** (the stored VIN, the client name, a product row with its amount), never on a flash message's wording | Test plan §3.2; checklist 2.5 |
| **Submit guard** | Before clicking a "Generate contract" (or Next / Submit) control **on the checkout or one of its steps** in a case that expects the click to be refused: (1) record every field shown on each card or step and which carry a required marker — a `*` in the label, the `required` attribute, or a "required" hint; (2) click the control only if at least one field the case leaves empty carries such a marker; (3) if none does, do not click: mark the case BLOCKED "checkout marks none of the fields left empty as required (Q-007); a click could generate real contracts", save a screenshot and go to the next case. Never repeat a click, whether it was refused or wrongly succeeded | AP-2551 test cases (R2 F-1, F-2); test plan §3.2 |
| **Refused-click rule (Q-010, Answered)** | A "Generate contract" click while the VIN or client is missing must create **no contract for any product**. After it, open `/quote/{id}/details?_locale=en` and look at every product row: a contract number on any row is a **FAIL** (wrong saved data), logged with the contract id | Requirements analysis Q-010 (AP-2562 AC block 4; AP-2551 Q-008 ruling) |
| **Generation safety (Q-014)** | Only AP2562_007 is meant to create contracts: one generate run, an Extended warranty and an Esthetic protection (neither calls AutoShield or Chubb). Log every contract id and invoice id. If the warranty contract page shows an AutoShield id or link, log it and apply the stop rule. **Stop at once** if any page, contract detail or link shows that Dev called AutoShield's **production** system, or if AP-2543 Q-001 is answered "production" before or during the run | Requirements analysis Q-014; test plan §8.1 |
| **Viewport** | 1280 × 800 | `navigation`, registry `admin_viewport` |
| **Environment** | **Dev** (v2dev) — dealer portal address from the `env` source's "Dev Environment" section. Write "Environment: Dev" in the execution log header | `env`, registry `execution_env` |
| **Login** | The shared dealer account (dealer 1380) named in the `env` source's Dev section; the password is read there at run time and never written into the log or a test case | `env` |
| **Test data** | Every vehicle, quote, client and product is created by the case itself (see *Shared build values*). **Never used:** vehicle 915, vehicles 1370–1377, any inbox, VIN or quote of another ticket (e.g. `client.stage.2551NNN` / `2559NNN` / `2560NNN`, VINs `…NC551…`, `…NC559…`, `…NC560…`, `…NC544…`; quotes 6276, 6505, 6533–6544, 6557–6566, 6593–6602, 6703–6711, 6856–6857). Never pick a record by "newest" | `test-data`, `domain` |
| **Language** | English — add `?_locale=en` to addresses. The technical-error page is French ("Erreur — Désolé, l'application éprouve des difficultés techniques") whatever the setting | `navigation`, `domain` |
| **Known defects on the path** | AP-2532 (a warranty on a quote without financing asks for a Financing company, High), AP-2556 (the vehicle price shown is the inventory price, High), AP-2552 (engine size unit), AP-2512 (Esthetic protection contract PDF answers HTTP 500 on Dev — AP2562_007 step 5 only). A **set-up** step that hits one is **BLOCKED naming the bug**; the same fault at the step under test is a FAIL that Gate C links instead of re-filing | tracker; requirements analysis |
| **Leaves behind** | Per case: one vehicle and one quote `AP2562-{NNN}`; AP2562_001/002 also an Esthetic protection with **no contract**; AP2562_003/005 the VIN or client the case saved; AP2562_007 the client saved on the checkout, an Extended warranty and an Esthetic protection **with their contracts** (on the fallback set-up also the abandoned vehicle-first quote and an inventory vehicle). The `cleanup` source is missing — nothing is removed. Record every vehicle id, VIN, quote id, client email and contract id in the execution log | `cleanup` (missing) |

**Shared build values — quote with no client (one per case).** Open
`/quote/new/edit-vehicle?_locale=en` ("Create a quote"), keep Vehicle type "Passenger", and enter:
Quote name `AP2562-{NNN}` (`{NNN}` = the case number), VIN as the case says — **empty** or
`2T1BURHE0NC562{NNN}` — and do **not** click "Décoder", Brand `Toyota` (wait about 1.5 s for Model
to reload), Model `Corolla`, Year `2022` → **Save**. Expected: `/quote/{id}/details` with the vehicle
Toyota Corolla 2022 and **no client**; record the quote id and the vehicle id from the vehicle link
(`/vehicle/{vehicleId}/details`). **Empty-VIN fallback (R1 F-2):** a save of this form with an
empty VIN has not been seen on Dev. If the form refuses the empty VIN (an error under VIN, or no
quote created), record the message, mark the case **BLOCKED "test data not on Dev: a quote with an
empty VIN cannot be saved through the Create a quote form"** and go to the next case — never FAIL.

**Shared build values — Esthetic protection.** On `/quote/{id}/details` click the red "+" on the
Esthetic protection row (or open `/quote/{id}/permaplate?_locale=en`) → click the product label
(e.g. "10 ans"), tick the first enabled option (record it) → **Save**. Expected: the Esthetic
protection row shows an amount and a "⋯" menu, and no contract number. If the product cannot be
added to a quote without a client, record the message and mark the case BLOCKED "test data not on
Dev: a product cannot be added to a quote without a client".

**Shared build values — client values.** Wherever a case types the client on the checkout: First
name `Checkout`, Last name `Client2562-{NNN}`, Email `client.stage.2562{NNN}@yopmail.com`, Address
`300 Rue Test`, City `Montréal`, Province `Québec`, Postal code `H2X 1Y4`, Home phone
`514-555-0{NNN}` (dashed — AutoShield refuses an undashed phone), Work phone `514-555-1{NNN}`; tick a
consent box "I confirm that I have provided a copy of FORM-L25, …" if the form shows one. Any other
field the form marks required: type a value, record field and value (Q-007, record-and-accept). A
case that changes one value says so.

**Shared rule — opening the checkout.** On `/quote/{id}/details?_locale=en` click the header **"Generate
Contract"** and record the address, heading and step indicator (if any) of the page shown. If the
header has no "Generate Contract" (a quote with no product), open `/quote/{id}/checkout?_locale=en`
directly and record that. To reach a form (VIN or client), use the control the page offers — the
form already open in the card, the card's pencil / "Edit", or the Vehicle / Client step — and
record which (Q-005, record-only).

**Timing and evidence notes:** wait up to 30 s after any save and up to 60 s after a "Generate
contract" click before judging. An HTTP status is not visible in a screenshot: wherever a step
judges one, save the request lines (method, address, status only — never cookies, tokens or
credentials) to `{TC_ID}-step{N}-network.txt` next to the screenshots. Every `[Verification]` step
needs a screenshot.

**Shared build values — vehicle, client and quote by the inventory path (AP2562_007 fallback only — used only when step 1 or 2 of AP2562_007 is refused; record that it was used).** Open
`/vehicle/new/edit/PASSENGER?_locale=en` ("Add a vehicle") and enter: VIN `2T1BURHE0NC562{NNN}`,
Brand `Toyota` (wait about 1.5 s for Model to reload), Model `Corolla`, Year `2022`, Vehicle Price
`20000`, Kilometers `15000`, Condition "used", Fuel type "GASOLINE", Transmission "Automatic",
Cylinders `4`, Engine size `1.8`, Engine size unit "Litre", Designation "Particular" → **Save**.
Expected: `/vehicle/{vehicleId}/details` with "Vehicle saved"; record the vehicle id. If the VIN is
refused as already used, add 100 to `{NNN}` (e.g. `…562107`), record it and continue. Then click
**Create quote** and type the *client values* for `{NNN}`, tick the consent box "I confirm that I
have provided a copy of FORM-L25, …" (leave "Send a copy of the privacy policy…" unticked) →
**Save**. Expected: `/quote/{id}/details`; record the quote id. Then open
`/quote/{id}/vehicle?_locale=en`, keep the attached vehicle, set Delivered at = the run date
(`RUN_DATE`) and Price `20000` → **Save**.

**Shared build values — Extended warranty (AP2562_007).** On `/quote/{id}/details` click the red "+"
on the Extended warranty row → modal → program "Automation Test Program", term "20m/20000km" (if
absent, the first program and term listed — record them), Sale price `1500` → **Save**. Expected:
the row shows an amount and a "⋯" menu, and no contract number. On the vehicle-first quote the vehicle has no mileage or price; if the modal asks for them, type Kilometers `15000` / Price `20000` where the modal offers a field (recorded); if it refuses the warranty for that reason, AP2562_007 step 2's fallback applies.

**Shared fill values — checkout products (AP2562_007).** No Story lists the product fields the
checkout requires (Q-013, record-and-accept), so fill every field the page marks required: any
Financing company select → "AutoCapital Canada", or else the first company listed (record it); any
start or delivery date → `RUN_DATE`; any VIN → the case's VIN unchanged; every owner field → the
client values unchanged. Record every field filled and its value. If the warranty demands a
Financing company that cannot be chosen, the case is BLOCKED naming **AP-2532**.

**Known blockers:** None for this file. AP2562_006 depends on a client form that may refuse to
store a client with no email; whichever way it goes is judged by the case itself.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2562_006 | Saving the checkout client form with the email left empty is refused with an email error and stores no email | Negative | Medium | PASS |
| AP2562_007 | A client saved on the checkout reaches the contracts: one "Generate contract" creates a contract for each product with that client and returns to the quote details | Functional | High | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2562_006 — Saving the checkout client form with the email left empty is refused with an email error and stores no email

| Field | Value |
|---|---|
| **TC ID** | AP2562_006 |
| **Title** | Saving the checkout client form with the email left empty is refused with an email error and stores no email |
| **Requirement** | AP2562 — REQ-003 converse. AC block 3's confirmation follows "the dealer fills the clients information"; AC block 1's image (`image-20261113-022346.png`) marks "Email*" and lists "Email: This value should not be blank." on the same checkout. Q-007 / Q-008 Accepted (recorded) |
| **Route** | the checkout → client form → Save |
| **Type** | Negative |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-24T02:32–02:43Z (batch 2026-11-23), Environment: Dev |
| **Result** | PASS — quote 7066: Email error shown, no client stored (execution log `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2562_2026-11-23.md`) |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 4 compares a stored client's phones by their digits and records the format shown | R2 round 1 F-2 (applied to every phone comparison) | qa-reviewer (R2 round 1) |

**Why this matters:** compliance documents are emailed to the client. A client confirmed as saved with no email would let the dealer generate contracts the client never receives.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `006` — Quote name `AP2562-006`, VIN `2T1BURHE0NC562006` at creation, **no client** |
| Client typed on the checkout | *Shared build values — client values* for `006` **except Email, left empty**: Checkout / Client2562-006 / 300 Rue Test / Montréal / Québec / H2X 1Y4 / 514-555-0006 / 514-555-1006 |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the quote with no client and VIN `2T1BURHE0NC562006` with the *Shared build values — quote with no client* for `{NNN}` = `006` | `/quote/{id}/details` shows Toyota Corolla 2022, VIN `2T1BURHE0NC562006`, no client; quote id and vehicle id are recorded |
| 2 | [Pre-Condition] Open the checkout with the *Shared rule — opening the checkout* and reach the client form | The client form is shown; record whether "Email" carries a required marker and the form's container (Q-005) |
| 3 | Type every client value for `006` except Email (leave it empty) and click the client form's **"Save"** once | No error page or HTTP 5xx. **An error is shown for the Email** — wording recorded (the AC image shows "This value should not be blank."). Record whether any flash appears, whether the form stays displayed, and whether the typed values are still in the form |
| 4 | [Verification] Open `/quote/{id}/details?_locale=en` and read the client part | No client email is stored — no value nobody typed. If a client was stored, its name and address equal the typed values and its phones have the typed digits (format recorded). **FAIL** if the save was confirmed with no Email error shown, if an email appears that nobody typed, or if a stored value differs from the typed one |

---

### AP2562_007 — A client saved on the checkout reaches the contracts: one "Generate contract" creates a contract for each product with that client and returns to the quote details

| Field | Value |
|---|---|
| **TC ID** | AP2562_007 |
| **Title** | A client saved on the checkout reaches the contracts: one "Generate contract" creates a contract for each product with that client and returns to the quote details |
| **Requirement** | AP2562 — REQ-004, AC block 4: "**Given** the dealer validates all the fields **When** the dealer clicks on “Generate contract” **Then** it will create the contracts and redirects to the quote detail"; Q-009 Answered: "all the contract will be generated and the dealer will be redirected to the quote’s details page" (AP-2551 AC); REQ-003 → REQ-004 cross-entity (review Pass 2 proposal #1, promoted at Gate B by rule B2): the client saved on the checkout (AC block 3) is the client on the contracts; Q-011 / Q-013 Accepted; Q-012 Info (recorded) |
| **Route** | `/quote/new/edit-vehicle` → `/quote/{id}/details` → the checkout (client saved there) → `/quote/{id}/details` → each contract |
| **Type** | Functional · Regression · UI |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-24T02:32–02:43Z (batch 2026-11-23), Environment: Dev |
| **Result** | PASS — quote 7067: one click made warranty 26df1-880 and Esthetic PNA-0000000060 with the checkout client; landed on details (execution log `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2562_2026-11-23.md`) |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Set-up rebuilt: a vehicle-first quote with VIN `2T1BURHE0NC562007` and no client, the client saved on the checkout, then the one "Generate contract" click; the inventory-path set-up is kept only as a recorded fallback (never a FAIL). New objective check: the client name and email on each generated contract equal the values typed. Steps 4 → 5; title, route and test data updated | Gate B rule B2 — review Pass 2 proposal #1 (High) promoted and folded into this case so the run keeps one generate run | qa-reviewer (R2 round 1) |
| 2026-11-19 | *Generation safety* now says: if the warranty contract page shows an AutoShield id or link, log it and apply the stop rule | R2 round 1 F-1 | qa-reviewer (R2 round 1) |
| 2026-11-19 | Client phones on the checkout compared by their digits, format recorded; on the contracts only the name and email are judged | R2 round 1 F-2 and Gate B constraint 3 | qa-reviewer (R2 round 1) |

**Why this matters:** issuing every contract in one click, with the client the dealer just completed on the checkout, is the purpose of the process this ticket describes. A missing contract, a second contract for one product, a dealer left on the checkout after success, or a contract issued with a blank or stale client would each mean contracts the dealer cannot hand to the client or the insurer. This is the run's only generate run; it uses two in-house products so no AutoShield or Chubb contract is made.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `007` — Quote name `AP2562-007`, VIN `2T1BURHE0NC562007` at creation, **no client** |
| Client typed on the checkout | *Shared build values — client values* for `007`: Checkout / Client2562-007 / `client.stage.2562007@yopmail.com` / 300 Rue Test / Montréal / Québec / H2X 1Y4 / 514-555-0007 / 514-555-1007 |
| Products | Extended warranty and Esthetic protection (no contract) |
| Checkout fields | *Shared fill values — checkout products* |
| Fallback set-up (only if step 1 or 2 is refused) | *Shared build values — vehicle, client and quote by the inventory path* for `007`. The VIN `2T1BURHE0NC562007` is then likely held by the step 1 vehicle, so use `2T1BURHE0NC562107` when it is refused as already used (recorded) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the quote with no client and VIN `2T1BURHE0NC562007` with the *Shared build values — quote with no client* for `{NNN}` = `007` | `/quote/{id}/details` shows Toyota Corolla 2022, VIN `2T1BURHE0NC562007`, no client; quote id and vehicle id are recorded. If the form refuses the save, record the message and use the **fallback set-up** of step 2 — never FAIL |
| 2 | [Pre-Condition] Add the **Extended warranty** and the **Esthetic protection** with the *Shared build values — Extended warranty (AP2562_007)* and the *Shared build values — Esthetic protection*. **Fallback:** if either product is refused (e.g. the warranty needs the vehicle's mileage or price, which the vehicle-first form does not set, or a product cannot be added to a quote without a client), record the message, leave that quote as it is (record its id), build the vehicle, client and quote by the *inventory path* for `007` and add both products to that quote | Both rows show an amount and a "⋯" menu and no contract number. Record each row's amount and **which set-up was used**: "vehicle-first, client saved on the checkout" or "inventory path (fallback), client made on the client form", with the refusal message. A refusal here is never a FAIL; a block by AP-2532 is BLOCKED naming AP-2532 |
| 3 | Open the checkout with the *Shared rule — opening the checkout*. **Vehicle-first set-up:** reach the client form, type the client values for `007` and click the client form's **"Save"** once. **Both set-ups:** fill every field the checkout marks required with the *Shared fill values — checkout products* (saving any vehicle form it asks for), until no error is listed | No error page or HTTP 5xx. Vehicle-first set-up: the client is saved — flash wording recorded (Q-008, record-and-accept) — and the client shown reads "Checkout Client2562-007" with email `client.stage.2562007@yopmail.com`; phones compared by their digits (`5145550007`, `5145551007`), format recorded. A lost or changed client value is a **FAIL**. Record each page passed through and every field filled |
| 4 | Click the checkout's **"Generate contract"** control **once** and wait up to 60 s; verify the address of the page shown | No error page or HTTP 5xx. (b) The dealer lands on **`/quote/{id}/details`** of this quote. The success message is recorded (Q-011, record-and-accept; the AC image shows "The contracts have been generated successfully"). **FAIL** if the dealer is not on the quote details page |
| 5 | [Verification] On `/quote/{id}/details?_locale=en` read every product row and log each contract number and any invoice number. Then read the client on each contract: the warranty on its contract page `/warranty/{contractId}` (or its PDF `/warranty/{contractId}/pdf`); the Esthetic protection on the PDF link of its row (`/quote/{id}/permaplate-contract-download`) | (a) The Extended warranty row and the Esthetic protection row **each show one contract number** (logged). (c) On each contract the **client name** reads "Checkout Client2562-007" and the **email** reads `client.stage.2562007@yopmail.com` — the values typed in step 3 (or on the client form, fallback). Everything else on the contract (layout, which client fields it prints, address, phones) is *record-only*; a contract that does not print the email at all is recorded. *Record:* whether the header "Generate Contract" is still shown (Q-012, Info). **FAIL** if a product has no contract or two, or if a client name or email on a contract is blank or differs from the typed value. If the Esthetic protection PDF answers HTTP 500 (known defect **AP-2512**), that contract's client check is BLOCKED naming AP-2512 (request lines saved to `AP2562_007-step5-network.txt`); the warranty's check is still judged |

---

## Coverage Matrix

_Which test cases check which requirement. A requirement with no test case beside it is
one we currently have no way of proving works._

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| REQ-001 — main result: what the checkout shows (AC block 1) | AP2562_001 (file 1, BLOCKED — Q-003) | — | — | — |
| REQ-001 — objective checks (Q-010) | AP2562_002 (file 1) | AP2562_002 (file 1) | — | — |
| REQ-002 — save the VIN (AC block 2) | AP2562_003 (file 1) | AP2562_004 (file 1) | AP2562_004 (file 1) | AP2562_003 (file 1) |
| REQ-003 — save the client (AC block 3) | AP2562_005 (file 1) | AP2562_006 | — | AP2562_005 (file 1) |
| REQ-003 → REQ-004 — the client saved on the checkout is the client on each contract (Pass 2 #1, Gate B) | AP2562_007 | — | — | AP2562_007 |
| REQ-004 — all valid: contracts created, back to quote details (AC block 4) | AP2562_007 | — | — | AP2562_007 |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2562_006 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_006-step4-NoClientStored_Nov23_pass.png` |
| AP2562_007 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_007-step5-OneContractPerProduct_Nov23_pass.png` |
