# Test Cases — AP2550 (File 2 of 3)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2550 — Update the checkout ux (the five quote products' Generate Contract pages: VIN required and changeable, an error count on each card, hidden inputs shown on error, contract fields in the "Product summary", owner and co-owner always editable)
**Source:** requirements/AP-2550-update-the-checkout-ux.md · qa-artifacts/1-requirements-analysis/AP-2550_requirements-analysis.md (Gate A approved, R1 round 2, rule A3) · qa-artifacts/2-test-plan/AP-2550_test-plan.md
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2550_006 to AP2550_010 (5 test cases)
**Coverage:** Functional · Regression (REQ-002 and REQ-006 on all five products; co-owner on GAP and Creditor)

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Filled in by the
designer from the sources the knowledge registry binds. Once this section is complete the
executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` |
| **Entry route** | `/vehicle/new/edit/PASSENGER?_locale=en` ("Add a vehicle") for each case's own vehicle → `/vehicle/{vehicleId}/details` → **Create quote** → `/quote/new/client?fromVehicleId={vehicleId}` → `/quote/{id}/details`. Never the bare `/quote` or `/quote/new/client` (a quote with no vehicle answers HTTP 500) | `navigation` → `domain` (vehicle-details.md, quote-creation.md) |
| **Pages under test** | Each product's Generate Contract page, opened from that product's row in the quote page's "Summary of products" card → **"⋯"** → **Generate Contract**. Addresses on Dev: Extended warranty `/quote/{id}/warranty/generate-contract` · Esthetic protection `/quote/{id}/permaplate-create-contract` · Gap Insurance `/quote/{id}/insurance/create-contract/gap` · Creditors insurance `/quote/{id}/insurance/create-contract` · Roadside Protection `/quote/{id}/road-side-protection-create-contract` | `domain` (quote-creation.md, Dev 2026-11-03 / 2026-11-15 / 2026-11-19) |
| **Not under test** | The quote page **header** "Generate Contract" → `/quote/{id}/checkout` (AP-2551 / AP-2559 / AP-2560 / AP-2562 / AP-2567). Never use it to reach a product page. If an executor lands there, record what it shows; never judge it (Q-001, Q-011) | Requirements analysis Q-001 |
| **Row-action fallback rule** | If a product row's "⋯" menu has no "Generate Contract", record it with a screenshot, type that product's address from *Pages under test* (add `?_locale=en`) and continue the case. The case is **BLOCKED "Generate Contract address does not open the page"** only if the typed address also fails to open the product's page (for example it redirects elsewhere). An error page or HTTP 5xx on either route is a **FAIL** | Batch design rule 2026-11-19 |
| **Cards** | The page's sections: the **vehicle card** (VIN, vehicle values, "Vehicle details" toggle — heading belongs to AP-2544), the **owner card** (owner First name / Last name … — heading belongs to AP-2545; on Esthetic it is known bug AP-2555), the **co-owner card** (GAP / Creditor with a co-applicant only), the **financing card** (read-only, AP-2546) and the **right-hand summary section** ("Product summary", "Product Summary" or "Program Summary" — Q-008). Identify a card by its content, never by its heading | Requirements analysis REQ-003, REQ-005; `domain` |
| **Judging rules** | **Error count (REQ-003):** every card that holds at least one error after a refused submit must show a count equal to the number of error messages inside it — a missing count or a wrong number fails. The count's look and what a card with no error shows (nothing or "0") are recorded (Q-006). **Hidden input (REQ-004):** an input that was behind a collapsed toggle when the page opened must be visible with its error on the page that comes back, **before any click**; where the input was not hidden, record "REQ-004 not applicable on this page". **Summary (REQ-005, Q-008):** the listed contract fields must be inside the right-hand summary section whatever its heading, and not in another card; the heading is recorded word for word and fails only if no right-hand summary section exists; any other field and its section is recorded; the Extended Warranty "Delivery date" and the "In service date" are never judged here (Q-015, AP-2544). **Error wording (Q-005):** recorded — Dev answered "This value should not be blank." on 2026-11-15. **Record-only / record-and-accept** steps fail **only** on an objective fault — an error page, an HTTP 5xx, a value lost, a value shown that differs from the one entered, a value nobody entered — or where AP-2550's own text states a different result. **Setup steps** are met by the saved state, never by flash wording | Requirements analysis; test plan §3.2 |
| **Viewport** | 1280 × 800 | `navigation` |
| **Environment** | **Dev** (v2dev) — dealer portal URL from the `env` source's "Dev Environment" section (registry `execution_env`). Write "Environment: Dev" in the execution log header | `env` |
| **Login** | The shared dealer account (dealer 1380, "Test QA staging") named in the `env` source's Dev section; its password is read there at run time and never written into a log, a step or a screenshot name | `env` |
| **Test data** | No pre-existing record is used. Every vehicle, client, quote, financing, co-applicant, product and contract is built by its own case (values below). **Vehicle 915, vehicles 1370–1377, the AP-2544 VINs `2T1BURHE0NC544NNN` and every vehicle, client, quote or contract of another ticket are never opened at a contract page** — REQ-002 saves a typed VIN onto the inventory vehicle and REQ-006 saves owner changes onto the client | `test-data` |
| **Language** | EN. Add `?_locale=en` to the first dealer URL of each case; it switches the session to English | `domain` (quote-creation.md) |
| **Leaves behind** | Per case (all but AP2550_013): one inventory vehicle (`2T1BURHE0NC550NNN`), one client (`client.stage.2550NNN@yopmail.com`, last name `Ux2550-NNN`), one quote and one product; AP2550_003, _004, _008, _009, _011 and _014 also a financing, and AP2550_008, _009 and _014 a co-applicant (`Coapp2550-NNN`). Contracts: AP2550_006 (warranty, with an invoice), _007 (Esthetic, with an invoice), _008 (GAP at Chubb's test service), _009 (Creditor at Chubb's test service), _010 (Roadside at AutoShield) and _012 (warranty, with an invoice). Every other submit should be refused; one that is accepted leaves a contract the executor records with its id. Changed VINs left on the vehicles: `2T1BURHE0NC5509NN` for AP2550_006 – _010 and _012. Changed client values: last name `Ux2550-NNN-Edit` and City `Laval` (006 – _010), `Ux2550-012-Edit` (012). AP2550_013 creates nothing. No mail is sent. The `cleanup` source is missing — nothing is removed. Record every id in the execution log | `cleanup` (missing) |
| **AutoShield (AP-2543 Q-001)** | Roadside contracts call AutoShield. While AP-2543 Q-001 is open, record every AutoShield contract id created (Contract #N and App Number) in the execution log; if any page, message or contract detail shows that Dev is calling the AutoShield production server, stop execution at once, mark the remaining Roadside cases BLOCKED "AP-2543 Q-001 — AutoShield production", and report every id created. Roadside cases: AP2550_005 (creates none unless the refusal fails) and AP2550_010 (one contract) | Batch ruling on AP-2543 Q-001 (2026-11-19) |

**Numbering.** `NNN` is the case number (`001`–`014`). On a re-run of the same case add 100 to
`NNN` (`101`, `102`, …) for the VIN, the inbox and the last name, and use `2T1BURHE0NC5508NN`
instead of `2T1BURHE0NC5509NN` for a changed VIN, so no record of an earlier run is reused.

**Build V — the case's own inventory vehicle.** Open `/vehicle/new/edit/PASSENGER?_locale=en`
("Add a vehicle"): VIN `2T1BURHE0NC550NNN` (do not press the VIN lookup button), Brand "Toyota"
(wait about 1.5 s for the Model list), Model "Corolla", Year `2023`, Vehicle Price `18000`,
Kilometers `12000`, Condition left at its default (record it), Fuel type "GASOLINE", Transmission
"Automatic", Cylinders `4`, Engine size `1.8`, Engine size unit "Litre", Designation "Particular",
Turbo engine / 4x4 / All Wheel Drive unticked, manufacturer-warranty fields empty → **Save**.
Expected: `/vehicle/{vehicleId}/details` with heading "Vehicle VIN:2T1BURHE0NC550NNN". Record the
vehicle id. **Roadside cases (AP2550_005, _010) use Year `2022` and Kilometers `15000`** —
AutoShield offers its tiers for a 2022 Corolla on Dev.

**Build Q — client and quote on that vehicle.** On `/vehicle/{vehicleId}/details` click **Create
quote**: First name `Check`, Last name `Ux2550-NNN`, Email `client.stage.2550NNN@yopmail.com`,
Address `300 Rue Test`, City `Montréal`, Province `Québec`, Postal code `H2X 1Y4`, Home phone
`514-555-0550`, Work phone `514-555-0552`, tick "I confirm that I have provided a copy of FORM-L25, …"
(leave "Send a copy of the privacy policy…" unticked) → **Save**. Expected: `/quote/{id}/details`
with the vehicle attached; record the quote id. Then open `/quote/{id}/vehicle`, set Price `22000`,
keep the pre-filled Delivery date (record it) → **Save**. Expected: the quote page's vehicle row
shows CA$22,000.00.

**Build F — financing (GAP and Creditor only).** Open `/quote/{id}/financing`: Date of birth
`1985-06-15` (never empty — an empty one turns into today's date on Dev), Province `Québec`, Type
"Financing", Net amount financed `25000`, Residual `0`, Payment frequency "Monthly", Term months
`60`, Interest rate `6.99`, Financing company the first company listed (record its name) → **Save**.
Expected: the quote page shows the financing.

**Build A — co-applicant (AP2550_008, _009 and _014 only).** After Build F, on the quote page's
Financing card click **"Add co-applicant"** (a modal): First name `Coowner`, Last name
`Coapp2550-NNN`, Date of birth `1987-03-20`, Address `301 Rue Test`, City `Montréal`, Province
`Québec`, Postal code `H2X 1Y4`, Phone `514-555-0551` → **Save**. Expected: the Financing card's
Co-applicant block shows "Coowner Coapp2550-NNN" (flash text recorded, not judged).

**Product builds — one per case.**

| Build | Product | Values | Expected saved state |
|---|---|---|---|
| **W** | Extended warranty | Quote page → red **+** on the "Extended warranty" row (a modal): the first program listed and its first term radio (record both), Sale price `1500` → **Save** | The Extended warranty row shows the program and a "⋯" menu |
| **E** | Esthetic protection | Open `/quote/{id}/permaplate` as a page: the first term radio (record it), tick the first enabled option by clicking its label (record it) → **Save** | The Esthetic protection row shows the term and a "⋯" menu |
| **G** | Gap Insurance | Build F, then open `/quote/{id}/gap-insurance` as a page: Rate table "TGGAP", Language "English", Tax exempt "No", Gap Term `60` → **Get Quote** | The Gap Insurance row shows a premium and a "⋯" menu |
| **C** | Creditors insurance | Build F, then open `/quote/{id}/insurance` as a page: Language "English", Tax exempt "No", Form "Monthly Premium PM30", Life "Decreasing", term `60`, For "Borrower" → **Get Quote** | The Creditors insurance row shows a monthly premium and a "⋯" menu |
| **R** | Roadside Protection | Quote page → red **+** on the "Roadside Protection" row (a modal): Make "Toyota" (pick it on the hidden native select `quote_auto_shield_make_model[vehicleMake]` if the widget does not open), Model "Corolla", keep VIN and Year → **Continue**; choose the first tier listed (record it), Policy Sale price `250` → **Save** | The Roadside Protection row shows a "⋯" menu |

**Values needed to submit each page** (test data, not under test — fill them so the field under
test is the only invalid one): Extended warranty — "Financing company" in the summary: "Avantage
Plus Testing" if listed, else the first company (record it); keep the pre-filled Start Date (an
empty Start Date answers HTTP 500 on Dev). Esthetic protection — "Financing company": "AutoCapital
Canada" if listed, else the first company. GAP and Creditor — nothing extra. Roadside — Stock number
`STK2550NNN`, Home phone typed as `514-555-0550` if it is not already dashed, In service date
`2022-06-01` (the same year as the vehicle). Any other required field found empty: fill it with the
Build Q value for that field and record it.

**Known defects.** On the pages under test: **AP-2555** (Esthetic owner / summary headings),
**AP-2556** (High — the Esthetic page shows the inventory price), **AP-2563** (no warranty contract
preview), **AP-2538** (raw codes in the GAP / Creditor financing card), **AP-2554** (roadside
financing not pre-filled), **AP-2532** (a no-financing warranty needs a financing company),
**AP-2512** and **AP-2539** (contract PDFs answer HTTP 500). None of these is a step under test in
this file. A fault at the step under test that matches one is still a FAIL; Gate C links it instead
of filing a new bug. A setup step stopped by a filed bug is BLOCKED naming it. A login failure,
timeout or HTTP 5xx before the step under test is BLOCKED (environment), after one retry. A product
Dev does not offer for the new vehicle (no warranty program, no Esthetic term, no roadside tier) is
**BLOCKED "test data not on Dev: <product> for Toyota Corolla <year>"**, never FAIL. A missing error
count is filed by this run as the AP-2550 bug (AP-2545's AP2545_011 links to it).

**Order.** AP2550_013 (file 3) reads the quotes and contracts of AP2550_006 – _010 (file 2), so run those
first. Every other case builds its own records and runs alone.

**Known blockers** — None. No question is Blocking + Open. Q-008 and Q-010 (Judgement, Open) are
handled by the judging rules above; Q-013, Q-014 and Q-015 (Info) change no result.

> **Write-back owed after s4:** each page's card layout as Dev shows it (which inputs are hidden,
> the count's look, what a card with no error shows, the summary section's heading and fields) — to
> the `domain` source (`quote-creation.md`) as a dated Dev entry; the vehicles, quotes and contracts
> created — to `test-data`.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2550_006 | Extended warranty contract with a corrected VIN and owner saves both on the vehicle and the client | Functional · Regression | High | PASS |
| AP2550_007 | Esthetic protection contract with a corrected VIN and owner saves both on the vehicle and the client | Functional · Regression | High | PASS |
| AP2550_008 | GAP contract with a corrected VIN, owner and co-owner saves the VIN and owner; co-owner editable | Functional · Regression | High | PASS |
| AP2550_009 | Creditor contract with a corrected VIN, owner and co-owner saves the VIN and owner; co-owner editable | Functional · Regression | High | PASS |
| AP2550_010 | Roadside contract with a corrected VIN and owner saves both on the vehicle and the client | Functional · Regression | High | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2550_006 — Extended warranty contract with a corrected VIN and owner saves both on the vehicle and the client

| Field | Value |
|---|---|
| **TC ID** | AP2550_006 |
| **Title** | Extended warranty contract with a corrected VIN and owner saves both on the vehicle and the client |
| **Requirement** | AP2550 — REQ-002 ("The VIN is always required and can be updated when changed"; Q-003 Answered — AP-2544 AC "it generates the contract as usual and saves the vin and service date in vehicle", judged on the vehicle details page; the quote page's vehicle row recorded), REQ-006 ("The Owner and Co-owner information can always be updated."; AP-2545 AC "WHEN a dealer generates a contract and is succesfull. THEN it update the quote’s client information"); Q-002 Answered; Q-004 Accepted (VIN format recorded); Q-010 Open (judged before generation only) |
| **Route** | `/quote/{id}/details` → Extended warranty "⋯" → "Generate Contract" → `/quote/{id}/warranty/generate-contract` → submit → `/quote/{id}/details` |
| **Type** | Functional · Regression |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev (v2dev) — execution-log_AP-2550_2026-11-23.md |
| **Result** | ✅ PASS |

**Why this matters:** A dealer who spots a wrong VIN or owner name at check-out must be able to fix it there, and the fix must stick: a corrected VIN that stays only on this contract leaves the inventory vehicle wrong for every later contract, and a corrected owner that never reaches the client puts the old name on the next document. The warranty page calls no third party, so it is the cheapest proof of the saving path.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC550006`, Toyota Corolla 2023, 12000 km, Vehicle Price `18000`, Cylinders `4`, Engine size `1.8` Litre |
| Client and quote (Build Q) | Last name `Ux2550-006`, email `client.stage.2550006@yopmail.com`, quote price `22000` |
| Product | Build W — Extended warranty |
| Changed values | VIN `2T1BURHE0NC550906`; owner Last name `Ux2550-006-Edit`; owner City `Laval` |
| Submit values | Financing company "Avantage Plus Testing" (else the first listed); Start Date kept as pre-filled |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dev dealer portal and add this case's own vehicle (Build V: VIN `2T1BURHE0NC550006`, Toyota, Corolla, Year `2023`, Vehicle Price `18000`, Kilometers `12000`, Cylinders `4`, Engine size `1.8`, other values as in Build V) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC550006". Record the vehicle id |
| 2 | [Pre-Condition] On that vehicle build the client and quote (Build Q: `Ux2550-006`, `client.stage.2550006@yopmail.com`, then quote price `22000`) and the Extended warranty product (Build W) | The quote page shows the vehicle row at CA$22,000.00 and the Extended warranty row with a "⋯" menu. Record the quote id |
| 3 | On the quote page open the Extended warranty row's **"⋯"** menu → **"Generate Contract"** (row-action fallback rule if it is missing). Expand the vehicle part if the VIN is hidden; replace **VIN** with `2T1BURHE0NC550906`; in the owner card replace **Last name** with `Ux2550-006-Edit` and **City** with `Laval` — inline, or through the card's own edit control if the card shows text (record which) | The page opens with HTTP 200, no error page. **REQ-002:** the VIN input accepts the change and shows `2T1BURHE0NC550906`. **REQ-006:** the owner Last name and City accept the change and show `Ux2550-006-Edit` and `Laval`. A value that cannot be changed, or shows something other than what was typed, fails |
| 4 | Choose the submit Financing company if the select shows "Choose" and click **"Generate Contract"** | The page goes to `/quote/{id}/details` with no error page and no HTTP 5xx; the Extended warranty row shows the contract link and no "⋯" menu. Record the contract number, the invoice number and the flash text |
| 5 | [Verification] Open `/vehicle/{vehicleId}/details`, then the quote page `/quote/{id}/details`, then `/quote/{id}/client` (read only — do not save) | (1) **REQ-002:** the vehicle details heading reads "Vehicle VIN:2T1BURHE0NC550906" — the old VIN `2T1BURHE0NC550006` there fails (AP-2544 "saves the vin and service date in vehicle" — the inventory vehicle). The VIN shown in the quote page's vehicle row is recorded, old (`2T1BURHE0NC550006`) or new (`2T1BURHE0NC550906`) — it may read the quote's own vehicle copy; it fails only on an error page, an HTTP 5xx, or a VIN nobody typed (neither of the two). (2) **REQ-006:** the quote page names the client "Check Ux2550-006-Edit", and the client form shows Last name `Ux2550-006-Edit` and City `Laval`; the old values fail. Whether the VIN was re-decoded (make / model refreshed) is recorded (Q-004) |

