# Test Cases — AP2551 (File 1 of 2)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2551 — Generate all quote contract (quote-level "Generate Contract" → check-out page → one submit)
**Source:** requirements/AP-2551-generate-all-quote-contract.md · qa-artifacts/1-requirements-analysis/AP-2551_requirements-analysis.md · qa-artifacts/2-test-plan/AP-2551_test-plan.md (v1.0)
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2551_001 to AP2551_005 (5 test cases)
**Coverage:** Functional · UI · Edge-case · Negative · Regression

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Once this section is
complete the executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` |
| **Entry route** | New inventory vehicle `/vehicle/new/edit/PASSENGER?_locale=en` → `/vehicle/{vehicleId}/details` → **Create quote** (the `fromVehicleId` entry) → client form → `/quote/{id}/details`, the quote page. Never the bare `/quote` entry | `navigation` → `domain` (quote-creation.md) |
| **Control under test** | The quote page **header** button **"Generate Contract"** (red, between "Back" and "Send compliance documents", ticket image 1). On Dev it links to `/quote/{id}/checkout` (`domain`, 2026-11-15). It is **not** the "Generate Contract" item of a product row's ⋯ menu — that per-product action is used only as set-up | Requirements analysis REQ-001, REQ-002; `domain` |
| **The check-out page** | Any check-out page of the quote counts: `/quote/{id}/checkout` or one of its wizard steps (AP-2567, Q-011). Its card layout (Vehicle, Client, Financing cards, edit forms, error count badges, error placement, step wizard) belongs to AP-2559 / AP-2560 / AP-2561 / AP-2562 / AP-2567 and the per-product page layout to AP-2544 / AP-2545 / AP-2546: **record it, do not judge it here** (Q-010). What AP-2551 judges: the page is reached, it lets the dealer complete and submit the quote's contracts, errors are shown for missing required fields, and what a submit creates | Requirements analysis Q-010, Q-011 |
| **Failed-submit rule (Q-008, Answered)** | A submit with any required field empty must create **no contract for any product** of the quote. After every failed submit, open `/quote/{id}/details` and look at every product row: a contract number on any row (or a new row for the VIN on `/road-side-protection-contracts`) is a **FAIL** (wrong saved data), logged with the contract id | Requirements analysis Q-008 (AP-2567, AP-2562 AC) |
| **Submit guard (Q-007, Q-008)** | Before clicking any submit, Next or Generate control on the check-out page or one of its wizard steps: (1) record every field shown on each card and which carry a required marker — a `*` in the label, the `required` attribute, or a 'required' hint; (2) click the control only if at least one field this case leaves empty carries such a marker; (3) if none does — including when the fields the case names are not on the page — do not click it: mark the case BLOCKED with the reason 'check-out page marks none of the fields left empty as required (Q-007); a submit could generate real contracts', save a screenshot of the page and go to the next case. If a marked-required field is empty and the submit still creates any contract, that is a FAIL (AC block 3, Q-008), logged by id. | R2 round 1 F-1, F-2; requirements analysis Q-007, Q-008 |
| **Generation safety (Q-012)** | AP2551_004 and AP2551_005 submit a quote that holds an Extended warranty, an Esthetic protection and a Roadside Protection product. A submit that wrongly succeeds creates **real** contracts, the roadside one at AutoShield (up to three per case: warranty, Esthetic protection, AutoShield roadside). These cases expect no contract — **never repeat a submit**, whether it was refused or wrongly succeeded. If a submit wrongly succeeds, log every contract id, AutoShield App Number and invoice id. **Stop at once and mark every remaining roadside step BLOCKED** if any page, contract detail or PDF link shows that Dev called AutoShield's **production** system, or if AP-2543 Q-001 is answered "production" before or during the run | Requirements analysis Q-012; test plan §6, §8.1; file 2 *Generation safety* |
| **Record-and-accept rule** | A step marked *record-and-accept* (an `Accepted` question — Q-003, Q-005, Q-007, Q-009) records what the build shows and passes. It fails **only** on an objective fault — an error page, an HTTP 5xx, a contract created by a failed submit, a second contract for an already-contracted product, a value lost or different from the one entered — or where AP-2551's acceptance-criteria text states a different result. Set-up is judged on saved state (a product row with its amount, a contract number on a row), never on the wording of a flash message | Test plan §3.2; checklist 2.5 |
| **Viewport** | 1280 × 800 | registry `admin_viewport` |
| **Environment** | **Dev** (v2dev) — dealer portal address from the `env` source's "Dev Environment" section. Write "Environment: Dev" in the execution log header | `env`, registry `execution_env` |
| **Login** | The shared dealer account (dealer 1380) named in the `env` source's Dev section; the password is read there at run time and never written into the log | `env` |
| **Test data** | Every vehicle, client, quote, financing and product is created by the case itself (see *Shared build values*). **Never used:** vehicle 915, vehicles 1370–1377, any VIN, quote or client of another ticket (e.g. quotes 6276, 6533–6544, 6557–6566, 6593–6602, 6703–6711, 6856–6857, 6874–6876). Never pick a record by "newest" | `test-data`, `domain` |
| **Language** | English — add `?_locale=en` to addresses. The technical-error page is French ("Erreur — Désolé, l'application éprouve des difficultés techniques") whatever the setting | `navigation`, `domain` |
| **Known defects on the path** | AP-2532 (warranty contract needs a financing company on a quote without financing), AP-2554 (roadside page financing controls), AP-2564 (empty warranty start date → HTTP 500), AP-2512 (Permaplate PDF HTTP 500 — never open a PDF in these cases), AP-2552 (engine size unit). A **set-up** step that hits one is **BLOCKED naming the bug**; the same fault at the step under test is a FAIL (Gate C links it instead of re-filing) | tracker; requirements analysis |
| **Leaves behind** | AP2551_001 – _003: one vehicle, client and quote each, with the products named in the case and **no contract**. AP2551_004 and _005: one vehicle, client, quote and financing each, with a warranty, an Esthetic protection and a Roadside product, and **no contract** (unless the build wrongly creates one — then its id is logged). No case in this file makes a successful generate-all submit. The `cleanup` source is missing — nothing is removed. Record every vehicle id, VIN, quote id and client email in the execution log | `cleanup` (missing) |

**Shared build values — vehicle, client and quote (one per case).** Open
`/vehicle/new/edit/PASSENGER?_locale=en` ("Add a vehicle") and enter: VIN `2T1BURHE0NC551{NNN}`
(`{NNN}` = the case number, e.g. `…551001`), Brand `Toyota` (wait about 1.5 s for Model to
reload), Model `Corolla`, Year `2022`, Vehicle Price `20000`, Kilometers `15000`, Condition
"used", Fuel type "GASOLINE", Transmission "Automatic", Cylinders `4`, Engine size `1.8`,
Engine size unit "Litre", Designation "Particular" → **Save**. Expected: `/vehicle/{vehicleId}/details`
with "Vehicle saved"; record the vehicle id. If the VIN is refused as already used, add 100 to
`{NNN}` (e.g. `…551101`), record it and continue. Then click **Create quote** and enter: First
name `Checkout`, Last name `Owner2551-{NNN}`, Email `client.stage.2551{NNN}@yopmail.com`,
Address `300 Rue Test`, City `Montréal`, Province `Québec`, Postal code `H2X 1Y4`, Home phone
`514-555-0{NNN}` (dashed — AutoShield refuses an undashed phone), Work phone `514-555-1{NNN}`,
tick the consent box "I confirm that I have provided a copy of FORM-L25, …" (leave "Send a copy
of the privacy policy…" unticked) → **Save**. Expected: `/quote/{id}/details`; record the quote id.
Then open `/quote/{id}/vehicle?_locale=en`, keep the attached vehicle, set Delivered at = **the
run date** (recorded as `RUN_DATE`) and Price `20000` → **Save**.

**Shared build values — financing.** Open `/quote/{id}/financing?_locale=en` and enter: Date of
birth `1985-06-15` (never empty — an empty date of birth turns into today's date on Dev),
Province "Québec", Type "Financing", Net amount financed `25000`, Residual `0`, Payment
frequency "Monthly", Term months `60`, Interest rate `6.99`, Financing company "AutoCapital
Canada" (if absent, the first company listed — record its name) → **Save**. Expected: back on
`/quote/{id}/details` with the financing shown.

**Shared build values — products** (each added from `/quote/{id}/details` → "Summary of
products"; the row then shows an amount and a "⋯" menu, no contract number):
- **Extended warranty:** red "+" on the Extended warranty row → modal → program "Automation Test
  Program", term "20m/20000km" (if absent, the first program and term listed — record them),
  Sale price `1500` → **Save**.
- **Esthetic protection:** red "+" on the Esthetic protection row (or `/quote/{id}/permaplate?_locale=en`)
  → click the product label (e.g. "10 ans"), tick the first enabled option (record it) →
  **Save**.
- **Roadside Protection:** red "+" on the Roadside Protection row → modal → if the fields are
  collapsed click **Edit**; Make `Toyota`, Model `Corolla`, Year `2022` → **Continue** → tier
  "Protection Hasards PNEU + ROUE | Standard | 12 months" (if absent, the first tier — record it),
  Policy Sale price `250` → **Save**. Adding the product calls AutoShield's product list only;
  no contract is made.

**Shared fill values — check-out page** (used whenever a case fills the required fields; the
exact required list is not defined anywhere — Q-007 — so fill every field the page marks as
required with the value below, and record any other required field and the value given to it):
Roadside Stock number `STK2551{NNN}`, Roadside In service date `2022-06-01` (the page asks for
the vehicle's year), Home phone `514-555-0{NNN}`, any Financing company select → "AutoCapital
Canada" or else the first company listed, any warranty start / delivery date → `RUN_DATE`, any
VIN → the case's VIN unchanged, every owner field → the client values above unchanged.

**Timing and evidence notes:** a roadside contract submit took about 20–30 s on Dev and a Chubb
submit about 8 s (2026-11-07, 2026-11-19), so wait up to 60 s after a check-out submit before
judging. An HTTP status is not visible in a screenshot: wherever a step judges one, save the
request lines (method, address, status only — never cookies, tokens or credentials) to
`{TC_ID}-step{N}-network.txt` next to the screenshots.

**Known blockers:** None for this file. Q-002 (Blocking, Open) blocks only AP2551_008 in file 2.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2551_001 | A quote whose products have no contract shows the red "Generate Contract" button in the quote page header | Functional | High | PASS |
| AP2551_002 | A quote with no product at all — record whether the header "Generate Contract" button is shown | Edge-case | Low | PASS |
| AP2551_003 | Clicking the header "Generate Contract" opens the quote's check-out page with a way to complete and submit its contracts | Functional | High | PASS |
| AP2551_004 | Submitting the check-out page with the required fields left empty shows error messages and creates no contract | Negative | High | PASS |
| AP2551_005 | Submitting with only the roadside fields missing creates no contract, not even for the products that were complete | Negative | High | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2551_001 — A quote whose products have no contract shows the red "Generate Contract" button in the quote page header

| Field | Value |
|---|---|
| **TC ID** | AP2551_001 |
| **Title** | A quote whose products have no contract shows the red "Generate Contract" button in the quote page header |
| **Requirement** | AP2551 — REQ-001, AC block 1: "GIVEN a quote has at least 1 unfinalized quote WHEN the dealer the quote’s detail page THEN the “Generate Contract” button is avaible"; Q-001 Answered (AP-2493: "not finalized — that is, while it has no generated contract") |
| **Route** | `/quote/{id}/details` — Quote details |
| **Type** | Functional · UI · Regression |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 — Environment: Dev (execution-log_AP-2551_2026-11-23.md) |
| **Result** | PASS — Header shows red, enabled "Generate Contract" → /quote/7004/checkout (Back · Generate Contract · Send compliance documents · Archive) |

**Why this matters:** the header button is the only way into the one-submit generation. If it is missing on a quote that still has products to contract, the dealer cannot use the feature at all.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `001` — VIN `2T1BURHE0NC551001`, client `client.stage.2551001@yopmail.com`, last name `Owner2551-001` |
| Products | Extended warranty and Esthetic protection (no outside provider) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the vehicle, client and quote with the *Shared build values* for `{NNN}` = `001` | The quote page `/quote/{id}/details` opens with vehicle Toyota Corolla 2022 (VIN `2T1BURHE0NC551001`) and client "Checkout Owner2551-001"; vehicle id and quote id are recorded |
| 2 | [Pre-Condition] Add the **Extended warranty** and the **Esthetic protection** products with the *Shared build values — products* | Both rows in "Summary of products" show an amount and a "⋯" menu, and neither row shows a contract number |
| 3 | Reload `/quote/{id}/details?_locale=en` and look at the page header to the right of the quote title | The header shows **'Generate Contract'** (record the order of the header buttons) |
| 4 | [Verification] Verify the header "Generate Contract" button is visible and enabled, hover it and record the address it links to (expected on Dev: `/quote/{id}/checkout`) — do not click it | "Generate Contract" is visible, not greyed out or disabled, and links to an address of this quote (its id in the path). Record the address |

---

### AP2551_002 — A quote with no product at all — record whether the header "Generate Contract" button is shown

| Field | Value |
|---|---|
| **TC ID** | AP2551_002 |
| **Title** | A quote with no product at all — record whether the header "Generate Contract" button is shown |
| **Requirement** | AP2551 — REQ-001 converse; Q-003 (Judgement, **Accepted** — no Story/Task defines it): record-and-accept |
| **Route** | `/quote/{id}/details` — Quote details |
| **Type** | Edge-case |
| **Priority** | Low |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 — Environment: Dev (execution-log_AP-2551_2026-11-23.md) |
| **Result** | PASS — Q-003 record: a quote with no product (7005) shows no "Generate Contract" in the header; no error |

**Why this matters:** AC block 1 only says when the button must be available; it says nothing about a quote with nothing to contract. This case records what the build does so the product owner can see it, without failing on a guessed rule.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `002` — VIN `2T1BURHE0NC551002`, client `client.stage.2551002@yopmail.com`, last name `Owner2551-002` |
| Products | None |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the vehicle, client and quote with the *Shared build values* for `{NNN}` = `002`. Add no product | The quote page opens; every product row in "Summary of products" shows "- None Selected -" (Esthetic protection "-") with a red "+"; vehicle id and quote id are recorded |
| 2 | Reload `/quote/{id}/details?_locale=en` and look at the page header | The page loads without an error page or HTTP 5xx |
| 3 | [Verification] *Record-and-accept (Q-003):* record whether the header shows "Generate Contract"; if it does, click it once and record where it leads and what that page shows, then click "Back" | Record the outcome for Q-003. PASS unless an objective fault occurs: an error page or HTTP 5xx on either page, or any contract number appearing on the quote afterwards |

---

### AP2551_003 — Clicking the header "Generate Contract" opens the quote's check-out page with a way to complete and submit its contracts

| Field | Value |
|---|---|
| **TC ID** | AP2551_003 |
| **Title** | Clicking the header "Generate Contract" opens the quote's check-out page with a way to complete and submit its contracts |
| **Requirement** | AP2551 — REQ-002, AC block 2: "WHEN the dealer clicks on the button THEN the dealer will be redirected to the checkout page"; Q-011 Answered (any check-out page of the quote, including an AP-2567 wizard step); Q-010 Answered (card layout not judged here) |
| **Route** | `/quote/{id}/details` → `/quote/{id}/checkout` |
| **Type** | Functional · UI · Regression |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 — Environment: Dev (execution-log_AP-2551_2026-11-23.md) |
| **Result** | PASS — Opens /quote/7006/checkout/product/warranty (wizard step 3), warranty card + Next; Esthetic via summary Edit |

**Why this matters:** every later criterion happens on this page. A Dev note of 2026-11-15 (quote 6709, seen after its only product was contracted) showed the page with only Vehicle and Client cards and no submit button; this case checks the page on a quote that still has products to contract.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `003` — VIN `2T1BURHE0NC551003`, client `client.stage.2551003@yopmail.com`, last name `Owner2551-003` |
| Products | Extended warranty and Esthetic protection (no contract) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the vehicle, client and quote with the *Shared build values* for `{NNN}` = `003` | The quote page opens with vehicle Toyota Corolla 2022 (VIN `2T1BURHE0NC551003`); vehicle id and quote id are recorded |
| 2 | [Pre-Condition] Add the **Extended warranty** and the **Esthetic protection** products with the *Shared build values — products* | Both rows show an amount and a "⋯" menu and no contract number |
| 3 | Click the header **"Generate Contract"** button | The browser leaves the quote details page and opens a page of this quote without an error page or HTTP 5xx |
| 4 | [Verification] Verify the address is a check-out page of this quote (`/quote/{id}/checkout` or an AP-2567 wizard step of it) and that the page offers the dealer a way to complete and submit the contracts of the quote's two products (product cards or fields for the Extended warranty and Esthetic protection, and a submit control). Record the H1, the cards shown and the submit control's label (Q-010 — layout recorded, not judged). Do not submit; click "Back" | The address contains this quote's id and "checkout"; the page shows content for the Extended warranty and the Esthetic protection products and a submit control. **FAIL** if the page has no product content or no submit control for a quote with two products still to contract (REQ-002 / REQ-004 on their own words) |

---

### AP2551_004 — Submitting the check-out page with the required fields left empty shows error messages and creates no contract

| Field | Value |
|---|---|
| **TC ID** | AP2551_004 |
| **Title** | Submitting the check-out page with the required fields left empty shows error messages and creates no contract |
| **Requirement** | AP2551 — REQ-003, AC block 3: "GIVEN the dealer reviews the contract and does not fill the required fields WHEN the delear submits the contract THEN the error messages will be shown."; Q-008 Answered (no contract for any product after a failed submit); Q-006 Answered (placement is AP-2559 / AP-2560 / AP-2550's criterion); Q-007 Accepted (required list recorded) |
| **Route** | `/quote/{id}/checkout` → `/quote/{id}/details` |
| **Type** | Negative · Functional · UI |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 — Environment: Dev (execution-log_AP-2551_2026-11-23.md) |
| **Result** | PASS — Guard held (Stock number*, In service date* empty); Next refused with both errors; no contract (quote 7007) |

**Why this matters:** contracts go to outside providers (AutoShield, Chubb). A contract made from incomplete data is a real record that is costly to undo, so the page must stop the submit and say what is missing.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `004` — VIN `2T1BURHE0NC551004`, client `client.stage.2551004@yopmail.com`, last name `Owner2551-004` |
| Products | Extended warranty, Esthetic protection, Roadside Protection (no contract) |
| Fields left empty | Every field the page marks required that is empty when the page opens, plus Last name only if it carries a required marker (record which) — the required marker is judged by the *Submit guard* |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the vehicle, client, quote and financing with the *Shared build values* for `{NNN}` = `004` | The quote page opens with vehicle Toyota Corolla 2022 (VIN `2T1BURHE0NC551004`) and the financing shown; vehicle id and quote id are recorded |
| 2 | [Pre-Condition] Add the **Extended warranty**, **Esthetic protection** and **Roadside Protection** products with the *Shared build values — products* | The three rows show an amount and a "⋯" menu and no contract number |
| 3 | Click the header **"Generate Contract"**; on the check-out page apply the *Submit guard*: record every field of each card and its required marker, leave the *Fields left empty* empty (clear Last name only if it carries a required marker), and click the page's submit control **once** only if at least one field left empty carries a required marker — otherwise BLOCKED with the guard's reason | The submit is refused: the page (or the AP-2567 step it redirects to) shows error messages for the fields left empty, as recorded by the guard. Record every field flagged and its message (Q-007 — record-and-accept) and where the messages appear (Q-006 — recorded, not judged) |
| 4 | [Verification] *Failed-submit rule (Q-008):* open `/quote/{id}/details?_locale=en` and check every product row; then open `/road-side-protection-contracts` and look for the VIN `2T1BURHE0NC551004` | Every product row still shows its "⋯" menu and **no contract number**, and the roadside contract list has **no** row for this VIN. Any contract number or roadside row is a **FAIL**, logged with its id |

---

### AP2551_005 — Submitting with only the roadside fields missing creates no contract, not even for the products that were complete

| Field | Value |
|---|---|
| **TC ID** | AP2551_005 |
| **Title** | Submitting with only the roadside fields missing creates no contract, not even for the products that were complete |
| **Requirement** | AP2551 — REQ-003, AC block 3; Q-008 Answered: "When the system finds an invalid product information required for the contract generation Then the dealer will be redirected to the Products checkout page (Step 3)" (AP-2567 AC) with AP-2551 AC block 4 ("WHEN the dealer fills all the required fields THEN all the contract will be generated") — a submit with any required field empty creates no contract for any product |
| **Route** | `/quote/{id}/checkout` → `/quote/{id}/details` |
| **Type** | Negative · Edge-case |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 — Environment: Dev (execution-log_AP-2551_2026-11-23.md) |
| **Result** | PASS — Only roadside fields empty; Next refused; complete warranty and Esthetic not contracted (quote 7008) |

**Why this matters:** a page that generates the complete products and only refuses the incomplete one would leave a quote half-contracted, with real contracts the dealer did not intend to make yet. Q-008 says nothing is created until every required field is filled.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `005` — VIN `2T1BURHE0NC551005`, client `client.stage.2551005@yopmail.com`, last name `Owner2551-005` |
| Products | Extended warranty, Esthetic protection, Roadside Protection (no contract) |
| Fields filled | Every required field of the warranty and Esthetic protection parts, and every vehicle / owner field, with the *Shared fill values* |
| Fields left empty | The fields of the Roadside Protection card that carry a required marker (record which) — judged by the *Submit guard* |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the vehicle, client, quote and financing with the *Shared build values* for `{NNN}` = `005` | The quote page opens with vehicle Toyota Corolla 2022 (VIN `2T1BURHE0NC551005`) and the financing shown; vehicle id and quote id are recorded |
| 2 | [Pre-Condition] Add the **Extended warranty**, **Esthetic protection** and **Roadside Protection** products with the *Shared build values — products* | The three rows show an amount and a "⋯" menu and no contract number |
| 3 | Click the header **"Generate Contract"**; on the check-out page apply the *Submit guard* (record every field of each card and its required marker), fill the *Fields filled* with the *Shared fill values*, leave the *Fields left empty* empty, and click the page's submit control **once**. Submit only if at least one field of the Roadside Protection card carries a required marker and is left empty, and every marked field of the other cards is filled; otherwise BLOCKED with the reason above. | The submit is refused: error messages are shown for the roadside fields left empty, as recorded by the guard (on submit, or on the step page AP-2567 redirects to). Record the messages and every other field flagged |
| 4 | [Verification] *Failed-submit rule (Q-008):* open `/quote/{id}/details?_locale=en` and check the Extended warranty, Esthetic protection and Roadside Protection rows; then open `/road-side-protection-contracts` and look for the VIN `2T1BURHE0NC551005` | All three rows still show their "⋯" menu and **no contract number** — in particular the complete Extended warranty and Esthetic protection have **no** contract — and the roadside list has no row for this VIN. Any contract created is a **FAIL**, logged with its id |

---

## Coverage Matrix

_Which test cases check which requirement. A requirement with no test case beside it is
one we currently have no way of proving works._

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| REQ-001 — header "Generate Contract" when a product has no contract (AC 1) | AP2551_001 | — | AP2551_002 (Q-003), AP2551_007 (file 2) | AP2551_001 |
| REQ-002 — button opens the check-out page (AC 2) | AP2551_003 | — | — | AP2551_003 |
| REQ-003 — error messages for empty required fields, no contract (AC 3, Q-008) | — | AP2551_004, AP2551_005 | AP2551_005 | — |
| REQ-004 — one submit generates every contract (AC 4) | AP2551_006 (file 2) | — | AP2551_007 (file 2) | — |
| REQ-005 — "Checkout" button not visible afterwards (AC 4) | AP2551_008 (file 2, BLOCKED — Q-002) | — | — | — |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2551_001 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_001-step4-HeaderGenerateContractEnabled_Nov23_pass.png` |
| AP2551_002 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_002-step3-NoProductNoGenerateContract_Nov23_pass.png` |
| AP2551_003 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_003-step4-CheckoutWizardProductsStep_Nov23_pass.png` |
| AP2551_004 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_004-step4-NoContractOnAnyRow_Nov23_pass.png` |
| AP2551_005 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_005-step4-NoContractOnAnyRow_Nov23_pass.png` |

