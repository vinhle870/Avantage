# Test Cases — AP2567 (File 2 of 3)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2567 — Quote checkout : Add a step wizard (1 Vehicle · 2 Client · 3 Products · 4 Summary)
**Source:** requirements/AP-2567-quote-checkout-add-a-step-wizard.md · qa-artifacts/1-requirements-analysis/AP-2567_requirements-analysis.md · qa-artifacts/2-test-plan/AP-2567_test-plan.md (v1.0)
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2567_006 to AP2567_010 (5 test cases)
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
| AP2567_006 | Saving the checkout vehicle form with the VIN left empty is refused with a VIN error and stores no VIN | Negative | Medium | PASS |
| AP2567_007 | Saving the client on the checkout keeps every value, clears the client errors, closes the form and confirms | Functional | High | PASS |
| AP2567_008 | Saving the checkout client form with Last name left empty is refused with an error and stores no client | Negative | Medium | PASS |
| AP2567_009 | A quote with a VIN but no client shows each missing client field to the dealer and creates no contract | Negative | High | PASS |
| AP2567_010 | An invalid VIN sends the dealer to the Vehicle step, and saving it there returns the dealer to the Summary | Functional | High | BLOCKED |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2567_006 — Saving the checkout vehicle form with the VIN left empty is refused with a VIN error and stores no VIN

| Field | Value |
|---|---|
| **TC ID** | AP2567_006 |
| **Title** | Saving the checkout vehicle form with the VIN left empty is refused with a VIN error and stores no VIN |
| **Requirement** | AP2567 — REQ-002 criterion 3 (negative): only "validated information" is saved ("**Then** the system saves the validated information"); AP-2567's Step 1 image marks "VIN*" with "This value should not be blank."; Q-006 Answered (blank VIN invalid); page and landing recorded (Q-001). Criterion 3 is marked "Negative, recorded": the error and the absence of a save are judged only because the *Submit guard* confirms the page marks the field required and AP-2567's own image shows that error; the wording, the page shown and the current step are recorded |
| **Route** | the checkout → vehicle form → "Save" |
| **Type** | Negative · Edge-case |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-24 UTC (batch 2026-11-23), Dev |
| **Result** | PASS — VIN error, VIN still empty, no contract (quote 7072) — execution-log_AP-2567_2026-11-23.md |

**Why this matters:** if an empty VIN were accepted as saved, the dealer would believe the vehicle is done and the contracts would be generated without a VIN.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `006` — Quote name `AP2567-006`, VIN **empty** at creation, **no client** |
| Products | Esthetic protection (no contract) |
| VIN typed on the checkout | none — the field is left empty |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section), build the quote without a client and with an **empty VIN** with the *Shared build values — vehicle-first form* for `{NNN}` = `006` (empty-VIN fallback applies), and add the **Esthetic protection** | `/quote/{id}/details` shows Toyota Corolla 2022 with no VIN, no client, and an Esthetic protection row with no contract number; quote id and vehicle id are recorded |
| 2 | [Pre-Condition] Open the checkout with the *Shared rule — opening the checkout* and reach the vehicle form (VIN field) with the control the page offers | The vehicle form with an empty VIN field is shown; record whether "VIN" carries a required marker, the form's container and the current wizard step (Q-001, recorded) |
| 3 | Leave "VIN" empty (set Delivery date to `RUN_DATE` only if empty) and, under the *Submit guard* (VIN left empty), click the vehicle form's **"Save"** once | No error page or HTTP 5xx. **An error is shown for the VIN** — wording recorded (the AC image shows "This value should not be blank."). Record whether any flash appears and the page shown |
| 4 | [Verification] Open `/quote/{id}/details?_locale=en` and read the vehicle's VIN and the Esthetic protection row | The VIN is still **empty** — no value nobody typed was stored — and the Esthetic protection row shows **no contract number**. **FAIL** if the save was confirmed with no VIN error shown, if any VIN value now appears, or if a contract was created (logged by id) |

---

### AP2567_007 — Saving the client on the checkout keeps every value, clears the client errors, closes the form and confirms

