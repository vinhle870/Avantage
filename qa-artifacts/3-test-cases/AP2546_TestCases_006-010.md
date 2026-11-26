# Test Cases — AP2546 (File 2 of 3)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2546 — Standardize the Financing section when generating a contract (the "Financing information" section on the five products' Generate Contract pages)
**Source:** requirements/AP-2546-standardize-the-financing-section-when-generating.md · qa-artifacts/1-requirements-analysis/AP-2546_requirements-analysis.md (Gate A approved, R1 round 2) · qa-artifacts/2-test-plan/AP-2546_test-plan.md
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2546_006 to AP2546_010 (5 test cases)
**Coverage:** Edge-case · Negative · Regression (REQ-001, REQ-002) · Functional · Negative · UI (REQ-003, REQ-004 — Roadside)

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
| **Not under test** | The quote page **header** "Generate Contract" → `/quote/{id}/checkout` (AP-2551 / AP-2559 / AP-2560 / AP-2567). Never use it to reach a product page. If an executor lands there, record what it shows; never judge it (Q-001, Q-002). AP-2559's "card is not visible" rule applies only there | Requirements analysis Q-001, Q-002 |
| **Row-action fallback rule** | If a product row's "⋯" menu has no "Generate Contract", record it with a screenshot, type that product's address from *Pages under test* (add `?_locale=en`) and continue the case. The case is **BLOCKED "Generate Contract address does not open the page"** only if the typed address also fails to open the product's page (for example it redirects elsewhere). An error page or HTTP 5xx on either route is a **FAIL** | Batch design rule 2026-11-19 |
| **Financing section — what is judged (REQ-001, REQ-002)** | On the warranty, Esthetic, GAP and creditor pages: (a) a section headed "Financing information" is present; (b) **as the page loads** it shows a resume (a summary) of the quote's financing — its text, parts and order are recorded, never required to be one line (Q-003), and **each value it shows must equal the quote's financing** (company, amount `25,000`, term `60` months, rate `6.99` %, payment `494.91` Monthly); (c) the detailed content is **collapsed** — the detail rows are not visible until the control is used; (d) the control that reveals them is labelled **"More"** — "Financing details", a bare chevron or any other label fails REQ-002 (Q-004), and whether the content still opens is recorded; (e) once revealed, the details show the quote's financing values: company, amount, payment frequency, term, residual `0`, interest rate (rows shown recorded against image A2: Financing company, Creditor address, Net amount financed including RDPRM, Payment frequency, Due type, Financing type, Loan term, Residual value, Interest rate). Raw codes such as `FREQUENCY_MONTHLY` / `TYPE_FINANCING` are known bug AP-2538 — recorded and linked, not judged here | Requirements analysis REQ-001, REQ-002; test plan §3.2 |
| **Roadside financing — what is judged (REQ-003, REQ-004)** | The roadside page keeps a financing **form** (not the resume and "More" of REQ-001). Which field set it shows is recorded (Q-008): the quote's financing form (Date of birth, Province, Type, Net amount, Residual, Payment frequency, Term, Interest rate, Financing company) or the roadside fields (Purchase type, Financed amount, Interest rate, Financing company). Judged under both readings: every financing field shown is **pre-filled with the quote's value** (Type "Financing" → a Purchase type of FINANCE; CASH, "Choose" or empty differs from the quote's financing and fails); every financing field other than "Financing company" **cannot be typed into or changed**; "Financing company" is **pre-filled** — not "Choose", not empty (Q-006) — and **can be changed**. Whether "Financing company" is required is **recorded only** (Q-011). A pre-fill or lender fault is a FAIL that Gate C checks against **AP-2554**. Ken Nguyen's AP-2554 comment is context only, never an expected result | Requirements analysis REQ-003, REQ-004; batch design rules |
| **Judging rules** | **Record-only / record-and-accept** steps (Q-003, Q-005, Q-007, Q-008, Q-009, Q-011) record what the build shows and fail **only** on an objective fault — an error page, an HTTP 5xx, a value lost, a value shown that differs from the one entered, a value nobody entered — or where AP-2546's acceptance-criteria text states a different result. A value merely different from one seen on an earlier day is never a failure. **Setup steps** are met by the saved state (the record exists with its values), never by flash wording; flash text is recorded, never judged | Requirements analysis; test plan §3.2 |
| **Viewport** | 1280 × 800 | `navigation` |
| **Environment** | **Dev** (v2dev) — dealer portal URL from the `env` source's "Dev Environment" section (registry `execution_env`). Write "Environment: Dev" in the execution log header | `env` |
| **Login** | The shared dealer account (dealer 1380, "Test QA staging") named in the `env` source's Dev section; its password is read there at run time and never written into a log, a step or a screenshot name | `env` |
| **Test data** | No pre-existing record is used. Every vehicle, client, quote, financing, product and contract is built by its own case (values below). **Vehicle 915 and every vehicle, quote or contract of another ticket are never opened at a contract page**, and vehicle 915's VIN is never changed | `test-data` |
| **Language** | EN. Add `?_locale=en` to the first dealer URL of each case; it switches the session to English | `domain` (quote-creation.md) |
| **AutoShield (roadside)** | Generating a roadside contract calls AutoShield. It is allowed, but **log every contract id** (Contract #N, App Number) in the execution log. If the contract details page or the response shows that Dev reached AutoShield's **production** service (AP-2543 Q-001, open), stop every remaining roadside case, record the ids already created and report it | Batch design rules 2026-11-19 |
| **Leaves behind** | Per case: one inventory vehicle (`2T1BURHE0NC546NNN`), one client (`client.stage.2546NNN@yopmail.com`), one quote, one financing (not AP2546_005 and _011) and one product. AP2546_007 leaves one Esthetic contract and its invoice; AP2546_010 one AutoShield roadside contract; AP2546_009 one more if its submit is accepted. No mail is sent. The `cleanup` source is missing — nothing is removed. Record every id in the execution log | `cleanup` (missing) |

**Numbering.** `NNN` is the case number (`001`–`011`). On a re-run of the same case add 100 to
`NNN` (`101`, `102`, …) for the VIN, the inbox, the last name and the Stock number, so no record of
an earlier run is reused.

**Build V — the case's own inventory vehicle.** Open `/vehicle/new/edit/PASSENGER?_locale=en`
("Add a vehicle"): VIN `2T1BURHE0NC546NNN` (do not press the VIN lookup button), Brand "Toyota"
(wait about 1.5 s for the Model list), Model "Corolla", Year `2023`, Vehicle Price `18000`,
Kilometers `12000`, Condition left at its default, Fuel type "GASOLINE", Transmission "Automatic",
Cylinders `4`, Engine size `1.8`, Engine size unit "Litre", Designation "Particular", Turbo engine /
4x4 / All Wheel Drive unticked, manufacturer-warranty fields empty → **Save**. Expected:
`/vehicle/{vehicleId}/details` with heading "Vehicle VIN:2T1BURHE0NC546NNN". Record the vehicle id.
**Roadside cases (AP2546_008 – _011) use Year `2022` and Kilometers `15000`** — AutoShield offers its
tiers for a 2022 Corolla on Dev.

**Build Q — client and quote on that vehicle.** On `/vehicle/{vehicleId}/details` click **Create
quote**: First name `Financing`, Last name `Fin2546-NNN`, Email `client.stage.2546NNN@yopmail.com`,
Address `300 Rue Test`, City `Montréal`, Province `Québec`, Postal code `H2X 1Y4`, Home phone
`5145550546`, Work phone `5145550547`, tick "I confirm that I have provided a copy of FORM-L25, …"
(leave "Send a copy of the privacy policy…" unticked) → **Save**. Expected: `/quote/{id}/details`
with the vehicle attached; record the quote id. Then open `/quote/{id}/vehicle`, set Price `22000`,
keep the pre-filled Delivery date → **Save**. Expected: the quote page's vehicle row shows
CA$22,000.00.

**Build F — the quote's financing.** Open `/quote/{id}/financing`: Date of birth `1985-06-15`
(never empty — an empty one turns into today's date on Dev), Province `Québec`, Type "Financing",
Net amount financed including RDPRM `25000`, Residual `0`, Payment frequency "Monthly", Term months
`60`, Interest rate `6.99`, Financing company **"AutoCapital Canada"** (if it is not listed, the
first company; record it) → **Save**. **Roadside cases** choose instead the first of "Desjardins",
"BMO", "Banque Scotia" that the list offers (these names are also on AutoShield's lender list), else
"AutoCapital Canada"; record the exact name chosen. Expected: the quote page's Financing card shows
Financing, 25,000, Residual 0, 60 months, 6.99 %, payment about 494.91 Monthly. Record the payment
amount shown — it is the payment value the resume must carry.

**Product builds — one per case.**

| Build | Product | Values | Expected saved state |
|---|---|---|---|
| **W** | Extended warranty | Quote page → red **+** on the "Extended warranty" row (a modal): the first program listed and its first term radio (record both), Sale price `1500` → **Save** | The Extended warranty row shows the program and a "⋯" menu |
| **E** | Esthetic protection | Open `/quote/{id}/permaplate` as a page: the first term radio (record it), tick the first enabled option by clicking its label (record it) → **Save** | The Esthetic protection row shows the term and a "⋯" menu |
| **G** | Gap Insurance | Open `/quote/{id}/gap-insurance` as a page: Rate table "TGGAP", Language "English", Tax exempt "No", Gap Term `60` → **Get Quote** | The Gap Insurance row shows a premium and a "⋯" menu |
| **C** | Creditors insurance | Open `/quote/{id}/insurance` as a page: Language "English", Tax exempt "No", Form "Monthly Premium PM30", Life "Decreasing", term `60`, For "Borrower" → **Get Quote** | The Creditors insurance row shows a monthly premium and a "⋯" menu |
| **R** | Roadside Protection | Quote page → red **+** on the "Roadside Protection" row (a modal): Make "Toyota" (pick it on the hidden native select `quote_auto_shield_make_model[vehicleMake]` if the widget does not open), Model "Corolla", keep VIN and Year → **Continue**; choose the first tier listed (record it), Policy Sale price `250` → **Save** | The Roadside Protection row shows a "⋯" menu |

**Values needed to submit a page** (test data, not under test): Esthetic protection — Product
Summary "Financing company" "AutoCapital Canada" if listed, else the first company; keep the
pre-filled Start Date. Roadside — Stock number `STK2546NNN`, Home phone typed as `514-555-0546` if it
is not already dashed, In service date `2022-06-01` (the same year as the vehicle; wherever the page
puts the input — vehicle card or Product Summary). The roadside submit takes 20–30 s — wait up to
60 s for the quote page.

**Known defects.** **AP-2538** (raw codes `FREQUENCY_*` / `TYPE_*` in the financing details),
**AP-2554** (High, In Progress — roadside financing not pre-filled and editable, lender list not the
quote's), **AP-2512** (Esthetic PDF HTTP 500), **AP-2539** (Chubb GAP / creditor PDF HTTP 500),
**AP-2459** (Product Summary "Financing company" required on the Esthetic page — regression). No case
opens a PDF. A fault at the step under test that matches one of these is still a FAIL; Gate C links
it instead of filing a new bug. A setup step stopped by a filed bug is BLOCKED naming it. A login
failure, timeout or HTTP 5xx before the step under test is BLOCKED (environment), after one retry. A
product Dev does not offer for the new vehicle (no warranty program, no Esthetic term, no roadside
tier) is **BLOCKED "test data not on Dev: <product> for Toyota Corolla <year>"**, never FAIL.

**Known blockers** — None. No question is Blocking. Q-008, Q-009 and Q-011 (Open, Judgement) are
handled by the roadside judging rule above and by the record-only parts of AP2546_008 – _010; Q-010
(Info) changes no result.

> **Write-back owed after s4:** the financing section of the five Generate Contract pages as Dev
> shows it (heading, resume text, collapse, control label, detail rows; roadside field set, pre-fill,
> read-only state, lender list), and where a roadside contract shows its lender — to the `domain`
> source (`quote-creation.md`) as a dated Dev entry; the vehicles, quotes and contracts created — to
> `test-data`.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2546_006 | Esthetic contract page: the financing summary keeps the quote's values after a second click and a refused submit | Edge-case · Negative · Regression | Medium | PASS |
| AP2546_007 | Esthetic contract is still generated from the redesigned page and the quote's financing keeps its values | Regression · Functional | High | PASS |
| AP2546_008 | Roadside contract page: financing form pre-filled from the quote, only the financing company can be changed | Functional · Negative · UI | High | FAIL |
| AP2546_009 | Roadside contract page with the financing company emptied: the submit is handled without an error page | Negative | Medium | PASS |
| AP2546_010 | Roadside contract generated with another lender keeps that lender and leaves the quote's financing unchanged | Functional · Regression | High | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2546_006 — Esthetic contract page: the financing summary keeps the quote's values after a second click and a refused submit

| Field | Value |
|---|---|
| **TC ID** | AP2546_006 |
| **Title** | Esthetic contract page: the financing summary keeps the quote's values after a second click and a refused submit |
| **Requirement** | AP2546 — REQ-001 (AC 1 "the detailed content is collapsed"), REQ-002 (AC 2 "WHEN the dealer click on “More” THEN the content is revealed"); Q-007 Info, Accepted (second click and state after a refused submit — recorded and accepted); regression AP-2459 (Product Summary "Financing company" required on the Esthetic page) |
| **Route** | `/quote/{id}/details` → Esthetic protection "⋯" → "Generate Contract" → `/quote/{id}/permaplate-create-contract` |
| **Type** | Edge-case · Negative · Regression |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev (execution-log_AP-2546_2026-11-23.md) |
| **Result** | PASS — Second click hides; blank company refused (AP-2459 holds); values kept |

**Why this matters:** A dealer often opens the details, closes them, then submits with something missing. No Story says whether the section stays open (Q-007), so that is recorded and accepted; but the summary and details must still carry the quote's values after the page comes back — a lost or changed value is an objective fault. The refused submit also re-checks that a blank Product Summary "Financing company" is still refused on the Esthetic page (AP-2459).

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC546006`, Toyota Corolla 2023, 12000 km, inventory price `18000` |
| Client and quote (Build Q) | Last name `Fin2546-006`, email `client.stage.2546006@yopmail.com`, quote price `22000` |
| Financing (Build F) | DOB `1985-06-15`, Québec, Financing, `25000`, Residual `0`, Monthly, `60` months, `6.99` %, "AutoCapital Canada" (else the first company — recorded) |
| Product | Build E — Esthetic protection |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dev dealer portal and add this case's own vehicle (Build V: VIN `2T1BURHE0NC546006`, Toyota, Corolla, Year `2023`, Vehicle Price `18000`, Kilometers `12000`, other values as in Build V) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC546006". Record the vehicle id |
| 2 | [Pre-Condition] On that vehicle build the client and quote (Build Q: `Fin2546-006`, `client.stage.2546006@yopmail.com`, then quote price `22000`), the financing (Build F: `1985-06-15`, Québec, Financing, `25000`, Residual `0`, Monthly, `60`, `6.99`, "AutoCapital Canada") and the Esthetic protection product (Build E) | The quote page shows the Financing card with 25,000, 60 months, 6.99 % and its payment (record the amount), and the Esthetic protection row with a "⋯" menu. Record the quote id |
| 3 | On the quote page open the Esthetic protection row's **"⋯"** menu and click **"Generate Contract"** (row-action fallback rule if it is missing: type `/quote/{id}/permaplate-create-contract?_locale=en`). Click the "Financing information" section's reveal control once (label recorded), then click it a second time | The page opens with HTTP 200. The first click reveals the details; what the second click does — hides them again or not — is recorded and accepted (Q-007). No error page; the resume's values do not change |
| 4 | Leave the details open (click the control again if the second click closed them). In "Product Summary" set **"Financing company"** to **"Choose"** (no company), keep every other value, and click **"Generate Contract"** | The submit is refused: the page comes back at `/quote/{id}/permaplate-create-contract` with a "should not be blank" error at the Product Summary "Financing company" (wording recorded); no contract and no invoice are created (AP-2459 regression). An error page or HTTP 5xx fails |
| 5 | [Verification] On the page that came back, check the "Financing information" section (screenshot), opening it with the reveal control if it is closed | Whether the section came back open or collapsed is recorded and accepted (Q-007). The resume and the details still show the quote's financing — "AutoCapital Canada", 25,000, Monthly, 60 months, Residual 0, 6.99 %, the payment recorded in step 2; a value that is lost, empty or different fails REQ-001 / REQ-002 (objective) |

---

### AP2546_007 — Esthetic contract is still generated from the redesigned page and the quote's financing keeps its values

| Field | Value |
|---|---|
| **TC ID** | AP2546_007 |
| **Title** | Esthetic contract is still generated from the redesigned page and the quote's financing keeps its values |
| **Requirement** | AP2546 — description "Update the “Financing information” section … in order the standardize the “check out” process" (the change must not stop the contract from being generated); REQ-001, REQ-002 (the section is display-only and must not alter the quote's financing); regression of the Esthetic contract flow (AP-2459 "Financing company" required) |
| **Route** | `/quote/{id}/details` → Esthetic protection "⋯" → "Generate Contract" → `/quote/{id}/permaplate-create-contract` |
| **Type** | Regression · Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev (execution-log_AP-2546_2026-11-23.md) |
| **Result** | PASS — PNA-0000000048 / invoice #989; quote financing unchanged |

**Why this matters:** The financing section was rebuilt on a page that creates a legal contract and an invoice. This case proves the contract is still created after the dealer has opened the details, and that showing the financing on the page does not write anything back to the quote's financing.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC546007`, Toyota Corolla 2023, 12000 km, inventory price `18000` |
| Client and quote (Build Q) | Last name `Fin2546-007`, email `client.stage.2546007@yopmail.com`, quote price `22000` |
| Financing (Build F) | DOB `1985-06-15`, Québec, Financing, `25000`, Residual `0`, Monthly, `60` months, `6.99` %, "AutoCapital Canada" (else the first company — recorded) |
| Product | Build E — Esthetic protection |
| Product Summary "Financing company" | "AutoCapital Canada" (else the first company — recorded) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dev dealer portal and add this case's own vehicle (Build V: VIN `2T1BURHE0NC546007`, Toyota, Corolla, Year `2023`, Vehicle Price `18000`, Kilometers `12000`, other values as in Build V) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC546007". Record the vehicle id |
| 2 | [Pre-Condition] On that vehicle build the client and quote (Build Q: `Fin2546-007`, `client.stage.2546007@yopmail.com`, then quote price `22000`), the financing (Build F: `1985-06-15`, Québec, Financing, `25000`, Residual `0`, Monthly, `60`, `6.99`, "AutoCapital Canada") and the Esthetic protection product (Build E) | The quote page shows the Financing card with 25,000, 60 months, 6.99 % and its payment (record the amount), and the Esthetic protection row with a "⋯" menu. Record the quote id |
| 3 | On the quote page open the Esthetic protection row's **"⋯"** menu and click **"Generate Contract"** (row-action fallback rule if it is missing: type `/quote/{id}/permaplate-create-contract?_locale=en`) and click the "Financing information" reveal control once (label recorded) | The page opens with HTTP 200 and the details are revealed (judged in AP2546_002; recorded here) |
| 4 | In "Product Summary" choose **"Financing company"** "AutoCapital Canada" (else the first company), keep every other pre-filled value (VIN, Start Date), and click **"Generate Contract"** | The page goes to `/quote/{id}/details`; the flash and invoice message are recorded (e.g. "Esthetic protection contract generated successfully", "Invoice #N … is created"). A refusal with every value filled, an error page or HTTP 5xx fails |
| 5 | [Verification] On the quote page check the Esthetic protection row and the Financing card (screenshot) | (1) The Esthetic protection row shows its contract (record the contract number, e.g. `PNA-…`, and the invoice number) and no longer offers "Generate Contract". (2) The Financing card still shows the values of Build F — Type Financing, 25,000, Residual 0, 60 months, 6.99 %, the payment recorded in step 2, company "AutoCapital Canada"; any changed or lost value fails |

---

### AP2546_008 — Roadside contract page: financing form pre-filled from the quote, only the financing company can be changed

| Field | Value |
|---|---|
| **TC ID** | AP2546_008 |
| **Title** | Roadside contract page: financing form pre-filled from the quote, only the financing company can be changed |
| **Requirement** | AP2546 — REQ-003 (AC "The roadside protection, use the current financing form and prefill the fields. All fields are required and read-only except the “Financing company”."); Q-006 Answered (Financing company pre-filled — not "Choose" or empty); Q-008 Open (field set recorded; judged under both readings); Q-011 Open (required — recorded only) |
| **Route** | `/quote/{id}/details` → Roadside Protection "⋯" → "Generate Contract" → `/quote/{id}/road-side-protection-create-contract` |
| **Type** | Functional · Negative · UI |
| **Priority** | High |
| **Status** | FAIL |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev (execution-log_AP-2546_2026-11-23.md) |
| **Result** | FAIL — Purchase type CASH on a financed quote; Purchase type, Financed amount, Interest rate editable (Gate C: AP-2554); company editability BLOCKED by AP-2505 AC 3 conflict (R3) |

**Why this matters:** The roadside contract is sent to AutoShield. On Dev (2026-11-07, 2026-11-19) the roadside page showed Purchase type CASH on a financed quote, a "Choose" Financing company and every financing control editable (AP-2554, High, In Progress). AP-2546 asks for the quote's financing pre-filled and locked, with only the lender open to change. Nothing is submitted here.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC546008`, Toyota Corolla 2022, 15000 km, inventory price `18000` |
| Client and quote (Build Q) | Last name `Fin2546-008`, email `client.stage.2546008@yopmail.com`, quote price `22000` |
| Financing (Build F, roadside) | DOB `1985-06-15`, Québec, Financing, `25000`, Residual `0`, Monthly, `60` months, `6.99` %, the first of "Desjardins", "BMO", "Banque Scotia" offered, else "AutoCapital Canada" (recorded) |
| Product | Build R — Roadside Protection |
| Value typed to test the read-only fields | `9` (deleted again if a field takes it) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dev dealer portal and add this case's own vehicle (Build V: VIN `2T1BURHE0NC546008`, Toyota, Corolla, Year `2022`, Vehicle Price `18000`, Kilometers `15000`, other values as in Build V) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC546008". Record the vehicle id |
| 2 | [Pre-Condition] On that vehicle build the client and quote (Build Q: `Fin2546-008`, `client.stage.2546008@yopmail.com`, then quote price `22000`), the financing (Build F, roadside choice: the first of "Desjardins", "BMO", "Banque Scotia" listed, else "AutoCapital Canada" — record the name; `1985-06-15`, Québec, Financing, `25000`, Residual `0`, Monthly, `60`, `6.99`) and the Roadside Protection product (Build R) | The quote page shows the Financing card with 25,000, 60 months, 6.99 % and the company chosen, and the Roadside Protection row with a "⋯" menu. Record the quote id and the company name |
| 3 | On the quote page open the Roadside Protection row's **"⋯"** menu and click **"Generate Contract"** (row-action fallback rule if it is missing: type `/quote/{id}/road-side-protection-create-contract?_locale=en`). Before touching anything, take a screenshot of every financing field and record which field set is shown and under which heading (Q-008) | The page opens with HTTP 200 (heading recorded — "Road Side protection program" on earlier Dev runs). No error page. The financing is shown as **form fields**, not as a collapsed resume with "More" (roadside exception). **Every financing field shown is pre-filled with the quote's value**: Type / Purchase type = Financing / FINANCE (CASH, "Choose" or empty fails), amount 25,000, interest rate 6.99, and where shown Date of birth 1985-06-15, Province Québec, Residual 0, Monthly, 60 months. **"Financing company" shows a selected company — not "Choose", not empty** (Q-006); its name is recorded next to the quote's company. A missing or different value fails REQ-003 (Gate C checks AP-2554) |
| 4 | For every financing field other than "Financing company": click into it and type `9`, open it and pick another option if it is a drop-down, or open its date picker. Then open **"Financing company"**, pick a different company (record it), and set it back to the pre-filled one | No financing field other than "Financing company" accepts a change — a field that takes `9` or another option fails REQ-003 ("read-only except the “Financing company”"; Gate C checks AP-2554). "Financing company" accepts the other company and then the pre-filled one again (editable). Whether it carries a required marker (`*`, `required`) is recorded only (Q-011) |
| 5 | [Verification] Check the financing fields after step 4 (screenshot) | Every financing field still shows the value recorded in step 3; "Financing company" shows the pre-filled company again. Whether the read-only fields are drawn as disabled inputs or plain text, and whether they carry a required marker, is recorded |

---

### AP2546_009 — Roadside contract page with the financing company emptied: the submit is handled without an error page

| Field | Value |
|---|---|
| **TC ID** | AP2546_009 |
| **Title** | Roadside contract page with the financing company emptied: the submit is handled without an error page |
| **Requirement** | AP2546 — REQ-003 (AC "The roadside protection, use the current financing form and prefill the fields. All fields are required and read-only except the “Financing company”."); Q-006 Answered (Financing company pre-filled — not "Choose" or empty); Q-008 Open (field set recorded; judged under both readings); Q-011 Open (required — recorded only); REQ-004 (AC "Only save the financing company in road_side_protection_program" — the quote's financing is not changed) |
| **Route** | `/quote/{id}/details` → Roadside Protection "⋯" → "Generate Contract" → `/quote/{id}/road-side-protection-create-contract` |
| **Type** | Negative |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev (execution-log_AP-2546_2026-11-23.md) |
| **Result** | PASS — Empty company accepted, contract 2833 (Q-011 recorded); quote financing unchanged |

**Why this matters:** The AC reads two ways on whether the roadside "Financing company" is required (Q-011): the exception may cover only "read-only" or "required and read-only" together. Neither reading may break the page, lose the other values, or change the quote's own financing, so those are judged; whether the empty company is refused or accepted is recorded for the product owner.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC546009`, Toyota Corolla 2022, 15000 km, inventory price `18000` |
| Client and quote (Build Q) | Last name `Fin2546-009`, email `client.stage.2546009@yopmail.com`, quote price `22000` |
| Financing (Build F, roadside) | DOB `1985-06-15`, Québec, Financing, `25000`, Residual `0`, Monthly, `60` months, `6.99` %, the first of "Desjardins", "BMO", "Banque Scotia" offered, else "AutoCapital Canada" (recorded) |
| Product | Build R — Roadside Protection |
| Roadside contract values | Stock number `STK2546009`, Home phone `514-555-0546` (dashed), In service date `2022-06-01` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dev dealer portal and add this case's own vehicle (Build V: VIN `2T1BURHE0NC546009`, Toyota, Corolla, Year `2022`, Vehicle Price `18000`, Kilometers `15000`, other values as in Build V) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC546009". Record the vehicle id |
| 2 | [Pre-Condition] On that vehicle build the client and quote (Build Q: `Fin2546-009`, `client.stage.2546009@yopmail.com`, then quote price `22000`), the financing (Build F, roadside choice: the first of "Desjardins", "BMO", "Banque Scotia" listed, else "AutoCapital Canada" — record the name; `1985-06-15`, Québec, Financing, `25000`, Residual `0`, Monthly, `60`, `6.99`) and the Roadside Protection product (Build R) | The quote page shows the Financing card with 25,000, 60 months, 6.99 % and the company chosen, and the Roadside Protection row with a "⋯" menu. Record the quote id and the company name |
| 3 | On the quote page open the Roadside Protection row's **"⋯"** menu and click **"Generate Contract"** (row-action fallback rule if it is missing: type `/quote/{id}/road-side-protection-create-contract?_locale=en`). Type Stock number `STK2546009`, Home phone `514-555-0546` if it is not already dashed, In service date `2022-06-01`, then set **"Financing company"** to its empty choice ("Choose" or blank) | The page opens with HTTP 200. "Financing company" takes the empty choice — if the list offers no empty choice, record "cannot be emptied", skip step 4 and go to step 5 |
| 4 | Click **"Generate Contract"** and wait up to 60 s | Record the outcome (Q-011): either the page comes back refused with a message at "Financing company" (wording recorded; nothing created; the values typed in step 3 are kept — a lost value fails), or the contract is created (record Contract #N and App Number in the execution log — AutoShield). An error page or HTTP 5xx fails |
| 5 | [Verification] Go to the quote page and check the Roadside Protection row and the Financing card (screenshot); if a contract was created, open it and record any lender it shows | The quote page's Financing card still shows the values of Build F, including its financing company — a changed or lost value fails REQ-004. The Roadside row state (contract or "⋯") and any lender on the contract are recorded |

---

### AP2546_010 — Roadside contract generated with another lender keeps that lender and leaves the quote's financing unchanged

| Field | Value |
|---|---|
| **TC ID** | AP2546_010 |
| **Title** | Roadside contract generated with another lender keeps that lender and leaves the quote's financing unchanged |
| **Requirement** | AP2546 — REQ-004 (AC "Only save the financing company in road_side_protection_program"; "contract is created following the current process", AP-2505), REQ-003 (Financing company editable); Q-009 Open (no database access — the saved company is read on the contract details page, else recorded as not observable) |
| **Route** | `/quote/{id}/details` → Roadside Protection "⋯" → "Generate Contract" → `/quote/{id}/road-side-protection-create-contract` → `/quote/{id}/auto-shield-contract/{contractId}` |
| **Type** | Functional · Regression |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev (execution-log_AP-2546_2026-11-23.md) |
| **Result** | PASS — Contract 2834 lenderId 469 = BMO; quote keeps Desjardins |

**Why this matters:** The lender chosen for AutoShield must stay with the roadside contract, and choosing it must not rewrite the quote's financing ("Only save the financing company"). AP-2554 already produced a roadside contract saved as "Cash" with no lender. QA cannot read `road_side_protection_program`, so the contract details page stands in for it (Q-009).

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC546010`, Toyota Corolla 2022, 15000 km, inventory price `18000` |
| Client and quote (Build Q) | Last name `Fin2546-010`, email `client.stage.2546010@yopmail.com`, quote price `22000` |
| Financing (Build F, roadside) | DOB `1985-06-15`, Québec, Financing, `25000`, Residual `0`, Monthly, `60` months, `6.99` %, the first of "Desjardins", "BMO", "Banque Scotia" offered, else "AutoCapital Canada" (recorded) |
| Product | Build R — Roadside Protection |
| Lender chosen on the roadside page | "BMO" if it is not the pre-filled company, else "Banque Scotia", else the second company listed (recorded) |
| Roadside contract values | Stock number `STK2546010`, Home phone `514-555-0546` (dashed), In service date `2022-06-01` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dev dealer portal and add this case's own vehicle (Build V: VIN `2T1BURHE0NC546010`, Toyota, Corolla, Year `2022`, Vehicle Price `18000`, Kilometers `15000`, other values as in Build V) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC546010". Record the vehicle id |
| 2 | [Pre-Condition] On that vehicle build the client and quote (Build Q: `Fin2546-010`, `client.stage.2546010@yopmail.com`, then quote price `22000`), the financing (Build F, roadside choice: the first of "Desjardins", "BMO", "Banque Scotia" listed, else "AutoCapital Canada" — record the name; `1985-06-15`, Québec, Financing, `25000`, Residual `0`, Monthly, `60`, `6.99`) and the Roadside Protection product (Build R) | The quote page shows the Financing card with 25,000, 60 months, 6.99 % and the company chosen, and the Roadside Protection row with a "⋯" menu. Record the quote id and the company name |
| 3 | On the quote page open the Roadside Protection row's **"⋯"** menu and click **"Generate Contract"** (row-action fallback rule if it is missing: type `/quote/{id}/road-side-protection-create-contract?_locale=en`). Record the pre-filled "Financing company", then choose **"BMO"** (else "Banque Scotia", else the second company listed — record it). Type Stock number `STK2546010`, Home phone `514-555-0546` if it is not already dashed, In service date `2022-06-01`, and click **"Generate Contract"**; wait up to 60 s | The page goes to `/quote/{id}/details` with a success message (wording recorded — "The Roadside protection coverage has been saved successfully" on earlier Dev runs) and the Roadside row shows "Contract #N". Record N and the App Number in the execution log (AutoShield). A refusal with every value filled, an error page or HTTP 5xx fails |
| 4 | Click **"Contract #N"** on the Roadside row | The roadside contract details page opens at `/quote/{id}/auto-shield-contract/{N}` with HTTP 200. Record every lender or financing field it shows. If anything on it shows the contract went to AutoShield's production service, stop the remaining roadside cases (Execution Context) |
| 5 | [Verification] Check the contract details page, then the quote page's Financing card (screenshots of both) | (1) If the contract details page shows a lender / financing company, it is the company chosen in step 3 — a different or empty one fails REQ-004; if no screen shows it, record "not observable" (Q-009). (2) The quote page's Financing card still shows the values of Build F — Type Financing, 25,000, Residual 0, 60 months, 6.99 %, its payment and **its own** financing company (not the lender chosen on the roadside page); any changed value fails REQ-004 ("Only save the financing company") |

---

## Coverage Matrix

_Which test cases check which requirement. A requirement with no test case beside it is
one we currently have no way of proving works._

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| REQ-001 — AC 1: resume of the financing shown, detailed content collapsed (warranty, Esthetic, GAP, creditor; with and without GAP/Creditor insurance — Q-002) | AP2546_001, _002, _003, _004 | — | AP2546_005 (no financing, Q-005) | AP2546_001 – _004, _007 |
| REQ-002 — AC 2: "More" reveals the content (label judged, Q-004) | AP2546_001 – _004 | — | AP2546_006 (second click and refused submit, Q-007) | — |
| REQ-003 — Roadside: current financing form, pre-filled (Financing company included, Q-006), read-only except "Financing company" (editable) | AP2546_008 | AP2546_008 (typing into read-only fields), AP2546_009 (empty Financing company, Q-011 record-only) | AP2546_011 (no financing — record-only edge) | AP2546_010 |
| REQ-004 — Roadside: only the financing company saved in `road_side_protection_program`; quote financing unchanged | AP2546_010 | — | — | AP2546_010 |
| Regression — Esthetic contract still generated; blank Product Summary "Financing company" still refused (AP-2459) | AP2546_007 | AP2546_006 | — | AP2546_006, _007 |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2546_006 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_006-step5-EstheticRefusedSubmitFinancingValuesKept_Nov23_pass.png` |
| AP2546_007 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_007-step5-EstheticContractFinancingCardUnchanged_Nov23_pass.png` |
| AP2546_008 | FAIL | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_008-step4-RoadsideFinancingFieldsAcceptChanges_Nov23_fail.png` |
| AP2546_009 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_009-step5-QuoteRoadsideContract2833FinancingUnchanged_Nov23_pass.png` |
| AP2546_010 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_010-step5-ContractDetailsLenderId469Bmo_Nov23_pass.png` |
