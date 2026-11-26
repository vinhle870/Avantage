# Test Cases — AP2550 (File 3 of 3)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2550 — Update the checkout ux (the five quote products' Generate Contract pages: VIN required and changeable, an error count on each card, hidden inputs shown on error, contract fields in the "Product summary", owner and co-owner always editable)
**Source:** requirements/AP-2550-update-the-checkout-ux.md · qa-artifacts/1-requirements-analysis/AP-2550_requirements-analysis.md (Gate A approved, R1 round 2, rule A3) · qa-artifacts/2-test-plan/AP-2550_test-plan.md
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2550_011 to AP2550_014 (4 test cases)
**Coverage:** Negative · Edge-case · UI (REQ-003 across several cards, REQ-004, REQ-002 through a refused submit, REQ-006 after generation and on the co-owner card)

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
| AP2550_011 | Warranty contract page with errors in three cards shows each card's own error count and opens the hidden VIN | Negative · UI | High | FAIL |
| AP2550_012 | Warranty contract page keeps a corrected VIN through a refused submit and saves it with the next submit | Edge-case · Functional | Medium | PASS |
| AP2550_013 | After each product's contract exists, its contract page address opens without an error (owner editing recorded) | Edge-case | Low | PASS |
| AP2550_014 | GAP contract page with an owner and a co-owner field emptied counts one error on each of the two cards | Negative · UI | Medium | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2550_011 — Warranty contract page with errors in three cards shows each card's own error count and opens the hidden VIN

| Field | Value |
|---|---|
| **TC ID** | AP2550_011 |
| **Title** | Warranty contract page with errors in three cards shows each card's own error count and opens the hidden VIN |
| **Requirement** | AP2550 — REQ-003 ("Add an error count on each card when form is invalid." — "each card", several at once), REQ-004 ("if the input is hidden, the content will be not be collapsed to show the error."), REQ-001 ("The VIN is always required"); Q-005, Q-006 Accepted (wording, count look and error-free cards recorded) |
| **Route** | `/quote/{id}/details` → Extended warranty "⋯" → "Generate Contract" → `/quote/{id}/warranty/generate-contract` → submit |
| **Type** | Negative · UI |
| **Priority** | High |
| **Status** | FAIL |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev (v2dev) — execution-log_AP-2550_2026-11-23.md |
| **Result** | ❌ FAIL — step 4: the collapsed "Financing information" card shows count "1" with no error inside (5 counted for 4 messages; REQ-003, Q-006). Reclassified by R3 round 1 F-1 |

