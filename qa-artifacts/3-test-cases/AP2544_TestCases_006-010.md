# Test Cases — AP2544 (File 2 of 3)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2544 — Standardize the vehicule section when generating a contract (the "Vehicle information" card on the five products' Generate Contract pages)
**Source:** requirements/AP-2544-standardize-the-vehicule-section-when-generating.md · qa-artifacts/1-requirements-analysis/AP-2544_requirements-analysis.md (Gate A approved, R1 round 2) · qa-artifacts/2-test-plan/AP-2544_test-plan.md
**Date:** 2026-11-19 · **Revised:** 2026-11-19 (R2 round 1 rework, Gate B rule B2)
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2544_006 to AP2544_010 (5 test cases)
**Coverage:** Functional · Negative · Edge-case · Regression (REQ-005)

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
| AP2544_006 | A warranty contract generated with a changed VIN and an In service date saves the new VIN on the vehicle | Functional · Regression | High | PASS |
| AP2544_007 | A new quote on a vehicle whose VIN and In service date were saved at check-out opens with both pre-filled | Functional · Regression | High | PASS |
| AP2544_008 | The Esthetic contract page refuses a blank VIN with a message in the vehicle card, then generates once it is filled | Negative · Functional · Regression | High | PASS |
| AP2544_009 | A GAP contract is generated with the In service date left blank and the VIN unchanged | Edge-case · Regression | Medium | PASS |
| AP2544_010 | A creditor insurance contract is generated as usual with the VIN and an In service date | Functional · Regression | Medium | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2544_006 — A warranty contract generated with a changed VIN and an In service date saves the new VIN on the vehicle