| Field | Value |
|---|---|
| **TC ID** | AP2567_007 |
| **Title** | Saving the client on the checkout keeps every value, clears the client errors, closes the form and confirms |
| **Requirement** | AP2567 — REQ-003 criterion 2 (a)–(d), judged under every Story: "**When** the dealer fills the client form and click on “Save” **Then** the system saves the validated information …"; Q-005 Answered (a flash confirms the client save; wording Accepted); Q-007 Accepted (required list recorded). The page the form is on and the landing after "Save" are BLOCKED by Q-002 (AP2567_011) and only recorded here |
| **Route** | the checkout → client form → "Save" |
| **Type** | Functional · Regression · UI |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-24 UTC (batch 2026-11-23), Dev — re-run after R3 round 1 |
| **Result** | PASS — re-run: header → Client step; "Client saved", every value kept (quote 7084) — execution-log_AP-2567_2026-11-23.md (re-run section) |

**Why this matters:** the client's name, address and contacts go onto every contract and compliance document. The dealer must be told the client was saved, and nothing typed may be lost or changed.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `107` ({NNN} + 100 — R3 F-1) — Quote name `AP2567-107`, VIN `2T1BURHE0NC567107` at creation, **no client**; vehicle completed on `/vehicle/{id}/edit` (step 2) |
| Products | Esthetic protection (no contract) |
| Client typed on the checkout | *Client values* for `107`: Wizard / Client2567-107 / `client.stage.2567107@yopmail.com` / 300 Rue Test / Montréal / Québec / H2X 1Y4 / 514-555-0107 / 514-555-1107 |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section), build the quote without a client and with VIN `2T1BURHE0NC567107` with the *Shared build values — vehicle-first form* for `{NNN}` = `107`, and add the **Esthetic protection** | `/quote/{id}/details` shows Toyota Corolla 2022, VIN `2T1BURHE0NC567107`, no client, and an Esthetic protection row with no contract number; quote id and vehicle id are recorded |
| 2 | [Pre-Condition] Complete the vehicle: open `/vehicle/{vehicleId}/edit?_locale=en` and save Vehicle Price `25000`, Kilometers `15000`, Fuel type GASOLINE, Cylinders `4` and Engine size `1.8` (keep the VIN) | "Vehicle saved"; the vehicle shows Mileage 15000km and the VIN is unchanged |
| 3 | [Verification] Open the checkout with the *Shared rule — opening the checkout* and reach the client form with the control the page offers. If Step 1 shows a `vehicle.vehicle.<field>` alert for a field other than VIN that Step 1 does not offer, record the field and mark the case **BLOCKED "test data not on Dev: the vehicle still lacks <field>"** — never FAIL for it (Q-006, Q-018). | The client form is shown. *Recorded (Q-002):* its container — a Client step page, a modal, or a card — and the current wizard step; every field with a required marker (Q-007). **FAIL** if no checkout page of this quote offers a way to enter the client |
| 4 | Type the *client values* for `107` (plus a value in any other marked-required field, recorded) and click the client form's **"Save"** once | No error page or HTTP 5xx. (d) A **flash message confirming the save** is shown — wording recorded (Q-005, record-and-accept) |
| 5 | [Verification] On the page shown after the save, check the client part; then open `/quote/{id}/details?_locale=en` and read the client | (a) Every value shown equals the one typed — name "Wizard Client2567-107", email `client.stage.2567107@yopmail.com`, address, city, province, postal code; the phones are compared **by their digits** (`5145550107`, `5145551107`) and the format shown is recorded, not judged; (b) **no client error** is shown; (c) **no client form** is still displayed. *Recorded (Q-002):* the landing page and its current wizard step. A missing flash, a lost or changed value (for phones: a different digit sequence), a client error left or the form still displayed is a **FAIL** |

---

### AP2567_008 — Saving the checkout client form with Last name left empty is refused with an error and stores no client

