# Test Cases — AP2559 (File 3 of 3)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2559 — Quote checkout: Update vehicle card UX (Vehicle card errors, edit modal, save and re-validate; "Financing information" card hidden without GAP / Creditor insurance)
**Source:** requirements/AP-2559-quote-checkout-update-vehicle-card-ux.md · qa-artifacts/1-requirements-analysis/AP-2559_requirements-analysis.md · qa-artifacts/2-test-plan/AP-2559_test-plan.md (v1.0) · qa-artifacts/3-test-cases/AP2559_ReviewFindings_2026-11-19.md (Pass 2 #1)
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2559_011 to AP2559_011 (1 test case)
**Coverage:** Functional · UI · Regression

**Revisions:**

| Date | Change | Reason |
|---|---|---|
| 2026-11-19 | First design: AP2559_011 promoted from the s3b findings, Pass 2 proposal #1 (two product cards, VIN error in neither), designed BLOCKED by Q-015 | Gate B rule B2, by reviewer (qa-reviewer R2 round 1) |

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Once this section is
complete the executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` |
| **Entry route** | "Create a quote" form `/quote/new/edit-vehicle?_locale=en` (vehicle-first; expected to save a vehicle with an **empty VIN** — the `domain` source records only Brand, Model and Year as refused when blank; a refusal makes the case BLOCKED "test data not on Dev", see step 1) → `/quote/{id}/details` → header **"Generate Contract"** → the check-out page `/quote/{id}/checkout` (H1 "Checkout quote #{id}") | `navigation` → `domain` (quote-creation.md, Dev 2026-11-01 – 2026-11-15) |
| **Page under test** | The check-out page `/quote/{id}/checkout`: its **vehicle card** (AP-2559 calls it "Vehicle Information", its images head it "Vehicle" — Q-006, record the heading word for word, never fail on it) and the **two product cards** (Extended warranty, Esthetic protection) | Requirements analysis REQ-003 |
| **Why this case is BLOCKED** | **Q-015 (Blocking, Open, posted on AP-2559 on 2026-11-19, comment 19597).** The later Story AP-2567 says an invalid vehicle sends the dealer to a separate "Vehicle checkout page (Step 1)"; AP-2559 says the error is shown in the Vehicle card. Until the author says which Story governs the vehicle part of the check-out page, AC 3 cannot be judged. The steps are complete so the case runs as soon as Q-015 is answered (re-run `AP-2559 --from analyze` first). If s4 opens this page for another reason, what it sees is an **observation only** — never a PASS or FAIL, never used to choose a Story | Requirements analysis Q-015; Gate A rule A2 |
| **Record-only / record-and-accept rules** | *Record-only* (Judgement + Open — Q-006) and *record-and-accept* (Accepted — Q-005 wording and badge) steps record what the build shows and pass unless there is an **objective fault**: an HTTP 5xx, an error page, a value lost, a value stored or shown different from what was typed, a value nobody typed. Set-up is judged on saved state (each product row with its amount and no contract number), never on a flash message's wording | Test plan §3.2; checklist 2.5 |
| **Viewport** | 1280 × 800 | `navigation` |
| **Environment** | **Dev** (v2dev) — dealer portal address from the `env` source's "Dev Environment" section. Write "Environment: Dev" in the execution log header | `env`, registry `execution_env` |
| **Login** | The shared dealer account (dealer 1380) named in the `env` source's Dev section; the password is read there at run time and never written into the log | `env` |
| **Test data** | The vehicle, client, quote and both products are created by the case itself (see *Shared build values*). **Never used:** vehicle 915, vehicles 1370–1377, any VIN, quote or client of another ticket (e.g. VINs `…NC518…`, `…NC551…`; quotes 6276, 6533–6544, 6557–6566, 6593–6602, 6703–6711, 6856–6857). Never pick a record by "newest". Inbox `client.stage.2559011@yopmail.com` is reserved for AP-2559 in test-centralized.md | `test-data`, `domain` |
| **Language** | English — add `?_locale=en` to addresses. The technical-error page is French ("Erreur — Désolé, l'application éprouve des difficultés techniques") whatever the setting | `navigation`, `domain` |
| **Known defects on the path** | AP-2532 (a warranty on a quote without financing asks for a Financing company — the Extended warranty card may list that error; it is not the VIN error and is not judged here), AP-2556 (the vehicle price shown is the inventory price — never change the price). A **set-up** step that hits one is **BLOCKED naming the bug**; the same fault at the step under test is a FAIL (Gate C links it) | tracker; requirements analysis |
| **Leaves behind** | One vehicle with no VIN, one client, one quote with an Extended warranty and an Esthetic protection product, **no contract**. The `cleanup` source is missing — nothing is removed. Record the vehicle id, quote id and client email in the execution log | `cleanup` (missing) |

**Shared build values — quote with a vehicle that has no VIN.** Open
`/quote/new/edit-vehicle?_locale=en` ("Create a quote"), keep Vehicle type "Passenger", and enter:
Quote name `AP2559-011`, **leave VIN empty** and do **not** click "Décoder", Brand `Toyota` (wait
about 1.5 s for Model to reload), Model `Corolla`, Year `2022` → **Save**. Expected:
`/quote/{id}/details` with the vehicle Toyota Corolla 2022; record the quote id, and the vehicle id
from the vehicle link (`/vehicle/{vehicleId}/details`), whose VIN line is empty.

**Shared build values — client.** Open the quote's client form `/quote/{id}/client?_locale=en` and
enter: First name `Vehicle`, Last name `Card2559-011`, Email `client.stage.2559011@yopmail.com`,
Address `300 Rue Test`, City `Montréal`, Province `Québec`, Postal code `H2X 1Y4`, Home phone
`514-555-0011` (dashed), Work phone `514-555-1011`, tick the consent box "I confirm that I have
provided a copy of FORM-L25, …" if shown → **Save**. Expected: back on `/quote/{id}/details` with
the client name shown. If the quote offers no client form, record that and continue without a
client — the client is not judged by AP-2559.

**Shared build values — Extended warranty.** On `/quote/{id}/details` click the red "+" on the
Extended warranty row → modal. The vehicle has no kilometres, so the modal opens its vehicle form
expanded: Kilometers `15000`, Fuel type "GASOLINE" → **Update vehicle** (do not change Brand, Model
or Year). Then program "Automation Test Program", term "20m/20000km" (if absent, the first program
and term listed — record them), Sale price `1500` → **Save**. Expected: the Extended warranty row
shows an amount and a "⋯" menu, and no contract number.

**Shared build values — Esthetic protection.** On `/quote/{id}/details` click the red "+" on the
**Esthetic protection** row (or open `/quote/{id}/permaplate?_locale=en`, heading "Permaplate
Quote", card "Esthetic protection Quote"). Select the term "10 ans" by clicking its label (the radio
input is covered by the label; if "10 ans" is absent, the first term listed — record it), tick the
first option listed (record its name and price) → **Save**. Expected: `/quote/{id}/details`; the
Esthetic protection row shows an amount and no contract number (flash wording not judged).

**Timing and evidence notes:** wait up to 30 s after a check-out submit before judging. An HTTP
status is not visible in a screenshot: wherever a step judges one, save the request lines (method,
address, status only — never cookies, tokens or credentials) to `AP2559_011-step{N}-network.txt`
next to the screenshots. Every `[Verification]` step needs a screenshot.

**Known blockers:**

| # | Missing fact | Affects | Status |
|---|---|---|---|
| 1 | Which Story governs the vehicle part of the check-out page — AP-2559's Vehicle card with its error box and edit modal, AP-2567's Vehicle step page, or both (Q-015) | AP2559_011 (and AP2559_001 – _007 in files 1 and 2) | Open — Q-015 (Blocking), asked on AP-2559 on 2026-11-19, comment 19597 |

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2559_011 | With two product cards on the check-out page, the VIN error appears only in the vehicle card, in neither product card | Functional | High | BLOCKED |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2559_011 — With two product cards on the check-out page, the VIN error appears only in the vehicle card, in neither product card

| Field | Value |
|---|---|
| **TC ID** | AP2559_011 |
| **Title** | With two product cards on the check-out page, the VIN error appears only in the vehicle card, in neither product card |
| **Requirement** | AP2559 — REQ-003, AC 3: "When the vehicle errors are shown Then these errors only shown in the "Vehicle Information" card"; Q-007 Answered (AP-2559's own word "only": not anywhere on the page outside the vehicle card); Q-006 record-only (heading); Q-014 Info (client errors in product cards belong to AP-2560) |
| **Route** | `/quote/{id}/checkout` — Checkout quote |
| **Type** | Functional · UI · Regression |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | Q-015 (Blocking — unanswered): AP-2559 Vehicle card vs AP-2567 Vehicle step page |
| **Executed on** | — (not executed 2026-11-23; BLOCKED by Q-015) |
| **Result** | BLOCKED — not executed: Q-015 (Blocking, Open; asked 2026-11-19 in comment 19597, no reply on 2026-11-23). Execution log execution-log_AP-2559_2026-11-23.md |

**Why this matters:** before the redesign each product's contract page checked the VIN itself, so
every product card is a place the VIN error could be repeated. With one product card (AP2559_004)
that repetition can never show; with two, a dealer would see the same error three times and not know
which form to fix — the defect AC 3 exists to prevent.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `011` — Quote name `AP2559-011`, VIN **empty**, client `client.stage.2559011@yopmail.com`, last name `Card2559-011` |
| Products | Extended warranty **and** Esthetic protection |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380) and build the quote with a vehicle that has no VIN, the client, the Extended warranty and the Esthetic protection with the *Shared build values* | `/quote/{id}/details` shows Toyota Corolla 2022, client "Vehicle Card2559-011", an Extended warranty row and an Esthetic protection row, each with an amount and no contract number; `/vehicle/{vehicleId}/details` shows an empty VIN. Ids recorded. If "Create a quote" refuses the empty VIN, record the message, mark the case BLOCKED "test data not on Dev: a vehicle without a VIN cannot be made on Dev" and stop |
| 2 | [Pre-Condition] Click the header **"Generate Contract"** on `/quote/{id}/details?_locale=en`; record the address and every card heading (in page order) | The check-out page of this quote opens (`/quote/{id}/checkout`) and shows the vehicle card and **two product cards** (Extended warranty, Esthetic protection); headings recorded word for word (Q-006). If only one product card is shown, record it and mark the case BLOCKED "second product card not shown on the check-out page" |
| 3 | Press the check-out page's **"Generate Contract"** button **once** and wait up to 30 s; save the request lines to `AP2559_011-step3-network.txt` | The check-out page of this quote is shown again with errors — no error page and no HTTP 5xx (status saved in the network file) |
| 4 | Record the full VIN error text shown in the vehicle card (e.g. "VIN: This value should not be blank."), then search the whole page for "VIN" (browser find) and note each card or alert where it appears | Each place the VIN error text appears is listed by card heading in the execution log. Wording and badge are *record-and-accept* (Q-005) |
| 5 | [Verification] Verify the VIN error text appears **exactly once**, inside the vehicle card: not in the Extended warranty card, not in the Esthetic protection card, not in the Client card and not in a page-level alert or summary above the cards | The VIN error text is found exactly once, **inside the vehicle card**. Any other occurrence fails this step (name the card or alert). The "VIN:" label line of the vehicle card itself is not an error and is not counted. Client-field errors inside a product card are recorded only (Q-014); AP-2532's Financing company error in the warranty card is not judged |