**Why this matters:** AP2550_001 – _005 put one error in one card, so a count that is page-wide, or always "1", would still pass them. Here three cards hold different numbers of errors at the same time (vehicle 1, owner 2, summary 1 if those fields are required on the build), so only a count worked out card by card passes. The quote has a financing so that the read-only financing card is also on the page as an error-free card.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC550011`, Toyota Corolla 2023, 12000 km, Vehicle Price `18000`, Cylinders `4`, Engine size `1.8` Litre |
| Client and quote (Build Q) | Last name `Ux2550-011`, email `client.stage.2550011@yopmail.com`, quote price `22000` |
| Financing (Build F) | DOB `1985-06-15`, `25000`, Residual `0`, Monthly, `60` months, `6.99` %, first company |
| Product | Build W — Extended warranty |
| Fields emptied | VIN (vehicle card); owner Last name and owner City (owner card); Financing company set to "Choose" (summary section). The Start Date is **not** emptied (an empty Start Date answers HTTP 500 on Dev) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dev dealer portal and add this case's own vehicle (Build V: VIN `2T1BURHE0NC550011`, Toyota, Corolla, Year `2023`, Vehicle Price `18000`, Kilometers `12000`, Cylinders `4`, Engine size `1.8`, other values as in Build V) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC550011". Record the vehicle id |
| 2 | [Pre-Condition] On that vehicle build the client and quote (Build Q: `Ux2550-011`, `client.stage.2550011@yopmail.com`, then quote price `22000`), the financing (Build F) and the Extended warranty product (Build W) | The quote page shows the vehicle row at CA$22,000.00, the financing and the Extended warranty row with a "⋯" menu. Record the quote id |
| 3 | On the quote page open the Extended warranty row's **"⋯"** menu → **"Generate Contract"** (row-action fallback rule if it is missing). Record whether the VIN is hidden. Expand the toggle if needed and clear **VIN**; clear the owner **Last name** and **City**; set the summary's **Financing company** to "Choose"; collapse the toggle again if it was collapsed; click **"Generate Contract"** | The page comes back at the same address — no redirect, no "Invoice #N … is created", no error page, no HTTP 5xx. An error message is shown for the VIN (**REQ-001**). Every error message shown, and the field it belongs to, is recorded (wording — Q-005). The values not emptied are still shown |
| 4 | [Verification] **Without clicking anything**, check every card on the page that came back (screenshot of the whole page and of each card with an error), then open the quote page `/quote/{id}/details` | (1) **REQ-003:** each card that shows at least one error shows a count equal to the number of error messages inside **that** card — expected on Dev: vehicle card `1`, owner card `2`, summary section `1` when Last name, City and Financing company are required on the build. A card with an error and no count, a count that differs from its own card's errors (for example the page total on every card), or one count for the whole page fails. What the error-free financing card shows is recorded (Q-006). (2) **REQ-004:** if the VIN was hidden in step 3, the VIN input and its error are visible without any click; otherwise record "REQ-004 not applicable on this page". (3) On the quote page the Extended warranty row still has its "⋯" menu and no contract |

---

### AP2550_012 — Warranty contract page keeps a corrected VIN through a refused submit and saves it with the next submit

| Field | Value |
|---|---|
| **TC ID** | AP2550_012 |
| **Title** | Warranty contract page keeps a corrected VIN through a refused submit and saves it with the next submit |
| **Requirement** | AP2550 — REQ-002 ("The VIN is always required and can be updated when changed"; Q-003 Answered — AP-2544 AC "saves the vin and service date in vehicle"), REQ-003 ("Add an error count on each card when form is invalid."), REQ-006 ("The Owner and Co-owner information can always be updated."; AP-2545 AC "THEN it update the quote’s client information"); Q-006 Accepted (what the error-free vehicle card shows is recorded) |
| **Route** | `/quote/{id}/details` → Extended warranty "⋯" → "Generate Contract" → `/quote/{id}/warranty/generate-contract` → refused submit → corrected submit → `/quote/{id}/details` |
| **Type** | Edge-case · Functional |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev (v2dev) — execution-log_AP-2550_2026-11-23.md |
| **Result** | ✅ PASS |

**Why this matters:** Dealers often correct the VIN and miss another required field. If the refused page comes back with the original VIN, the dealer's correction is silently lost and the next submit saves the wrong VIN on the vehicle — exactly what bullet 1 is meant to prevent. Losing a typed value is an objective fault whatever the open questions say.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC550012`, Toyota Corolla 2023, 12000 km, Vehicle Price `18000`, Cylinders `4`, Engine size `1.8` Litre |
| Client and quote (Build Q) | Last name `Ux2550-012`, email `client.stage.2550012@yopmail.com`, quote price `22000` |
| Product | Build W — Extended warranty |
| Changed VIN | `2T1BURHE0NC550912` |
| Owner Last name | emptied for the first submit, then `Ux2550-012-Edit` |
| Submit values | Financing company "Avantage Plus Testing" (else the first listed); Start Date kept as pre-filled |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dev dealer portal and add this case's own vehicle (Build V: VIN `2T1BURHE0NC550012`, Toyota, Corolla, Year `2023`, Vehicle Price `18000`, Kilometers `12000`, Cylinders `4`, Engine size `1.8`, other values as in Build V) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC550012". Record the vehicle id |
| 2 | [Pre-Condition] On that vehicle build the client and quote (Build Q: `Ux2550-012`, `client.stage.2550012@yopmail.com`, then quote price `22000`) and the Extended warranty product (Build W) | The quote page shows the vehicle row at CA$22,000.00 and the Extended warranty row with a "⋯" menu. Record the quote id |
| 3 | On the quote page open the Extended warranty row's **"⋯"** menu → **"Generate Contract"** (row-action fallback rule if it is missing). Expand the vehicle part if the VIN is hidden and replace **VIN** with `2T1BURHE0NC550912`; clear the owner **Last name**; choose the submit Financing company if it shows "Choose"; click **"Generate Contract"** | The page comes back at the same address with an error for the Last name — no redirect, no invoice, no error page, no HTTP 5xx. **REQ-002:** the VIN input still shows `2T1BURHE0NC550912` (open the vehicle part if needed and record whether it had to be opened); the original `2T1BURHE0NC550012`, an empty VIN or any other value fails. **REQ-003:** the owner card shows an error count equal to its errors (`1`); what the vehicle card shows now that its VIN is valid is recorded (Q-006) |
| 4 | Type `Ux2550-012-Edit` in the owner **Last name** (do not retype the VIN) and click **"Generate Contract"** | The page goes to `/quote/{id}/details` with no error page and no HTTP 5xx; the Extended warranty row shows the contract link and no "⋯" menu. Record the contract number, the invoice number and the flash text |
| 5 | [Verification] Open `/vehicle/{vehicleId}/details`, then `/quote/{id}/client` (read only — do not save) | **REQ-002:** the vehicle details heading reads "Vehicle VIN:2T1BURHE0NC550912" — the original `2T1BURHE0NC550012` fails. **REQ-006:** the client form shows Last name `Ux2550-012-Edit` |

