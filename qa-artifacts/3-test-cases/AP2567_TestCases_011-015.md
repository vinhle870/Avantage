# Test Cases — AP2567 (File 3 of 3)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2567 — Quote checkout : Add a step wizard (1 Vehicle · 2 Client · 3 Products · 4 Summary)
**Source:** requirements/AP-2567-quote-checkout-add-a-step-wizard.md · qa-artifacts/1-requirements-analysis/AP-2567_requirements-analysis.md · qa-artifacts/2-test-plan/AP-2567_test-plan.md (v1.0)
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2567_011 to AP2567_015 (5 test cases)
**Coverage:** Functional · Negative · Edge-case · UI · Regression

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Once this section is
complete the executor should not need a second file open to run this batch. The same context
is repeated in every AP2567 file so each file runs on its own._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` |
| **Entry route** | The quote page `/quote/{id}/details?_locale=en` → header **"Generate Contract"** → the checkout `/quote/{id}/checkout` (H1 "Checkout quote #{id}") and its step pages. Quotes are built by the case: the inventory path (`/vehicle/new/edit/PASSENGER` → **Create quote** → client form) for a quote with a VIN and a client, or the vehicle-first "Create a quote" form `/quote/new/edit-vehicle` for a quote **without a client** | `navigation` → `domain` (quote-creation.md, Dev 2026-11-01, 2026-11-07, 2026-11-15) |
| **Page under test** | The four-step checkout wizard of AP-2567: 1 Vehicle · 2 Client · 3 Products · 4 Summary, the "Save" of each step form, the Summary's redirects and its "Generate Contract" | Requirements analysis REQ-001 – REQ-009 |
| **Three QC Stories disagree on this page (Q-001, Q-002, Q-003 — Blocking)** | AP-2567 (this ticket) edits the vehicle and the client on separate Step 1 and Step 2 pages and returns to the Summary after each "Save". AP-2559 / AP-2560 show the errors in a Vehicle / Client card of one checkout page and edit in a modal; AP-2562 shows a no-VIN, no-client quote's errors together on one page. **The page the dealer is sent to for a vehicle or client error, the page the vehicle or client is edited on, and the page the dealer lands on after their "Save" are BLOCKED** (AP2567_002, _010, _011) and only **recorded** elsewhere. Every other expected result holds under all of these Stories. The build never decides which Story is right (batch decision D-3). Posted on AP-2567 on 2026-11-19, comment 19601 | Requirements analysis Q-001 – Q-003; Gate A rule A2 |
| **Answered rules used as expected results** | Q-004 (for REQ-001 and REQ-004 only): after a step is saved the dealer passes through the Summary and ends on the Summary when nothing is invalid, or on the next invalid step. Q-005 (vehicle, client): a flash confirms the save — AP-2562 "a flash message confirms the update", AP-2559 / AP-2560 "it flashes a success message". Q-006: a blank VIN is invalid vehicle information. Q-010: the Summary's "Generate Contract" creates "all the contract" and "the dealer will be redirected to the quote’s details page" (AP-2551 AC). Q-013: one products form and one "Save" (AP-2567 Step 3) | Requirements analysis |
| **Record-and-accept rule** | A step marked *record-and-accept* (Accepted — Q-005 products flash and every flash wording, Q-006 vehicle values other than a blank VIN, Q-007 client required list, Q-008 product required list, Q-009 step order, Q-011 step marking, clickable steps and a Summary reached while invalid, Q-012, Q-013 products listed, Q-014 where the VIN is saved) records what the build shows and accepts it. It fails only on an **objective fault**: an HTTP 5xx or error page, a value lost, a value stored or shown different from what was typed, a value nobody typed, or a contract created by a refused click. **Set-up is judged on saved state** (a stored VIN, a client name, a product row with its amount), never on a flash message's wording | Test plan §3.2; checklist 2.5 |
| **Submit guard** (from AP-2551) | Before any click that the case expects to be **refused** — a step form's "Save" with a field left empty, or a Summary / checkout "Generate Contract" while a section is still invalid: (1) record every field shown on the page and which carry a required marker — a `*` in the label, the `required` attribute, or a "required" hint; (2) click **once**, only if at least one field the case leaves empty carries such a marker; (3) if none does, do not click: mark the case BLOCKED "the page marks none of the fields left empty as required (Q-007 / Q-008); a click could save wrong data or generate real contracts", save a screenshot and go to the next case. Never repeat a click, whether it was refused or wrongly succeeded | AP-2551 test cases; test plan §3.2 |
| **Refused-click rule** | A click while the VIN, the client or a product's contract field is invalid must create **no contract for any product**. After it, open `/quote/{id}/details?_locale=en` and read every product row (and, for a Roadside product, `/road-side-protection-contracts` for the case's VIN): a contract number on any row is a **FAIL**, logged with its id | Requirements analysis REQ-001 c3, REQ-005 – REQ-008; batch ruling AP-2551 Q-008 |
| **Generation safety (Q-016)** | Only **AP2567_015** is meant to create contracts: one generate run, one Esthetic protection (in-house Permaplate) and one Roadside Protection (AutoShield) — no Chubb product. Log every contract number, AutoShield App Number and invoice id. **Stop at once** if any page, contract detail or link shows that Dev called AutoShield's **production** system, or if AP-2543 Q-001 is answered "production" before or during the run | Requirements analysis Q-016; test plan §8.1 |
| **Viewport** | 1280 × 800 | `navigation` |
| **Environment** | **Dev** (v2dev) — dealer portal address from the `env` source's "Dev Environment" section. Write "Environment: Dev" in the execution log header | `env`, registry `execution_env` |
| **Login** | The shared dealer account (dealer 1380) named in the `env` source's Dev section; the password is read there at run time and never written into the log or a test case | `env` |
| **Test data** | Every vehicle, client, quote and product is created by the case itself (see *Shared build values*): VINs `2T1BURHE0NC567{NNN}`, inboxes `client.stage.2567{NNN}@yopmail.com`, Quote name / last name `AP2567-{NNN}` / `Client2567-{NNN}` (`{NNN}` = the case number). **Never used:** vehicle 915, vehicles 1370–1392, any VIN, inbox or quote of another ticket (e.g. `…NC551…`, `…NC559…`, `…NC560…`, `…NC562…`, `…NC544…`; quotes 6505, 6709, 6856–6876). Never pick a record by "newest" | `test-data`, `domain` |
| **Language** | English — add `?_locale=en` to addresses. The technical-error page is French ("Erreur — Désolé, l'application éprouve des difficultés techniques") whatever the setting | `navigation`, `domain` |
| **Known defects on the path** | AP-2532 (a warranty on a quote without financing asks for a Financing company, High — no case adds a warranty), AP-2556 (the vehicle price shown is the inventory price, High), AP-2552 (engine size unit), AP-2512 (Esthetic protection contract PDF answers HTTP 500 on Dev — never open a PDF in these cases). A **set-up** step that hits one is **BLOCKED naming the bug**; the same fault at the step under test is a FAIL that Gate C **links** to the existing bug instead of filing a new one | tracker; requirements analysis |
| **Leaves behind** | Per case: one vehicle, one quote `AP2567-{NNN}` (and its client where the case makes one) and the products the case names, with **no contract** — except AP2567_015, which leaves one Esthetic protection contract, one AutoShield roadside contract and any invoice. The `cleanup` source is missing — nothing is removed. Record every vehicle id, VIN, quote id, client email, contract number, App Number and invoice id in the execution log | `cleanup` (missing) |

**Shared build values — inventory path (quote with a VIN and a client).** Open
`/vehicle/new/edit/PASSENGER?_locale=en` ("Add a vehicle") and enter: VIN `2T1BURHE0NC567{NNN}`,
Brand `Toyota` (wait about 1.5 s for Model to reload), Model `Corolla`, Year `2022`, Vehicle Price
`25000`, Kilometers `15000`, Condition "used", Fuel type "GASOLINE", Transmission "Automatic",
Cylinders `4`, Engine size `1.8`, Engine size unit "Litre", Designation "Particular" → **Save**.
Expected: `/vehicle/{vehicleId}/details` with "Vehicle saved"; record the vehicle id. If the VIN is
refused as already used, add 100 to `{NNN}` (e.g. `…567101`), record it and continue. Then click
**Create quote** and type the *client values* below, tick the consent box "I confirm that I have
provided a copy of FORM-L25, …" (leave "Send a copy of the privacy policy…" unticked) → **Save**.
Expected: `/quote/{id}/details`; record the quote id. Then open `/quote/{id}/vehicle?_locale=en`, keep
the attached vehicle, set Delivered at = **the run date** (recorded as `RUN_DATE`) and Price `25000`
→ **Save**.

**Shared build values — vehicle-first form (quote without a client).** Open
`/quote/new/edit-vehicle?_locale=en` ("Create a quote"), keep Vehicle type "Passenger", and enter:
Quote name `AP2567-{NNN}`, VIN as the case says — **empty** or `2T1BURHE0NC567{NNN}` — and do **not**
click "Décoder", Brand `Toyota` (wait about 1.5 s), Model `Corolla`, Year `2022` → **Save**.
Expected: `/quote/{id}/details` with the vehicle Toyota Corolla 2022 and **no client**; record the quote
id and the vehicle id from the vehicle link (`/vehicle/{vehicleId}/details`). **Empty-VIN fallback:**
a save of this form with an empty VIN has not been seen on Dev (quote 6505 was made with no client;
whether a quote can be saved with an empty VIN is not recorded). If the form refuses the empty VIN
(an error under VIN, or no quote created), record the message, mark the case **BLOCKED "test data not
on Dev: a quote with an empty VIN cannot be saved through the Create a quote form"** and go to the
next case — never FAIL.

**Shared build values — client values** (the *client values*). First name `Wizard`, Last name `Client2567-{NNN}`, Email
`client.stage.2567{NNN}@yopmail.com`, Address `300 Rue Test`, City `Montréal`, Province `Québec`,
Postal code `H2X 1Y4`, Home phone `514-555-0{NNN}` (dashed — AutoShield refuses an undashed phone),
Work phone `514-555-1{NNN}`; tick a consent box "I confirm that I have provided a copy of FORM-L25, …"
if the form shows one. Any other field the form marks required: type a value, record field and value
(Q-007, record-and-accept). A case that leaves a value out says so.

**Shared build values — products** (each added from `/quote/{id}/details` → "Summary of products";
the row then shows an amount and a "⋯" menu, no contract number):
- **Esthetic protection:** red "+" on the Esthetic protection row (or `/quote/{id}/permaplate?_locale=en`)
  → click the product label (e.g. "10 ans"), tick the first enabled option (record it) → **Save**. If
  the product cannot be added to a quote without a client, record the message and mark the case
  BLOCKED "test data not on Dev: a product cannot be added to a quote without a client".
- **Roadside Protection:** red "+" on the Roadside Protection row → modal → if the fields are
  collapsed click **Edit**; Make `Toyota`, Model `Corolla`, Year `2022` → **Continue** → tier "PNEU +
  ROUE | Standard | 12 months" (if absent, the first tier — record it), Policy Sale price `250` →
  **Save**. Adding the product calls AutoShield's product list only; no contract is made. Its Stock
  number and In service date stay **empty** — that is what makes it invalid for the contract.

**Shared fill values — Products step** (whenever a case completes the products): Roadside Stock number
`STK2567{NNN}`, Roadside In service date `2022-06-01` (`yyyy-mm-dd`; the page asks for the vehicle's
year), any Financing company select → "AutoCapital Canada" or else the first company listed (record
it), any start / delivery date → `RUN_DATE`; any other field the step marks required: type a value and
record field and value (Q-008, record-and-accept).

**Shared rule — opening the checkout.** On `/quote/{id}/details?_locale=en` click the header **"Generate
Contract"** once and wait up to 30 s. Record the address, the heading, the four wizard steps with
their marking (current / completed — Q-011) and the step that is current. If the header has no
"Generate Contract", record it and open `/quote/{id}/checkout?_locale=en` directly. An address of the
quote details page itself, an error page or an HTTP 5xx is never a pass for this click.

**Shared rule — reading the wizard (REQ-009).** The wizard passes when it shows **four** steps
numbered **1–4** and named **Vehicle, Client, Products, Summary** in that order, and the step of the
page shown is the current one. How completed steps are marked and whether a step can be clicked is
recorded (Q-011, record-and-accept).

**Timing and evidence notes:** wait up to 30 s after any save and up to 60 s after a "Generate
Contract" click that may create contracts (a roadside submit took 20–30 s on Dev). An HTTP status is
not visible in a screenshot: wherever a step judges one, save the request lines (method, address,
status only — never cookies, tokens or credentials) to `{TC_ID}-step{N}-network.txt` next to the
screenshots. Every `[Verification]` step needs a screenshot. Screenshot folder:
`qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/`.

**Known blockers** — facts these test cases need that nobody has supplied yet:

| # | Missing fact | Affects | Status |
|---|---|---|---|
| 1 | Whether the vehicle is edited on a separate Vehicle step page (AP-2567) or in a modal from the Vehicle card of one checkout page (AP-2559), and where the dealer lands after its "Save" | AP2567_010 | Open — Q-001 (Blocking), posted on AP-2567 on 2026-11-19, comment 19601 (also AP-2559 Q-015, comment 19597) |
| 2 | The same for the client: separate Client step page (AP-2567) or the Client card and modal (AP-2560) | AP2567_011 | Open — Q-002 (Blocking), comment 19601 (also AP-2560 Q-001, comment 19599) |
| 3 | For a quote with no VIN and no client: Step 1 then Step 2 (AP-2567) or one page showing both (AP-2562) | AP2567_002 | Open — Q-003 (Blocking), comment 19601 (also AP-2562 Q-003, comment 19600) |
| 4 | Whether Dev saves a quote with an **empty VIN**, and whether a client can be added to such a quote | AP2567_002 – _006, _010 | Not a question — checked at execution; a refusal is BLOCKED "test data not on Dev", never FAIL |

AP2567_002, AP2567_010 and AP2567_011 ship **BLOCKED**; every other case is Not Run.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2567_011 | A missing client sends the dealer to the Client step, and saving it there returns the dealer to the Summary | Functional | High | BLOCKED |
| AP2567_012 | A Roadside product without stock number and in-service date sends the dealer to the Products step, no contract | Functional | High | PASS |
| AP2567_013 | Completing the products in one form and one "Save" keeps the values and returns the dealer to the Summary | Functional | High | PASS |
| AP2567_014 | Saving the Products step with the in-service date left empty is refused with an error and no contract | Negative | Medium | PASS |
| AP2567_015 | A quote with nothing invalid shows the Summary, and one "Generate Contract" issues every contract | Functional | High | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2567_011 — A missing client sends the dealer to the Client step, and saving it there returns the dealer to the Summary

| Field | Value |
|---|---|
| **TC ID** | AP2567_011 |
| **Title** | A missing client sends the dealer to the Client step, and saving it there returns the dealer to the Summary |
| **Requirement** | AP2567 — REQ-006 criterion 1: "**When** the system finds an invalid client information required for the contract generation **Then** the dealer will be redirected to the Client checkout page **(Step 2)**"; REQ-003 criterion 1: "**Given** the system renders the checkout client page **When** the dealer fills the client form and click on “Save” **Then** the system saves the validated information and redirect to the summary page **(Step 4)**"; REQ-009 on the Client step |
| **Route** | `/quote/{id}/details` → Client step → Summary |
| **Type** | Functional · UI |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | Q-002 (Blocking — unanswered): AP-2567 (a separate Client step page, then back to the Summary) and AP-2560 ("the error message is shown in the the Client card in the checkout page", edited in a modal, after the save "re-validates the checkout form and show error messages") contradict each other; posted on AP-2567 on 2026-11-19, comment 19601 (also AP-2560 Q-001, comment 19599) |
| **Executed on** | 2026-11-24 UTC (batch 2026-11-23), Dev |
| **Result** | BLOCKED — Q-002 open (comment 19601, no reply 2026-11-24) — execution-log_AP-2567_2026-11-23.md |

**Why this matters:** this is AP-2567's main result for the client. Until the author names the governing Story, nobody can say whether the build is right. AP2567_007 – _009 judge what holds under every Story meanwhile; this case runs as soon as Q-002 is answered.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `011` — Quote name `AP2567-011`, VIN `2T1BURHE0NC567011`, **no client** |
| Products | Esthetic protection (no contract) |
| Client typed on the Client step | *Client values* for `011` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section), build the quote without a client and with VIN `2T1BURHE0NC567011` with the *Shared build values — vehicle-first form* for `{NNN}` = `011`, and add the **Esthetic protection** | `/quote/{id}/details` shows VIN `2T1BURHE0NC567011`, no client, and an Esthetic protection row with no contract number; quote id and vehicle id are recorded |
| 2 | Open the checkout with the *Shared rule — opening the checkout* | Not known — Q-002. Under AP-2567: the **Client step (Step 2)** is current, a separate page with the client errors and a "Save". Under AP-2560: the checkout page with the errors in the Client card |
| 3 | Type the *client values* for `011` in the client form and click its **"Save"** once | Not known — Q-002. Under AP-2567: the dealer is returned to the **Summary (Step 4)**, current in the wizard, with "Generate Contract". Under AP-2560: the dealer stays on the checkout page, which is re-validated |
| 4 | [Verification] Read the page shown with the *Shared rule — reading the wizard* and open `/quote/{id}/details?_locale=en` | Not known — Q-002 for the page and the current step. Objective under both: no error page or HTTP 5xx, the client reads "Wizard Client2567-011" with `client.stage.2567011@yopmail.com`, and the Esthetic protection row shows **no contract number** |

---

### AP2567_012 — A Roadside product without stock number and in-service date sends the dealer to the Products step, no contract

| Field | Value |
|---|---|
| **TC ID** | AP2567_012 |
| **Title** | A Roadside product without stock number and in-service date sends the dealer to the Products step, no contract |
| **Requirement** | AP2567 — REQ-007 criteria 1–2: "**When** the system finds an invalid product information required for the contract generation **Then** the dealer will be redirected to the Products checkout page **(Step 3)**"; Q-004 Answered (the Summary passes the dealer on to the invalid step); Q-008 Accepted (AP-2567's Step 3 image shows Roadside "Stock number" and "In service date" as "This value should not be blank."); REQ-009 on the Products step; Q-013 Accepted (products listed) |
| **Route** | `/quote/{id}/details` → Products step |
| **Type** | Functional · Negative · UI |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-24 UTC (batch 2026-11-23), Dev — re-run after R3 round 1 |
| **Result** | PASS — re-run: Products step current, no error on arrival recorded (Q-019), no contract (quote 7082) — execution-log_AP-2567_2026-11-23.md (re-run section) |

**Why this matters:** a Roadside contract cannot be sent to AutoShield without a stock number and an in-service date. The dealer must be taken straight to the products to complete them, and nothing may be issued in the meantime.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `112` ({NNN} + 100 — R3 F-2) — VIN `2T1BURHE0NC567112`, client "Wizard Client2567-112", `client.stage.2567112@yopmail.com` |
| Products | Roadside Protection (Policy Sale price 250, Stock number and In service date **empty**, no contract) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the quote with a VIN and a client with the *Shared build values — inventory path* for `{NNN}` = `112` | `/quote/{id}/details` shows VIN `2T1BURHE0NC567112` and client "Wizard Client2567-112"; vehicle id and quote id are recorded |
| 2 | [Pre-Condition] Add the **Roadside Protection** with the *Shared build values — products* | The Roadside Protection row shows CA$250.00 and a "⋯" menu and no contract number |
| 3 | Open the checkout with the *Shared rule — opening the checkout* | No error page or HTTP 5xx; the dealer is not left on `/quote/{id}/details`. Record the address sequence if the network log shows the Summary passed through (Q-004) |
| 4 | [Verification] Read the page shown with the *Shared rule — reading the wizard*, list the product cards and their errors, and record the Roadside fields' values | (1) The **Products step (step 3)** is current in a four-step wizard 1 Vehicle · 2 Client · 3 Products · 4 Summary; (2) *record-only (Q-019):* whether the Roadside **Stock number** and **In service date** show an error on arrival (wording recorded) and which fields carry a `*`; (3) the Roadside Policy Sale price still reads 250 and no product value differs from what was saved. *Record-and-accept:* which products the step lists (Q-013) and any other field flagged (Q-008). Another current step, a changed value or an error page is a **FAIL** |
| 5 | [Verification] *Refused-click rule:* open `/quote/{id}/details?_locale=en` and read the Roadside Protection row, then `/road-side-protection-contracts?_locale=en` and look for VIN `2T1BURHE0NC567112` | The Roadside row shows **no contract number** and the roadside contract list has **no** row for this VIN. Any contract is a **FAIL**, logged with its id |

---

### AP2567_013 — Completing the products in one form and one "Save" keeps the values and returns the dealer to the Summary

| Field | Value |
|---|---|
| **TC ID** | AP2567_013 |
| **Title** | Completing the products in one form and one "Save" keeps the values and returns the dealer to the Summary |
| **Requirement** | AP2567 — REQ-004 criteria 1–2: "**Given** the system renders the checkout products page **When** the dealer fills the products form and click on “Save” **Then** the system saves the validated information and redirect to the summary page **(Step 4)**"; Q-013 Answered (one form, one "Save" — AP-2567's own Step 3 sentence); Q-004 Answered (vehicle and client valid → the dealer ends on the Summary); Q-005 Accepted (products flash recorded); REQ-009 on the Summary |
| **Route** | `/quote/{id}/details` → Products step → "Save" → Summary |
| **Type** | Functional · Regression · UI |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-24 UTC (batch 2026-11-23), Dev |
| **Result** | PASS — one "Next", Summary current, STK2567013 / 2022-06-01 kept, no contract (quote 7078) — execution-log_AP-2567_2026-11-23.md |

**Why this matters:** the stock number and in-service date are sent to AutoShield on the contract. They must be stored exactly as typed, and the dealer must come back to the Summary ready to generate.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `013` — VIN `2T1BURHE0NC567013`, client "Wizard Client2567-013", `client.stage.2567013@yopmail.com` |
| Products | Roadside Protection (Policy Sale price 250, Stock number and In service date **empty**, no contract) |
| Typed on the Products step | *Shared fill values — Products step* for `013`: Stock number `STK2567013`, In service date `2022-06-01` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section), build the quote with a VIN and a client with the *Shared build values — inventory path* for `{NNN}` = `013`, and add the **Roadside Protection** | `/quote/{id}/details` shows VIN `2T1BURHE0NC567013`, client "Wizard Client2567-013" and a Roadside row CA$250.00 with no contract number; vehicle id and quote id are recorded |
| 2 | [Pre-Condition] Open the checkout with the *Shared rule — opening the checkout* | The Products step is shown with the Roadside Stock number and In service date errors (judged in AP2567_012; here a different page is recorded and the case continues on the Products step reached by the control the page offers) |
| 3 | Count the "Save" buttons of the products form, type the *Shared fill values — Products step* for `013` and click the products form's **"Save"** once | (2) The products form has **one** "Save" for all its product cards — a "Save" per product is a **FAIL** (Q-013). After the click: no error page or HTTP 5xx; any flash is recorded (Q-005, record-and-accept) |
| 4 | [Verification] Read the page shown with the *Shared rule — reading the wizard*; then return to the Products step with the control the page offers (a clicked step "3 Products" — Q-011 — or, if none, `/quote/{id}/road-side-protection-create-contract?_locale=en`, read only, **never press its "Generate Contract"**) and read Stock number and In service date | (1) The **Summary (step 4)** is current, with **no product error**, in a four-step wizard 1 Vehicle · 2 Client · 3 Products · 4 Summary. (2) Stock number reads `STK2567013` and In service date reads `2022-06-01` — exactly as typed. *Recorded:* how the step was reopened. Another current step, a product error left, or a lost or changed value is a **FAIL** |
| 5 | [Verification] *Refused-click rule:* open `/quote/{id}/details?_locale=en` and read the Roadside Protection row | The Roadside row shows **no contract number** — saving a step issues nothing. A contract number is a **FAIL**, logged with its id |

---

### AP2567_014 — Saving the Products step with the in-service date left empty is refused with an error and no contract

| Field | Value |
|---|---|
| **TC ID** | AP2567_014 |
| **Title** | Saving the Products step with the in-service date left empty is refused with an error and no contract |
| **Requirement** | AP2567 — REQ-004 criterion 3 (negative): only "validated information" is saved; Q-008 Accepted (AP-2567's Step 3 image shows "In service date: This value should not be blank."); REQ-008 criterion 3 (no contract while a section is invalid). Criterion 3 is marked "Negative, recorded": the error and the absence of a save are judged only because the *Submit guard* confirms the page marks the field required and AP-2567's own image shows that error; the wording, the page shown and the current step are recorded |
| **Route** | Products step → "Save" |
| **Type** | Negative · Edge-case |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-24 UTC (batch 2026-11-23), Dev |
| **Result** | PASS — In service date error, no contract (quote 7079) — execution-log_AP-2567_2026-11-23.md |

**Why this matters:** a Roadside contract with no in-service date would be refused by AutoShield or carry a wrong date. The step must keep the dealer on the products until it is given.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `014` — VIN `2T1BURHE0NC567014`, client "Wizard Client2567-014", `client.stage.2567014@yopmail.com` |
| Products | Roadside Protection (Policy Sale price 250, Stock number and In service date **empty**, no contract) |
| Typed on the Products step | Stock number `STK2567014` only; **In service date left empty** |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section), build the quote with a VIN and a client with the *Shared build values — inventory path* for `{NNN}` = `014`, and add the **Roadside Protection** | `/quote/{id}/details` shows VIN `2T1BURHE0NC567014`, client "Wizard Client2567-014" and a Roadside row CA$250.00 with no contract number; vehicle id and quote id are recorded |
| 2 | [Pre-Condition] Open the checkout with the *Shared rule — opening the checkout* and reach the Products step | The Products step is shown with the Roadside fields; record whether "In service date" carries a required marker |
| 3 | Type `STK2567014` in "Stock number", leave "In service date" empty and, under the *Submit guard* (In service date left empty), click the products form's **"Save"** once | No error page or HTTP 5xx. **An error is shown for In service date** — wording recorded — and the dealer is **not** shown the Summary as ready to generate. *Recorded:* the page and current step shown, and whether Stock number kept `STK2567014` |
| 4 | [Verification] *Refused-click rule:* open `/quote/{id}/details?_locale=en` and read the Roadside Protection row, then `/road-side-protection-contracts?_locale=en` and look for VIN `2T1BURHE0NC567014` | The Roadside row shows **no contract number** and the roadside list has **no** row for this VIN. No In service date error in step 3, an in-service date nobody typed now stored, or any contract (logged by id) is a **FAIL** |

---

### AP2567_015 — A quote with nothing invalid shows the Summary, and one "Generate Contract" issues every contract

| Field | Value |
|---|---|
| **TC ID** | AP2567_015 |
| **Title** | A quote with nothing invalid shows the Summary, and one "Generate Contract" issues every contract |
| **Requirement** | AP2567 — REQ-008 criteria 1–3: "**When** no error is found **Then** dealer sees the summary page and can “Generate Contract”"; Q-010 Answered: "all the contract will be generated and the dealer will be redirected to the quote’s details page" (AP-2551 AC) and "it will create the contracts and redirects to the quote detail" (AP-2562 AC block 4); REQ-004 → REQ-008 *record-and-accept* (Gate B, Pass 2 #1 — source: the analysis's REQ-004 priority reason; AP-2567 itself says only "saves the validated information"): the Stock number and In service date shown on the AutoShield contract page, a **FAIL** only when a shown value differs from the one typed; REQ-009 on the Summary; Q-016 Info (stop rule) |
| **Route** | `/quote/{id}/details` → Products step → Summary → "Generate Contract" → `/quote/{id}/details` → `/quote/{id}/auto-shield-contract/{contractId}` |
| **Type** | Functional · Regression · UI |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-24 UTC (batch 2026-11-23), Dev |
| **Result** | PASS — PNA-0000000061 + AutoShield #2850 (RHTWQ-2850); stock / date match (quote 7080) — execution-log_AP-2567_2026-11-23.md |

**Why this matters:** issuing every contract of a complete quote in one click is the purpose of the checkout. This is the run's **only generate run**: it creates one Esthetic protection contract (in-house) and one AutoShield roadside contract — no Chubb product — and every id is logged.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `015` — VIN `2T1BURHE0NC567015`, client "Wizard Client2567-015", `client.stage.2567015@yopmail.com`, Home phone `514-555-0015` (dashed) |
| Products | Esthetic protection and Roadside Protection (Policy Sale price 250), no contract |
| Typed on the Products step | *Shared fill values — Products step* for `015`: Stock number `STK2567015`, In service date `2022-06-01` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the quote with a VIN and a client with the *Shared build values — inventory path* for `{NNN}` = `015`; add the **Esthetic protection** and the **Roadside Protection** | `/quote/{id}/details` shows VIN `2T1BURHE0NC567015`, client "Wizard Client2567-015", an Esthetic protection row and a Roadside row CA$250.00, neither with a contract number; vehicle id and quote id are recorded |
| 2 | [Pre-Condition] Open the checkout with the *Shared rule — opening the checkout*; on the Products step (if shown) type the *Shared fill values — Products step* for `015` and click **"Save"** once; repeat for any other step the build shows until the Summary is shown (record every page and field filled) | The Summary is reached with no error page or HTTP 5xx; the saved Stock number and In service date are kept (judged in AP2567_013) |
| 3 | [Verification] Read the Summary with the *Shared rule — reading the wizard* | (1) The **Summary (step 4)** is current in a four-step wizard 1 Vehicle · 2 Client · 3 Products · 4 Summary, no error is shown, and it shows the vehicle (Toyota Corolla 2022, VIN `2T1BURHE0NC567015`), the client "Wizard Client2567-015" and a "Summary of products" listing Esthetic protection and Roadside Protection with a Subtotal; (2) a **"Generate Contract"** button is present and enabled. *Record-and-accept:* the other cards shown (e.g. Financing — Q-011) |
| 4 | Click the Summary's **"Generate Contract"** once and wait up to 60 s | No error page or HTTP 5xx. The dealer lands on **`/quote/{id}/details`** of this quote; the success message is recorded (record-and-accept). **FAIL** if the dealer is left anywhere else. **Stop rule (Q-016):** if any page shows that Dev called AutoShield's production system, stop the run and log it |
| 5 | [Verification] On `/quote/{id}/details?_locale=en` read the Esthetic protection and Roadside Protection rows and log every contract number and invoice; then open `/road-side-protection-contracts?_locale=en`, find VIN `2T1BURHE0NC567015` and log its contract number and App Number; then, back on `/quote/{id}/details?_locale=en`, open the Roadside row's **"Contract #N"** link (`/quote/{id}/auto-shield-contract/{contractId}`) and record the Stock number and In service date the page shows. Do **not** open any PDF (AP-2512) | (a) The Esthetic protection row and the Roadside row **each show one contract number** (logged); (b) the roadside list has **one** row for VIN `2T1BURHE0NC567015`; (c) *record-and-accept:* if the AutoShield contract page shows a Stock number and an In service date, they read `STK2567015` and `2022-06-01` — a shown value different from those is a **FAIL** (objective fault: a value shown different from what was typed); if it does not show them, record "not shown on the contract page" — no FAIL. *Recorded:* each row's status, the contract id, and whether the header "Generate Contract" is still shown (Q-012). **FAIL** if a product has no contract or two |

---

## Coverage Matrix

_Which test cases check which requirement, across all three AP2567 files. A requirement with no test case beside it is one we currently have no way of proving works._

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| REQ-001 — details "Generate Contract" → Summary (Step 4), no contract | AP2567_001 | AP2567_003 | — | AP2567_001 |
| REQ-001 / REQ-005 / REQ-006 — no VIN and no client: page sent to (Q-003) | AP2567_002 (BLOCKED — Q-003) | AP2567_003 (objective checks) | — | — |
| REQ-002 — vehicle "Save": page and landing (Q-001) | AP2567_010 (BLOCKED — Q-001) | — | — | — |
| REQ-002 — vehicle "Save" checks (a)–(d) | AP2567_005 | AP2567_006 | AP2567_006 | AP2567_005 |
| REQ-003 — client "Save": page and landing (Q-002) | AP2567_011 (BLOCKED — Q-002) | — | — | — |
| REQ-003 — client "Save" checks (a)–(d) | AP2567_007 | AP2567_008 | AP2567_008 | AP2567_007 |
| REQ-004 — Products step: one form, one "Save", values kept, back to Summary | AP2567_013 | AP2567_014 | AP2567_014 | AP2567_013, AP2567_015 |
| REQ-005 — invalid vehicle: page sent to (Q-001) | AP2567_010 (BLOCKED — Q-001) | — | — | — |
| REQ-005 — invalid vehicle checks (a)–(c) | — | AP2567_004 | — | — |
| REQ-006 — invalid client: page sent to (Q-002) | AP2567_011 (BLOCKED — Q-002) | — | — | — |
| REQ-006 — invalid client checks (a)–(c) | — | AP2567_009 | — | — |
| REQ-007 — invalid product → Products step (Step 3), no contract | AP2567_012 | AP2567_012 | — | — |
| REQ-008 — no error: Summary and one "Generate Contract" issues every contract | AP2567_015 | AP2567_003, AP2567_004, AP2567_009 (no contract while invalid) | — | AP2567_015 |
| REQ-004 → REQ-008 — Products step values shown on the AutoShield contract page (record-and-accept; FAIL only on a shown value different from the one typed — Gate B, Pass 2 #1) | AP2567_015 | — | — | — |
| REQ-009 — four-step wizard, current step matches the page | AP2567_001 (Summary), AP2567_012 (Products), AP2567_013, AP2567_015 (Summary) | — | — | AP2567_001 |

## Revisions

| Date | TC ID | Change | Reason |
|---|---|---|---|
| 2026-11-19T06:18:53Z | AP2567_015 | Requirement row: "REQ-004 → REQ-008 (the Products step values reach the contract)" reworded as a record-and-accept check sourced from the analysis's REQ-004 priority reason, failing only on a shown value different from the one typed | R2 round 1 F-2 (Minor) — by reviewer — AP-2567 does not state that rule |
| 2026-11-19T06:18:53Z | AP2567_015 | Route and step 5: open the Roadside row's "Contract #N" link (`/quote/{id}/auto-shield-contract/{contractId}`), never a PDF, and record the Stock number and In service date; expected (c) record-and-accept — FAIL only if shown and different from `STK2567015` / `2022-06-01`, "not shown on the contract page" is no FAIL. Still 5 steps, no second generate run | Gate B — rule B2 — by reviewer (R2 round 1): Pass 2 #1 (High) promoted; #2–#10 not promoted |
| 2026-11-19T06:18:53Z | Coverage Matrix | Added the row "REQ-004 → REQ-008 — Products step values shown on the AutoShield contract page" → AP2567_015 (record-and-accept) | Gate B — rule B2 — by reviewer (R2 round 1): Pass 2 #1 (High) promoted into AP2567_015 step 5; matrix kept identical in all three files |
| 2026-11-24T03:19Z | AP2567_012 | Step 4 (2) made record-only (Q-019): errors on arrival recorded, "no product error" removed from the FAIL list; data `{NNN}` = 112 | R3 round 1 F-2 (Major) — by reviewer — the AC image does not show whether its errors are the arrival state |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2567_011 | BLOCKED | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP-2567_Q-002_highlighted.png` |
| AP2567_012 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_012-step4-ProductsStepCurrentNoArrivalErrors_Nov23rerun_pass.png` |
| AP2567_013 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_013-step4-ProductsValuesKept_Nov23_pass.png` |
| AP2567_014 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_014-step3-InServiceDateBlankError_Nov23_pass.png` |
| AP2567_015 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_015-step5-OneContractPerProduct_Nov23_pass.png` |