| Field | Value |
|---|---|
| **TC ID** | AP2567_008 |
| **Title** | Saving the checkout client form with Last name left empty is refused with an error and stores no client |
| **Requirement** | AP2567 — REQ-003 criterion 3 (negative): only "validated information" is saved; AP-2567's Step 2 image marks "Last name*" with "This value should not be blank."; Q-007 Accepted (which fields are required — recorded). Criterion 3 is marked "Negative, recorded": the error and the absence of a save are judged only because the *Submit guard* confirms the page marks the field required and AP-2567's own image shows that error; the wording, the page shown and the current step are recorded |
| **Route** | the checkout → client form → "Save" |
| **Type** | Negative · Edge-case |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-24 UTC (batch 2026-11-23), Dev |
| **Result** | PASS — Last name error, no client stored (Client step reached by address; quote 7074) — execution-log_AP-2567_2026-11-23.md |

**Why this matters:** a client saved without a last name would go onto every contract with a blank name.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `008` — Quote name `AP2567-008`, VIN `2T1BURHE0NC567008` at creation, **no client** |
| Products | Esthetic protection (no contract) |
| Client typed on the checkout | *Client values* for `008` **except Last name, left empty** |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section), build the quote without a client and with VIN `2T1BURHE0NC567008` with the *Shared build values — vehicle-first form* for `{NNN}` = `008`, and add the **Esthetic protection** | `/quote/{id}/details` shows VIN `2T1BURHE0NC567008`, no client, and an Esthetic protection row with no contract number; quote id and vehicle id are recorded |
| 2 | [Pre-Condition] Open the checkout with the *Shared rule — opening the checkout* and reach the client form with the control the page offers | The client form is shown; record whether "Last name" carries a required marker and the form's container (Q-002, recorded) |
| 3 | Type the *client values* for `008` except **Last name** (left empty) and, under the *Submit guard* (Last name left empty), click the client form's **"Save"** once | No error page or HTTP 5xx. **An error is shown for Last name** — wording recorded (the AC image shows "This value should not be blank."). Record whether the other typed values stay in the form and the page shown |
| 4 | [Verification] Open `/quote/{id}/details?_locale=en` and read the client and the Esthetic protection row | The quote still has **no client** (no client named "Wizard" with a blank last name), and the Esthetic protection row shows **no contract number**. **FAIL** if the save was confirmed with no Last name error, if a client was stored, or if a contract was created (logged by id) |

---

### AP2567_009 — A quote with a VIN but no client shows each missing client field to the dealer and creates no contract

| Field | Value |
|---|---|
| **TC ID** | AP2567_009 |
| **Title** | A quote with a VIN but no client shows each missing client field to the dealer and creates no contract |
| **Requirement** | AP2567 — REQ-006 criterion 2 (a)–(c), judged under every Story on a quote whose vehicle is valid and whose client is missing; Q-007 Accepted (the AC image lists Email, First name, Last name, Address, City, Postal code, Home phone, Work phone); the page the dealer is sent to is BLOCKED by Q-002 (AP2567_011) and only recorded here |
| **Route** | `/quote/{id}/details` → the checkout |
| **Type** | Negative · Functional · UI |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-24 UTC (batch 2026-11-23), Dev — re-run after R3 round 1 |
| **Result** | PASS — re-run: 9 client fields flagged after one Next (none on arrival, Q-019); no contract (quote 7085) — execution-log_AP-2567_2026-11-23.md (re-run section) |