| Field | Value |
|---|---|
| **TC ID** | AP2544_006 |
| **Title** | A warranty contract generated with a changed VIN and an In service date saves the new VIN on the vehicle |
| **Requirement** | AP2544 — REQ-005 (AC 5 "GIVEN a dealer provide the VIN (required) and In service date (optional) WHEN the dealer clicks on “Generate contract” THEN it generates the contract as usual and saves the vin and service date in `vehicle`"); Q-009 Open (the date's proof is AP2544_007) |
| **Route** | `/quote/{id}/warranty/generate-contract` → `/quote/{id}/details` → `/vehicle/{vehicleId}/details` |
| **Type** | Functional · Regression |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev — qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2544_2026-11-23.md |
| **Result** | PASS — Vehicle 1406 VIN saved as 2T1BURHE0NC544906; APOP01-859 |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Execution Context: AutoShield (AP-2543 Q-001) rule added; Leaves behind, Order and coverage updated for AP2544_014 | R2 round 1 F-2; Gate B rule B2 | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |

**Why this matters:** The VIN is the one vehicle value a dealer can correct at check-out, and AC 5
says the correction goes onto the inventory vehicle so the next contract already has it. If the
contract takes the new VIN but the vehicle keeps the old one, every later contract for that car
repeats the mistake. The vehicle left here (new VIN `2T1BURHE0NC544906`, In service date
`2023-06-01`) is the one AP2544_007 opens on a new quote.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC544006`, Toyota Corolla 2023, 12000 km, inventory price `18000` |
| Client and quote (Build Q) | Last name `Card2544-006`, email `client.stage.2544006@yopmail.com`, quote price `22000` |
| Product | Build W — Extended warranty, Sale price `1500` |
| New VIN typed on the page | `2T1BURHE0NC544906` (held by no vehicle before the run) |
| In service date | `2023-06-01` |
| Financing company (Product Summary) | "Avantage Plus Testing" if listed, else the first company (record it) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dev dealer portal and add this case's own vehicle (Build V: VIN `2T1BURHE0NC544006`, Toyota, Corolla, Year `2023`, Vehicle Price `18000`, Kilometers `12000`, Cylinders `4`, Engine size `1.8`, other values as in Build V) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC544006". Record the vehicle id |
| 2 | [Pre-Condition] On that vehicle build the client and quote (Build Q: `Card2544-006`, `client.stage.2544006@yopmail.com`, quote price `22000`) and the Extended warranty (Build W), then open the Extended warranty row's "⋯" → **"Generate Contract"** (row-action fallback rule: `/quote/{id}/warranty/generate-contract?_locale=en`) | The warranty Generate Contract page opens with HTTP 200 and the vehicle card shows VIN `2T1BURHE0NC544006`. Record the quote id |
| 3 | In the vehicle card replace **VIN** with `2T1BURHE0NC544906` and type `2023-06-01` into **In service date**; in "Product Summary" choose the Financing company (Test Data), keep the Start Date; click **"Generate Contract"** | The page posts and lands on `/quote/{id}/details`; the Extended warranty row now shows a contract number and no "⋯" menu (flash and invoice text recorded). No error page, no message under the VIN or the date |
| 4 | [Verification] Open `/vehicle/{vehicleId}/details` for the vehicle recorded in step 1, then its **Quotes** tab; screenshot the heading and the quote page's warranty row | The heading reads **"Vehicle VIN:2T1BURHE0NC544906"** — the old VIN `2T1BURHE0NC544006` still shown fails REQ-005. The Quotes tab lists this case's quote (the vehicle was updated, not replaced by a new one). The contract exists on the quote page. Whether the quote page heading shows the new VIN is recorded |

---

### AP2544_007 — A new quote on a vehicle whose VIN and In service date were saved at check-out opens with both pre-filled

| Field | Value |
|---|---|
| **TC ID** | AP2544_007 |
| **Title** | A new quote on a vehicle whose VIN and In service date were saved at check-out opens with both pre-filled |
| **Requirement** | AP2544 — REQ-005 (AC 5 "saves the vin and service date in `vehicle`") with REQ-003 (AC 3 "the form is prefilled with the quote’s vehicle information"); Q-009 Open (Judgement — the In service date part is record-only); Q-008 Accepted |
| **Route** | `/vehicle/{vehicleId}/details` → Create quote → `/quote/{id2}/details` → `/quote/{id2}/warranty/generate-contract` |
| **Type** | Functional · Regression |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev — qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2544_2026-11-23.md |
| **Result** | PASS — New quote 6955 shows VIN 2T1BURHE0NC544906; date not observable (Q-009) |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 4 In service date: an empty field, or a date equal to AP2544_001's recorded starting value, this quote's delivery date or today, is recorded as not observable (Q-009); only a date matching none of these fails. Step 2 records the delivery date | R2 round 1 F-1 — the field's starting value is not defined (Q-008), so a pre-filled default must not fail REQ-005 | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |
| 2026-11-19 | Execution Context: AutoShield (AP-2543 Q-001) rule added; Leaves behind, Order and coverage updated for AP2544_014 | R2 round 1 F-2; Gate B rule B2 | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |

**Why this matters:** No inventory screen shows an In service date and QA cannot read the database
(Q-009). The only screen that can show a date saved on the vehicle is the Generate Contract page of a
**new** quote built on that same vehicle — a second product on the first quote shares that quote's
own vehicle record and proves nothing. If the date (or the VIN) is not carried over, the dealer has to
re-enter it on every contract.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle | Reused: AP2544_006's vehicle (VIN now `2T1BURHE0NC544906`, In service date `2023-06-01` submitted). Built here only when AP2544_006 did not generate its contract: Build V with VIN `2T1BURHE0NC544007`, changed on the page to `2T1BURHE0NC544907` |
| First quote (only when built here) | Build Q with `Card2544-007a`, `client.stage.2544907@yopmail.com`, quote price `22000`; Build W; Financing company as in AP2544_006 |
| New quote on the same vehicle | Last name `Card2544-007`, email `client.stage.2544007@yopmail.com`, quote price `22000`, Build W |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in. If AP2544_006 generated its contract, use its vehicle (open `/vehicle/{vehicleId}/details`; heading "Vehicle VIN:2T1BURHE0NC544906"). Otherwise build it here: Build V with VIN `2T1BURHE0NC544007` (Year `2023`, `18000`, `12000` km, `4`, `1.8`), Build Q (`Card2544-007a`, `client.stage.2544907@yopmail.com`, price `22000`), Build W, then on its warranty Generate Contract page type VIN `2T1BURHE0NC544907` and In service date `2023-06-01`, choose the Financing company → **"Generate Contract"** | A vehicle exists whose details heading shows the changed VIN (`…906`, or `…907` when built here) and whose first quote holds a warranty contract generated with In service date `2023-06-01`. Record which route was taken, the vehicle id and the VIN |
| 2 | [Pre-Condition] On that vehicle's details page click **Create quote** and build a second quote: Build Q values with `Card2544-007`, `client.stage.2544007@yopmail.com`, quote price `22000`; then Build W | The new quote's page shows the vehicle row at CA$22,000.00 and an Extended warranty row with a "⋯" menu. Record the new quote id and the delivery date pre-filled at Build Q |
| 3 | On the new quote open the Extended warranty row's "⋯" → **"Generate Contract"** (row-action fallback rule) and expand the vehicle card's details toggle if it is collapsed | The new quote's warranty Generate Contract page opens with HTTP 200 and the card's fields are visible |
| 4 | [Verification] Read the card's **VIN** and **In service date** without submitting (screenshot of the expanded card) | **VIN** shows the changed VIN from step 1 (`2T1BURHE0NC544906` or `…907`) — the original VIN fails REQ-005. **In service date (record-only, Q-009):** `2023-06-01` proves the date was saved on the vehicle. An **empty** field, or a date equal to the starting value AP2544_001 step 4 recorded for a fresh warranty page, or equal to this new quote's delivery date (recorded in step 2) or today's date, is recorded as "In service date not observable on a new quote (Q-009)" and is not a failure. Only a date matching none of these fails REQ-005 (a value nobody entered) |

---

### AP2544_008 — The Esthetic contract page refuses a blank VIN with a message in the vehicle card, then generates once it is filled

| Field | Value |
|---|---|
| **TC ID** | AP2544_008 |
| **Title** | The Esthetic contract page refuses a blank VIN with a message in the vehicle card, then generates once it is filled |
| **Requirement** | AP2544 — REQ-005 (AC 5 "a dealer provide the VIN (required) … THEN it generates the contract as usual"); Q-012 Answered — location: "the error message will be shown in the vehicle card" (AP-2559 AC), "The VIN is always required" (AP-2550); wording recorded |
| **Route** | `/quote/{id}/permaplate-create-contract` |
| **Type** | Negative · Functional · Regression |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev — qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2544_2026-11-23.md |
| **Result** | PASS — Blank VIN refused in vehicle card; PNA-0000000044 |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Execution Context: AutoShield (AP-2543 Q-001) rule added; Leaves behind, Order and coverage updated for AP2544_014 | R2 round 1 F-2; Gate B rule B2 | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |

**Why this matters:** A contract without a VIN cannot be matched to a car at claim time. The VIN is
the one editable vehicle input, so it is the one a dealer can empty by mistake. The page must refuse
it, say why inside the vehicle card, keep the other entries, and still generate normally once the VIN
is back.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC544008`, Toyota Corolla 2023, 12000 km, inventory price `18000` |
| Client and quote (Build Q) | Last name `Card2544-008`, email `client.stage.2544008@yopmail.com`, quote price `22000` |
| Product | Build E — Esthetic protection |
| Financing company | "AutoCapital Canada" if listed, else the first company (record it) |
| In service date (second submit) | `2023-06-01` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in and add this case's own vehicle (Build V: VIN `2T1BURHE0NC544008`, Toyota, Corolla, Year `2023`, Vehicle Price `18000`, Kilometers `12000`, Cylinders `4`, Engine size `1.8`) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC544008". Record the vehicle id |
| 2 | [Pre-Condition] Build Q (`Card2544-008`, `client.stage.2544008@yopmail.com`, price `22000`) and Build E, then open the Esthetic protection row's "⋯" → **"Generate Contract"** (row-action fallback rule: `/quote/{id}/permaplate-create-contract?_locale=en`) | The Esthetic protection Generate Contract page opens with HTTP 200. Record the quote id |
| 3 | Expand the vehicle card if collapsed, **clear the VIN** (leave In service date empty), choose the Financing company, click **"Generate Contract"** | The contract is **not** created: the page comes back at the same address (or stays) with a message next to the VIN **inside the vehicle card** (wording recorded — "This value should not be blank." on earlier Dev pages; any red count on the card recorded). The Financing company and the owner values are kept. A message only outside the vehicle card fails; an error page or HTTP 5xx fails |
| 4 | Type `2T1BURHE0NC544008` back into **VIN**, type `2023-06-01` into **In service date**, re-choose the Financing company if it was cleared, click **"Generate Contract"** | The page lands on `/quote/{id}/details`; the Esthetic protection row shows a contract number (PNA-…) and no "⋯" menu (flash and invoice text recorded) |
| 5 | [Verification] Check the quote page's Esthetic protection row and `/vehicle/{vehicleId}/details` (screenshots) | Exactly one Esthetic protection contract exists on this quote — the refused submit of step 3 created none. The vehicle heading still reads "Vehicle VIN:2T1BURHE0NC544008" |

---

### AP2544_009 — A GAP contract is generated with the In service date left blank and the VIN unchanged

| Field | Value |
|---|---|
| **TC ID** | AP2544_009 |
| **Title** | A GAP contract is generated with the In service date left blank and the VIN unchanged |
| **Requirement** | AP2544 — REQ-005 (AC 5 "In service date (optional) … THEN it generates the contract as usual"); REQ-004 (AC 4, the input exists); Q-008 Accepted (starting value recorded) |
| **Route** | `/quote/{id}/insurance/create-contract/gap` |
| **Type** | Edge-case · Regression |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev — qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2544_2026-11-23.md |
| **Result** | PASS — AVPG000091 generated with no In service date |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Execution Context: AutoShield (AP-2543 Q-001) rule added; Leaves behind, Order and coverage updated for AP2544_014 | R2 round 1 F-2; Gate B rule B2 | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |

**Why this matters:** The Story makes the In service date optional for every product except
Roadside. If the new input were wrongly made required on the GAP page, dealers without the date in
hand could no longer issue a GAP contract. This case also proves the GAP page still generates "as
usual" after the card change.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC544009`, Toyota Corolla 2023, 12000 km, inventory price `18000` |
| Client and quote (Build Q) | Last name `Card2544-009`, email `client.stage.2544009@yopmail.com`, quote price `22000` |
| Financing (Build F) | DOB `1985-06-15`, `25000`, Residual `0`, Monthly, `60` months, `6.99` %, first company |
| Product | Build G — GAP: TGGAP, English, Tax exempt No, Gap Term `60` |
| In service date | Left blank |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in and add this case's own vehicle (Build V: VIN `2T1BURHE0NC544009`, Toyota, Corolla, Year `2023`, Vehicle Price `18000`, Kilometers `12000`, Cylinders `4`, Engine size `1.8`) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC544009". Record the vehicle id |
| 2 | [Pre-Condition] Build Q (`Card2544-009`, `client.stage.2544009@yopmail.com`, price `22000`), Build F and Build G | The quote page shows the financing and a Gap Insurance row with a premium and a "⋯" menu. Record the quote id and the premium |
| 3 | Open the Gap Insurance row's "⋯" → **"Generate Contract"** (row-action fallback rule: `/quote/{id}/insurance/create-contract/gap?_locale=en`); expand the vehicle card if collapsed | The GAP Generate Contract page opens with HTTP 200; the **In service date** input's starting value is recorded (Q-008). If it holds a value, clear it |
| 4 | Leave the VIN as `2T1BURHE0NC544009` and the **In service date empty**; click **"Generate Contract"** | The page lands on `/quote/{id}/details` in about 6 s; the Gap Insurance row shows a GAP contract number (AVPG…) and no "⋯" menu (flash recorded). No message under the In service date |
| 5 | [Verification] Check the quote page's Gap Insurance row and `/vehicle/{vehicleId}/details` (screenshots) | The GAP contract exists — a refusal for the blank date fails REQ-005. The vehicle heading still reads "Vehicle VIN:2T1BURHE0NC544009" |

---

### AP2544_010 — A creditor insurance contract is generated as usual with the VIN and an In service date

| Field | Value |
|---|---|
| **TC ID** | AP2544_010 |
| **Title** | A creditor insurance contract is generated as usual with the VIN and an In service date |
| **Requirement** | AP2544 — REQ-005 (AC 5 "GIVEN a dealer provide the VIN (required) and In service date (optional) WHEN the dealer clicks on “Generate contract” THEN it generates the contract as usual") |
| **Route** | `/quote/{id}/insurance/create-contract` |
| **Type** | Functional · Regression |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev — qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2544_2026-11-23.md |
| **Result** | PASS — AVP000198 generated |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Execution Context: AutoShield (AP-2543 Q-001) rule added; Leaves behind, Order and coverage updated for AP2544_014 | R2 round 1 F-2; Gate B rule B2 | qa-reviewer, AP-2544_review.md R2 round 1 (2026-11-19T05:07:22Z) |

**Why this matters:** The creditor page posts the new vehicle card to Chubb with the rest of the
contract. A card change that breaks the post would stop every creditor insurance sale, so the
creditor page needs its own generation check with both new inputs filled.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC544010`, Toyota Corolla 2023, 12000 km, inventory price `18000` |
| Client and quote (Build Q) | Last name `Card2544-010`, email `client.stage.2544010@yopmail.com`, quote price `22000` |
| Financing (Build F) | DOB `1985-06-15`, `25000`, Residual `0`, Monthly, `60` months, `6.99` %, first company |
| Product | Build C — creditor: English, Tax exempt No, PM30, Life Decreasing `60` Borrower |
| In service date | `2023-06-01` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in and add this case's own vehicle (Build V: VIN `2T1BURHE0NC544010`, Toyota, Corolla, Year `2023`, Vehicle Price `18000`, Kilometers `12000`, Cylinders `4`, Engine size `1.8`) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC544010". Record the vehicle id |
| 2 | [Pre-Condition] Build Q (`Card2544-010`, `client.stage.2544010@yopmail.com`, price `22000`), Build F and Build C | The quote page shows the financing and a Creditors insurance row with a monthly premium and a "⋯" menu. Record the quote id |
| 3 | Open the Creditors insurance row's "⋯" → **"Generate Contract"** (row-action fallback rule: `/quote/{id}/insurance/create-contract?_locale=en`); expand the vehicle card if collapsed | The creditor Generate Contract page opens with HTTP 200, VIN `2T1BURHE0NC544010` in the card |
| 4 | Keep the VIN, type `2023-06-01` into **In service date**, click **"Generate Contract"** | The page lands on `/quote/{id}/details` in about 6 s; the Creditors insurance row shows a contract number (AVP…) and no "⋯" menu (flash recorded). No message under the VIN or the date |
| 5 | [Verification] Check the quote page's Creditors insurance row and `/vehicle/{vehicleId}/details` (screenshots) | The creditor contract exists on the quote. The vehicle heading still reads "Vehicle VIN:2T1BURHE0NC544010" |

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
| AP2544_006 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_006-step4-VehicleHeadingNewVin_Nov23_pass.png` |
| AP2544_007 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_007-step4-NewQuoteCardNewVinNoServiceDate_Nov23_pass.png` |
| AP2544_008 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_008-step5-QuoteEstheticOneContract_Nov23_pass.png` |
| AP2544_009 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_009-step5-QuoteGapContractBlankDate_Nov23_pass.png` |
| AP2544_010 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2544/AP2544_010-step5-QuoteCreditorContract_Nov23_pass.png` |
