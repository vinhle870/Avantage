# Test Cases — AP2567 (File 1 of 3)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2567 — Quote checkout : Add a step wizard (1 Vehicle · 2 Client · 3 Products · 4 Summary)
**Source:** requirements/AP-2567-quote-checkout-add-a-step-wizard.md · qa-artifacts/1-requirements-analysis/AP-2567_requirements-analysis.md · qa-artifacts/2-test-plan/AP-2567_test-plan.md (v1.0)
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2567_001 to AP2567_005 (5 test cases)
**Coverage:** Functional · Negative · UI · Regression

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
| AP2567_001 | "Generate Contract" on a complete quote opens the checkout on the Summary step and creates no contract | Functional | High | PASS |
| AP2567_002 | A quote with no VIN and no client is sent to what the dealer must complete — Vehicle step, then Client step | Functional | High | BLOCKED |
| AP2567_003 | "Generate Contract" on a quote missing the VIN and the client creates no contract and shows no error page | Negative | High | PASS |
| AP2567_004 | A quote with a client but no VIN shows the VIN error to the dealer and creates no contract | Negative | High | PASS |
| AP2567_005 | Saving a VIN on the checkout keeps it as typed, clears the VIN error, closes the form and confirms the save | Functional | High | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2567_001 — "Generate Contract" on a complete quote opens the checkout on the Summary step and creates no contract

| Field | Value |
|---|---|
| **TC ID** | AP2567_001 |
| **Title** | "Generate Contract" on a complete quote opens the checkout on the Summary step and creates no contract |
| **Requirement** | AP2567 — REQ-001 criteria 1 and 3: "**Given** the dealer has a product selected in a quote **When** the dealer clicks on “Generate Contract” on the details page **Then** the dealer will be redirected to the checkout summary page **(Step 4)**"; Q-004 Answered (REQ-001 redirect chain); REQ-009 criterion 1 (the wizard on the Summary); Q-008 / Q-011 Accepted |
| **Route** | `/quote/{id}/details` → `/quote/{id}/checkout` (Summary) |
| **Type** | Functional · Regression · UI |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-24 UTC (batch 2026-11-23), Dev — re-run after R3 round 1 |
| **Result** | PASS — re-run: financed quote 7081 with Extended warranty, header → Summary (step 4 current), no contract — execution-log_AP-2567_2026-11-23.md (re-run section) |