---

### AP2550_007 — Esthetic protection contract with a corrected VIN and owner saves both on the vehicle and the client

| Field | Value |
|---|---|
| **TC ID** | AP2550_007 |
| **Title** | Esthetic protection contract with a corrected VIN and owner saves both on the vehicle and the client |
| **Requirement** | AP2550 — REQ-002 ("The VIN is always required and can be updated when changed"; Q-003 Answered — AP-2544 AC "saves the vin and service date in vehicle"), REQ-006 ("The Owner and Co-owner information can always be updated."; AP-2545 AC "THEN it update the quote’s client information"); Q-002 Answered; Q-004 Accepted; Q-010 Open (judged before generation only) |
| **Route** | `/quote/{id}/details` → Esthetic protection "⋯" → "Generate Contract" → `/quote/{id}/permaplate-create-contract` → submit → `/quote/{id}/details` |
| **Type** | Functional · Regression |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev (v2dev) — execution-log_AP-2550_2026-11-23.md |
| **Result** | ✅ PASS |

**Why this matters:** The Esthetic page posts its own form (`permaplate_contract`) to its own handler, so a VIN or owner save added to the warranty handler alone would not reach it. Its VIN sat behind "Vehicle details" on Dev, so a dealer must be able to open it and change it.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC550007`, Toyota Corolla 2023, 12000 km, Vehicle Price `18000`, Cylinders `4`, Engine size `1.8` Litre |
| Client and quote (Build Q) | Last name `Ux2550-007`, email `client.stage.2550007@yopmail.com`, quote price `22000` |
| Product | Build E — Esthetic protection |
| Changed values | VIN `2T1BURHE0NC550907`; owner Last name `Ux2550-007-Edit`; owner City `Laval` |
| Submit values | Financing company "AutoCapital Canada" (else the first listed) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dev dealer portal and add this case's own vehicle (Build V: VIN `2T1BURHE0NC550007`, Toyota, Corolla, Year `2023`, Vehicle Price `18000`, Kilometers `12000`, Cylinders `4`, Engine size `1.8`, other values as in Build V) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC550007". Record the vehicle id |
| 2 | [Pre-Condition] On that vehicle build the client and quote (Build Q: `Ux2550-007`, `client.stage.2550007@yopmail.com`, then quote price `22000`) and the Esthetic protection product (Build E) | The quote page shows the vehicle row at CA$22,000.00 and the Esthetic protection row with a "⋯" menu. Record the quote id |
| 3 | On the quote page open the Esthetic protection row's **"⋯"** menu → **"Generate Contract"** (row-action fallback rule if it is missing). Expand the vehicle part if the VIN is hidden; replace **VIN** with `2T1BURHE0NC550907`; in the owner card replace **Last name** with `Ux2550-007-Edit` and **City** with `Laval` — inline, or through the card's own edit control (record which) | The page opens with HTTP 200, no error page. **REQ-002:** the VIN input accepts the change and shows `2T1BURHE0NC550907`. **REQ-006:** the owner Last name and City accept the change and show `Ux2550-007-Edit` and `Laval`. A value that cannot be changed, or shows something other than what was typed, fails |
| 4 | Choose the submit Financing company if the select shows "Choose" and click **"Generate Contract"** | The page goes to `/quote/{id}/details` with no error page and no HTTP 5xx; the Esthetic protection row shows a contract number (`PNA-…`) and no "⋯" menu. Record the contract number, the invoice number and the flash text |
| 5 | [Verification] Open `/vehicle/{vehicleId}/details`, then the quote page `/quote/{id}/details`, then `/quote/{id}/client` (read only — do not save) | (1) **REQ-002:** the vehicle details heading reads "Vehicle VIN:2T1BURHE0NC550907" — the old VIN `2T1BURHE0NC550007` there fails (AP-2544 "saves the vin and service date in vehicle" — the inventory vehicle). The VIN shown in the quote page's vehicle row is recorded, old (`2T1BURHE0NC550007`) or new (`2T1BURHE0NC550907`) — it may read the quote's own vehicle copy; it fails only on an error page, an HTTP 5xx, or a VIN nobody typed (neither of the two). (2) **REQ-006:** the quote page names the client "Check Ux2550-007-Edit", and the client form shows Last name `Ux2550-007-Edit` and City `Laval`; the old values fail. Re-decoding of the VIN is recorded (Q-004) |

---

### AP2550_008 — GAP contract with a corrected VIN, owner and co-owner saves the VIN and owner; co-owner editable

| Field | Value |
|---|---|
| **TC ID** | AP2550_008 |
| **Title** | GAP contract with a corrected VIN, owner and co-owner saves the VIN and owner; co-owner editable |
| **Requirement** | AP2550 — REQ-002 ("The VIN is always required and can be updated when changed"; Q-003 Answered — AP-2544 AC "saves the vin and service date in vehicle"), REQ-006 ("The Owner and Co-owner information can always be updated."; AP-2545 AC "THEN it update the quote’s client information"); Q-002 Answered; Q-004 Accepted; Q-009 Accepted (co-owner saved to the co-applicant — recorded); Q-010 Open (judged before generation only) |
| **Route** | `/quote/{id}/details` → Gap Insurance "⋯" → "Generate Contract" → `/quote/{id}/insurance/create-contract/gap` → submit → `/quote/{id}/details` |
| **Type** | Functional · Regression |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev (v2dev) — execution-log_AP-2550_2026-11-23.md |
| **Result** | ✅ PASS |

**Why this matters:** GAP and Creditor are the only products whose page has a co-owner card, so they are the only place the "Co-owner" half of bullet 4 can be tested. A GAP contract sent to Chubb with a co-borrower the dealer could not correct would cover the wrong person. Whether the corrected co-owner reaches the co-applicant record is not defined by any Story, so it is recorded (Q-009).

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC550008`, Toyota Corolla 2023, 12000 km, Vehicle Price `18000`, Cylinders `4`, Engine size `1.8` Litre |
| Client and quote (Build Q) | Last name `Ux2550-008`, email `client.stage.2550008@yopmail.com`, quote price `22000` |
| Financing (Build F) | DOB `1985-06-15`, `25000`, Residual `0`, Monthly, `60` months, `6.99` %, first company |
| Co-applicant (Build A) | Coowner `Coapp2550-008`, DOB `1987-03-20` |
| Product | Build G — Gap Insurance |
| Changed values | VIN `2T1BURHE0NC550908`; owner Last name `Ux2550-008-Edit`; owner City `Laval`; co-owner Last name `Coapp2550-008-Edit` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dev dealer portal and add this case's own vehicle (Build V: VIN `2T1BURHE0NC550008`, Toyota, Corolla, Year `2023`, Vehicle Price `18000`, Kilometers `12000`, Cylinders `4`, Engine size `1.8`, other values as in Build V) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC550008". Record the vehicle id |
| 2 | [Pre-Condition] On that vehicle build the client and quote (Build Q: `Ux2550-008`, `client.stage.2550008@yopmail.com`, then quote price `22000`), the financing (Build F), the co-applicant (Build A: `Coowner` `Coapp2550-008`) and the Gap Insurance product (Build G) | The quote page shows the vehicle row at CA$22,000.00, the financing with the co-applicant "Coowner Coapp2550-008" and the Gap Insurance row with a "⋯" menu. Record the quote id |
| 3 | On the quote page open the Gap Insurance row's **"⋯"** menu → **"Generate Contract"** (row-action fallback rule if it is missing). Expand the vehicle part if the VIN is hidden; replace **VIN** with `2T1BURHE0NC550908`; in the owner card replace **Last name** with `Ux2550-008-Edit` and **City** with `Laval`; in the co-owner card replace **Last name** with `Coapp2550-008-Edit` — inline, or through the card's own edit control (record which) | The page opens with HTTP 200, no error page, with a co-owner card pre-filled with "Coowner" / "Coapp2550-008" (bullet 4 — the existing co-owner information is what can be updated; AP-2504). **REQ-002:** the VIN input accepts the change and shows `2T1BURHE0NC550908`. **REQ-006:** the owner Last name and City and the co-owner Last name accept the change and show `Ux2550-008-Edit`, `Laval` and `Coapp2550-008-Edit`. A value that cannot be changed, or shows something other than what was typed, fails. No co-owner card at all fails REQ-006 for the co-owner |
| 4 | Click **"Generate Contract"** | Within about 10 s the page goes to `/quote/{id}/details` with no error page and no HTTP 5xx; the Gap Insurance row shows a contract number (`AVPG…`) and no "⋯" menu. Record the contract number and the flash text |
| 5 | [Verification] Open `/vehicle/{vehicleId}/details`, then the quote page `/quote/{id}/details`, then `/quote/{id}/client` (read only — do not save) | (1) **REQ-002:** the vehicle details heading reads "Vehicle VIN:2T1BURHE0NC550908" — the old VIN `2T1BURHE0NC550008` there fails (AP-2544 "saves the vin and service date in vehicle" — the inventory vehicle). The VIN shown in the quote page's vehicle row is recorded, old (`2T1BURHE0NC550008`) or new (`2T1BURHE0NC550908`) — it may read the quote's own vehicle copy; it fails only on an error page, an HTTP 5xx, or a VIN nobody typed (neither of the two). (2) **REQ-006:** the quote page names the client "Check Ux2550-008-Edit", and the client form shows Last name `Ux2550-008-Edit` and City `Laval`; the old values fail. (3) The co-applicant name shown in the quote page's Financing card is recorded — "Coapp2550-008" or "Coapp2550-008-Edit" (Q-009); any other name, or a co-applicant that disappeared, fails as a value nobody entered |