---

### AP2550_013 — After each product's contract exists, its contract page address opens without an error (owner editing recorded)

| Field | Value |
|---|---|
| **TC ID** | AP2550_013 |
| **Title** | After each product's contract exists, its contract page address opens without an error (owner editing recorded) |
| **Requirement** | AP2550 — REQ-006 ("The Owner and Co-owner information can **always** be updated."); Q-010 Open (Judgement — "always" after a contract exists is **record-only**: only an error page or HTTP 5xx fails) |
| **Route** | The five Generate Contract addresses, typed for the quotes of AP2550_006 – _010 after their contracts exist |
| **Type** | Edge-case |
| **Priority** | Low |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev (v2dev) — execution-log_AP-2550_2026-11-23.md |
| **Result** | ✅ PASS |

**Why this matters:** "Always" may or may not reach past the moment the contract is made (Q-010), and the product owner needs to see what each product offers today before answering. On Dev, a typed Esthetic or Roadside address redirects once the contract exists, and a typed GAP address showed a flash naming the wrong product. Nothing is submitted here — a second contract must never be created.

**Test Data:**

| Variable | Value |
|---|---|
| Quotes read | The quote ids recorded by AP2550_006 (warranty), _007 (Esthetic), _008 (GAP), _009 (Creditor) and _010 (Roadside), each holding the contract that case created. No record is created |
| Typing probe | `X` typed at the end of the owner Last name and deleted again — never submitted |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dev dealer portal and take from the execution log the quote id and contract number left by AP2550_006, _007, _008, _009 and _010 | Each of the five quotes shows its contract on its product row and no "⋯" menu. A case that left no contract makes its part of this case "not run — no contract from AP2550_0NN"; if none of the five left a contract, the case is BLOCKED "no contract from AP2550_006 – _010" |
| 2 | Type `/quote/{quote of 006}/warranty/generate-contract?_locale=en`, then `/quote/{quote of 007}/permaplate-create-contract?_locale=en`. On each, if a page with owner inputs opens, type `X` at the end of the owner Last name and delete it; **never click "Generate Contract"** | No error page and no HTTP 5xx (a 5xx fails). For each address record where it lands (the same page, a redirect target and its flash text) and, where owner inputs show, whether they accept typing (Q-010) |
| 3 | Do the same with `/quote/{quote of 008}/insurance/create-contract/gap?_locale=en` and `/quote/{quote of 009}/insurance/create-contract?_locale=en` | No error page and no HTTP 5xx. Landing page, flash text (Dev showed "Creditor insurance already created" for a GAP address on 2026-11-03) and owner / co-owner editing are recorded (Q-010) |
| 4 | Do the same with `/quote/{quote of 010}/road-side-protection-create-contract?_locale=en` | No error page and no HTTP 5xx. Landing page (Dev redirected to `/quote/{id}/auto-shield-contract/{contractId}` on 2026-11-07) and owner editing are recorded (Q-010) |
| 5 | [Verification] Open the five quote pages again | Each quote still shows exactly the one contract its case created on its product row — no second contract, invoice or AutoShield contract. None of the five addresses showed an error page or HTTP 5xx. The outcome per product (redirect / page with editable owner / page with read-only owner) is recorded for Q-010 |