**Why this matters:** this click is the only way into the checkout. A dealer with a complete quote must land on the Summary — not on a step page, not back on the details page — and the click itself must not issue any contract.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `101` ({NNN} + 100 — R3 F-3) — VIN `2T1BURHE0NC567101`, client "Wizard Client2567-101", `client.stage.2567101@yopmail.com` |
| Financing | "Add a financing" with lender **AutoCapital Canada** (record any other field the form requires and the value given) |
| Products | **Extended warranty** only — the first program offered (record program, term and sale price); no contract |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the quote with a VIN and a client with the *Shared build values — inventory path* for `{NNN}` = `101` | `/quote/{id}/details` shows Toyota Corolla 2022, VIN `2T1BURHE0NC567101` and client "Wizard Client2567-101"; vehicle id and quote id are recorded |
| 2 | [Pre-Condition] On `/quote/{id}/details?_locale=en` click **"Add a financing"**, choose lender **AutoCapital Canada** (fill any other field the form marks required and record it) and save; then click the red "+" on the **Extended warranty** row and save the first program offered (record program, term and sale price). If the warranty asks for a Financing company although the financing is present (AP-2532), record it and mark the case **BLOCKED naming AP-2532** | The quote shows a Financing card "AutoCapital Canada" and an Extended warranty row with an amount, a "⋯" menu and no contract number |
| 3 | Open the checkout with the *Shared rule — opening the checkout* | No error page or HTTP 5xx, and the dealer is not left on `/quote/{id}/details`. The page shown is the checkout of this quote |
| 4 | [Verification] Read the page shown with the *Shared rule — reading the wizard*, then open `/quote/{id}/details?_locale=en` and read the Extended warranty row | (1) The **Summary (step 4)** is the current step of a four-step wizard 1 Vehicle · 2 Client · 3 Products · 4 Summary, in that order. (2) The Extended warranty row still shows its "⋯" menu and **no contract number**. *Record-and-accept:* the step marking (Q-011). If the build instead shows **a product step that asks for fields (a `*` marker or an error)**, record each field and message (Q-008 — the build's required list), mark this case **BLOCKED "no fully valid quote on Dev: <product> needs checkout fields"** and do not fill them. A different current step, a missing or reordered step, a contract number, or an error page is a **FAIL** |

---

### AP2567_002 — A quote with no VIN and no client is sent to what the dealer must complete — Vehicle step, then Client step

| Field | Value |
|---|---|
| **TC ID** | AP2567_002 |
| **Title** | A quote with no VIN and no client is sent to what the dealer must complete — Vehicle step, then Client step |
| **Requirement** | AP2567 — REQ-001 criterion 2, REQ-005 criterion 1 and REQ-006 criterion 1 for the VIN + client combination: "**When** the system finds an invalid vehicle information … **Then** the dealer will be redirected to the Vehicle checkout page **(Step 1)**" and "**When** the system finds an invalid client information … **Then** the dealer will be redirected to the Client checkout page **(Step 2)**" |
| **Route** | `/quote/{id}/details` → the checkout |
| **Type** | Functional · UI |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | Q-003 (Blocking — unanswered): AP-2567 (Vehicle step, then Client step) and AP-2562 ("the checkout page shows the dealer what needs to be completed" — one page with both errors) contradict each other; posted on AP-2567 on 2026-11-19, comment 19601 |
| **Executed on** | 2026-11-24 UTC (batch 2026-11-23), Dev |
| **Result** | BLOCKED — Q-003 open (comment 19601, no reply 2026-11-24) — execution-log_AP-2567_2026-11-23.md |

**Why this matters:** this is the main result for the most incomplete quote a dealer can check out. Until the author says which Story governs, no one can say whether the build is right, so the case is not executed. The steps are written so it runs as soon as Q-003 is answered. AP2567_003 judges what holds under both Stories meanwhile.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `002` — Quote name `AP2567-002`, VIN **empty**, **no client** |
| Products | Esthetic protection (no contract) |
| VIN typed on the vehicle form (step 4) | `2T1BURHE0NC567002` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the quote without a client and with an **empty VIN** with the *Shared build values — vehicle-first form* for `{NNN}` = `002` (empty-VIN fallback applies) | `/quote/{id}/details` shows Toyota Corolla 2022 with no VIN and no client; quote id and vehicle id are recorded |
| 2 | [Pre-Condition] Add the **Esthetic protection** with the *Shared build values — products* | The Esthetic protection row shows an amount and a "⋯" menu and no contract number |
| 3 | Open the checkout with the *Shared rule — opening the checkout* | Not known — Q-003. Under AP-2567: the **Vehicle step (Step 1)** is current, with the VIN error. Under AP-2562: one checkout page shows the VIN error and the client errors together |
| 4 | Type `2T1BURHE0NC567002` in "VIN" on the vehicle form shown and click its **"Save"** once | Not known — Q-003. Under AP-2567: the dealer passes the Summary and ends on the **Client step (Step 2)**, current in the wizard, with the client errors |
| 5 | [Verification] Read the page shown with the *Shared rule — reading the wizard* and open `/quote/{id}/details?_locale=en` to read the Esthetic protection row | Not known — Q-003 for the page and current step. Objective under both: no error page or HTTP 5xx, the VIN reads `2T1BURHE0NC567002`, and the Esthetic protection row shows **no contract number** |

---

### AP2567_003 — "Generate Contract" on a quote missing the VIN and the client creates no contract and shows no error page

| Field | Value |
|---|---|
| **TC ID** | AP2567_003 |
| **Title** | "Generate Contract" on a quote missing the VIN and the client creates no contract and shows no error page |
| **Requirement** | AP2567 — REQ-001 criterion 3 and the objective checks of Q-003 ("Judged meanwhile: no contract created, no error page"); REQ-008 criterion 3 (a contract made while a section is invalid is a FAIL — batch ruling AP-2551 Q-008); Q-011 Accepted (whether a Summary is reachable while invalid) |
| **Route** | `/quote/{id}/details` → the checkout → `/quote/{id}/details` |
| **Type** | Negative · Functional · UI |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-24 UTC (batch 2026-11-23), Dev |
| **Result** | PASS — Vehicle step shown, no Generate Contract, no contract (quote 7069) — execution-log_AP-2567_2026-11-23.md |

**Why this matters:** contracts carry the VIN and the client to the insurers. A contract made while both are missing is a real record with blank data that is costly to undo, and an error page would leave the dealer with no way forward.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `003` — Quote name `AP2567-003`, VIN **empty**, **no client** |
| Products | Esthetic protection (no contract) |
| Fields left empty | VIN and every client field — nothing is typed on the checkout |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the quote without a client and with an **empty VIN** with the *Shared build values — vehicle-first form* for `{NNN}` = `003` (empty-VIN fallback applies) | `/quote/{id}/details` shows Toyota Corolla 2022 with no VIN and no client; quote id and vehicle id are recorded |
| 2 | [Pre-Condition] Add the **Esthetic protection** with the *Shared build values — products* | The Esthetic protection row shows an amount and a "⋯" menu and no contract number |
| 3 | Open the checkout with the *Shared rule — opening the checkout* | No error page or HTTP 5xx, and the dealer is **not** on `/quote/{id}/details`. *Recorded (Q-003):* the page shown, its current wizard step and every VIN or client error it lists |
| 4 | If the page shown offers an enabled "Generate Contract" of its own (a Summary reached while the VIN and client are missing — Q-011), apply the *Submit guard* (VIN and client fields left empty) and click it **once**; if it offers none, record "no Generate Contract on the page shown" and skip the click; if the *Submit guard* finds no required-marked field, do not click, record it and continue with the next step (the case is not BLOCKED for that reason — this overrides item (3) of the guard) | No error page or HTTP 5xx, the dealer is **not** taken to `/quote/{id}/details`, and no message says contracts were generated. Record the page and messages shown |
| 5 | [Verification] *Refused-click rule:* open `/quote/{id}/details?_locale=en` and read the Esthetic protection row | The row still shows its "⋯" menu and **no contract number**. A contract number is a **FAIL**, logged with its id |

---

### AP2567_004 — A quote with a client but no VIN shows the VIN error to the dealer and creates no contract

| Field | Value |
|---|---|
| **TC ID** | AP2567_004 |
| **Title** | A quote with a client but no VIN shows the VIN error to the dealer and creates no contract |
| **Requirement** | AP2567 — REQ-005 criterion 2 (a)–(c), judged under every Story on a quote whose only invalid section is the vehicle; Q-006 Answered (a blank VIN is invalid; AP-2567's Step 1 image: "VIN*" with "This value should not be blank."); the page the dealer is sent to is BLOCKED by Q-001 (AP2567_010) and only recorded here |
| **Route** | `/quote/{id}/details` → the checkout |
| **Type** | Negative · Functional · UI |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-24 UTC (batch 2026-11-23), Dev |
| **Result** | PASS — VIN error on the Vehicle step (raw key text recorded), no contract (quote 7070) — execution-log_AP-2567_2026-11-23.md |

**Why this matters:** the VIN is printed on every contract. A dealer who checks out a quote without one must be shown the VIN problem, and no contract may be issued without it.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `004` — Quote name `AP2567-004`, VIN **empty**; client "Wizard Client2567-004", `client.stage.2567004@yopmail.com` |
| Products | Esthetic protection (no contract) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the quote with an **empty VIN** with the *Shared build values — vehicle-first form* for `{NNN}` = `004` (empty-VIN fallback applies) | `/quote/{id}/details` shows Toyota Corolla 2022 with no VIN and no client; quote id and vehicle id are recorded |
| 2 | [Pre-Condition] On `/quote/{id}/details?_locale=en` add the client with the control the page offers (record which); if none is shown, open `/quote/{id}/client?_locale=en` (`domain` source: Edit (Client) → `/quote/{id}/client`), type the *client values* for `004` and save, then add the **Esthetic protection** with the *Shared build values — products*. Only if that client form refuses to save or cannot be reached, record the message and mark the case **BLOCKED "test data not on Dev: a quote with a client and an empty VIN cannot be made"** | The quote shows client "Wizard Client2567-004", no VIN, and an Esthetic protection row with an amount, a "⋯" menu and no contract number |
| 3 | Open the checkout with the *Shared rule — opening the checkout*; if the page shown is a Summary with an enabled "Generate Contract" of its own, apply the *Submit guard* (VIN left empty) and click it **once**; if the *Submit guard* finds no required-marked field, do not click, record it and continue with the next step (the case is not BLOCKED for that reason — this overrides item (3) of the guard) | No error page or HTTP 5xx, and the dealer is **not** taken to `/quote/{id}/details`. *Recorded (Q-001):* the page shown, its current wizard step and where the vehicle error sits |
| 4 | [Verification] Read the vehicle part of the page shown, then *Refused-click rule:* open `/quote/{id}/details?_locale=en` and read the Esthetic protection row | (a) An **error for the VIN** is shown to the dealer inside a vehicle card, section or step (wording recorded; the AC image shows "This value should not be blank."). (b) The Esthetic protection row shows **no contract number**. (c) No error page or HTTP 5xx at any point. No VIN error anywhere, a contract number (logged by id) or an error page is a **FAIL** |

---

### AP2567_005 — Saving a VIN on the checkout keeps it as typed, clears the VIN error, closes the form and confirms the save

| Field | Value |
|---|---|
| **TC ID** | AP2567_005 |
| **Title** | Saving a VIN on the checkout keeps it as typed, clears the VIN error, closes the form and confirms the save |
| **Requirement** | AP2567 — REQ-002 criterion 2 (a)–(d), judged under every Story: "**When** the dealer fills the vehicle form and click on “Save” **Then** the system saves the validated information …"; Q-005 Answered (a flash confirms the vehicle save — AP-2562 "a flash message confirms the update"; wording Accepted); Q-014 Accepted. The page the form is on and the landing after "Save" are BLOCKED by Q-001 (AP2567_010) and only recorded here |
| **Route** | the checkout → vehicle form → "Save" |
| **Type** | Functional · Regression · UI |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-24 UTC (batch 2026-11-23), Dev — re-run after R3 round 1 |
| **Result** | PASS — re-run: vehicle completed; "Vehicle saved", form closed, VIN 2T1BURHE0NC567105 exact (quote 7083) — execution-log_AP-2567_2026-11-23.md (re-run section) |

**Why this matters:** the VIN is printed on every contract of the quote. The dealer must be told it was saved, and the value stored must be exactly the one typed.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `105` ({NNN} + 100 — R3 F-1) — Quote name `AP2567-105`, VIN **empty** at creation, **no client** |
| Products | Esthetic protection (no contract) |
| Vehicle completion (step 2) | Kilometers `15000`, Fuel type GASOLINE (warranty-modal "Update vehicle"), Price `25000` (`/quote/{id}/vehicle`) |
| VIN typed on the checkout | `2T1BURHE0NC567105` |
| Delivery date (only if the vehicle form shows it empty) | `RUN_DATE` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section), build the quote without a client and with an **empty VIN** with the *Shared build values — vehicle-first form* for `{NNN}` = `105` (empty-VIN fallback applies), and add the **Esthetic protection** | `/quote/{id}/details` shows Toyota Corolla 2022 with no VIN, no client, and an Esthetic protection row with no contract number; quote id and vehicle id are recorded |
| 2 | [Pre-Condition] Complete the vehicle except the VIN: on `/quote/{id}/details?_locale=en` click the red "+" on the **Extended warranty** row; in the modal's Vehicle block type Kilometers `15000`, choose Fuel type GASOLINE and click **"Update vehicle"** — do **not** save a warranty; close the modal. Then open `/quote/{id}/vehicle?_locale=en`, set Price `25000` (Delivered at = `RUN_DATE` if empty) and **Save**. If Dev refuses either value on a vehicle without a VIN, record the message and mark the case **BLOCKED "test data not on Dev: a vehicle with kilometers and price but no VIN cannot be made"** | The vehicle shows Mileage 15000km, the quote's vehicle row reads CA$25,000.00, the VIN is still empty and no warranty row was added |
| 3 | [Verification] Open the checkout with the *Shared rule — opening the checkout* and reach the vehicle form (VIN field) with the control the page offers. If Step 1 shows a `vehicle.vehicle.<field>` alert for a field other than VIN that Step 1 does not offer, record the field and mark the case **BLOCKED "test data not on Dev: the vehicle still lacks <field>"** — never FAIL for it (Q-006, Q-018). | The vehicle form with an empty VIN field is shown. *Recorded (Q-001):* its container — a Vehicle step page, a modal, or a card — and the current wizard step. **FAIL** if no checkout page of this quote offers a way to enter the VIN |
| 4 | Type `2T1BURHE0NC567105` in "VIN" (set Delivery date to `RUN_DATE` only if it is empty; record any other marked-required field and the value given) and click the vehicle form's **"Save"** once | No error page or HTTP 5xx. (d) A **flash message confirming the save** is shown — wording recorded (Q-005, record-and-accept) |
| 5 | [Verification] On the page shown after the save, check the vehicle part; then open `/quote/{id}/details?_locale=en` and `/vehicle/{vehicleId}/details` and read the VIN | (a) The VIN shown is exactly `2T1BURHE0NC567105` on the checkout and on the quote details page; (b) **no VIN error** is shown; (c) **no vehicle form** is still displayed. *Recorded (Q-001 / Q-003):* the landing page and its current wizard step (AP-2567 expects the Summary, then the Client step); *record-and-accept (Q-014):* the VIN on the vehicle record. A missing flash, a VIN different from the one typed, a VIN error left or the vehicle form still displayed is a **FAIL** — except when the form stays because of a `vehicle.vehicle.<field>` alert for a field Step 1 does not offer: that is **BLOCKED "test data not on Dev: the vehicle still lacks <field>"** (Q-018) |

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
| 2026-11-19T06:18:53Z | AP2567_003 | Step 4: added "if the *Submit guard* finds no required-marked field, do not click, record it and continue with the next step" | R2 round 1 F-3 (Minor) — by reviewer — a whole-case BLOCKED discarded step 5's no-contract check |
| 2026-11-19T06:18:53Z | AP2567_004 | Step 2: client added with the control the page offers (record which), with the URL fallback `/quote/{id}/client?_locale=en`; BLOCKED "test data not on Dev" kept only for a client form that refuses to save or cannot be reached | R2 round 1 F-1 (Major) — by reviewer — `domain` source quote-creation.md line 296 gives the route |
| 2026-11-19T06:18:53Z | AP2567_004 | Step 3: same Submit-guard continuation as AP2567_003 step 4 | R2 round 1 F-3 (Minor) — by reviewer — keeps step 4 checks (a)–(c) |
| 2026-11-19T06:18:53Z | Coverage Matrix | Added the row "REQ-004 → REQ-008 — Products step values shown on the AutoShield contract page" → AP2567_015 (record-and-accept) | Gate B — rule B2 — by reviewer (R2 round 1): Pass 2 #1 (High) promoted into AP2567_015 step 5; matrix kept identical in all three files |
| 2026-11-24T03:19Z | AP2567_001 | Product set-up changed to financing AutoCapital Canada + Extended warranty (first program); data `{NNN}` = 101; BLOCKED fallback reworded to "a product step that asks for fields (a `*` marker or an error)"; AP-2532 named for the warranty | R3 round 1 F-3 (Major) and F-5 (Minor) — by reviewer — REQ-001 criterion 1 had no result; `domain` AP-2559 Dev: quote 7050 opened the Summary |
| 2026-11-24T03:19Z | AP2567_005 | New step 2 [Pre-Condition]: Kilometers + Fuel type via the warranty-modal "Update vehicle" and Price on `/quote/{id}/vehicle`, BLOCKED fallback if refused; steps 3 and 5: a remaining `vehicle.vehicle.<field>` alert is BLOCKED, never FAIL; data `{NNN}` = 105 | R3 round 1 F-1 (Blocker) — by reviewer — the first run's FAIL came from a vehicle without kilometers and price (Q-006, Q-018) |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2567_001 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_001-step4-SummaryCurrentOnHeaderClick_Nov23rerun_pass.png` |
| AP2567_002 | BLOCKED | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP-2567_Q-003_highlighted.png` |
| AP2567_003 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_003-step5-EstheticRowNoContract_Nov23_pass.png` |
| AP2567_004 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_004-step4-VinErrorOnVehicleStep_Nov23_pass.png` |
| AP2567_005 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2567/AP2567_005-step5-VehicleSavedFormClosed_Nov23rerun_pass.png` |