---

### AP2550_009 — Creditor contract with a corrected VIN, owner and co-owner saves the VIN and owner; co-owner editable

| Field | Value |
|---|---|
| **TC ID** | AP2550_009 |
| **Title** | Creditor contract with a corrected VIN, owner and co-owner saves the VIN and owner; co-owner editable |
| **Requirement** | AP2550 — REQ-002 ("The VIN is always required and can be updated when changed"; Q-003 Answered — AP-2544 AC "saves the vin and service date in vehicle"), REQ-006 ("The Owner and Co-owner information can always be updated."; AP-2545 AC "THEN it update the quote’s client information"); Q-002 Answered; Q-004 Accepted; Q-009 Accepted (recorded); Q-010 Open (judged before generation only) |
| **Route** | `/quote/{id}/details` → Creditors insurance "⋯" → "Generate Contract" → `/quote/{id}/insurance/create-contract` → submit → `/quote/{id}/details` |
| **Type** | Functional · Regression |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev (v2dev) — execution-log_AP-2550_2026-11-23.md |
| **Result** | ✅ PASS |

**Why this matters:** The Creditor contract insures the borrower's loan payments; a borrower or co-borrower name the dealer could not correct goes to Chubb as typed on the quote. The page is reached from a different row than GAP and posts a different product, so it gets its own check.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC550009`, Toyota Corolla 2023, 12000 km, Vehicle Price `18000`, Cylinders `4`, Engine size `1.8` Litre |
| Client and quote (Build Q) | Last name `Ux2550-009`, email `client.stage.2550009@yopmail.com`, quote price `22000` |
| Financing (Build F) | DOB `1985-06-15`, `25000`, Residual `0`, Monthly, `60` months, `6.99` %, first company |
| Co-applicant (Build A) | Coowner `Coapp2550-009`, DOB `1987-03-20` |
| Product | Build C — Creditors insurance (Life Decreasing 60, For "Borrower") |
| Changed values | VIN `2T1BURHE0NC550909`; owner Last name `Ux2550-009-Edit`; owner City `Laval`; co-owner Last name `Coapp2550-009-Edit` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dev dealer portal and add this case's own vehicle (Build V: VIN `2T1BURHE0NC550009`, Toyota, Corolla, Year `2023`, Vehicle Price `18000`, Kilometers `12000`, Cylinders `4`, Engine size `1.8`, other values as in Build V) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC550009". Record the vehicle id |
| 2 | [Pre-Condition] On that vehicle build the client and quote (Build Q: `Ux2550-009`, `client.stage.2550009@yopmail.com`, then quote price `22000`), the financing (Build F), the co-applicant (Build A: `Coowner` `Coapp2550-009`) and the Creditors insurance product (Build C) | The quote page shows the vehicle row at CA$22,000.00, the financing with the co-applicant "Coowner Coapp2550-009" and the Creditors insurance row with a "⋯" menu. Record the quote id |
| 3 | On the quote page open the Creditors insurance row's **"⋯"** menu → **"Generate Contract"** (row-action fallback rule if it is missing). Expand the vehicle part if the VIN is hidden; replace **VIN** with `2T1BURHE0NC550909`; in the owner card replace **Last name** with `Ux2550-009-Edit` and **City** with `Laval`; in the co-owner card replace **Last name** with `Coapp2550-009-Edit` — inline, or through the card's own edit control (record which) | The page opens with HTTP 200, no error page, with a co-owner card pre-filled with "Coowner" / "Coapp2550-009" (bullet 4 — the existing co-owner information is what can be updated; AP-2504). **REQ-002:** the VIN input accepts the change and shows `2T1BURHE0NC550909`. **REQ-006:** the owner Last name and City and the co-owner Last name accept the change and show `Ux2550-009-Edit`, `Laval` and `Coapp2550-009-Edit`. A value that cannot be changed, or shows something other than what was typed, fails. No co-owner card at all fails REQ-006 for the co-owner |
| 4 | Click **"Generate Contract"** | Within about 10 s the page goes to `/quote/{id}/details` with no error page and no HTTP 5xx; the Creditors insurance row shows a contract number (`AVP…`) and no "⋯" menu. Record the contract number and the flash text |
| 5 | [Verification] Open `/vehicle/{vehicleId}/details`, then the quote page `/quote/{id}/details`, then `/quote/{id}/client` (read only — do not save) | (1) **REQ-002:** the vehicle details heading reads "Vehicle VIN:2T1BURHE0NC550909" — the old VIN `2T1BURHE0NC550009` there fails (AP-2544 "saves the vin and service date in vehicle" — the inventory vehicle). The VIN shown in the quote page's vehicle row is recorded, old (`2T1BURHE0NC550009`) or new (`2T1BURHE0NC550909`) — it may read the quote's own vehicle copy; it fails only on an error page, an HTTP 5xx, or a VIN nobody typed (neither of the two). (2) **REQ-006:** the quote page names the client "Check Ux2550-009-Edit", and the client form shows Last name `Ux2550-009-Edit` and City `Laval`; the old values fail. (3) The co-applicant name shown in the quote page's Financing card is recorded — "Coapp2550-009" or "Coapp2550-009-Edit" (Q-009); any other name, or a co-applicant that disappeared, fails as a value nobody entered |

