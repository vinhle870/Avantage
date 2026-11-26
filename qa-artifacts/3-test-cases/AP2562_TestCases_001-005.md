# Test Cases — AP2562 (File 1 of 2)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2562 — Quote checkout : Process update (missing VIN and client reported, vehicle and client saved with a confirmation, all contracts generated in one click)
**Source:** requirements/AP-2562-quote-checkout-process-update.md · qa-artifacts/1-requirements-analysis/AP-2562_requirements-analysis.md · qa-artifacts/2-test-plan/AP-2562_test-plan.md (v1.0)
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2562_001 to AP2562_005 (5 test cases)
**Coverage:** Functional · Negative · Edge-case · UI · Regression

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Once this section is
complete the executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` |
| **Entry route** | "Create a quote" form `/quote/new/edit-vehicle?_locale=en` (vehicle-first; saves a quote **without a client**) → `/quote/{id}/details` → header **"Generate Contract"** → the checkout `/quote/{id}/checkout` (H1 "Checkout quote #{id}") or whatever checkout page or step the build shows (recorded). AP2562_007 uses the same vehicle-first form and saves its client on the checkout; the inventory path is its recorded fallback only (see its build values) | `navigation` → `domain` (quote-creation.md, Dev 2026-11-01, 2026-11-07, 2026-11-15) |
| **Page under test** | The quote checkout: its Vehicle part (VIN form), its Client part (client form), and its "Generate contract" control. The per-product Generate Contract pages are not under test (Q-001 Answered) | Requirements analysis Q-001 |
| **Two QC Stories describe this page** | AP-2562 (this ticket: one checkout page with Vehicle and Client cards, forms inside the cards) and the later AP-2567 ("Quote checkout : Add a step wizard": Vehicle step, Client step, Products step, Summary step) read differently. Every expected result below is written to hold under **both**. **Which "Generate contract" is meant (Q-002), where the dealer lands after a save (Q-004) and whether the form is inline or a modal (Q-005) are record-only.** The build never decides which Story is right | Requirements analysis Q-002, Q-004, Q-005; batch decision D-3 |
| **Q-003 (Blocking)** | What the checkout shows after "Generate contract" on a quote with no VIN and no client — one page with both (AP-2562) or the Vehicle step then the Client step (AP-2567) — is BLOCKED until the author answers (posted on AP-2562 on 2026-11-19, comment 19600). Only AP2562_001 asserts it. AP2562_002 judges the objective checks of the same click and records the layout as an observation | Requirements analysis Q-003; Gate A rule A2 |
| **Record-only rule** | A step marked *record-only* (Judgement + Open — Q-002, Q-004, Q-005) records what the build shows and passes unless there is an **objective fault**: an HTTP 5xx, an error page, a value lost, a value stored or shown different from what was typed, a value nobody typed, or a contract created by a refused click | Requirements analysis Step 1c; checklist 2.5 |
| **Record-and-accept rule** | A step marked *record-and-accept* (Accepted — Q-007 client required list, Q-008 flash wording, Q-011 success message, Q-013 product fields, Q-015 where the VIN is saved) records what the build shows and accepts it. It fails only on an objective fault, or where AP-2562's AC text states a different result. **Set-up is judged on saved state** (the stored VIN, the client name, a product row with its amount), never on a flash message's wording | Test plan §3.2; checklist 2.5 |
| **Submit guard** | Before clicking a "Generate contract" (or Next / Submit) control **on the checkout or one of its steps** in a case that expects the click to be refused: (1) record every field shown on each card or step and which carry a required marker — a `*` in the label, the `required` attribute, or a "required" hint; (2) click the control only if at least one field the case leaves empty carries such a marker; (3) if none does, do not click: mark the case BLOCKED "checkout marks none of the fields left empty as required (Q-007); a click could generate real contracts", save a screenshot and go to the next case. Never repeat a click, whether it was refused or wrongly succeeded | AP-2551 test cases (R2 F-1, F-2); test plan §3.2 |
| **Refused-click rule (Q-010, Answered)** | A "Generate contract" click while the VIN or client is missing must create **no contract for any product**. After it, open `/quote/{id}/details?_locale=en` and look at every product row: a contract number on any row is a **FAIL** (wrong saved data), logged with the contract id | Requirements analysis Q-010 (AP-2562 AC block 4; AP-2551 Q-008 ruling) |
| **Generation safety (Q-014)** | Only AP2562_007 is meant to create contracts: one generate run, an Extended warranty and an Esthetic protection (neither calls AutoShield or Chubb). Log every contract id and invoice id. If the warranty contract page shows an AutoShield id or link, log it and apply the stop rule. **Stop at once** if any page, contract detail or link shows that Dev called AutoShield's **production** system, or if AP-2543 Q-001 is answered "production" before or during the run | Requirements analysis Q-014; test plan §8.1 |
| **Viewport** | 1280 × 800 | `navigation`, registry `admin_viewport` |
| **Environment** | **Dev** (v2dev) — dealer portal address from the `env` source's "Dev Environment" section. Write "Environment: Dev" in the execution log header | `env`, registry `execution_env` |
| **Login** | The shared dealer account (dealer 1380) named in the `env` source's Dev section; the password is read there at run time and never written into the log or a test case | `env` |
| **Test data** | Every vehicle, quote, client and product is created by the case itself (see *Shared build values*). **Never used:** vehicle 915, vehicles 1370–1377, any inbox, VIN or quote of another ticket (e.g. `client.stage.2551NNN` / `2559NNN` / `2560NNN`, VINs `…NC551…`, `…NC559…`, `…NC560…`, `…NC544…`; quotes 6276, 6505, 6533–6544, 6557–6566, 6593–6602, 6703–6711, 6856–6857). Never pick a record by "newest" | `test-data`, `domain` |
| **Language** | English — add `?_locale=en` to addresses. The technical-error page is French ("Erreur — Désolé, l'application éprouve des difficultés techniques") whatever the setting | `navigation`, `domain` |
| **Known defects on the path** | AP-2532 (a warranty on a quote without financing asks for a Financing company, High), AP-2556 (the vehicle price shown is the inventory price, High), AP-2552 (engine size unit), AP-2512 (Esthetic protection contract PDF answers HTTP 500 on Dev — AP2562_007 step 5 only). A **set-up** step that hits one is **BLOCKED naming the bug**; the same fault at the step under test is a FAIL that Gate C links instead of re-filing | tracker; requirements analysis |
| **Leaves behind** | Per case: one vehicle and one quote `AP2562-{NNN}`; AP2562_001/002 also an Esthetic protection with **no contract**; AP2562_003/005 the VIN or client the case saved; AP2562_007 the client saved on the checkout, an Extended warranty and an Esthetic protection **with their contracts** (on the fallback set-up also the abandoned vehicle-first quote and an inventory vehicle). The `cleanup` source is missing — nothing is removed. Record every vehicle id, VIN, quote id, client email and contract id in the execution log | `cleanup` (missing) |

**Shared build values — quote with no client (one per case).** Open
`/quote/new/edit-vehicle?_locale=en` ("Create a quote"), keep Vehicle type "Passenger", and enter:
Quote name `AP2562-{NNN}` (`{NNN}` = the case number), VIN as the case says — **empty** or
`2T1BURHE0NC562{NNN}` — and do **not** click "Décoder", Brand `Toyota` (wait about 1.5 s for Model
to reload), Model `Corolla`, Year `2022` → **Save**. Expected: `/quote/{id}/details` with the vehicle
Toyota Corolla 2022 and **no client**; record the quote id and the vehicle id from the vehicle link
(`/vehicle/{vehicleId}/details`). **Empty-VIN fallback (R1 F-2):** a save of this form with an
empty VIN has not been seen on Dev. If the form refuses the empty VIN (an error under VIN, or no
quote created), record the message, mark the case **BLOCKED "test data not on Dev: a quote with an
empty VIN cannot be saved through the Create a quote form"** and go to the next case — never FAIL.

**Shared build values — Esthetic protection.** On `/quote/{id}/details` click the red "+" on the
Esthetic protection row (or open `/quote/{id}/permaplate?_locale=en`) → click the product label
(e.g. "10 ans"), tick the first enabled option (record it) → **Save**. Expected: the Esthetic
protection row shows an amount and a "⋯" menu, and no contract number. If the product cannot be
added to a quote without a client, record the message and mark the case BLOCKED "test data not on
Dev: a product cannot be added to a quote without a client".

**Shared build values — client values.** Wherever a case types the client on the checkout: First
name `Checkout`, Last name `Client2562-{NNN}`, Email `client.stage.2562{NNN}@yopmail.com`, Address
`300 Rue Test`, City `Montréal`, Province `Québec`, Postal code `H2X 1Y4`, Home phone
`514-555-0{NNN}` (dashed — AutoShield refuses an undashed phone), Work phone `514-555-1{NNN}`; tick a
consent box "I confirm that I have provided a copy of FORM-L25, …" if the form shows one. Any other
field the form marks required: type a value, record field and value (Q-007, record-and-accept). A
case that changes one value says so.

**Shared rule — opening the checkout.** On `/quote/{id}/details?_locale=en` click the header **"Generate
Contract"** and record the address, heading and step indicator (if any) of the page shown. If the
header has no "Generate Contract" (a quote with no product), open `/quote/{id}/checkout?_locale=en`
directly and record that. To reach a form (VIN or client), use the control the page offers — the
form already open in the card, the card's pencil / "Edit", or the Vehicle / Client step — and
record which (Q-005, record-only).

**Timing and evidence notes:** wait up to 30 s after any save and up to 60 s after a "Generate
contract" click before judging. An HTTP status is not visible in a screenshot: wherever a step
judges one, save the request lines (method, address, status only — never cookies, tokens or
credentials) to `{TC_ID}-step{N}-network.txt` next to the screenshots. Every `[Verification]` step
needs a screenshot.

**Known blockers:**

| # | Missing fact | Affects | Status |
|---|---|---|---|
| 1 | What the checkout shows after "Generate contract" on a quote with no VIN and no client: one page with the VIN and client errors together (AP-2562) or the Vehicle step, then the Client step (AP-2567) (Q-003) | AP2562_001 | Open — Q-003 (Blocking), posted on AP-2562 on 2026-11-19, comment 19600 |

AP2562_001 ships **BLOCKED**. Every other case in this file is Not Run. AP2562_001–_004 depend on
an empty-VIN quote that Dev may refuse; if it does, the case is BLOCKED "test data not on Dev" at
execution, never FAIL.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2562_001 | "Generate contract" on a quote with no VIN and no client shows what the dealer still has to complete | Functional | High | BLOCKED |
| AP2562_002 | "Generate contract" on a quote missing the VIN and the client creates no contract and stays off the quote details page | Negative | High | PASS |
| AP2562_003 | Saving a VIN typed on the checkout confirms with a flash, hides the vehicle form and keeps the VIN as typed | Functional | High | PASS |
| AP2562_004 | Saving the checkout vehicle form with the VIN left empty is refused with a VIN error and stores no VIN | Negative | Medium | PASS |
| AP2562_005 | Saving the client typed on the checkout confirms with a flash, hides the client form and keeps every value | Functional | High | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2562_001 — "Generate contract" on a quote with no VIN and no client shows what the dealer still has to complete

| Field | Value |
|---|---|
| **TC ID** | AP2562_001 |
| **Title** | "Generate contract" on a quote with no VIN and no client shows what the dealer still has to complete |
| **Requirement** | AP2562 — REQ-001, AC block 1: "**Given** a dealer checks out a quote without a VIN and a client **When** the dealer clicks on “Generate contract” **Then** the checkout page shows the dealer what needs to be completed"; Q-006 Answered (no usable client information) |
| **Route** | `/quote/{id}/details` → the checkout |
| **Type** | Functional · UI |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | Q-003 (Blocking — unanswered): AP-2562 (one checkout page showing the VIN and the client errors together) and AP-2567 (Vehicle step, then Client step) contradict each other; posted on AP-2562 on 2026-11-19, comment 19600 |
| **Executed on** | 2026-11-24T02:32–02:43Z (batch 2026-11-23), Environment: Dev |
| **Result** | BLOCKED — Q-003 still unanswered (comment 19600, re-read 2026-11-24T02:31Z) (execution log `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2562_2026-11-23.md`) |

**Why this matters:** this is the main result of AC block 1. Until the author says which Story governs, no one can say whether the build is right, so the case is not executed. The steps are written so it runs as soon as Q-003 is answered. AP2562_002 judges what holds under both Stories meanwhile.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `001` — Quote name `AP2562-001`, VIN **empty**, **no client** |
| Products | Esthetic protection (no contract) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the quote with no client and an **empty VIN** with the *Shared build values* for `{NNN}` = `001` (empty-VIN fallback applies) | `/quote/{id}/details` shows Toyota Corolla 2022 with no VIN and no client; quote id and vehicle id are recorded |
| 2 | [Pre-Condition] Add the **Esthetic protection** with the *Shared build values — Esthetic protection* | The Esthetic protection row shows an amount and a "⋯" menu and no contract number |
| 3 | Open the checkout with the *Shared rule — opening the checkout*; if that page shows no VIN or client error and offers its own "Generate contract", apply the *Submit guard* and click it once | The page shown is a checkout page of this quote with no error page or HTTP 5xx |
| 4 | [Verification] Verify what the checkout shows the dealer as still to be completed | Not known — Q-003. Expected under AP-2562: one checkout page with the Vehicle card's VIN error and the Client card's errors at the same time. Expected under AP-2567: the Vehicle step page first, then the Client step page. The author's answer decides which one is asserted |

---

### AP2562_002 — "Generate contract" on a quote missing the VIN and the client creates no contract and stays off the quote details page

| Field | Value |
|---|---|
| **TC ID** | AP2562_002 |
| **Title** | "Generate contract" on a quote missing the VIN and the client creates no contract and stays off the quote details page |
| **Requirement** | AP2562 — REQ-001 criterion 2 (objective checks, hold under AP-2562 and AP-2567); Q-010 Answered: contracts follow only "**Given** the dealer validates all the fields" (AC block 4), AP-2567 "When no error is found Then dealer sees the summary page and can “Generate Contract”", batch ruling AP-2551 Q-008 (a refused click that creates any contract is a FAIL); Q-002 record-only (which button) |
| **Route** | `/quote/{id}/details` → the checkout → `/quote/{id}/details` |
| **Type** | Negative · Functional · UI |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-24T02:32–02:43Z (batch 2026-11-23), Environment: Dev |
| **Result** | PASS — quote 7063: "Next" refused with a VIN error, no contract on the Esthetic row (execution log `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2562_2026-11-23.md`) |

**Why this matters:** contracts carry the VIN and the client to the insurers. A contract made while both are missing is a real record with blank data that is costly to undo, and sending the dealer back to the details page would hide what is missing.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `002` — Quote name `AP2562-002`, VIN **empty**, **no client** |
| Products | Esthetic protection (no contract) |
| Fields left empty | VIN and every client field — nothing is typed on the checkout |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the quote with no client and an **empty VIN** with the *Shared build values* for `{NNN}` = `002` (empty-VIN fallback applies) | `/quote/{id}/details` shows Toyota Corolla 2022 with no VIN and no client; quote id and vehicle id are recorded |
| 2 | [Pre-Condition] Add the **Esthetic protection** with the *Shared build values — Esthetic protection* | The Esthetic protection row shows an amount and a "⋯" menu and no contract number |
| 3 | Click the header **"Generate Contract"** on `/quote/{id}/details?_locale=en` and record the address, heading and step indicator of the page shown | The dealer is **not** on `/quote/{id}/details` and sees **no** error page or HTTP 5xx. *Record-only (Q-002, Q-003 observation):* the page shown and every VIN or client error it lists |
| 4 | If the page shown offers its own "Generate contract" (or Next / Submit) control, apply the *Submit guard* (VIN and client fields left empty) and click it **once**; if it offers none, record "no checkout Generate contract control" and skip the click | After the click the dealer is **not** on `/quote/{id}/details`, no error page or HTTP 5xx is shown, and no success message about contracts appears. Record the page, the messages shown and which button was the "Generate contract" of AC block 1 (Q-002, record-only) |
| 5 | [Verification] *Refused-click rule (Q-010):* open `/quote/{id}/details?_locale=en` and look at the Esthetic protection row | The row still shows its "⋯" menu and **no contract number**. A contract number is a **FAIL**, logged with its id |

---

### AP2562_003 — Saving a VIN typed on the checkout confirms with a flash, hides the vehicle form and keeps the VIN as typed

| Field | Value |
|---|---|
| **TC ID** | AP2562_003 |
| **Title** | Saving a VIN typed on the checkout confirms with a flash, hides the vehicle form and keeps the VIN as typed |
| **Requirement** | AP2562 — REQ-002, AC block 2: "**Given** the dealer adds a VIN the vehicle **When** the dealer saves the vehicle **Then** a flash message confirms the update and the form will be hidden."; Q-008 Accepted (wording recorded; image "Vehicle saved"); Q-004 / Q-005 record-only; Q-015 Accepted |
| **Route** | the checkout → vehicle form → Save |
| **Type** | Functional · Regression · UI |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-24T02:32–02:43Z (batch 2026-11-23), Environment: Dev |
| **Result** | PASS — quote 7064: "Vehicle saved", form hidden, VIN 2T1BURHE0NC562003 kept (execution log `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2562_2026-11-23.md`) |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 2 retagged from `[Pre-Condition]` to `[Verification]`; its FAIL condition (no checkout page offers a way to enter the VIN) is unchanged | R2 round 1 F-3: a precondition step ends in BLOCKED, not FAIL | qa-reviewer (R2 round 1) |

**Why this matters:** the VIN is printed on every contract of the quote. The dealer must be told it was saved, and the value stored must be exactly the one typed.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `003` — Quote name `AP2562-003`, VIN **empty** at creation, **no client** |
| VIN typed on the checkout | `2T1BURHE0NC562003` |
| Delivery date (only if the vehicle form shows it empty) | the run date, recorded as `RUN_DATE` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the quote with no client and an **empty VIN** with the *Shared build values* for `{NNN}` = `003` (empty-VIN fallback applies) | `/quote/{id}/details` shows Toyota Corolla 2022 with no VIN and no client; quote id and vehicle id are recorded |
| 2 | [Verification] Open the checkout with the *Shared rule — opening the checkout* and reach the vehicle form (VIN field) | The vehicle form with a VIN field is shown. Record its container — inside the Vehicle card, a modal, or the Vehicle step (Q-005, record-only). **FAIL** if no checkout page of this quote offers a way to enter the VIN (AC block 2 cannot be performed on either Story) |
| 3 | Type `2T1BURHE0NC562003` in "VIN", set Delivery date to `RUN_DATE` only if it is empty (record any other field the form marks required and the value given), and click the vehicle form's **"Save"** once | No error page or HTTP 5xx. A **flash message confirming the update** is shown — wording recorded (Q-008, record-and-accept; any flash that confirms the save passes, e.g. "Vehicle saved") |
| 4 | [Verification] On the page the dealer is on after the save: check that no vehicle form is displayed, the vehicle's VIN reads `2T1BURHE0NC562003` and no VIN error is shown; then open `/quote/{id}/details?_locale=en` and `/vehicle/{vehicleId}/details` and read the VIN | (b) **No vehicle form** is displayed (inline or modal) and (c) the VIN shown is exactly `2T1BURHE0NC562003` on the checkout and on the quote details page; (d) **no VIN error** is shown. *Record-only:* the landing page and step indicator (Q-004); *record-and-accept:* the VIN on the vehicle record (Q-015). A missing flash, a form still displayed, a VIN different from the one typed, or a VIN error left is a **FAIL** |

---

### AP2562_004 — Saving the checkout vehicle form with the VIN left empty is refused with a VIN error and stores no VIN

| Field | Value |
|---|---|
| **TC ID** | AP2562_004 |
| **Title** | Saving the checkout vehicle form with the VIN left empty is refused with a VIN error and stores no VIN |
| **Requirement** | AP2562 — REQ-002 converse. AC block 2's confirmation follows "the dealer adds a VIN"; AC block 1's image (`image-20261113-022346.png`) marks the field "VIN*" and reports "VIN: This value should not be blank." on the same checkout. Q-008 Accepted (wording recorded) |
| **Route** | the checkout → vehicle form → Save |
| **Type** | Negative · Edge-case |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-24T02:32–02:43Z (batch 2026-11-23), Environment: Dev |
| **Result** | PASS — quote 7068: VIN error shown, no flash, VIN still empty (execution log `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2562_2026-11-23.md`) |

**Why this matters:** if an empty VIN were confirmed as saved, the dealer would believe the vehicle part is done and the contracts would be generated without a VIN.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `004` — Quote name `AP2562-004`, VIN **empty** at creation, **no client** |
| VIN typed on the checkout | none — the field is left empty |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the quote with no client and an **empty VIN** with the *Shared build values* for `{NNN}` = `004` (empty-VIN fallback applies) | `/quote/{id}/details` shows Toyota Corolla 2022 with no VIN and no client; quote id and vehicle id are recorded |
| 2 | [Pre-Condition] Open the checkout with the *Shared rule — opening the checkout* and reach the vehicle form (VIN field) | The vehicle form with an empty VIN field is shown; record whether "VIN" carries a required marker and the form's container (Q-005) |
| 3 | Leave "VIN" empty (set Delivery date to the run date only if empty) and click the vehicle form's **"Save"** once | No error page or HTTP 5xx. **An error is shown for the VIN** — wording recorded (the AC image shows "This value should not be blank."). Record whether any flash appears and whether the form stays displayed |
| 4 | [Verification] Open `/quote/{id}/details?_locale=en` and read the vehicle's VIN | The VIN is still **empty** — no value nobody typed was stored. **FAIL** if the save was confirmed with no VIN error shown, or if any VIN value now appears on the quote |

---

### AP2562_005 — Saving the client typed on the checkout confirms with a flash, hides the client form and keeps every value

| Field | Value |
|---|---|
| **TC ID** | AP2562_005 |
| **Title** | Saving the client typed on the checkout confirms with a flash, hides the client form and keeps every value |
| **Requirement** | AP2562 — REQ-003, AC block 3: "**Given** the dealer fills the clients information **When** the dealer saves the client information **Then** a flash message confirms the update and the form will be hidden."; Q-007 Accepted (required list recorded; the AC block 1 image lists eight); Q-008 Accepted (wording recorded; image "Client saved"); Q-004 / Q-005 record-only |
| **Route** | the checkout → client form → Save |
| **Type** | Functional · Regression · UI |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-24T02:32–02:43Z (batch 2026-11-23), Environment: Dev |
| **Result** | PASS — quote 7065: "Client saved", form hidden, every value kept (execution log `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2562_2026-11-23.md`) |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 2 retagged from `[Pre-Condition]` to `[Verification]`; its FAIL condition (no checkout page offers a way to enter the client) is unchanged | R2 round 1 F-3: a precondition step ends in BLOCKED, not FAIL | qa-reviewer (R2 round 1) |
| 2026-11-19 | Step 4 compares the phones by their digits (`5145550005`, `5145551005`) and records the format shown; a different digit sequence stays a FAIL | R2 round 1 F-2: `domain` notes record phones shown "as stored, undashed" on another form (quote-creation.md line 455) | qa-reviewer (R2 round 1) |

**Why this matters:** the client's name, address and contacts go onto every contract and compliance document. The dealer must be told the client was saved, and nothing typed may be lost or changed.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `005` — Quote name `AP2562-005`, VIN `2T1BURHE0NC562005` at creation, **no client** |
| Client typed on the checkout | *Shared build values — client values* for `005`: Checkout / Client2562-005 / `client.stage.2562005@yopmail.com` / 300 Rue Test / Montréal / Québec / H2X 1Y4 / 514-555-0005 / 514-555-1005 |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the quote with no client and VIN `2T1BURHE0NC562005` with the *Shared build values* for `{NNN}` = `005` | `/quote/{id}/details` shows Toyota Corolla 2022, VIN `2T1BURHE0NC562005`, no client; quote id and vehicle id are recorded |
| 2 | [Verification] Open the checkout with the *Shared rule — opening the checkout* and reach the client form. If the build reports a vehicle error first, record it and continue to the client form | The client form is shown. Record its container — inside the Client card, a modal, or the Client step (Q-005, record-only) — and every field with a required marker (Q-007). **FAIL** if no checkout page of this quote offers a way to enter the client |
| 3 | Type the client values for `005` (plus a value in any other marked-required field, recorded) and click the client form's **"Save"** once | No error page or HTTP 5xx. A **flash message confirming the update** is shown — wording recorded (Q-008, record-and-accept; e.g. "Client saved") |
| 4 | [Verification] On the page the dealer is on after the save: check that no client form is displayed, the client shown reads "Checkout Client2562-005" with the typed email, address and phones, and no client error is shown; then open `/quote/{id}/details?_locale=en` and read the client | (b) **No client form** is displayed; (c) every value shown equals the one typed — name, email `client.stage.2562005@yopmail.com`, address, city, postal code; the phones are compared **by their digits** (`5145550005`, `5145551005`) and the format shown (dashed or undashed) is recorded, not judged; (d) **no client error** is shown. *Record-only:* the landing page and step indicator (Q-004). A missing flash, a form still displayed, a lost or changed value (for phones: a different digit sequence), or a client error left is a **FAIL** |

---

## Coverage Matrix

_Which test cases check which requirement. A requirement with no test case beside it is
one we currently have no way of proving works._

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| REQ-001 — main result: what the checkout shows (AC block 1) | AP2562_001 (BLOCKED — Q-003) | — | — | — |
| REQ-001 — objective checks: no contract, no details redirect, no error page (Q-010) | AP2562_002 | AP2562_002 | — | — |
| REQ-002 — save the VIN: flash, form hidden (AC block 2) | AP2562_003 | AP2562_004 | AP2562_004 | AP2562_003 |
| REQ-003 — save the client: flash, form hidden (AC block 3) | AP2562_005 | AP2562_006 (file 2) | — | AP2562_005 |
| REQ-003 → REQ-004 — the client saved on the checkout is the client on each contract (Pass 2 #1, Gate B) | AP2562_007 (file 2) | — | — | AP2562_007 (file 2) |
| REQ-004 — all valid: contracts created, back to quote details (AC block 4) | AP2562_007 (file 2) | — | — | AP2562_007 (file 2) |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2562_001 | BLOCKED | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP-2562_Q-003_highlighted.png` |
| AP2562_002 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_002-step5-EstheticRowNoContract_Nov23_pass.png` |
| AP2562_003 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_003-step4-VehicleSavedFormHidden_Nov23_pass.png` |
| AP2562_004 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_004-step4-VinStillEmpty_Nov23_pass.png` |
| AP2562_005 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2562/AP2562_005-step4-ClientSavedFormHidden_Nov23_pass.png` |