**Why this matters:** contracts need the client's identity and address. A dealer who checks out a quote with no client must see what is missing, and no contract may be issued without a client.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `109` ({NNN} + 100 — R3 F-1) — Quote name `AP2567-109`, VIN `2T1BURHE0NC567109`, **no client**; vehicle completed on `/vehicle/{id}/edit` (step 3) |
| Products | Esthetic protection (no contract) |
| Fields left empty | every client field — nothing is typed on the checkout |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the quote without a client and with VIN `2T1BURHE0NC567109` with the *Shared build values — vehicle-first form* for `{NNN}` = `109` | `/quote/{id}/details` shows Toyota Corolla 2022, VIN `2T1BURHE0NC567109` and no client; quote id and vehicle id are recorded |
| 2 | [Pre-Condition] Add the **Esthetic protection** with the *Shared build values — products* | The Esthetic protection row shows an amount and a "⋯" menu and no contract number |
| 3 | [Pre-Condition] Complete the vehicle: open `/vehicle/{vehicleId}/edit?_locale=en` and save Vehicle Price `25000`, Kilometers `15000`, Fuel type GASOLINE, Cylinders `4` and Engine size `1.8` (keep the VIN) | "Vehicle saved"; the vehicle shows Mileage 15000km and the VIN is unchanged |
| 4 | Open the checkout with the *Shared rule — opening the checkout*; if the page shown is a Summary with an enabled "Generate Contract" of its own, apply the *Submit guard* (client fields left empty) and click it **once**; if the *Submit guard* finds no required-marked field, do not click, record it and continue with the next step (the case is not BLOCKED for that reason — this overrides item (3) of the guard). If Step 1 shows a `vehicle.vehicle.<field>` alert for a field other than VIN that Step 1 does not offer, record the field and mark the case **BLOCKED "test data not on Dev: the vehicle still lacks <field>"** — never FAIL for it (Q-006, Q-018). | No error page or HTTP 5xx, and the dealer is **not** taken to `/quote/{id}/details`. *Recorded (Q-002):* the page shown, its current wizard step and where the client errors sit |
| 5 | [Verification] Read the client part of the page shown (if no client error shows on arrival, press the client form's "Next" once with the fields left empty, under the *Submit guard*), then *Refused-click rule:* open `/quote/{id}/details?_locale=en` and read the Esthetic protection row | (a) Each missing required client field is reported inside a client card, section or step — on arrival, or after one Next with the fields left empty (apply the *Submit guard*); where they first appear is recorded (Q-019), with every field flagged and its message (Q-007, record-and-accept; the AC image shows eight). No client error even after Next is a **FAIL**. (b) The Esthetic protection row shows **no contract number**. (c) No error page or HTTP 5xx. A contract number (logged by id) or an error page is a **FAIL** |

---

### AP2567_010 — An invalid VIN sends the dealer to the Vehicle step, and saving it there returns the dealer to the Summary

| Field | Value |
|---|---|
| **TC ID** | AP2567_010 |
| **Title** | An invalid VIN sends the dealer to the Vehicle step, and saving it there returns the dealer to the Summary |
| **Requirement** | AP2567 — REQ-005 criterion 1: "**When** the system finds an invalid vehicle information required for the contract generation **Then** the dealer will be redirected to the Vehicle checkout page **(Step 1)**"; REQ-002 criterion 1: "**Given** the system renders the checkout vehicle page **When** the dealer fills the vehicle form and click on “Save” **Then** the system saves the validated information and redirect to the summary page **(Step 4)**"; REQ-009 on the Vehicle step |
| **Route** | `/quote/{id}/details` → Vehicle step → Summary |
| **Type** | Functional · UI |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | Q-001 (Blocking — unanswered): AP-2567 (a separate Vehicle step page, then back to the Summary) and AP-2559 ("the error message is shown in the the Vehicle card in the checkout page", edited in a modal, after the save "re-validates the checkout form and show error messages") contradict each other; posted on AP-2567 on 2026-11-19, comment 19601 (also AP-2559 Q-015, comment 19597) |
| **Executed on** | 2026-11-24 UTC (batch 2026-11-23), Dev |
| **Result** | BLOCKED — Q-001 open (comment 19601, no reply 2026-11-24) — execution-log_AP-2567_2026-11-23.md |

**Why this matters:** this is AP-2567's main result for the vehicle — the page the dealer is sent to and the page they return to. Until the author names the governing Story, nobody can say whether the build is right. AP2567_004 – _006 judge what holds under every Story meanwhile; this case runs as soon as Q-001 is answered.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `010` — Quote name `AP2567-010`, VIN **empty**; client "Wizard Client2567-010", `client.stage.2567010@yopmail.com` |
| Products | Esthetic protection (no contract) |
| VIN typed on the Vehicle step | `2T1BURHE0NC567010` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the quote with an **empty VIN** with the *Shared build values — vehicle-first form* for `{NNN}` = `010` (empty-VIN fallback applies) | `/quote/{id}/details` shows Toyota Corolla 2022 with no VIN; quote id and vehicle id are recorded |
| 2 | [Pre-Condition] On `/quote/{id}/details?_locale=en` add the client with the control the page offers (record which); if none is shown, open `/quote/{id}/client?_locale=en` (`domain` source: Edit (Client) → `/quote/{id}/client`), type the *client values* for `010` and save, then add the **Esthetic protection**. Only if that client form refuses to save or cannot be reached, record the message and mark the case BLOCKED "test data not on Dev: a quote with a client and an empty VIN cannot be made" | The quote shows client "Wizard Client2567-010", no VIN, and an Esthetic protection row with no contract number |
| 3 | Open the checkout with the *Shared rule — opening the checkout* | Not known — Q-001. Under AP-2567: the **Vehicle step (Step 1)** is current, a separate page with the VIN error and a "Save". Under AP-2559: the checkout page with the error in the Vehicle card |
| 4 | Type `2T1BURHE0NC567010` in "VIN" on the vehicle form and click its **"Save"** once | Not known — Q-001. Under AP-2567: the dealer is returned to the **Summary (Step 4)**, current in the wizard, with "Generate Contract". Under AP-2559: the dealer stays on the checkout page, which is re-validated |
| 5 | [Verification] Read the page shown with the *Shared rule — reading the wizard* and open `/quote/{id}/details?_locale=en` | Not known — Q-001 for the page and the current step. Objective under both: no error page or HTTP 5xx, the VIN reads `2T1BURHE0NC567010`, and the Esthetic protection row shows **no contract number** |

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
| 2026-11-19T06:18:53Z | AP2567_009 | Step 3: added "if the *Submit guard* finds no required-marked field, do not click, record it and continue with the next step" | R2 round 1 F-3 (Minor) — by reviewer — keeps step 4 checks (a)–(c) |
| 2026-11-19T06:18:53Z | AP2567_010 | Step 2: client added with the control the page offers (record which), with the URL fallback `/quote/{id}/client?_locale=en`; BLOCKED "test data not on Dev" kept only for a client form that refuses to save or cannot be reached (case stays BLOCKED at design by Q-001) | R2 round 1 F-1 (Major) — by reviewer — `domain` source quote-creation.md line 296 gives the route |
| 2026-11-19T06:18:53Z | Coverage Matrix | Added the row "REQ-004 → REQ-008 — Products step values shown on the AutoShield contract page" → AP2567_015 (record-and-accept) | Gate B — rule B2 — by reviewer (R2 round 1): Pass 2 #1 (High) promoted into AP2567_015 step 5; matrix kept identical in all three files |
| 2026-11-24T03:19Z | AP2567_007 | New step 2 [Pre-Condition]: complete the vehicle on `/vehicle/{id}/edit` (Price 25000, Kilometers 15000, GASOLINE, Cylinders 4, Engine size 1.8); step 3: a remaining `vehicle.vehicle.<field>` alert is BLOCKED, never FAIL; data `{NNN}` = 107 | R3 round 1 F-1 (Blocker) — by reviewer |
| 2026-11-24T03:19Z | AP2567_009 | New step 3 [Pre-Condition] (vehicle completion as AP2567_007); step 4: the BLOCKED alert rule; step 5 (a): errors on arrival or after one Next, where they appear recorded (Q-019), FAIL only if no client error even after Next; data `{NNN}` = 109 | R3 round 1 F-1 (Blocker) and F-2 (Major) — by reviewer |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2567_006 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_006-step4-VinStillEmptyNoContract_Nov23_pass.png` |
| AP2567_007 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_007-step5-ClientKeptOnQuote_Nov23rerun_pass.png` |
| AP2567_008 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_008-step4-NoClientStoredNoContract_Nov23_pass.png` |
| AP2567_009 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_009-step5-ClientErrorsAfterOneNext_Nov23rerun_pass.png` |
| AP2567_010 | BLOCKED | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP-2567_Q-001_highlighted.png` |