---

### AP2550_010 — Roadside contract with a corrected VIN and owner saves both on the vehicle and the client

| Field | Value |
|---|---|
| **TC ID** | AP2550_010 |
| **Title** | Roadside contract with a corrected VIN and owner saves both on the vehicle and the client |
| **Requirement** | AP2550 — REQ-002 ("The VIN is always required and can be updated when changed"; Q-003 Answered — AP-2544 AC "saves the vin and service date in vehicle"), REQ-006 ("The Owner and Co-owner information can always be updated."; AP-2545 AC "THEN it update the quote’s client information"); Q-002 Answered; Q-004 Accepted; Q-010 Open (judged before generation only) |
| **Route** | `/quote/{id}/details` → Roadside Protection "⋯" → "Generate Contract" → `/quote/{id}/road-side-protection-create-contract` → submit → `/quote/{id}/details` |
| **Type** | Functional · Regression |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev (v2dev) — execution-log_AP-2550_2026-11-23.md |
| **Result** | ✅ PASS |

**Why this matters:** The roadside contract is created at AutoShield and cannot be corrected from the portal afterwards, so the VIN and owner the dealer fixes at check-out are the ones that matter most. This case creates one AutoShield contract: record its Contract # and App Number (AP-2543 Q-001), and stop at once if anything shows the production AutoShield server.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC550010`, Toyota Corolla **2022**, **15000** km, Vehicle Price `18000`, Cylinders `4`, Engine size `1.8` Litre |
| Client and quote (Build Q) | Last name `Ux2550-010`, email `client.stage.2550010@yopmail.com`, quote price `22000` |
| Product | Build R — Roadside Protection |
| Changed values | VIN `2T1BURHE0NC550910`; owner Last name `Ux2550-010-Edit`; owner City `Laval` |
| Submit values | Stock number `STK2550010`, Home phone `514-555-0550`, In service date `2022-06-01` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dev dealer portal and add this case's own vehicle (Build V: VIN `2T1BURHE0NC550010`, Toyota, Corolla, Year `2022`, Vehicle Price `18000`, Kilometers `15000`, Cylinders `4`, Engine size `1.8`, other values as in Build V) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC550010". Record the vehicle id |
| 2 | [Pre-Condition] On that vehicle build the client and quote (Build Q: `Ux2550-010`, `client.stage.2550010@yopmail.com`, then quote price `22000`) and the Roadside Protection product (Build R) | The quote page shows the vehicle row at CA$22,000.00 and the Roadside Protection row with a "⋯" menu. Record the quote id and the tier |
| 3 | On the quote page open the Roadside Protection row's **"⋯"** menu → **"Generate Contract"** (row-action fallback rule if it is missing). Expand the vehicle part if the VIN is hidden; replace **VIN** with `2T1BURHE0NC550910`; in the owner card replace **Last name** with `Ux2550-010-Edit` and **City** with `Laval` — inline, or through the card's own edit control (record which) | The page opens with HTTP 200, no error page. **REQ-002:** the VIN input accepts the change and shows `2T1BURHE0NC550910`. **REQ-006:** the owner Last name and City accept the change and show `Ux2550-010-Edit` and `Laval`. A value that cannot be changed, or shows something other than what was typed, fails |
| 4 | Fill Stock number `STK2550010`, Home phone `514-555-0550` (if not already dashed) and In service date `2022-06-01`, and click **"Generate Contract"** (wait up to 60 s) | The page goes to `/quote/{id}/details` with no error page and no HTTP 5xx; the Roadside Protection row shows "Contract #N" and no "⋯" menu. Open the contract link and record the Contract ID, the App Number and the VIN it shows (AP-2543 Q-001); record the flash text |
| 5 | [Verification] Open `/vehicle/{vehicleId}/details`, then the quote page `/quote/{id}/details`, then `/quote/{id}/client` (read only — do not save) | (1) **REQ-002:** the vehicle details heading reads "Vehicle VIN:2T1BURHE0NC550910" — the old VIN `2T1BURHE0NC550010` there fails (AP-2544 "saves the vin and service date in vehicle" — the inventory vehicle). The VIN shown in the quote page's vehicle row is recorded, old (`2T1BURHE0NC550010`) or new (`2T1BURHE0NC550910`) — it may read the quote's own vehicle copy; it fails only on an error page, an HTTP 5xx, or a VIN nobody typed (neither of the two). (2) **REQ-006:** the quote page names the client "Check Ux2550-010-Edit", and the client form shows Last name `Ux2550-010-Edit` and City `Laval`; the old values fail. The VIN on the AutoShield contract (step 4) is recorded |

