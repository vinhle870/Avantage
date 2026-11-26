# Test Cases — AP2544 (File 1 of 3)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2544 — Standardize the vehicule section when generating a contract (the "Vehicle information" card on the five products' Generate Contract pages)
**Source:** requirements/AP-2544-standardize-the-vehicule-section-when-generating.md · qa-artifacts/1-requirements-analysis/AP-2544_requirements-analysis.md (Gate A approved, R1 round 2) · qa-artifacts/2-test-plan/AP-2544_test-plan.md
**Date:** 2026-11-19 · **Revised:** 2026-11-19 (R2 round 1 rework, Gate B rule B2)
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2544_001 to AP2544_005 (5 test cases)
**Coverage:** Functional · UI · Negative · Regression (REQ-001 – REQ-004 on all five products)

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
| AP2544_001 | Extended warranty contract page: quote-filled Vehicle information card above the owner, only VIN and date editable | Functional · UI · Negative | High | FAIL |
| AP2544_002 | Esthetic protection contract page: quote-filled Vehicle information card above the owner, only VIN and date editable | Functional · UI · Negative | High | FAIL |
| AP2544_003 | GAP insurance contract page: quote-filled Vehicle information card above the owner, only VIN and date editable | Functional · UI · Negative | High | FAIL |
| AP2544_004 | Creditor insurance contract page: quote-filled Vehicle information card above the owner, only VIN and date editable | Functional · UI · Negative | High | FAIL |
| AP2544_005 | Roadside protection contract page: quote-filled Vehicle information card above the owner, only VIN and date editable | Functional · UI · Negative | High | FAIL |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2544_001 — Extended warranty contract page: quote-filled Vehicle information card above the owner, only VIN and date editable

| Field | Value |
|---|---|
| **TC ID** | AP2544_001 |
| **Title** | Extended warranty contract page: quote-filled Vehicle information card above the owner, only VIN and date editable |
| **Requirement** | AP2544 — REQ-001 (AC 1 "the “Vehicle information” card is shown above the “Owner information”"; description "The change affects all quote products"), REQ-002 (AC 2 "All inputs are read-only except for the VIN input. Display the input from the form in `/vehicle/{vehicleId}/edit` (do not include “Manufacturer warranty” section)"), REQ-003 (AC 3 "the form is prefilled with the quote’s vehicle information"), REQ-004 (AC 4 "an date input is available in the Vehicle information card"); Q-003 Open (either spelling passes); Q-004, Q-005, Q-006, Q-008 Accepted (recorded) |
| **Route** | `/quote/{id}/details` → Extended warranty "⋯" → "Generate Contract" → `/quote/{id}/warranty/generate-contract` |
| **Type** | Functional · UI · Negative |
| **Priority** | High |
| **Status** | FAIL |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev — qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2544_2026-11-23.md |
| **Result** | FAIL — Heading "Vehicle identification"; no In service date input (REQ-001, REQ-004) |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 4: drop-downs are opened **and a different option is picked**; expected result judges the value shown after each attempt against the build value | R2 round 1 F-3 — opening a drop-down without picking could not detect an editable select | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |
| 2026-11-19 | Execution Context: AutoShield (AP-2543 Q-001) rule added; Leaves behind, Order and coverage updated for AP2544_014 | R2 round 1 F-2; Gate B rule B2 | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |

