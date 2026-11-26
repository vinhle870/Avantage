# Test Cases — AP2546 (File 3 of 3)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2546 — Standardize the Financing section when generating a contract (the "Financing information" section on the five products' Generate Contract pages)
**Source:** requirements/AP-2546-standardize-the-financing-section-when-generating.md · qa-artifacts/1-requirements-analysis/AP-2546_requirements-analysis.md (Gate A approved, R1 round 2) · qa-artifacts/2-test-plan/AP-2546_test-plan.md
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2546_011 to AP2546_011 (1 test case)
**Coverage:** Edge-case (REQ-003 — Roadside, no financing)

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
| AP2546_011 | Roadside contract page on a quote with no financing opens without error and pre-fills no invented financing | Edge-case | Low | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2546_011 — Roadside contract page on a quote with no financing opens without error and pre-fills no invented financing

| Field | Value |
|---|---|
| **TC ID** | AP2546_011 |
| **Title** | Roadside contract page on a quote with no financing opens without error and pre-fills no invented financing |
| **Requirement** | AP2546 — REQ-003 (AC "use the current financing form and prefill the fields"); record-only edge from the analysis (a roadside quote with no financing has nothing to pre-fill — REQ-003 risk table, Q-002); Q-008, Q-011 Open (recorded) |
| **Route** | `/quote/{id}/details` → Roadside Protection "⋯" → "Generate Contract" → `/quote/{id}/road-side-protection-create-contract` |
| **Type** | Edge-case |
| **Priority** | Low |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev (execution-log_AP-2546_2026-11-23.md) |
| **Result** | PASS — Empty amount/rate, CASH, "Choose"; nothing invented |

**Why this matters:** A roadside product can be saved on a quote without any financing (Dev, quote 6570). The AC's pre-fill rule then has nothing to copy, and its "required and read-only" fields would be empty and locked. No source says what should happen, so the case records it; it fails only on an error page or a financing value nobody entered. Nothing is submitted.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (Build V) | VIN `2T1BURHE0NC546011`, Toyota Corolla 2022, 15000 km, inventory price `18000` |
| Client and quote (Build Q) | Last name `Fin2546-011`, email `client.stage.2546011@yopmail.com`, quote price `22000` |
| Financing | **None** — Build F is not run |
| Product | Build R — Roadside Protection |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dev dealer portal and add this case's own vehicle (Build V: VIN `2T1BURHE0NC546011`, Toyota, Corolla, Year `2022`, Vehicle Price `18000`, Kilometers `15000`, other values as in Build V) → **Save** | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC546011". Record the vehicle id |
| 2 | [Pre-Condition] On that vehicle build the client and quote (Build Q: `Fin2546-011`, `client.stage.2546011@yopmail.com`, then quote price `22000`) and the Roadside Protection product (Build R). **Do not add a financing** | The quote page shows no saved financing (recorded) and the Roadside Protection row with a "⋯" menu. Record the quote id |
| 3 | On the quote page open the Roadside Protection row's **"⋯"** menu and click **"Generate Contract"** (row-action fallback rule if it is missing: type `/quote/{id}/road-side-protection-create-contract?_locale=en`) | The page opens with HTTP 200. No error page |
| 4 | [Verification] Check every financing field on the page (screenshot) and whether each can be changed | Record the field set, each value, which fields can be changed and whether the "Generate Contract" button is enabled. Fails only on an objective fault: an error page or HTTP 5xx, or a financing value nobody entered (an amount, rate, term or company shown although the quote has no financing). Purchase type CASH or a "Choose" company here is recorded, not judged |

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
| AP2546_011 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/AP2546_011-step4-RoadsideNoFinancingEmptyFieldsCash_Nov23_pass.png` |