---

## Coverage Matrix

_Which test cases check which requirement. A requirement with no test case beside it is
one we currently have no way of proving works._

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| REQ-001 — bullet 1 "The VIN is always required": an empty VIN is refused, all five products | — | AP2550_001 – _005, _011 | — | AP2550_001 – _005 |
| REQ-002 — bullet 1 "can be updated when changed": the changed VIN is saved on the vehicle | AP2550_006 – _010, _012 | — | AP2550_012 (a refused submit keeps the typed VIN) | AP2550_006 – _010 |
| REQ-003 — bullet 2 "an error count on each card when form is invalid" | AP2550_001 – _005 (vehicle card) | AP2550_011 (three cards at once), AP2550_014 (owner and co-owner cards) | AP2550_012 (owner card after a changed VIN) | — |
| REQ-004 — bullet 2 "if the input is hidden … not be collapsed to show the error" | AP2550_001 – _005 | AP2550_011 | — | — |
| REQ-005 — bullet 3 "all specific field for the contract are shown in the “Product summary”" | AP2550_001 (warranty), _002 (Esthetic), _005 (Roadside); _003, _004 (GAP / Creditor recorded) | — | — | AP2550_001 – _005 |
| REQ-006 — bullet 4 "The Owner and Co-owner information can always be updated." | AP2550_006 – _010 (owner), _008, _009 (co-owner), _012 | AP2550_014 (co-owner emptied) | AP2550_013 (after the contract exists — recorded, Q-010) | AP2550_006 – _010 |

