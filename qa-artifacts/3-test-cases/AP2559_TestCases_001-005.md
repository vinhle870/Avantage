# Test Cases — AP2559 (File 1 of 3)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2559 — Quote checkout: Update vehicle card UX (Vehicle card errors, edit modal, save and re-validate; "Financing information" card hidden without GAP / Creditor insurance)
**Source:** requirements/AP-2559-quote-checkout-update-vehicle-card-ux.md · qa-artifacts/1-requirements-analysis/AP-2559_requirements-analysis.md · qa-artifacts/2-test-plan/AP-2559_test-plan.md (v1.0)
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2559_001 to AP2559_005 (5 test cases)
**Coverage:** Functional · Negative · Edge-case · UI · Regression

**Revisions:**

| Date | Change | Reason |
|---|---|---|
| 2026-11-19 | Step 1 of AP2559_001, _002, _004, _005: added the fallback "Create a quote refuses the empty VIN → BLOCKED (test data not on Dev)"; Execution Context *Entry route* softened to "expected to save a vehicle with an empty VIN"; Known blockers row also names AP2559_011 (file 3) | R2 round 1 finding F-2 (Minor) — the `domain` source never records a quote saved with an empty VIN; Gate B rule B2 promotion of AP2559_011, by reviewer |

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Once this section is
complete the executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` |
| **Entry route** | "Create a quote" form `/quote/new/edit-vehicle?_locale=en` (vehicle-first; expected to save a vehicle with an **empty VIN** — the `domain` source records only Brand, Model and Year as refused when blank, and the inventory form `/vehicle/new/edit/PASSENGER` refuses an empty VIN; a refusal here makes the case BLOCKED "test data not on Dev", see step 1) → `/quote/{id}/details` → header **"Generate Contract"** → the check-out page `/quote/{id}/checkout` (H1 "Checkout quote #{id}") | `navigation` → `domain` (quote-creation.md, Dev 2026-11-01, 2026-11-02, 2026-11-15) |
| **Page under test** | The check-out page `/quote/{id}/checkout` and its **vehicle card** — the card AP-2559 calls "Vehicle Information" and its images head "Vehicle" (Q-006: record the heading word for word, never fail on it). The card's **"Edit"** control and the **edit modal** it opens (REQ-004, REQ-005) | Requirements analysis |
| **Why every case here is BLOCKED** | **Q-015 (Blocking, Open, posted on AP-2559 on 2026-11-19, comment 19597).** The later Story AP-2567 says an invalid vehicle sends the dealer to a separate "Vehicle checkout page (Step 1)"; AP-2559 says the error is shown in the Vehicle card and the edit opens a modal. Until the author says which Story governs the vehicle part of the check-out page, AC 1–AC 5 cannot be judged. The steps are complete so the cases run as soon as Q-015 is answered (re-run `AP-2559 --from analyze` first). If s4 opens one of these pages for another reason, what it sees is recorded as an **observation only** — never a PASS or FAIL, and never used to choose a Story | Requirements analysis Q-015; Gate A rule A2 |
| **Record-only rule** | A step marked *record-only* (Judgement + Open — Q-002, Q-006, Q-008) records what the build shows and passes unless there is an **objective fault**: an HTTP 5xx, an error page, a value lost, a value stored or shown different from what was typed, a value nobody typed | Requirements analysis Step 1c; checklist 2.5 |
| **Record-and-accept rule** | A step marked *record-and-accept* (Accepted — Q-003, Q-004, Q-005, Q-010, Q-011) records what the build shows and accepts it. It fails only on an objective fault, or where AP-2559's AC text states a different result. Set-up is judged on saved state (the product row with its amount, the vehicle's values on its details page), never on a flash message's wording | Test plan §3.2; checklist 2.5 |
| **Viewport** | 1280 × 800 | `navigation` |
| **Environment** | **Dev** (v2dev) — dealer portal address from the `env` source's "Dev Environment" section. Write "Environment: Dev" in the execution log header | `env`, registry `execution_env` |
| **Login** | The shared dealer account (dealer 1380) named in the `env` source's Dev section; the password is read there at run time and never written into the log | `env` |
| **Test data** | Every vehicle, client, quote and product is created by the case itself (see *Shared build values*). **Never used:** vehicle 915, vehicles 1370–1377, any VIN, quote or client of another ticket (e.g. VINs `…NC518…`, `…NC551…`; quotes 6276, 6533–6544, 6557–6566, 6593–6602, 6703–6711, 6856–6857). Never pick a record by "newest" | `test-data`, `domain` |
| **Language** | English — add `?_locale=en` to addresses. The technical-error page is French ("Erreur — Désolé, l'application éprouve des difficultés techniques") whatever the setting | `navigation`, `domain` |
| **Known defects on the path** | AP-2532 (a warranty on a quote without financing asks for a Financing company — the Extended warranty card may list that error; it is not the vehicle error and is not judged here), AP-2556 (the vehicle price shown is the inventory price, not the quote price — do not change the price in these cases), AP-2552 (engine size unit). A **set-up** step that hits one is **BLOCKED naming the bug**; the same fault at the step under test is a FAIL (Gate C links it) | tracker; requirements analysis |
| **Leaves behind** | Per case: one vehicle (no VIN, or the VIN the case types), one quote with an Extended warranty product and **no contract**, and one client except AP2559_006. The `cleanup` source is missing — nothing is removed. Record every vehicle id, VIN, quote id and client email in the execution log | `cleanup` (missing) |

**Shared build values — quote with a vehicle that has no VIN (one per case).** Open
`/quote/new/edit-vehicle?_locale=en` ("Create a quote"), keep Vehicle type "Passenger", and enter:
Quote name `AP2559-{NNN}` (`{NNN}` = the case number), **leave VIN empty** and do **not** click
"Décoder", Brand `Toyota` (wait about 1.5 s for Model to reload), Model `Corolla`, Year `2022` →
**Save**. Expected: `/quote/{id}/details` with the vehicle Toyota Corolla 2022; record the quote id,
and the vehicle id from the vehicle link (`/vehicle/{vehicleId}/details`). Open
`/vehicle/{vehicleId}/details?_locale=en` and confirm the VIN line is empty.

**Shared build values — client** (skip in AP2559_006). Open the quote's client form
`/quote/{id}/client?_locale=en` (the quote page's client add / edit control leads there) and enter:
First name `Vehicle`, Last name `Card2559-{NNN}`, Email `client.stage.2559{NNN}@yopmail.com`,
Address `300 Rue Test`, City `Montréal`, Province `Québec`, Postal code `H2X 1Y4`, Home phone
`514-555-0{NNN}` (dashed), Work phone `514-555-1{NNN}`, tick the consent box "I confirm that I have
provided a copy of FORM-L25, …" if shown → **Save**. Expected: back on `/quote/{id}/details` with
the client name shown. If the quote offers no client form, record that and continue without a
client — the client is not judged by AP-2559.

**Shared build values — Extended warranty.** On `/quote/{id}/details` click the red "+" on the
Extended warranty row → modal. The vehicle has no kilometres, so the modal opens its vehicle form
expanded: Kilometers `15000`, Fuel type "GASOLINE" → **Update vehicle** (do not change Brand, Model
or Year). Then program "Automation Test Program", term "20m/20000km" (if absent, the first program
and term listed — record them), Sale price `1500` → **Save**. Expected: the Extended warranty row
shows an amount and a "⋯" menu, and no contract number.

**Timing and evidence notes:** wait up to 30 s after a check-out submit before judging. An HTTP
status is not visible in a screenshot: wherever a step judges one, save the request lines (method,
address, status only — never cookies, tokens or credentials) to `{TC_ID}-step{N}-network.txt` next
to the screenshots. Every `[Verification]` step needs a screenshot.

**Known blockers:**

| # | Missing fact | Affects | Status |
|---|---|---|---|
| 1 | Which Story governs the vehicle part of the check-out page — AP-2559's Vehicle card with its error box and edit modal, AP-2567's Vehicle step page, or both (Q-015) | AP2559_001 – AP2559_005 (and AP2559_006, AP2559_007 in file 2; AP2559_011 in file 3) | Open — Q-015 (Blocking), asked on AP-2559 on 2026-11-19, comment 19597 |

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2559_001 | A quote whose vehicle has no VIN shows the VIN error inside the Vehicle card of the check-out page | Functional | High | BLOCKED |
| AP2559_002 | Pressing "Generate Contract" with the VIN empty shows the VIN error in the Vehicle card and creates no contract | Negative | High | BLOCKED |
| AP2559_003 | A quote whose vehicle has a malformed VIN — record what the Vehicle card shows after "Generate Contract" | Edge-case | Low | BLOCKED |
| AP2559_004 | The VIN error appears only inside the vehicle card, not in a product card, the Client card or a page alert | Functional | Medium | BLOCKED |
| AP2559_005 | The Vehicle card's "Edit" opens a modal over the check-out page with fewer fields than the full vehicle form | Functional | Medium | BLOCKED |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2559_001 — A quote whose vehicle has no VIN shows the VIN error inside the Vehicle card of the check-out page

| Field | Value |
|---|---|
| **TC ID** | AP2559_001 |
| **Title** | A quote whose vehicle has no VIN shows the VIN error inside the Vehicle card of the check-out page |
| **Requirement** | AP2559 — REQ-001, AC 1: "Given a dealer generates contract of a quote When the current quote is missing a value from the Vehicle Information Then the error message is shown in the the Vehicle card in the checkout page"; Q-003 Answered for the VIN (AP-2562 AC; AC 1 image "VIN: This value should not be blank."); Q-002 record-only (on arrival or after the first submit) |
| **Route** | `/quote/{id}/checkout` — Checkout quote |
| **Type** | Functional · Negative · UI |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | Q-015 (Blocking — unanswered): AP-2559 Vehicle card vs AP-2567 Vehicle step page |
| **Executed on** | — (not executed 2026-11-23; BLOCKED by Q-015) |
| **Result** | BLOCKED — not executed: Q-015 (Blocking, Open; asked 2026-11-19 in comment 19597, no reply on 2026-11-23). Execution log execution-log_AP-2559_2026-11-23.md |

**Why this matters:** the VIN ties every contract to the insured vehicle. If the dealer is not told, in the Vehicle card, that it is missing, the check-out cannot be completed and the dealer does not know why.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `001` — Quote name `AP2559-001`, VIN **empty**, client `client.stage.2559001@yopmail.com`, last name `Card2559-001` |
| Products | Extended warranty only |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the quote with a vehicle that has no VIN, the client and the Extended warranty with the *Shared build values* for `{NNN}` = `001` | `/quote/{id}/details` shows vehicle Toyota Corolla 2022, client "Vehicle Card2559-001" and an Extended warranty row with an amount and no contract number; `/vehicle/{vehicleId}/details` shows an empty VIN. Quote id and vehicle id are recorded. If "Create a quote" refuses the empty VIN, record the message, mark the case BLOCKED "test data not on Dev: a vehicle without a VIN cannot be made on Dev" and stop |
| 2 | On `/quote/{id}/details?_locale=en` click the header button **"Generate Contract"** | The check-out page of this quote opens (expected address `/quote/{id}/checkout`, H1 "Checkout quote #{id}"); the address is recorded |
| 3 | [Verification] Before pressing anything, record whether the vehicle card already shows an error for the VIN — its heading word for word (Q-006), the error text (Q-005) and any count badge | *Record-only (Q-002):* the page loads without an error page or HTTP 5xx; whether the VIN error is shown on arrival, its wording and the badge are recorded. Not judged on this step |
| 4 | If step 3 showed no VIN error in the vehicle card, press the check-out page's **"Generate Contract"** button once and wait for the page to return. If it already showed one, do not press anything | The check-out page of this quote is shown again (no error page, no HTTP 5xx) |
| 5 | [Verification] Verify the vehicle card shows an error message for the VIN, inside the card's own box (above or beside the make / model / year and the empty "VIN:" line), and record its exact wording | An error message naming the VIN (the AC image shows "VIN: This value should not be blank.") is shown **inside the vehicle card**. Wording and badge are record-and-accept (Q-005) |

---

### AP2559_002 — Pressing "Generate Contract" with the VIN empty shows the VIN error in the Vehicle card and creates no contract

| Field | Value |
|---|---|
| **TC ID** | AP2559_002 |
| **Title** | Pressing "Generate Contract" with the VIN empty shows the VIN error in the Vehicle card and creates no contract |
| **Requirement** | AP2559 — REQ-002, AC 2: "When a dealer submit with an invalid vehicle information in the checkout page Then the error message will be shown in the vehicle card"; Q-005 record-and-accept (wording, badge) |
| **Route** | `/quote/{id}/checkout` — Checkout quote |
| **Type** | Negative · Functional · UI |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | Q-015 (Blocking — unanswered): AP-2559 Vehicle card vs AP-2567 Vehicle step page |
| **Executed on** | — (not executed 2026-11-23; BLOCKED by Q-015) |
| **Result** | BLOCKED — not executed: Q-015 (Blocking, Open; asked 2026-11-19 in comment 19597, no reply on 2026-11-23). Execution log execution-log_AP-2559_2026-11-23.md |

**Why this matters:** a refused submit must tell the dealer where the problem is and must not create anything. A contract made for a vehicle without a VIN would be a real record with a missing identifier.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `002` — Quote name `AP2559-002`, VIN **empty**, client `client.stage.2559002@yopmail.com`, last name `Card2559-002` |
| Products | Extended warranty only |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380) and build the quote with a vehicle that has no VIN, the client and the Extended warranty with the *Shared build values* for `{NNN}` = `002` | `/quote/{id}/details` shows Toyota Corolla 2022, client "Vehicle Card2559-002" and an Extended warranty row with an amount and no contract number; the vehicle's VIN is empty. Ids recorded. If "Create a quote" refuses the empty VIN, record the message, mark the case BLOCKED "test data not on Dev: a vehicle without a VIN cannot be made on Dev" and stop |
| 2 | [Pre-Condition] Click the header **"Generate Contract"** on `/quote/{id}/details?_locale=en` | The check-out page of this quote opens (`/quote/{id}/checkout`); address recorded |
| 3 | Leave every field as it is and press the check-out page's **"Generate Contract"** button once; wait up to 30 s; save the request lines to `AP2559_002-step3-network.txt` | The submit returns to the check-out page of this quote with errors shown — no error page and no HTTP 5xx (status saved in the network file) |
| 4 | [Verification] Verify the vehicle card shows an error message for the VIN inside the card, and record its wording, the count badge and the card heading | An error message naming the VIN is shown **inside the vehicle card**. Wording, badge and heading are recorded (Q-005 record-and-accept, Q-006 record-only) |
| 5 | [Verification] Open `/quote/{id}/details?_locale=en` and look at the Extended warranty row | The Extended warranty row still shows **no contract number** — the refused submit created nothing. A contract number on the row is an objective fault (wrong saved data), logged with its id |

---

### AP2559_003 — A quote whose vehicle has a malformed VIN — record what the Vehicle card shows after "Generate Contract"

| Field | Value |
|---|---|
| **TC ID** | AP2559_003 |
| **Title** | A quote whose vehicle has a malformed VIN — record what the Vehicle card shows after "Generate Contract" |
| **Requirement** | AP2559 — REQ-002, AC 2 ("an invalid vehicle information"); Q-004 (Judgement, **Accepted** — no Story/Task defines a malformed VIN for the quote check-out): record-and-accept |
| **Route** | `/quote/{id}/checkout` — Checkout quote |
| **Type** | Edge-case · Negative |
| **Priority** | Low |
| **Status** | BLOCKED |
| **Blocked by** | Q-015 (Blocking — unanswered): AP-2559 Vehicle card vs AP-2567 Vehicle step page |
| **Executed on** | — (not executed 2026-11-23; BLOCKED by Q-015) |
| **Result** | BLOCKED — not executed: Q-015 (Blocking, Open; asked 2026-11-19 in comment 19597, no reply on 2026-11-23). Execution log execution-log_AP-2559_2026-11-23.md |

**Why this matters:** AP-2559 speaks of "invalid" vehicle information but shows only the empty VIN. A VIN that is too short is the most likely real-world mistake; this case records what the page does with it, so the author can see it.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `003` — Quote name `AP2559-003`, VIN **`ABC123`** (6 characters, not a valid 17-character VIN), client `client.stage.2559003@yopmail.com`, last name `Card2559-003` |
| Products | Extended warranty only |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380) and build the quote with the *Shared build values* for `{NNN}` = `003`, except type VIN `ABC123` on "Create a quote" (do not click "Décoder"); then the client and the Extended warranty | `/quote/{id}/details` shows Toyota Corolla 2022; `/vehicle/{vehicleId}/details` shows VIN `ABC123` exactly. If the form refuses `ABC123`, record the message, mark the case BLOCKED "malformed VIN cannot be stored on Dev" and stop |
| 2 | [Pre-Condition] Click the header **"Generate Contract"** on `/quote/{id}/details?_locale=en` | The check-out page of this quote opens; address recorded |
| 3 | Press the check-out page's **"Generate Contract"** button once and wait up to 30 s | The check-out page (or the page the build returns) is shown without an error page or HTTP 5xx |
| 4 | [Verification] Record what the vehicle card shows for the VIN — any error and its wording, the badge, and the VIN value displayed | *Record-and-accept (Q-004):* whatever the build shows is recorded and accepted. Objective faults still fail: an error page, HTTP 5xx, or a VIN displayed different from `ABC123` |
| 5 | [Verification] Open `/quote/{id}/details?_locale=en` and record whether the Extended warranty row now shows a contract number | *Record-and-accept:* recorded. If a contract was made, log its number and say so in the execution log (it is a real record for a malformed VIN) |

---

### AP2559_004 — The VIN error appears only inside the vehicle card, not in a product card, the Client card or a page alert

| Field | Value |
|---|---|
| **TC ID** | AP2559_004 |
| **Title** | The VIN error appears only inside the vehicle card, not in a product card, the Client card or a page alert |
| **Requirement** | AP2559 — REQ-003, AC 3: "When the vehicle errors are shown Then these errors only shown in the "Vehicle Information" card"; Q-007 Answered (AP-2559's own word "only": not anywhere on the page outside the vehicle card); Q-006 record-only (heading); Q-014 Info (client errors in product cards belong to AP-2560) |
| **Route** | `/quote/{id}/checkout` — Checkout quote |
| **Type** | Functional · UI · Regression |
| **Priority** | Medium |
| **Status** | BLOCKED |
| **Blocked by** | Q-015 (Blocking — unanswered): AP-2559 Vehicle card vs AP-2567 Vehicle step page |
| **Executed on** | — (not executed 2026-11-23; BLOCKED by Q-015) |
| **Result** | BLOCKED — not executed: Q-015 (Blocking, Open; asked 2026-11-19 in comment 19597, no reply on 2026-11-23). Execution log execution-log_AP-2559_2026-11-23.md |

**Why this matters:** before this Story the vehicle error was repeated in each product card (AC 3 image shows the warranty card without it). A dealer who sees the same error in three places does not know which form to fix.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `004` — Quote name `AP2559-004`, VIN **empty**, client `client.stage.2559004@yopmail.com`, last name `Card2559-004` |
| Products | Extended warranty only |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380) and build the quote with a vehicle that has no VIN, the client and the Extended warranty with the *Shared build values* for `{NNN}` = `004` | `/quote/{id}/details` shows Toyota Corolla 2022, client "Vehicle Card2559-004" and an Extended warranty row with no contract number; VIN empty. Ids recorded. If "Create a quote" refuses the empty VIN, record the message, mark the case BLOCKED "test data not on Dev: a vehicle without a VIN cannot be made on Dev" and stop |
| 2 | [Pre-Condition] Click the header **"Generate Contract"**, then press the check-out page's **"Generate Contract"** once and wait up to 30 s | The check-out page of this quote is shown with errors, including a VIN error in the vehicle card; no error page, no HTTP 5xx |
| 3 | Record the full VIN error text shown in the vehicle card (e.g. "VIN: This value should not be blank."), then search the whole page for "VIN" (browser find) and note each card or alert where it appears | Each place the VIN error text appears is listed by card heading in the execution log |
| 4 | [Verification] Verify the VIN error text appears **only** inside the vehicle card: not in the Extended warranty card's error box, not in the Client card, and not in a page-level alert or summary above the cards | The VIN error text is found exactly once, inside the vehicle card. Any other occurrence on the page fails this step (name the card or alert). The "VIN:" label line of the vehicle card itself is not an error and is not counted. Client-field errors inside the warranty card are recorded only (Q-014) |

---

### AP2559_005 — The Vehicle card's "Edit" opens a modal over the check-out page with fewer fields than the full vehicle form

| Field | Value |
|---|---|
| **TC ID** | AP2559_005 |
| **Title** | The Vehicle card's "Edit" opens a modal over the check-out page with fewer fields than the full vehicle form |
| **Requirement** | AP2559 — REQ-004, AC 4: "Given the vehicle errors are shown When the dealer edit the vehicle Then the modal shows a limited fields."; Q-009 Answered (AP-2559's own word "modal"); Q-008 record-only (field list vs the AC image "VIN*", "Price*", "Delivery date") |
| **Route** | `/quote/{id}/checkout` — Checkout quote (edit modal) |
| **Type** | Functional · UI |
| **Priority** | Medium |
| **Status** | BLOCKED |
| **Blocked by** | Q-015 (Blocking — unanswered): AP-2559 Vehicle card vs AP-2567 Vehicle step page |
| **Executed on** | — (not executed 2026-11-23; BLOCKED by Q-015) |
| **Result** | BLOCKED — not executed: Q-015 (Blocking, Open; asked 2026-11-19 in comment 19597, no reply on 2026-11-23). Execution log execution-log_AP-2559_2026-11-23.md |

**Why this matters:** the modal lets the dealer fix the VIN without leaving the check-out. If "Edit" leaves the page or opens the full vehicle form, the dealer loses the check-out and has to start again.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `005` — Quote name `AP2559-005`, VIN **empty**, client `client.stage.2559005@yopmail.com`, last name `Card2559-005` |
| Products | Extended warranty only |
| Full vehicle form | `/vehicle/{vehicleId}/edit` — its field labels are counted in step 2 for the comparison |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380) and build the quote with a vehicle that has no VIN, the client and the Extended warranty with the *Shared build values* for `{NNN}` = `005` | `/quote/{id}/details` shows Toyota Corolla 2022, client "Vehicle Card2559-005" and an Extended warranty row with no contract number; VIN empty. Ids recorded. If "Create a quote" refuses the empty VIN, record the message, mark the case BLOCKED "test data not on Dev: a vehicle without a VIN cannot be made on Dev" and stop |
| 2 | [Pre-Condition] Open `/vehicle/{vehicleId}/edit?_locale=en` and record its editable field labels and their count; do **not** save. Then open the quote's check-out page with the header **"Generate Contract"** and, if no VIN error is shown, press the page's **"Generate Contract"** once | The full form's field list is recorded (e.g. VIN, Brand, Model, Year, Vehicle Price, Kilometers, Condition, Fuel type, …). The check-out page shows the VIN error in the vehicle card |
| 3 | Click the vehicle card's **"Edit"** control | A modal (a window over the page with a title and a close "×") opens; the address bar still shows `/quote/{id}/checkout` |
| 4 | [Verification] Record the modal's title, every field label and the buttons, and compare them with the AC image ("Edit vehicle": "VIN*", "Price*", "Delivery date", "Save") and with the full form from step 2 | The modal holds **fewer fields** than `/vehicle/{vehicleId}/edit` and **includes a VIN field**. The exact list against the image is *record-only* (Q-008): a difference is recorded, not failed. The Price value shown is recorded and not changed (AP-2556) |
| 5 | [Verification] Close the modal with its "×" without saving, and look at the vehicle card | The modal closes, the check-out page is still shown at `/quote/{id}/checkout`, and the vehicle's VIN is still empty (nothing was saved) |