**Why this matters:** The warranty page was the first to be redesigned (AP-2503, 2026-11-15) and Dev then showed a card headed "Vehicle identification". This case proves the heading, the order and the locked values the Story asks for on the product that carries the largest contract. Nothing is submitted, so the page is judged as the dealer first sees it.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC544001`, Toyota Corolla 2023, 12000 km, inventory price `18000`, Cylinders `4`, Engine size `1.8` Litre, GASOLINE, Automatic, Particular, no Turbo / 4x4 / AWD |
| Client and quote (Build Q) | Last name `Card2544-001`, email `client.stage.2544001@yopmail.com`, quote price `22000` |
| Product | Build W — Extended warranty |
| Date typed to test the In service date input | `2023-06-01` (cleared again; nothing is submitted) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dev dealer portal and add this case's own vehicle (Build V: VIN `2T1BURHE0NC544001`, Toyota, Corolla, Year `2023`, Vehicle Price `18000`, Kilometers `12000`, Cylinders `4`, Engine size `1.8`, other values as in Build V) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC544001". Record the vehicle id and the Condition value saved |
| 2 | [Pre-Condition] On that vehicle build the client and quote (Build Q: `Card2544-001`, `client.stage.2544001@yopmail.com`, then quote price `22000`) and the Extended warranty product (Build W) | The quote page shows the vehicle row at CA$22,000.00 and the Extended warranty row with a "⋯" menu. Record the quote id |
| 3 | On the quote page open the Extended warranty row's **"⋯"** menu and click **"Generate Contract"** (row-action fallback rule if it is missing: type `/quote/{id}/warranty/generate-contract?_locale=en`) | The Extended warranty Generate Contract page opens at `/quote/{id}/warranty/generate-contract` with HTTP 200 (heading recorded — "Extended Warranty Contract" on earlier Dev runs). No error page |
| 4 | Expand the vehicle card's details toggle if it opened collapsed (record its label and that it was collapsed — Q-004). Try to change every vehicle value in the card: type `9` into each text value, open each drop-down and pick a different option, click each tick-box. Then type `X` at the end of **VIN** and delete it again; type `2023-06-01` into **In service date** and clear it again | After each attempt the value shown equals the build value (drop-downs cannot be opened or a different option cannot be selected); only the VIN and the In service date accept a change. A drop-down that takes a different option, a tick-box that changes state or a text value that takes the `9` fails REQ-002 (whether each value is drawn as a disabled box or plain text is recorded — Q-005). The VIN is back to `2T1BURHE0NC544001`. The In service date takes the date; its starting value, format and any hint are recorded (Q-008) |
| 5 | [Verification] With the page at its top, check the vehicle card and the owner card (screenshot of both, and of the expanded card) | (1) A card headed "Vehicle information" or "Vehicule information" (spelling recorded, Q-003) is **above** the owner card in the same column — any other heading, or the card in another column or below the owner card, fails REQ-001. (2) It shows all 16 edit-form fields (Execution Context) and no "Manufacturer warranty" part (extra fields recorded, Q-006). (3) Values equal the build: VIN `2T1BURHE0NC544001`, Toyota, Corolla, 2023, 12000 km, price **22,000** (the quote's — 18,000 fails REQ-003), Condition as recorded at Build V, GASOLINE, Automatic, 4, 1.8, Litre, Particular, Turbo / 4x4 / AWD not set. (4) An **In service date** date input is inside the Vehicle information card (REQ-004) |

---

### AP2544_002 — Esthetic protection contract page: quote-filled Vehicle information card above the owner, only VIN and date editable

| Field | Value |
|---|---|
| **TC ID** | AP2544_002 |
| **Title** | Esthetic protection contract page: quote-filled Vehicle information card above the owner, only VIN and date editable |
| **Requirement** | AP2544 — REQ-001 (AC 1 "the “Vehicle information” card is shown above the “Owner information”"; description "The change affects all quote products"), REQ-002 (AC 2 "All inputs are read-only except for the VIN input. Display the input from the form in `/vehicle/{vehicleId}/edit` (do not include “Manufacturer warranty” section)"), REQ-003 (AC 3 "the form is prefilled with the quote’s vehicle information"), REQ-004 (AC 4 "an date input is available in the Vehicle information card"); Q-003 Open (either spelling passes); Q-004, Q-005, Q-006, Q-008 Accepted (recorded) |
| **Route** | `/quote/{id}/details` → Esthetic protection "⋯" → "Generate Contract" → `/quote/{id}/permaplate-create-contract` |
| **Type** | Functional · UI · Negative |
| **Priority** | High |
| **Status** | FAIL |
| **Blocked by** | — (step 5 heading check only: Q-015) |
| **Executed on** | 2026-11-23, Dev — qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2544_2026-11-23.md |
| **Result** | FAIL — No In service date input (REQ-004); heading check BLOCKED by Q-015 (AP-2506 AC 2 vs AP-2544 AC 1, R3 round 1 F-1) |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 4: drop-downs are opened **and a different option is picked**; expected result judges the value shown after each attempt against the build value | R2 round 1 F-3 — opening a drop-down without picking could not detect an editable select | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |
| 2026-11-19 | Execution Context: AutoShield (AP-2543 Q-001) rule added; Leaves behind, Order and coverage updated for AP2544_014 | R2 round 1 F-2; Gate B rule B2 | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |

**Why this matters:** Dev's Esthetic page showed the inventory price instead of the quote's (known bug AP-2556, High). The quote here is built at CA$22,000 against an inventory price of CA$18,000, so a wrong source is visible at once; a mismatch is a FAIL that Gate C links to AP-2556. Nothing is submitted, so the page is judged as the dealer first sees it.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC544002`, Toyota Corolla 2023, 12000 km, inventory price `18000`, Cylinders `4`, Engine size `1.8` Litre, GASOLINE, Automatic, Particular, no Turbo / 4x4 / AWD |
| Client and quote (Build Q) | Last name `Card2544-002`, email `client.stage.2544002@yopmail.com`, quote price `22000` |
| Product | Build E — Esthetic protection |
| Date typed to test the In service date input | `2023-06-01` (cleared again; nothing is submitted) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dev dealer portal and add this case's own vehicle (Build V: VIN `2T1BURHE0NC544002`, Toyota, Corolla, Year `2023`, Vehicle Price `18000`, Kilometers `12000`, Cylinders `4`, Engine size `1.8`, other values as in Build V) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC544002". Record the vehicle id and the Condition value saved |
| 2 | [Pre-Condition] On that vehicle build the client and quote (Build Q: `Card2544-002`, `client.stage.2544002@yopmail.com`, then quote price `22000`) and the Esthetic protection product (Build E) | The quote page shows the vehicle row at CA$22,000.00 and the Esthetic protection row with a "⋯" menu. Record the quote id |
| 3 | On the quote page open the Esthetic protection row's **"⋯"** menu and click **"Generate Contract"** (row-action fallback rule if it is missing: type `/quote/{id}/permaplate-create-contract?_locale=en`) | The Esthetic protection Generate Contract page opens at `/quote/{id}/permaplate-create-contract` with HTTP 200 (heading recorded — "Esthetic protection Contract" on earlier Dev runs). No error page |
| 4 | Expand the vehicle card's details toggle if it opened collapsed (record its label and that it was collapsed — Q-004). Try to change every vehicle value in the card: type `9` into each text value, open each drop-down and pick a different option, click each tick-box. Then type `X` at the end of **VIN** and delete it again; type `2023-06-01` into **In service date** and clear it again | After each attempt the value shown equals the build value (drop-downs cannot be opened or a different option cannot be selected); only the VIN and the In service date accept a change. A drop-down that takes a different option, a tick-box that changes state or a text value that takes the `9` fails REQ-002 (whether each value is drawn as a disabled box or plain text is recorded — Q-005). The VIN is back to `2T1BURHE0NC544002`. The In service date takes the date; its starting value, format and any hint are recorded (Q-008) |
| 5 | [Verification] With the page at its top, check the vehicle card and the owner card (screenshot of both, and of the expanded card) | (1) A card headed "Vehicle information" or "Vehicule information" (spelling recorded, Q-003) is **above** the owner card in the same column — any other heading, or the card in another column or below the owner card, fails REQ-001. (2) It shows all 16 edit-form fields (Execution Context) and no "Manufacturer warranty" part (extra fields recorded, Q-006). (3) Values equal the build: VIN `2T1BURHE0NC544002`, Toyota, Corolla, 2023, 12000 km, price **22,000** (the quote's — 18,000 fails REQ-003, linked to AP-2556), Condition as recorded at Build V, GASOLINE, Automatic, 4, 1.8, Litre, Particular, Turbo / 4x4 / AWD not set. (4) An **In service date** date input is inside the Vehicle information card (REQ-004) |

---

### AP2544_003 — GAP insurance contract page: quote-filled Vehicle information card above the owner, only VIN and date editable

| Field | Value |
|---|---|
| **TC ID** | AP2544_003 |
| **Title** | GAP insurance contract page: quote-filled Vehicle information card above the owner, only VIN and date editable |
| **Requirement** | AP2544 — REQ-001 (AC 1 "the “Vehicle information” card is shown above the “Owner information”"; description "The change affects all quote products"), REQ-002 (AC 2 "All inputs are read-only except for the VIN input. Display the input from the form in `/vehicle/{vehicleId}/edit` (do not include “Manufacturer warranty” section)"), REQ-003 (AC 3 "the form is prefilled with the quote’s vehicle information"), REQ-004 (AC 4 "an date input is available in the Vehicle information card"); Q-003 Open (either spelling passes); Q-004, Q-005, Q-006, Q-008 Accepted (recorded) |
| **Route** | `/quote/{id}/details` → Gap Insurance "⋯" → "Generate Contract" → `/quote/{id}/insurance/create-contract/gap` |
| **Type** | Functional · UI · Negative |
| **Priority** | High |
| **Status** | FAIL |
| **Blocked by** | — (step 5 heading check only: Q-015) |
| **Executed on** | 2026-11-23, Dev — qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2544_2026-11-23.md |
| **Result** | FAIL — No In service date input (REQ-004); heading check BLOCKED by Q-015 |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 4: drop-downs are opened **and a different option is picked**; expected result judges the value shown after each attempt against the build value | R2 round 1 F-3 — opening a drop-down without picking could not detect an editable select | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |
| 2026-11-19 | Execution Context: AutoShield (AP-2543 Q-001) rule added; Leaves behind, Order and coverage updated for AP2544_014 | R2 round 1 F-2; Gate B rule B2 | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |

**Why this matters:** AP-2504 (2026-11-03) made every GAP vehicle value an editable select. AP-2544 supersedes it: only the VIN and the In service date may change. An editable Year or Model would let a dealer put a different vehicle on a Chubb contract. Nothing is submitted, so the page is judged as the dealer first sees it.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC544003`, Toyota Corolla 2023, 12000 km, inventory price `18000`, Cylinders `4`, Engine size `1.8` Litre, GASOLINE, Automatic, Particular, no Turbo / 4x4 / AWD |
| Client and quote (Build Q) | Last name `Card2544-003`, email `client.stage.2544003@yopmail.com`, quote price `22000` |
| Product | Build G — Gap Insurance |
| Financing (Build F) | DOB `1985-06-15`, `25000`, Residual `0`, Monthly, `60` months, `6.99` %, first company |
| Date typed to test the In service date input | `2023-06-01` (cleared again; nothing is submitted) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dev dealer portal and add this case's own vehicle (Build V: VIN `2T1BURHE0NC544003`, Toyota, Corolla, Year `2023`, Vehicle Price `18000`, Kilometers `12000`, Cylinders `4`, Engine size `1.8`, other values as in Build V) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC544003". Record the vehicle id and the Condition value saved |
| 2 | [Pre-Condition] On that vehicle build the client and quote (Build Q: `Card2544-003`, `client.stage.2544003@yopmail.com`, then quote price `22000`), the financing (Build F) and the Gap Insurance product (Build G) | The quote page shows the vehicle row at CA$22,000.00 and the Gap Insurance row with a "⋯" menu. Record the quote id |
| 3 | On the quote page open the Gap Insurance row's **"⋯"** menu and click **"Generate Contract"** (row-action fallback rule if it is missing: type `/quote/{id}/insurance/create-contract/gap?_locale=en`) | The Gap Insurance Generate Contract page opens at `/quote/{id}/insurance/create-contract/gap` with HTTP 200 (heading recorded — "GAP insurance" on earlier Dev runs). No error page |
| 4 | Expand the vehicle card's details toggle if it opened collapsed (record its label and that it was collapsed — Q-004). Try to change every vehicle value in the card: type `9` into each text value, open each drop-down and pick a different option, click each tick-box. Then type `X` at the end of **VIN** and delete it again; type `2023-06-01` into **In service date** and clear it again | After each attempt the value shown equals the build value (drop-downs cannot be opened or a different option cannot be selected); only the VIN and the In service date accept a change. A drop-down that takes a different option, a tick-box that changes state or a text value that takes the `9` fails REQ-002 (whether each value is drawn as a disabled box or plain text is recorded — Q-005). The VIN is back to `2T1BURHE0NC544003`. The In service date takes the date; its starting value, format and any hint are recorded (Q-008) |
| 5 | [Verification] With the page at its top, check the vehicle card and the owner card (screenshot of both, and of the expanded card) | (1) A card headed "Vehicle information" or "Vehicule information" (spelling recorded, Q-003) is **above** the owner card in the same column — any other heading, or the card in another column or below the owner card, fails REQ-001. (2) It shows all 16 edit-form fields (Execution Context) and no "Manufacturer warranty" part (extra fields recorded, Q-006). (3) Values equal the build: VIN `2T1BURHE0NC544003`, Toyota, Corolla, 2023, 12000 km, price **22,000** (the quote's — 18,000 fails REQ-003), Condition as recorded at Build V, GASOLINE, Automatic, 4, 1.8, Litre, Particular, Turbo / 4x4 / AWD not set. (4) An **In service date** date input is inside the Vehicle information card (REQ-004) |

---

### AP2544_004 — Creditor insurance contract page: quote-filled Vehicle information card above the owner, only VIN and date editable

| Field | Value |
|---|---|
| **TC ID** | AP2544_004 |
| **Title** | Creditor insurance contract page: quote-filled Vehicle information card above the owner, only VIN and date editable |
| **Requirement** | AP2544 — REQ-001 (AC 1 "the “Vehicle information” card is shown above the “Owner information”"; description "The change affects all quote products"), REQ-002 (AC 2 "All inputs are read-only except for the VIN input. Display the input from the form in `/vehicle/{vehicleId}/edit` (do not include “Manufacturer warranty” section)"), REQ-003 (AC 3 "the form is prefilled with the quote’s vehicle information"), REQ-004 (AC 4 "an date input is available in the Vehicle information card"); Q-003 Open (either spelling passes); Q-004, Q-005, Q-006, Q-008 Accepted (recorded) |
| **Route** | `/quote/{id}/details` → Creditors insurance "⋯" → "Generate Contract" → `/quote/{id}/insurance/create-contract` |
| **Type** | Functional · UI · Negative |
| **Priority** | High |
| **Status** | FAIL |
| **Blocked by** | — (step 5 heading check only: Q-015) |
| **Executed on** | 2026-11-23, Dev — qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2544_2026-11-23.md |
| **Result** | FAIL — No In service date input (REQ-004); heading check BLOCKED by Q-015 |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 4: drop-downs are opened **and a different option is picked**; expected result judges the value shown after each attempt against the build value | R2 round 1 F-3 — opening a drop-down without picking could not detect an editable select | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |
| 2026-11-19 | Execution Context: AutoShield (AP-2543 Q-001) rule added; Leaves behind, Order and coverage updated for AP2544_014 | R2 round 1 F-2; Gate B rule B2 | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |

**Why this matters:** The creditor page shares its form with the GAP page but is reached from a different row; a fix made on one page only would go unseen without its own check. Nothing is submitted, so the page is judged as the dealer first sees it.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC544004`, Toyota Corolla 2023, 12000 km, inventory price `18000`, Cylinders `4`, Engine size `1.8` Litre, GASOLINE, Automatic, Particular, no Turbo / 4x4 / AWD |
| Client and quote (Build Q) | Last name `Card2544-004`, email `client.stage.2544004@yopmail.com`, quote price `22000` |
| Product | Build C — Creditors insurance |
| Financing (Build F) | DOB `1985-06-15`, `25000`, Residual `0`, Monthly, `60` months, `6.99` %, first company |
| Date typed to test the In service date input | `2023-06-01` (cleared again; nothing is submitted) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dev dealer portal and add this case's own vehicle (Build V: VIN `2T1BURHE0NC544004`, Toyota, Corolla, Year `2023`, Vehicle Price `18000`, Kilometers `12000`, Cylinders `4`, Engine size `1.8`, other values as in Build V) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC544004". Record the vehicle id and the Condition value saved |
| 2 | [Pre-Condition] On that vehicle build the client and quote (Build Q: `Card2544-004`, `client.stage.2544004@yopmail.com`, then quote price `22000`), the financing (Build F) and the Creditors insurance product (Build C) | The quote page shows the vehicle row at CA$22,000.00 and the Creditors insurance row with a "⋯" menu. Record the quote id |
| 3 | On the quote page open the Creditors insurance row's **"⋯"** menu and click **"Generate Contract"** (row-action fallback rule if it is missing: type `/quote/{id}/insurance/create-contract?_locale=en`) | The Creditors insurance Generate Contract page opens at `/quote/{id}/insurance/create-contract` with HTTP 200 (heading recorded — "Creditor Insurance" on earlier Dev runs). No error page |
| 4 | Expand the vehicle card's details toggle if it opened collapsed (record its label and that it was collapsed — Q-004). Try to change every vehicle value in the card: type `9` into each text value, open each drop-down and pick a different option, click each tick-box. Then type `X` at the end of **VIN** and delete it again; type `2023-06-01` into **In service date** and clear it again | After each attempt the value shown equals the build value (drop-downs cannot be opened or a different option cannot be selected); only the VIN and the In service date accept a change. A drop-down that takes a different option, a tick-box that changes state or a text value that takes the `9` fails REQ-002 (whether each value is drawn as a disabled box or plain text is recorded — Q-005). The VIN is back to `2T1BURHE0NC544004`. The In service date takes the date; its starting value, format and any hint are recorded (Q-008) |
| 5 | [Verification] With the page at its top, check the vehicle card and the owner card (screenshot of both, and of the expanded card) | (1) A card headed "Vehicle information" or "Vehicule information" (spelling recorded, Q-003) is **above** the owner card in the same column — any other heading, or the card in another column or below the owner card, fails REQ-001. (2) It shows all 16 edit-form fields (Execution Context) and no "Manufacturer warranty" part (extra fields recorded, Q-006). (3) Values equal the build: VIN `2T1BURHE0NC544004`, Toyota, Corolla, 2023, 12000 km, price **22,000** (the quote's — 18,000 fails REQ-003), Condition as recorded at Build V, GASOLINE, Automatic, 4, 1.8, Litre, Particular, Turbo / 4x4 / AWD not set. (4) An **In service date** date input is inside the Vehicle information card (REQ-004) |

---

### AP2544_005 — Roadside protection contract page: quote-filled Vehicle information card above the owner, only VIN and date editable

| Field | Value |
|---|---|
| **TC ID** | AP2544_005 |
| **Title** | Roadside protection contract page: quote-filled Vehicle information card above the owner, only VIN and date editable |
| **Requirement** | AP2544 — REQ-001 (AC 1 "the “Vehicle information” card is shown above the “Owner information”"; description "The change affects all quote products"), REQ-002 (AC 2 "All inputs are read-only except for the VIN input. Display the input from the form in `/vehicle/{vehicleId}/edit` (do not include “Manufacturer warranty” section)"), REQ-003 (AC 3 "the form is prefilled with the quote’s vehicle information"), REQ-004 (AC 4 "an date input is available in the Vehicle information card"; Q-013 Answered — Roadside included); Q-003 Open (either spelling passes); Q-004, Q-005, Q-006, Q-008 Accepted (recorded) |
| **Route** | `/quote/{id}/details` → Roadside Protection "⋯" → "Generate Contract" → `/quote/{id}/road-side-protection-create-contract` |
| **Type** | Functional · UI · Negative |
| **Priority** | High |
| **Status** | FAIL |
| **Blocked by** | — (step 5 heading and column check only: Q-015) |
| **Executed on** | 2026-11-23, Dev — qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2544_2026-11-23.md |
| **Result** | FAIL — In service date only in Program Summary (REQ-004); heading and column checks BLOCKED by Q-015 (AP-2505 AC 2 vs AP-2544 AC 1, R3 round 1 F-1) |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 4: drop-downs are opened **and a different option is picked**; expected result judges the value shown after each attempt against the build value | R2 round 1 F-3 — opening a drop-down without picking could not detect an editable select | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |
| 2026-11-19 | Execution Context: AutoShield (AP-2543 Q-001) rule added; Leaves behind, Order and coverage updated for AP2544_014 | R2 round 1 F-2; Gate B rule B2 | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |

**Why this matters:** On 2026-11-19 Dev's roadside page had the vehicle card in the **right** column and the In service date in "Product Summary". AC 4 puts the date input in the Vehicle information card for every product (Q-013, Answered), so a date input found only in "Product Summary" fails REQ-004 here. Nothing is submitted, so the page is judged as the dealer first sees it.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC544005`, Toyota Corolla 2022, 15000 km, inventory price `18000`, Cylinders `4`, Engine size `1.8` Litre, GASOLINE, Automatic, Particular, no Turbo / 4x4 / AWD |
| Client and quote (Build Q) | Last name `Card2544-005`, email `client.stage.2544005@yopmail.com`, quote price `22000` |
| Product | Build R — Roadside Protection |
| Date typed to test the In service date input | `2022-06-01` (cleared again; nothing is submitted) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dev dealer portal and add this case's own vehicle (Build V: VIN `2T1BURHE0NC544005`, Toyota, Corolla, Year `2022`, Vehicle Price `18000`, Kilometers `15000`, Cylinders `4`, Engine size `1.8`, other values as in Build V) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC544005". Record the vehicle id and the Condition value saved |
| 2 | [Pre-Condition] On that vehicle build the client and quote (Build Q: `Card2544-005`, `client.stage.2544005@yopmail.com`, then quote price `22000`) and the Roadside Protection product (Build R) | The quote page shows the vehicle row at CA$22,000.00 and the Roadside Protection row with a "⋯" menu. Record the quote id |
| 3 | On the quote page open the Roadside Protection row's **"⋯"** menu and click **"Generate Contract"** (row-action fallback rule if it is missing: type `/quote/{id}/road-side-protection-create-contract?_locale=en`) | The Roadside Protection Generate Contract page opens at `/quote/{id}/road-side-protection-create-contract` with HTTP 200 (heading recorded — "Road Side protection program" on earlier Dev runs). No error page |
| 4 | Expand the vehicle card's details toggle if it opened collapsed (record its label and that it was collapsed — Q-004). Try to change every vehicle value in the card: type `9` into each text value, open each drop-down and pick a different option, click each tick-box. Then type `X` at the end of **VIN** and delete it again; type `2022-06-01` into **In service date** and clear it again | After each attempt the value shown equals the build value (drop-downs cannot be opened or a different option cannot be selected); only the VIN and the In service date accept a change. A drop-down that takes a different option, a tick-box that changes state or a text value that takes the `9` fails REQ-002 (whether each value is drawn as a disabled box or plain text is recorded — Q-005). The VIN is back to `2T1BURHE0NC544005`. The In service date takes the date; its starting value, format and any hint are recorded (Q-008). If no In service date input is found in the vehicle card, record where it is (judged in step 5) |
| 5 | [Verification] With the page at its top, check the vehicle card and the owner card (screenshot of both, and of the expanded card) | (1) A card headed "Vehicle information" or "Vehicule information" (spelling recorded, Q-003) is **above** the owner card in the same column — any other heading, or the card in another column or below the owner card, fails REQ-001. (2) It shows all 16 edit-form fields (Execution Context) and no "Manufacturer warranty" part (extra fields recorded, Q-006). (3) Values equal the build: VIN `2T1BURHE0NC544005`, Toyota, Corolla, 2022, 15000 km, price **22,000** (the quote's — 18,000 fails REQ-003), Condition as recorded at Build V, GASOLINE, Automatic, 4, 1.8, Litre, Particular, Turbo / 4x4 / AWD not set. (4) The **In service date** input is **inside the Vehicle information card** — an In service date input only in "Product Summary" or any other card fails REQ-004 (Q-013). Where the Purchase date and Delivery date inputs are is recorded (judged in AP2544_012) |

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
| AP2544_001 | ❌ FAIL | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_001-step5-WarrantyVehicleIdentificationNoServiceDate_Nov23_fail.png` |
| AP2544_002 | ❌ FAIL | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_002-step5-EstheticVehicleIdentificationNoServiceDate_Nov23_fail.png` |
| AP2544_003 | ❌ FAIL | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_003-step5-GapVehicleCardNoServiceDate_Nov23_fail.png` |
| AP2544_004 | ❌ FAIL | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_004-step5-CreditorVehicleCardNoServiceDate_Nov23_fail.png` |
| AP2544_005 | ❌ FAIL | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_005-step5-RoadsideVehicleCardRightColumnServiceDateInSummary_Nov23_fail.png` |