---

## Revisions

| Date | TC ID | Change | Reason |
|---|---|---|---|
| 2026-11-19 | AP2550_006 – _010 | Step 5 part (1): the VIN is judged only on `/vehicle/{vehicleId}/details` (heading "Vehicle VIN:2T1BURHE0NC5509NN"; the old VIN there fails). The quote page's vehicle-row VIN is now recorded — old or new; it fails only on an error page, an HTTP 5xx or a VIN nobody typed | R2 round 1 F-1 (Blocker): the only source, AP-2544 "saves the vin and service date in vehicle", names the inventory vehicle; the quote row may read the quote's own `quote_vehicle` copy |
| 2026-11-19 | AP2550_006 | Requirement field: "judged on the vehicle page and the quote page" → "judged on the vehicle details page; the quote page's vehicle row recorded" | R2 round 1 F-1 |
| 2026-11-19 | AP2550_008, _009 | Step 3: added the source of the co-owner pre-fill expectation "(bullet 4 — the existing co-owner information is what can be updated; AP-2504)" | R2 round 1 F-3 (Minor) |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2550_006 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_006-step5-VehicleDetailsNewVin_Nov23_pass.png` |
| AP2550_007 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_007-step5-VehicleDetailsNewVin_Nov23_pass.png` |
| AP2550_008 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_008-step5-QuotePageClientVinCoapp_Nov23_pass.png` |
| AP2550_009 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_009-step5-QuotePageClientVinCoapp_Nov23_pass.png` |
| AP2550_010 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_010-step4-AutoShieldContract2836_Nov23_pass.png` |
