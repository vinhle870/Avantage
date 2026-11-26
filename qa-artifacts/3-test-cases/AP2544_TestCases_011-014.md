# Test Cases — AP2544 (File 3 of 3)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2544 — Standardize the vehicule section when generating a contract (the "Vehicle information" card on the five products' Generate Contract pages)
**Source:** requirements/AP-2544-standardize-the-vehicule-section-when-generating.md · qa-artifacts/1-requirements-analysis/AP-2544_requirements-analysis.md (Gate A approved, R1 round 2) · qa-artifacts/2-test-plan/AP-2544_test-plan.md
**Date:** 2026-11-19 · **Revised:** 2026-11-19 (R2 round 1 rework, Gate B rule B2)
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2544_011 to AP2544_014 (4 test cases)
**Coverage:** Functional · Negative · Edge-case · UI · Regression (REQ-005, REQ-006)

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Filled in by the
designer from the sources the knowledge registry binds. Once this section is complete the
executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` |
| **Entry route** | `/vehicle/new/edit/PASSENGER?_locale=en` ("Add a vehicle") for each case's own vehicle → `/vehicle/{vehicleId}/details` → **Create quote** → `/quote/new/client?fromVehicleId={vehicleId}` → `/quote/{id}/details`. Never the bare `/quote` or `/quote/new/client` (a quote with no vehicle answers HTTP 500) | `navigation` → `domain` (vehicle-details.md, quote-creation.md) |
| **Pages under test** | Each product's Generate Contract page, opened from that product's row in the quote page's "Summary of products" card → **"⋯"** → **Generate Contract**. Addresses on Dev: Extended warranty `/quote/{id}/warranty/generate-contract` · Esthetic protection `/quote/{id}/permaplate-create-contract` · Gap Insurance `/quote/{id}/insurance/create-contract/gap` · Creditors insurance `/quote/{id}/insurance/create-contract` · Roadside Protection `/quote/{id}/road-side-protection-create-contract` | `domain` (quote-creation.md, Dev 2026-11-02 / 2026-11-03 / 2026-11-19) |
| **Not under test** | The quote page **header** "Generate Contract" → `/quote/{id}/checkout` (AP-2551 / AP-2559 / AP-2560 / AP-2567). Never use it to reach a product page. If an executor lands there, record what it shows; never judge it (Q-001, Q-002) | Requirements analysis Q-001 |
| **Row-action fallback rule** | If a product row's "⋯" menu has no "Generate Contract", record it with a screenshot, type that product's address from *Pages under test* (add `?_locale=en`) and continue the case. The case is **BLOCKED "Generate Contract address does not open the page"** only if the typed address also fails to open the product's page (for example it redirects elsewhere). An error page or HTTP 5xx on either route is a **FAIL** | Batch design rule 2026-11-19 |
| **Judging rules** | **Card name (Q-003, Open):** "Vehicle information" or "Vehicule information" passes and the spelling is recorded; any other heading — "Vehicle identification", "Vehicle", … — fails. **Owner card** = the card holding the owner's First name / Last name fields, whatever its heading (its heading belongs to AP-2545; on Esthetic it is known bug AP-2555). **Record-only / record-and-accept** steps (Q-004, Q-005, Q-006, Q-008, Q-009, Q-010, Q-011, Q-012) record what the build shows and fail **only** on an objective fault — an error page, an HTTP 5xx, a value lost, a value shown that differs from the one entered, a value nobody entered — or where AP-2544's acceptance-criteria text states a different result. A value merely different from one seen on an earlier day is never a failure. **Setup steps** are met by the saved state (the record exists with its values), never by flash wording; flash text is recorded, never judged | Requirements analysis; test plan §3.2 |
| **Edit-form fields (REQ-002)** | The inputs of `/vehicle/{vehicleId}/edit` without "Manufacturer warranty" — 16 fields: **VIN, Brand (Make), Model, Year, Vehicle Price, Kilometers, Condition, Fuel type, Transmission, Cylinders, Engine size, Engine size unit, Designation, Turbo engine, 4x4, All Wheel Drive**. A field counts as present when the card shows its value, even under another label (e.g. "Mileage" for Kilometers, "Purchase price" for Vehicle Price — the label is recorded). A missing field fails; an extra field (Delivery date, Diesel, Injection, …) is recorded (Q-006). "Manufacturer warranty", "Full coverage", "Powertrain coverage", their End date or Max mileage shown in the card fails | Requirements analysis REQ-002; `domain` (vehicle-details.md) |
| **Viewport** | 1280 × 800 | `navigation` |
| **Environment** | **Dev** (v2dev) — dealer portal URL from the `env` source's "Dev Environment" section (registry `execution_env`). Write "Environment: Dev" in the execution log header | `env` |
| **Login** | The shared dealer account (dealer 1380, "Test QA staging") named in the `env` source's Dev section; its password is read there at run time and never written into a log, a step or a screenshot name | `env` |
| **Test data** | No pre-existing record is used. Every vehicle, client, quote, financing, product and contract is built by its own case (values below). **Vehicle 915, vehicle 1370 and every vehicle, quote or contract of another ticket are never opened at a contract page** — REQ-005 saves a typed VIN onto the inventory vehicle | `test-data` |
| **Language** | EN. Add `?_locale=en` to the first dealer URL of each case; it switches the session to English | `domain` (quote-creation.md) |
| **Leaves behind** | Per case: one inventory vehicle (`2T1BURHE0NC544NNN`), one client (`client.stage.2544NNN@yopmail.com`), one quote and one product. AP2544_006, _007 (when it builds its own), _008, _009, _010, _012, _014 and possibly _011 (only if a refusal fails) and _013 also leave one contract each: warranty and Esthetic contracts with an invoice, GAP and creditor contracts at Chubb's test service, a roadside contract at AutoShield. Vehicle 006's VIN is changed to `2T1BURHE0NC544906` and vehicle 014's to `2T1BURHE0NC544914`; AP2544_007 and _014 each leave a second quote on their vehicle. No mail is sent. The `cleanup` source is missing — nothing is removed. Record every id in the execution log | `cleanup` (missing) |
| **AutoShield (AP-2543 Q-001)** | Roadside contracts call AutoShield. While AP-2543 Q-001 is open, record every AutoShield contract id created (Contract #N and App Number) in the execution log; if any page, message or contract detail shows that Dev is calling the AutoShield production server, stop execution at once, mark the remaining roadside cases BLOCKED "AP-2543 Q-001 — AutoShield production", and report every id created. Roadside cases: AP2544_005 (creates none), AP2544_011 (creates none unless a refusal fails), AP2544_012 and AP2544_014 (one contract each) | Batch ruling on AP-2543 Q-001 (`_batch-2026-11-19.md` 05:00Z; AP-2543 Gate log 05:04Z) |

**Numbering.** `NNN` is the case number (`001`–`014`). On a re-run of the same case add 100 to
`NNN` (`101`, `102`, …) for the VIN, the inbox and the last name, and use `2T1BURHE0NC5448NN`
instead of `2T1BURHE0NC5449NN` for a changed VIN, so no record of an earlier run is reused.

**Build V — the case's own inventory vehicle.** Open `/vehicle/new/edit/PASSENGER?_locale=en`
("Add a vehicle"): VIN `2T1BURHE0NC544NNN` (do not press the VIN lookup button), Brand "Toyota"
(wait about 1.5 s for the Model list), Model "Corolla", Year `2023`, Vehicle Price `18000`,
Kilometers `12000`, Condition left at its default (record it — "New" on 2026-11-02), Fuel type
"GASOLINE", Transmission "Automatic", Cylinders `4`, Engine size `1.8`, Engine size unit "Litre",
Designation "Particular", Turbo engine / 4x4 / All Wheel Drive unticked, manufacturer-warranty
fields empty → **Save**. Expected: `/vehicle/{vehicleId}/details` with heading
"Vehicle VIN:2T1BURHE0NC544NNN". Record the vehicle id. **Roadside cases (AP2544_005, _011,
_012, _014) use Year `2022` and Kilometers `15000`** — AutoShield offers its tiers for a 2022 Corolla on Dev.

**Build Q — client and quote on that vehicle.** On `/vehicle/{vehicleId}/details` click **Create
quote**: First name `Vehicule`, Last name `Card2544-NNN`, Email `client.stage.2544NNN@yopmail.com`,
Address `300 Rue Test`, City `Montréal`, Province `Québec`, Postal code `H2X 1Y4`, Home phone
`5145550544`, Work phone `5145550545`, tick "I confirm that I have provided a copy of FORM-L25, …"
(leave "Send a copy of the privacy policy…" unticked) → **Save**. Expected: `/quote/{id}/details`
with the vehicle attached; record the quote id. Then open `/quote/{id}/vehicle`, set Price `22000`,
keep the pre-filled Delivery date (record it) → **Save**. Expected: the quote page's vehicle row
shows CA$22,000.00. The quote price (`22000`) differs from the inventory price (`18000`) on purpose:
it shows which source the card reads (REQ-003, known bug AP-2556).

**Build F — financing (GAP and creditor only).** Open `/quote/{id}/financing`: Date of birth
`1985-06-15` (never empty — an empty one turns into today's date on Dev), Province `Québec`, Type
"Financing", Net amount financed `25000`, Residual `0`, Payment frequency "Monthly", Term months
`60`, Interest rate `6.99`, Financing company the first company listed (record its name) → **Save**.
Expected: the quote page shows the financing.

**Product builds — one per case.**

| Build | Product | Values | Expected saved state |
|---|---|---|---|
| **W** | Extended warranty | Quote page → red **+** on the "Extended warranty" row (a modal): the first program listed and its first term radio (record both), Sale price `1500` → **Save** | The Extended warranty row shows the program and a "⋯" menu |
| **E** | Esthetic protection | Open `/quote/{id}/permaplate` as a page: the first term radio (record it), tick the first enabled option by clicking its label (record it) → **Save** | The Esthetic protection row shows the term and a "⋯" menu |
| **G** | Gap Insurance | Build F, then open `/quote/{id}/gap-insurance` as a page: Rate table "TGGAP", Language "English", Tax exempt "No", Gap Term `60` → **Get Quote** | The Gap Insurance row shows a premium and a "⋯" menu |
| **C** | Creditors insurance | Build F, then open `/quote/{id}/insurance` as a page: Language "English", Tax exempt "No", Form "Monthly Premium PM30", Life "Decreasing", term `60`, For "Borrower" → **Get Quote** | The Creditors insurance row shows a monthly premium and a "⋯" menu |
| **R** | Roadside Protection | Quote page → red **+** on the "Roadside Protection" row (a modal): Make "Toyota" (pick it on the hidden native select `quote_auto_shield_make_model[vehicleMake]` if the widget does not open), Model "Corolla", keep VIN and Year → **Continue**; choose the first tier listed (record it), Policy Sale price `250` → **Save** | The Roadside Protection row shows a "⋯" menu |

**Values needed to submit each page** (test data, not under test): Extended warranty — "Financing
company" in Product Summary: "Avantage Plus Testing" if listed, else the first company (record it);
keep the pre-filled Start Date (an empty Start Date answers HTTP 500 on Dev). Esthetic protection —
"Financing company": "AutoCapital Canada" if listed, else the first company. GAP and creditor —
nothing extra. Roadside — Stock number `STK2544NNN`, Home phone typed as `514-555-0544` if it is not
already dashed, In service date `2022-06-01` (the same year as the vehicle). The roadside submit takes
20–30 s — wait up to 60 s for the quote page.

**Known defects.** On the pages under test: **AP-2556** (High — the Esthetic page shows the
inventory price instead of the quote's), **AP-2555** (Esthetic owner heading), **AP-2563** (no
warranty contract preview), **AP-2512** (Esthetic PDF HTTP 500), **AP-2539** (Chubb GAP / creditor
PDF HTTP 500). No case opens a PDF or judges a preview. A fault at the step under test that matches
one of these is still a FAIL; Gate C links it instead of filing a new bug. A setup step stopped by a
filed bug is BLOCKED naming it. A login failure, timeout or HTTP 5xx before the step under test is
BLOCKED (environment), after one retry. Missing pre-existing data is never expected here — every
case builds its own; a product Dev does not offer for the new vehicle (no warranty program, no
Esthetic term, no roadside tier) is **BLOCKED "test data not on Dev: <product> for Toyota Corolla
<year>"**, never FAIL.

**Order.** AP2544_007 reuses the vehicle AP2544_006 leaves (or builds its own), so run 006 before
007. AP2544_013 reads AP2544_001's vehicle (or builds its own), and AP2544_007 and _014 compare
their In service date with the starting value AP2544_001 step 4 records, so run 001 before 007, 013
and 014. Every other case runs alone.

**Known blockers** — None. No question is Blocking; Q-003 and Q-009 (Open, Judgement) are handled
by the judging rules above and by the record-only In service date parts of AP2544_007 and AP2544_014; Q-007 (Info) changes no result.

> **Write-back owed after s4:** the five Generate Contract pages' vehicle card as Dev shows it
> (heading, column, collapse, fields, In service date position and its starting value), what a saved
> In service date does on a new quote, and where a saved Roadside Purchase date shows — to the
> `domain` source (`quote-creation.md`) as a dated Dev entry; the vehicles, quotes and contracts
> created — to `test-data`.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2544_011 | The roadside contract page refuses a blank In service date and a blank VIN and creates no contract | Negative | High | PASS |
| AP2544_012 | On the roadside page the Purchase and Delivery dates sit in Product Summary and are saved on the quote's vehicle | Functional · UI · Regression | High | FAIL |
| AP2544_013 | Typing a VIN that another inventory vehicle already holds is handled without an error and leaves that vehicle unchanged | Negative · Edge-case | Low | PASS |
| AP2544_014 | A roadside contract generated with a changed VIN saves the new VIN, and its In service date, on the inventory vehicle | Functional · Regression | High | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2544_011 — The roadside contract page refuses a blank In service date and a blank VIN and creates no contract

| Field | Value |
|---|---|
| **TC ID** | AP2544_011 |
| **Title** | The roadside contract page refuses a blank In service date and a blank VIN and creates no contract |
| **Requirement** | AP2544 — REQ-006 (exception "The roadside protection **requires** the VIN and the “In service date” when generating the contract"); REQ-005 (AC 5 "VIN (required)"); Q-012 Answered — location "the error message will be shown in the vehicle card" (AP-2559 AC), wording recorded; Q-013 Answered (the date input belongs in the vehicle card) |
| **Route** | `/quote/{id}/road-side-protection-create-contract` |
| **Type** | Negative |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev — qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2544_2026-11-23.md |
| **Result** | PASS — Blank In service date and blank VIN refused; no contract |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Steps 3–4: a contract created despite the blank field fails the step and its id (Contract #N, App Number) is recorded | R2 round 1 F-2 — AP-2543 Q-001 AutoShield rule | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |
| 2026-11-19 | Execution Context: AutoShield (AP-2543 Q-001) rule added; Leaves behind, Order and coverage updated for AP2544_014 | R2 round 1 F-2; Gate B rule B2 | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |

**Why this matters:** AutoShield needs both values. If the page let a roadside contract through
without them, the dealer would sell coverage that AutoShield may refuse or misdate. Each refusal must
leave the dealer's other entries in place and create nothing at AutoShield.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V, Roadside) | VIN `2T1BURHE0NC544011`, Toyota Corolla **2022**, **15000** km, inventory price `18000` |
| Client and quote (Build Q) | Last name `Card2544-011`, email `client.stage.2544011@yopmail.com`, quote price `22000` |
| Product | Build R — Roadside: Toyota / Corolla, first tier, Policy Sale price `250` |
| Values needed to submit | Stock number `STK2544011`, Home phone `514-555-0544` (dashed) |
| In service date (second submit) | `2022-06-01` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in and add this case's own vehicle (Build V with Year `2022`, Kilometers `15000`: VIN `2T1BURHE0NC544011`, Toyota, Corolla, Vehicle Price `18000`, Cylinders `4`, Engine size `1.8`) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC544011". Record the vehicle id |
| 2 | [Pre-Condition] Build Q (`Card2544-011`, `client.stage.2544011@yopmail.com`, price `22000`) and Build R, then open the Roadside Protection row's "⋯" → **"Generate Contract"** (row-action fallback rule: `/quote/{id}/road-side-protection-create-contract?_locale=en`) | The roadside Generate Contract page opens with HTTP 200. Record the quote id |
| 3 | Type Stock number `STK2544011`, make sure Home phone reads `514-555-0544`, keep the VIN, leave **In service date empty**, click **"Generate Contract"** | No contract is created: the page comes back with a message next to the **In service date** (wording recorded). When the In service date input is in the vehicle card, the message must be in the vehicle card; when the input is elsewhere, its place is recorded (the REQ-004 failure is counted in AP2544_005). Stock number, Home phone and the owner values are kept. An error page or HTTP 5xx fails. If a contract is created despite the blank date, the step fails; record its id (Contract #N and App Number) in the execution log (AutoShield rule, Execution Context) |
| 4 | Type `2022-06-01` into **In service date**, **clear the VIN**, click **"Generate Contract"** | No contract is created: the page comes back with a message next to the **VIN inside the vehicle card** (wording recorded); the In service date `2022-06-01` and the Stock number are kept. An error page or HTTP 5xx fails. If a contract is created despite the blank VIN, the step fails; record its id (Contract #N and App Number) in the execution log (AutoShield rule, Execution Context) |
| 5 | [Verification] Without submitting again, open `/quote/{id}/details` and `/road-side-protection-contracts` (screenshots) | The Roadside Protection row still shows its "⋯" menu and no "Contract #"; the dealer roadside contract list has no row for VIN `2T1BURHE0NC544011` |

---

### AP2544_012 — On the roadside page the Purchase and Delivery dates sit in Product Summary and are saved on the quote's vehicle

| Field | Value |
|---|---|
| **TC ID** | AP2544_012 |
| **Title** | On the roadside page the Purchase and Delivery dates sit in Product Summary and are saved on the quote's vehicle |
| **Requirement** | AP2544 — REQ-006 (exception "The `Purchase date` and `Delivery date` inputs are move to the “Product Summary”. When the contract is generated, save the `Purchase date` and `Delivery date` in `quote_vehicle`" and "requires the VIN and the “In service date”"); REQ-005 (AC 5 "it generates the contract as usual"); Q-011 Accepted (pre-fill and where the saved Purchase date shows — recorded) |
| **Route** | `/quote/{id}/road-side-protection-create-contract` → `/quote/{id}/details` → `/quote/{id}/auto-shield-contract/{contractId}` |
| **Type** | Functional · UI · Regression |
| **Priority** | High |
| **Status** | FAIL |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev — qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2544_2026-11-23.md |
| **Result** | FAIL — Delivery date typed 2026-11-10 saved as 2026-11-09 (REQ-006) |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 4: record the contract id and App Number | R2 round 1 F-2 — AP-2543 Q-001 AutoShield rule | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |
| 2026-11-19 | Step 5: FAIL limited to a field labelled "Purchase date" in the contract's vehicle sub-fields or the quote's vehicle data; other purchase-related dates recorded only | R2 round 1 F-4 | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |
| 2026-11-19 | Execution Context: AutoShield (AP-2543 Q-001) rule added; Leaves behind, Order and coverage updated for AP2544_014 | R2 round 1 F-2; Gate B rule B2 | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |

**Why this matters:** The Roadside exception moves two dates out of the vehicle card and stores them
on the quote's own vehicle record, not on the inventory vehicle. If the dates typed at check-out were
dropped, the quote would keep a delivery date that differs from the one AutoShield received.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V, Roadside) | VIN `2T1BURHE0NC544012`, Toyota Corolla **2022**, **15000** km, inventory price `18000` |
| Client and quote (Build Q) | Last name `Card2544-012`, email `client.stage.2544012@yopmail.com`, quote price `22000` |
| Product | Build R — Roadside: Toyota / Corolla, first tier, Policy Sale price `250` |
| Delivery date typed | `2026-11-10` |
| Purchase date typed | `2026-11-05` |
| Other submit values | Stock number `STK2544012`, Home phone `514-555-0544`, In service date `2022-06-01`, VIN unchanged |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in and add this case's own vehicle (Build V with Year `2022`, Kilometers `15000`: VIN `2T1BURHE0NC544012`, Toyota, Corolla, Vehicle Price `18000`, Cylinders `4`, Engine size `1.8`) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC544012". Record the vehicle id |
| 2 | [Pre-Condition] Build Q (`Card2544-012`, `client.stage.2544012@yopmail.com`, price `22000`; record the pre-filled delivery date) and Build R, then open the Roadside Protection row's "⋯" → **"Generate Contract"** (row-action fallback rule) | The roadside Generate Contract page opens with HTTP 200. Record the quote id |
| 3 | Look for the **Purchase date** and **Delivery date** inputs; type `2026-11-10` into **Delivery date** and `2026-11-05` into **Purchase date** | Both are **inputs in the "Product Summary" card** (a heading such as "Program Summary" is recorded, not judged) and **not** in the vehicle card — either input in the vehicle card or missing fails REQ-006. Both accept the typed dates. Their pre-filled values are recorded (Q-011) |
| 4 | Type Stock number `STK2544012`, make sure Home phone reads `514-555-0544`, type `2022-06-01` into **In service date**, keep the VIN, click **"Generate Contract"** and wait up to 60 s | The page lands on `/quote/{id}/details`; the Roadside Protection row shows "Contract #N" and no "⋯" menu (flash recorded). No error page. Record the contract id (Contract #N) and its App Number in the execution log (AutoShield rule, Execution Context; the App Number may be read on the contract page in step 5) |
| 5 | [Verification] On the quote page read the vehicle row's delivery date; open the row's "Contract #N" link (`/quote/{id}/auto-shield-contract/{contractId}`) and look for the purchase and delivery dates (screenshots) | The quote page's vehicle row shows the delivery date **2026-11-10** (in its own date format) — the date recorded in step 2 still shown fails REQ-006. Where the Purchase date `2026-11-05` can be seen afterwards is recorded (Q-011); only a field labelled "Purchase date" in the contract's vehicle sub-fields or in the quote's vehicle data showing a value other than `2026-11-05` fails REQ-006 (a value nobody entered); any other purchase-related date (for example the contract's own sale date) is recorded only |

---

### AP2544_013 — Typing a VIN that another inventory vehicle already holds is handled without an error and leaves that vehicle unchanged

| Field | Value |
|---|---|
| **TC ID** | AP2544_013 |
| **Title** | Typing a VIN that another inventory vehicle already holds is handled without an error and leaves that vehicle unchanged |
| **Requirement** | AP2544 — REQ-005 (AC 5 "saves the vin … in `vehicle`"); Q-010 Accepted (record-and-accept — whether the contract is refused or generated is recorded) |
| **Route** | `/quote/{id}/permaplate-create-contract` → `/vehicle/{vehicleId}/details` |
| **Type** | Negative · Edge-case |
| **Priority** | Low |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev — qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2544_2026-11-23.md |
| **Result** | PASS — Generated with VIN-B; other vehicle unchanged (Q-010 recorded) |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Execution Context: AutoShield (AP-2543 Q-001) rule added; Leaves behind, Order and coverage updated for AP2544_014 | R2 round 1 F-2; Gate B rule B2 | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |

**Why this matters:** Saving the check-out VIN onto the inventory vehicle opens a new way for two
vehicles to end up with the same VIN, or for the other vehicle to be overwritten. No Story says which
outcome is wanted (Q-010), so this case records it — but an error page, or a change to the **other**
vehicle that nobody made, is a fault whatever the intended rule.

**Test Data:**

| Variable | Value |
|---|---|
| Other vehicle (VIN-B) | AP2544_001's vehicle, VIN `2T1BURHE0NC544001`, if it exists on Dev; otherwise built here: Build V with VIN `2T1BURHE0NC544713`, Year `2023`, `18000`, `12000` km |
| This case's vehicle (Build V) | VIN `2T1BURHE0NC544013`, Toyota Corolla 2023, 12000 km, inventory price `18000` |
| Client and quote (Build Q) | Last name `Card2544-013`, email `client.stage.2544013@yopmail.com`, quote price `22000` |
| Product | Build E — Esthetic protection; Financing company "AutoCapital Canada" if listed, else the first |
| In service date | `2023-06-01` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in. Open AP2544_001's vehicle (`/vehicle/{vehicleId}/details`, heading "Vehicle VIN:2T1BURHE0NC544001"); if it does not exist, add it here (Build V with VIN `2T1BURHE0NC544713`, Toyota, Corolla, `2023`, `18000`, `12000` km, `4`, `1.8`) → **Save**. Screenshot its details page | The other vehicle's details page is open. Record its id, VIN (VIN-B), make/model/year and mileage |
| 2 | [Pre-Condition] Add this case's own vehicle (Build V: VIN `2T1BURHE0NC544013`, Toyota, Corolla, Year `2023`, Vehicle Price `18000`, Kilometers `12000`, Cylinders `4`, Engine size `1.8`) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC544013". Record the vehicle id |
| 3 | [Pre-Condition] Build Q (`Card2544-013`, `client.stage.2544013@yopmail.com`, price `22000`) and Build E, then open the Esthetic protection row's "⋯" → **"Generate Contract"** (row-action fallback rule) | The Esthetic protection Generate Contract page opens with HTTP 200 with VIN `2T1BURHE0NC544013`. Record the quote id |
| 4 | Replace **VIN** with VIN-B, type `2023-06-01` into **In service date**, choose the Financing company, click **"Generate Contract"** | **Record-and-accept (Q-010):** record whether the page refuses (message and its place recorded) or the contract is generated (flash recorded). Either outcome is accepted. An error page or HTTP 5xx fails |
| 5 | [Verification] Open both vehicles' details pages and this quote's page (screenshots) | The **other** vehicle (step 1) still shows VIN-B and the make/model/year and mileage recorded in step 1 — any change to it fails REQ-005 (a value nobody entered on it). This case's vehicle still exists; its heading (VIN-B if the contract was generated, `2T1BURHE0NC544013` if refused) is recorded. The quote page's Esthetic protection row matches step 4 (contract number, or still "⋯") |

---

### AP2544_014 — A roadside contract generated with a changed VIN saves the new VIN, and its In service date, on the inventory vehicle

| Field | Value |
|---|---|
| **TC ID** | AP2544_014 |
| **Title** | A roadside contract generated with a changed VIN saves the new VIN, and its In service date, on the inventory vehicle |
| **Requirement** | AP2544 — REQ-005 (AC 5 "GIVEN a dealer provide the VIN (required) and In service date (optional) WHEN the dealer clicks on “Generate contract” THEN it generates the contract as usual and saves the vin and service date in `vehicle`"); REQ-006 (exception "The roadside protection **requires** the VIN and the “In service date” when generating the contract"); Q-009 Open (Judgement — the In service date part is record-only); Q-008 Accepted; Q-013 Answered |
| **Route** | `/quote/{id}/road-side-protection-create-contract` → `/quote/{id}/details` → `/vehicle/{vehicleId}/details` → Create quote → `/quote/{id2}/warranty/generate-contract` |
| **Type** | Functional · Regression |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev — qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2544_2026-11-23.md |
| **Result** | PASS — Vehicle 1413 VIN saved as 2T1BURHE0NC544914; Contract #2828 |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Case added from review proposal Pass 2 #1 (High) | Gate B rule B2 — R2 round 1; follows F-1 (record-only In service date) and F-2 (AutoShield rule) | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |

**Why this matters:** The roadside page has its own form, sends the contract to AutoShield and is the
one page where the In service date is required. AP2544_006 proves the VIN save on the warranty page
only. If a dealer corrects the VIN on the roadside page and AutoShield gets the new VIN while the
inventory vehicle keeps the old one, every later contract for that car — of any product — starts with
the wrong VIN. The saved In service date can only be seen through a **new** quote on the same vehicle
(Q-009), so that part is record-only.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V, Roadside) | VIN `2T1BURHE0NC544014`, Toyota Corolla **2022**, **15000** km, inventory price `18000` |
| Client and quote (Build Q) | Last name `Card2544-014`, email `client.stage.2544014@yopmail.com`, quote price `22000` |
| Product | Build R — Roadside: Toyota / Corolla, first tier, Policy Sale price `250` |
| New VIN typed on the page | `2T1BURHE0NC544914` (held by no vehicle before the run) |
| In service date | `2022-06-01` |
| Other submit values | Stock number `STK2544014`, Home phone `514-555-0544` (dashed) |
| Second quote on the same vehicle | Last name `Card2544-014b`, email `client.stage.2544914@yopmail.com`, quote price `22000`, Build W (Extended warranty) — nothing submitted on it |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in and add this case's own vehicle (Build V with Year `2022`, Kilometers `15000`: VIN `2T1BURHE0NC544014`, Toyota, Corolla, Vehicle Price `18000`, Cylinders `4`, Engine size `1.8`) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC544014". Record the vehicle id |
| 2 | [Pre-Condition] Build Q (`Card2544-014`, `client.stage.2544014@yopmail.com`, price `22000`) and Build R, then open the Roadside Protection row's "⋯" → **"Generate Contract"** (row-action fallback rule: `/quote/{id}/road-side-protection-create-contract?_locale=en`) | The roadside Generate Contract page opens with HTTP 200 and the vehicle card shows VIN `2T1BURHE0NC544014`. Record the quote id |
| 3 | In the vehicle card replace **VIN** with `2T1BURHE0NC544914`; type `2022-06-01` into **In service date** (wherever the page has it — its place is judged in AP2544_005, here it is recorded); type Stock number `STK2544014`, make sure Home phone reads `514-555-0544`; click **"Generate Contract"** and wait up to 60 s | The page lands on `/quote/{id}/details`; the Roadside Protection row shows "Contract #N" and no "⋯" menu (flash recorded). No error page, no message under the VIN or the date. Record the contract id (Contract #N) and its App Number in the execution log (AutoShield rule, Execution Context; the App Number may be read on `/quote/{id}/auto-shield-contract/{contractId}`) |
| 4 | [Verification] Open `/vehicle/{vehicleId}/details` for the vehicle recorded in step 1, then its **Quotes** tab (screenshot of the heading and the tab) | The heading reads **"Vehicle VIN:2T1BURHE0NC544914"** — the old VIN `2T1BURHE0NC544014` still shown fails REQ-005. The Quotes tab lists this case's quote (the vehicle was updated, not replaced by a new one) |
| 5 | [Verification] On that vehicle's details page click **Create quote** and build a second quote (Build Q values with `Card2544-014b`, `client.stage.2544914@yopmail.com`, price `22000`; record its pre-filled delivery date) and Build W; open its Extended warranty row's "⋯" → **"Generate Contract"** (row-action fallback rule), expand the vehicle card if collapsed and read **VIN** and **In service date** without submitting (screenshot of the expanded card) | **VIN** shows `2T1BURHE0NC544914` — the original VIN fails REQ-005. **In service date (record-only, Q-009):** `2022-06-01` proves the date was saved on the vehicle. An **empty** field, or a date equal to the starting value AP2544_001 step 4 recorded for a fresh warranty page, or equal to this second quote's delivery date or today's date, is recorded as "In service date not observable on a new quote (Q-009)" and is not a failure. Only a date matching none of these fails REQ-005 (a value nobody entered). No warranty program for a 2022 Corolla on Dev → this step is BLOCKED "test data not on Dev: Extended warranty for Toyota Corolla 2022" |

---

## Coverage Matrix

_Which test cases check which requirement. A requirement with no test case beside it is
one we currently have no way of proving works._

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| REQ-001 — AC 1: "Vehicle information" card above "Owner information", all five products | AP2544_001, _002, _003, _004, _005 | — | — | AP2544_001 – _005 |
| REQ-002 — AC 2: edit-form inputs, no "Manufacturer warranty", read-only except VIN | AP2544_001 – _005 | AP2544_001 – _005 (step 4: typing into read-only values, picking another drop-down option) | — | — |
| REQ-003 — AC 3: pre-filled with the quote's vehicle information (quote price ≠ inventory price) | AP2544_001 – _005 | — | AP2544_001 – _005 (price source), AP2544_007 | AP2544_007 |
| REQ-004 — AC 4: In service date input in the vehicle card (Roadside included, Q-013) | AP2544_001 – _005 | — | AP2544_009 (starting value) | — |
| REQ-005 — AC 5: VIN required, date optional, contract as usual, VIN and date saved on `vehicle` | AP2544_006, _007, _008, _010, _014 | AP2544_008 (blank VIN), AP2544_013 (VIN of another vehicle) | AP2544_009 (blank date), AP2544_013 | AP2544_006, _008, _009, _010, _012, _014 |
| REQ-006 — Roadside: VIN and In service date required; Purchase/Delivery date inputs in Product Summary, saved in `quote_vehicle` | AP2544_012, _014 | AP2544_011 | — | AP2544_012, _014 |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2544_011 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_011-step5-QuoteRoadsideNoContract_Nov23_pass.png` |
| AP2544_012 | ❌ FAIL | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_012-step5-QuoteDeliveryDateNov9NotNov10_Nov23_fail.png` |
| AP2544_013 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_013-step5-OtherVehicleUnchanged_Nov23_pass.png` |
| AP2544_014 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_014-step4-VehicleHeadingNewVin_Nov23_pass.png` |