---

### AP2550_014 — GAP contract page with an owner and a co-owner field emptied counts one error on each of the two cards

| Field | Value |
|---|---|
| **TC ID** | AP2550_014 |
| **Title** | GAP contract page with an owner and a co-owner field emptied counts one error on each of the two cards |
| **Requirement** | AP2550 — REQ-003 ("Add an error count on each card when form is invalid." — owner and co-owner cards), REQ-006 ("The Owner and Co-owner information can always be updated." — the co-owner value accepts a change, here emptying it); Q-005, Q-006 Accepted (recorded) |
| **Route** | `/quote/{id}/details` → Gap Insurance "⋯" → "Generate Contract" → `/quote/{id}/insurance/create-contract/gap` → submit |
| **Type** | Negative · UI |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev (v2dev) — execution-log_AP-2550_2026-11-23.md |
| **Result** | ✅ PASS |

**Why this matters:** The owner and co-owner cards hold fields with the same names (First name, Last name). A count built from field names rather than from each card's own content would put both errors on one card. A dealer told "2 errors" on the owner card would search it in vain for the co-owner's missing name.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC550014`, Toyota Corolla 2023, 12000 km, Vehicle Price `18000`, Cylinders `4`, Engine size `1.8` Litre |
| Client and quote (Build Q) | Last name `Ux2550-014`, email `client.stage.2550014@yopmail.com`, quote price `22000` |
| Financing (Build F) | DOB `1985-06-15`, `25000`, Residual `0`, Monthly, `60` months, `6.99` %, first company |
| Co-applicant (Build A) | Coowner `Coapp2550-014`, DOB `1987-03-20` |
| Product | Build G — Gap Insurance |
| Fields emptied | Owner **First name**; co-owner **Last name** |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dev dealer portal and add this case's own vehicle (Build V: VIN `2T1BURHE0NC550014`, Toyota, Corolla, Year `2023`, Vehicle Price `18000`, Kilometers `12000`, Cylinders `4`, Engine size `1.8`, other values as in Build V) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC550014". Record the vehicle id |
| 2 | [Pre-Condition] On that vehicle build the client and quote (Build Q: `Ux2550-014`, `client.stage.2550014@yopmail.com`, then quote price `22000`), the financing (Build F), the co-applicant (Build A: `Coowner` `Coapp2550-014`) and the Gap Insurance product (Build G) | The quote page shows the financing with the co-applicant "Coowner Coapp2550-014" and the Gap Insurance row with a "⋯" menu. Record the quote id |
| 3 | On the quote page open the Gap Insurance row's **"⋯"** menu → **"Generate Contract"** (row-action fallback rule if it is missing). Clear the owner **First name** and the co-owner **Last name** (inline, or through the card's own edit control — record which) and click **"Generate Contract"** | Both fields accept being emptied (**REQ-006**). The page comes back at the same address — no redirect, no "Chubb insurance contract created successfully", no error page, no HTTP 5xx. An error message is shown for the owner First name and one for the co-owner Last name (wording recorded, Q-005). The other values are still shown |
| 4 | [Verification] **Without clicking anything**, check the owner card and the co-owner card (screenshot of both), then open the quote page `/quote/{id}/details` | **REQ-003:** the owner card shows an error count equal to the errors inside it (`1`) and the co-owner card shows an error count equal to the errors inside it (`1`); a card with an error and no count, a `2` on either card, or one count for both fails. What the error-free vehicle card and summary show is recorded (Q-006). On the quote page the Gap Insurance row still has its "⋯" menu and no contract number |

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

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2550_011 | ❌ FAIL | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_011-step4-FinancingCardCount1NoError_Nov23_fail.png` |
| AP2550_012 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_012-step3-VinKeptAfterOpening_Nov23_pass.png` |
| AP2550_013 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_013-step2-Quote6994WarrantyPageOpens_Nov23_pass.png` |
| AP2550_014 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/AP2550_014-step4-OwnerCoownerCounts_Nov23_pass.png` |