---

## Revisions

| Date | TC ID | Change | Reason |
|---|---|---|---|
| 2026-11-19T05:41:44Z | Execution Context | Added the *Submit guard (Q-007, Q-008)* row (reviewer's wording, word for word) and a *Generation safety (Q-012)* row copied from file 2, worded for a submit that wrongly succeeds (never repeat a submit; log every id; AutoShield-production stop rule) | Gate B REWORK round 1 — by reviewer — R2 F-1, F-2, F-3 |
| 2026-11-19T05:41:44Z | AP2551_001 | Step 3 expected result: fixed header order removed → "The header shows 'Generate Contract' (record the order of the header buttons)" | R2 F-4 — AC block 1 only says the button is available |
| 2026-11-19T05:41:44Z | AP2551_004 | *Fields left empty* → every field the page marks required that is empty when the page opens, plus Last name only if it carries a required marker (record which); step 3 applies the *Submit guard* and its expected result names the fields recorded by the guard | R2 F-1 — the required list on the check-out page is unknown (Q-007 Accepted) |
| 2026-11-19T05:41:44Z | AP2551_005 | *Fields left empty* → the fields of the Roadside Protection card that carry a required marker (record which); step 3 adds the guard sentence (submit only if a marked roadside field is empty and every marked field of the other cards is filled, else BLOCKED); expected result "error messages are shown for the roadside fields left empty, as recorded by the guard" | R2 F-2 |
