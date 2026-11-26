# Test Cases — AP2560 (File 2 of 3)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2560 — Quote checkout: Update client card UX (client errors inside the Client card, the reduced client form, save and re-validate)
**Source:** requirements/AP-2560-quote-checkout-update-client-card-ux.md · qa-artifacts/1-requirements-analysis/AP-2560_requirements-analysis.md · qa-artifacts/2-test-plan/AP-2560_test-plan.md (v1.0)
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2560_006 to AP2560_010 (5 test cases)
**Coverage:** Functional · Negative · UI · Regression

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Once this section is
complete the executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` |
| **Entry route** | "Create a quote" form `/quote/new/edit-vehicle?_locale=en` (vehicle-first; saves a quote **without a client**) → `/quote/{id}/details` → header **"Generate Contract"** → the check-out page `/quote/{id}/checkout` (H1 "Checkout quote #{id}") or whatever page the build shows (recorded) | `navigation` → `domain` (quote-creation.md, Dev 2026-11-01, 2026-11-07, 2026-11-15) |
| **Page under test** | The **Client card** of the check-out page (the card headed "Client"), its add / edit control and the client form it opens; the other cards on the same page (Vehicle, Extended warranty, "Summary of products") only as places where a client error must **not** appear | Requirements analysis |
| **Two QC Stories describe this page** | AP-2560 (this ticket) and the later Story AP-2567 ("Quote checkout : Add a step wizard", also in QC) read differently on three points. Every expected result below is written to hold under **both**. **Which "Generate Contract" starts the check (Q-003), where the dealer is taken after saving (Q-010) and whether an error count is shown (Q-005) are record-only.** AP-2567's step indicator and redirects are never asserted here, and the build never decides which Story is right | Requirements analysis Q-003, Q-005, Q-010 |
| **Q-001 (Blocking)** | Whether the client form is a **modal** (AP-2560) or the **Client step page** (AP-2567) is BLOCKED until the author answers (posted on AP-2560 on 2026-11-19, comment 19599). Only AP2560_007 asserts it. Every other case records the container it sees and never judges it | Requirements analysis Q-001; Gate A rule A2 |
| **Record-only rule** | A step marked *record-only* (Judgement + Open — Q-002, Q-003, Q-004, Q-005, Q-010) records what the build shows and passes unless there is an **objective fault**: an HTTP 5xx, an error page, a value lost, a value stored or shown different from what was typed, a value nobody typed. One objective check always applies: **an error count, when shown on the Client card, equals the number of client error messages listed** | Requirements analysis Step 1c; checklist 2.5 |
| **Record-and-accept rule** | A step marked *record-and-accept* (Accepted — Q-006, Q-007, Q-008, Q-011, Q-012, Q-013) records what the build shows and accepts it. It fails only on an objective fault, or where AP-2560's AC text states a different result. Set-up is judged on saved state (the vehicle and product row on the details page, the client name), never on a flash message's wording | Test plan §3.2; checklist 2.5 |
| **Viewport** | 1280 × 800 | `navigation` |
| **Environment** | **Dev** (v2dev) — dealer portal address from the `env` source's "Dev Environment" section. Write "Environment: Dev" in the execution log header | `env`, registry `execution_env` |
| **Login** | The shared dealer account (dealer 1380) named in the `env` source's Dev section; the password is read there at run time and never written into the log | `env` |
| **Test data** | Every vehicle, quote, client and product is created by the case itself (see *Shared build values*). **Never used:** vehicle 915, vehicles 1370–1377, any inbox, VIN or quote of another ticket (e.g. `client.stage.2559NNN`, VINs `…NC559…`, `…NC544…`, `…NC550…`; quotes 6276, 6533–6544, 6557–6566, 6593–6602, 6703–6711, 6856–6857). Never pick a record by "newest" | `test-data`, `domain` |
| **Language** | English — add `?_locale=en` to addresses. The technical-error page is French ("Erreur — Désolé, l'application éprouve des difficultés techniques") whatever the setting | `navigation`, `domain` |
| **Known defects on the path** | AP-2532 (a warranty on a quote without financing asks for a Financing company — the Extended warranty card may list that error; it is that card's own error), AP-2556 (the vehicle price shown is the inventory price), AP-2552 (engine size unit). A **set-up** step that hits one is **BLOCKED naming the bug**; the same fault at the step under test is a FAIL (Gate C links it) | tracker; requirements analysis |
| **Leaves behind** | Per case: one vehicle, one quote `AP2560-{NNN}` with an Extended warranty and **no contract**, and the client the case types (none in AP2560_001 until it ends). The `cleanup` source is missing — nothing is removed. Record every vehicle id, VIN, quote id and client email in the execution log | `cleanup` (missing) |

**Shared build values — quote with no client (one per case).** Open
`/quote/new/edit-vehicle?_locale=en` ("Create a quote"), keep Vehicle type "Passenger", and enter:
Quote name `AP2560-{NNN}` (`{NNN}` = the case number), VIN `2T1BURHE0NC560{NNN}` (or **empty** where
the case says so) and do **not** click "Décoder", Brand `Toyota` (wait about 1.5 s for Model to
reload), Model `Corolla`, Year `2022` → **Save**. Expected: `/quote/{id}/details` with the vehicle
Toyota Corolla 2022 and **no client**; record the quote id and the vehicle id from the vehicle link
(`/vehicle/{vehicleId}/details`).

**Shared build values — Extended warranty.** On `/quote/{id}/details` click the red "+" on the
Extended warranty row → modal. The vehicle has no kilometres, so the modal opens its vehicle form
expanded: Kilometers `15000`, Fuel type "GASOLINE" → **Update vehicle** (do not change Brand, Model
or Year). Then program "Automation Test Program", term "20m/20000km" (if absent, the first program
and term listed — record them), Sale price `1500` → **Save**. Expected: the Extended warranty row
shows an amount and a "⋯" menu, and no contract number.

**Shared build values — client values.** Wherever a case types the client (on the check-out's
client form or on `/quote/{id}/client?_locale=en`): First name `Client`, Last name
`Card2560-{NNN}`, Email `client.stage.2560{NNN}@yopmail.com`, Address `300 Rue Test`, City
`Montréal`, Province `Québec`, Postal code `H2X 1Y4`, Home phone `514-555-0{NNN}`, Work phone
`514-555-1{NNN}`; on `/quote/{id}/client` also tick the consent box "I confirm that I have provided a
copy of FORM-L25, …" if shown. A case that changes one value says so.

**Shared rule — starting contract generation.** On `/quote/{id}/details?_locale=en` click the
header **"Generate Contract"** and record the address and heading of the page shown. If that page
shows no client error and offers its own **"Generate Contract"**, press it once and wait up to
30 s. Record which button produced the client errors (Q-003, record-only). **A "Generate Contract"
missing on both the details page and the check-out is a FAIL** — no route under either Story then
reaches the errors.

**Shared rule — the vehicle is not under test.** If the build reports a vehicle error before any
client error can be seen (a page or step for the vehicle only), fix it with the build's own vehicle
edit: VIN `2T1BURHE0NC560{NNN}`, Price `25000`, Delivery date today, any other value the form asks
for recorded → **Save**, then continue. Record the order of the pages the dealer is taken through.
A vehicle error shown **on the same page** as the client errors is left as it is.

**Timing and evidence notes:** wait up to 30 s after any submit before judging. An HTTP status is
not visible in a screenshot: wherever a step judges one, save the request lines (method, address,
status only — never cookies, tokens or credentials) to `{TC_ID}-step{N}-network.txt` next to the
screenshots. Every `[Verification]` step needs a screenshot.

**Known blockers:**

| # | Missing fact | Affects | Status |
|---|---|---|---|
| 1 | Whether editing the client opens a modal (AP-2560) or the Client step page (AP-2567) (Q-001) | AP2560_007 (file 2) only | Open — Q-001 (Blocking), asked on AP-2560 on 2026-11-19, comment 19599 |

One case in this file is BLOCKED at design: AP2560_007 (Q-001). AP2560_009 step 5 may become BLOCKED at execution if the build leaves no remaining error to show.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2560_006 | Editing the client from the Client card shows a reduced form with fewer fields than the full client form | Functional | Medium | BLOCKED |
| AP2560_007 | Editing the client from the Client card opens the form in the container the author confirms (modal or step page) | Functional | Medium | BLOCKED |
| AP2560_008 | Saving the missing client values flashes a success message and removes the client errors from the Client card | Functional | High | PASS |
| AP2560_009 | After the client is saved, the errors that remain on the quote are still shown | Functional | Medium | PASS |
| AP2560_010 | Client values saved from the check-out are kept exactly as typed after a reload and on the quote details page | Regression | High | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2560_006 — Editing the client from the Client card shows a reduced form with fewer fields than the full client form

| Field | Value |
|---|---|
| **TC ID** | AP2560_006 |
| **Title** | Editing the client from the Client card shows a reduced form with fewer fields than the full client form |
| **Requirement** | AP2560 — REQ-003 criteria 1 and 3, AC block 4: "Given the client errors are shown When the dealer edit the client Then the modal shows a limited fields." — "limited" judged as fewer inputs than `/quote/{id}/client` and none it lacks; Q-002 record-only (exact list against the AC image); the container (criterion 2) is **not** judged here — AP2560_007, Q-001 |
| **Route** | `/quote/{id}/checkout` — Checkout quote → the client form (container recorded) |
| **Type** | Functional · UI |
| **Priority** | Medium |
| **Status** | BLOCKED |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 (batch date; UTC clock 2026-11-24T02:09Z–02:26Z) — Dev |
| **Result** | BLOCKED at step 5 by Q-001 — steps 1–4 PASS (quote 7058: check-out client form has 14 inputs vs 16 on /quote/{id}/client, none extra); "close the form" has no equivalent on the Client step page — see qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2560_2026-11-23.md |

**Why this matters:** the reduced form lets the dealer complete the client quickly without leaving the check-out. A form with extra fields, or the full client form, slows the last step of the sale.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `006` — Quote name `AP2560-006`, VIN `2T1BURHE0NC560006`, **no client** |
| Products | Extended warranty only |
| Full client form | `/quote/{id}/client?_locale=en` — its inputs are listed in step 2 for the comparison (`domain` lists 16: email, first name, last name, company, distributor name, address, address 2, city, province, postal code, home phone, work phone, Indian status certificate, drivers license, and the consent checkboxes `isAgreePolicy`, `isSendPolicy`) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380) and build the quote with no client and the Extended warranty with the *Shared build values* for `{NNN}` = `006` | `/quote/{id}/details` shows Toyota Corolla 2022, no client, and the Extended warranty row with no contract number. Ids recorded |
| 2 | [Pre-Condition] Open `/quote/{id}/client?_locale=en` and record every input's label (text boxes, selects and checkboxes) and their count; do **not** save. Then start contract generation with the *Shared rule — starting contract generation* (vehicle rule if needed) | The full client form's inputs are recorded. A page with client errors in the card headed "Client" is shown |
| 3 | Click the Client card's add / edit control ("Add" in the AC image, or a pencil) | A client form opens with no error page and no HTTP 5xx. *Record-only:* the container (a window over the page with a title and "×", or a separate page / step — its address and heading) is recorded, never judged here (Q-001) |
| 4 | [Verification] Record the form's title, every input label and the buttons, and compare them with the AC image ("Edit client": Email*, First name*, Last name*, Company, Distributor name, Address*, Address 2, City*, Province*, Postal code*, Home phone*, Work phone*, Indian status certificate, Drivers license, "Save" — no checkbox) and with the full form from step 2 | The form holds **fewer inputs** than `/quote/{id}/client` and **no input that `/quote/{id}/client` lacks**. The exact list against the image is *record-only* (Q-002): a difference is recorded, not failed |
| 5 | [Verification] Close the form without saving (its "×", "Back" or "Cancel" — record which) and look at the client part of the page | The check-out (or the page the build returns to) still shows the client errors and no client was saved; the address is recorded |

---

### AP2560_007 — Editing the client from the Client card opens the form in the container the author confirms (modal or step page)

| Field | Value |
|---|---|
| **TC ID** | AP2560_007 |
| **Title** | Editing the client from the Client card opens the form in the container the author confirms (modal or step page) |
| **Requirement** | AP2560 — REQ-003 criterion 2, AC block 4: "Then the modal shows a limited fields." against AP-2567 Step 2 - Client: "Given the system renders the checkout client page When the dealer fills the client form and click on “Save” …" — **BLOCKED by Q-001** |
| **Route** | `/quote/{id}/checkout` — Checkout quote → the client form |
| **Type** | Functional · UI |
| **Priority** | Medium |
| **Status** | BLOCKED |
| **Blocked by** | Q-001 (Blocking — unanswered): AP-2560 "Edit client" modal vs AP-2567 Client step page; asked on AP-2560 on 2026-11-19, comment 19599 |
| **Executed on** | — (not executed; BLOCKED by Q-001 on 2026-11-23) — Dev |
| **Result** | BLOCKED — Q-001 (Blocking, Open; comment 19599 unanswered on 2026-11-23). Not executed — see qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2560_2026-11-23.md |

**Why this matters:** a modal keeps the dealer on the check-out with every card in view; a separate step page changes the flow. Which one is right is the author's decision, not the build's. The steps are complete so the case runs as soon as Q-001 is answered (re-run `AP-2560 --from analyze` first). If s4 sees the form for another reason, the container is recorded as an **observation only**.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `007` — Quote name `AP2560-007`, VIN `2T1BURHE0NC560007`, **no client** |
| Products | Extended warranty only |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380) and build the quote with no client and the Extended warranty with the *Shared build values* for `{NNN}` = `007` | `/quote/{id}/details` shows Toyota Corolla 2022, no client, and the Extended warranty row with no contract number. Ids recorded |
| 2 | [Pre-Condition] Start contract generation with the *Shared rule — starting contract generation* (vehicle rule if needed) | A page with client errors in the card headed "Client" is shown; its address is recorded |
| 3 | Click the Client card's add / edit control | A client form opens with no error page and no HTTP 5xx; the address bar and the page heading are recorded |
| 4 | [Verification] Record the container the form is in: a window over the page (title, "×", the page behind it dimmed, address unchanged) or a separate page / step (new address or heading, step indicator) | **Not known — Q-001.** Expected container to be filled in from the author's answer: the "Edit client" modal (AP-2560 AC block 4) or the Client step page (AP-2567 Step 2) |

---

### AP2560_008 — Saving the missing client values flashes a success message and removes the client errors from the Client card

| Field | Value |
|---|---|
| **TC ID** | AP2560_008 |
| **Title** | Saving the missing client values flashes a success message and removes the client errors from the Client card |
| **Requirement** | AP2560 — REQ-004 criteria 1 and 2, AC block 5: "Given the dealer submit the client information When it saves the data Then it flashes a success message, re-validates the checkout form and show error messages."; Q-011 record-and-accept (wording; the image shows "Client saved"); Q-010 record-only (where the dealer lands); Q-005 record-only with the count check; Q-012 record-and-accept (which record is saved) |
| **Route** | `/quote/{id}/checkout` — Checkout quote → client form → the page shown after saving (recorded) |
| **Type** | Functional · UI |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 (batch date; UTC clock 2026-11-24T02:09Z–02:26Z) — Dev |
| **Result** | PASS — quote 7059: "Client saved" flash, landed on the warranty step (Q-010); Client step shows no error and every value as typed — see qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2560_2026-11-23.md |

**Why this matters:** the dealer must know the client was saved and that the client part is now complete; stale client errors after a save would make the dealer re-enter data or give up.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `008` — Quote name `AP2560-008`, VIN `2T1BURHE0NC560008`, **no client** at the start; client typed in the check-out's form: `client.stage.2560008@yopmail.com`, last name `Card2560-008` |
| Products | Extended warranty only |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380) and build the quote with no client and the Extended warranty with the *Shared build values* for `{NNN}` = `008` | `/quote/{id}/details` shows Toyota Corolla 2022, no client, and the Extended warranty row with no contract number. Ids recorded |
| 2 | [Pre-Condition] Start contract generation with the *Shared rule — starting contract generation* (vehicle rule if needed); record the number of client error messages and any badge; then click the Client card's add / edit control | A page with client errors in the card headed "Client" is shown and the client form opens; the count of messages is recorded |
| 3 | Type all *client values* for `008` in the form → **Save**; wait up to 30 s; save the request lines to `AP2560_008-step3-network.txt` | The save returns with no error page and no HTTP 5xx (status in the network file). The address and heading of the page shown after saving are recorded (*record-only, Q-010*) |
| 4 | [Verification] Verify a success message is shown after the save, and record its exact wording | A success message is shown (*record-and-accept, Q-011*: the AC image shows "Client saved"; any confirming wording is accepted). No success message at all fails this step |
| 5 | [Verification] Look at the card headed "Client" on the page shown after saving (open the check-out `/quote/{id}/checkout?_locale=en` if the build landed elsewhere, and record that) | The Client card shows **no** client error message, and shows the client as typed: `Client Card2560-008`, `300 Rue Test`, `Montréal`, Québec, `H2X 1Y4`, `client.stage.2560008@yopmail.com`, `514-555-0008`, `514-555-1008`. A remaining client error, or a value shown different from what was typed, fails this step. Any badge is recorded; if one is still shown it must equal the number of client messages (0) (Q-005) |

---

### AP2560_009 — After the client is saved, the errors that remain on the quote are still shown

| Field | Value |
|---|---|
| **TC ID** | AP2560_009 |
| **Title** | After the client is saved, the errors that remain on the quote are still shown |
| **Requirement** | AP2560 — REQ-004 criterion 3, AC block 5: "… re-validates the checkout form and show error messages." — judged under both readings: errors that remain are shown after the save; where they are shown is recorded (Q-010 record-only). The AC image after saving still shows the Vehicle and Extended warranty cards' errors |
| **Route** | `/quote/{id}/checkout` — Checkout quote → client form → the page shown after saving (recorded) |
| **Type** | Functional · Negative · Regression |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — (step 5 becomes BLOCKED "no remaining error reachable on this build" if the build will not let the client be saved while another error remains) |
| **Executed on** | 2026-11-23 (batch date; UTC clock 2026-11-24T02:09Z–02:26Z) — Dev |
| **Result** | PASS — quote 7060: after the client save the dealer lands on the Vehicle step with the VIN error still shown (page alert) next to "Client saved" — see qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2560_2026-11-23.md |

**Why this matters:** after fixing the client the dealer must still see what else is missing; a page that looks clean while the vehicle is still incomplete would send the dealer to a refused contract.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `009` — Quote name `AP2560-009`, VIN **empty** (the error that must remain), **no client** at the start; client typed in the check-out's form: `client.stage.2560009@yopmail.com`, last name `Card2560-009` |
| Products | Extended warranty only |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380) and build the quote with no client and the Extended warranty with the *Shared build values* for `{NNN}` = `009`, **leaving the VIN empty** | `/quote/{id}/details` shows Toyota Corolla 2022, no client, and the Extended warranty row with no contract number. Ids recorded |
| 2 | [Pre-Condition] Start contract generation with the *Shared rule — starting contract generation*. **Do not fix the VIN** unless the build gives no way to reach the client form while it is empty — then fix it (vehicle rule) and record that | A page with client errors in the card headed "Client" is shown. Every error shown (client, vehicle, warranty) is recorded with the card it is in, and the page order |
| 3 | Click the Client card's add / edit control, type all *client values* for `009` → **Save**; wait up to 30 s | The save returns with no error page and no HTTP 5xx; the page shown after saving is recorded (Q-010) and a success message is recorded (Q-011) |
| 4 | [Verification] Look at the card headed "Client" after the save (open `/quote/{id}/checkout?_locale=en` if the build landed elsewhere, and record that) | The Client card shows **no** client error and shows `Client Card2560-009` as typed |
| 5 | [Verification] Verify the errors that remain on the quote are still shown after the save, without pressing "Generate Contract" again: the VIN error (or, if the VIN had to be fixed in step 2, any other error still reported, e.g. the Extended warranty card's) | At least one remaining error is shown on the page shown after saving or on the next page the build takes the dealer to (*where* is record-only, Q-010). A quote that still has an error but shows none fails this step. If no error remained at all because the build forced the vehicle fix first, mark this step BLOCKED "no remaining error reachable on this build" and record the page order |

---

### AP2560_010 — Client values saved from the check-out are kept exactly as typed after a reload and on the quote details page

| Field | Value |
|---|---|
| **TC ID** | AP2560_010 |
| **Title** | Client values saved from the check-out are kept exactly as typed after a reload and on the quote details page |
| **Requirement** | AP2560 — REQ-004 criterion 4 ("The values saved are the values entered and appear on the Client card afterwards"), AC block 5 "it saves the data"; Q-012 record-and-accept (the quote's client record is what is saved) |
| **Route** | `/quote/{id}/checkout`, then `/quote/{id}/details` and `/quote/{id}/client` |
| **Type** | Regression · Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 (batch date; UTC clock 2026-11-24T02:09Z–02:26Z) — Dev |
| **Result** | PASS — quote 7061: every value incl. "Compagnie Élan", "App. 2B", "Montréal", "T1234-56789-01234" kept after reload and on /details and /client — see qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2560_2026-11-23.md |

**Why this matters:** the client values go onto every contract of the quote. An accent dropped from "Montréal" or a changed phone would be printed on a legal document.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `010` — Quote name `AP2560-010`, VIN `2T1BURHE0NC560010`, **no client** at the start; client typed in the check-out's form with the *client values* for `010` plus Company `Compagnie Élan`, Address 2 `App. 2B`, Drivers license `T1234-56789-01234` |
| Products | Extended warranty only |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380) and build the quote with no client and the Extended warranty with the *Shared build values* for `{NNN}` = `010` | `/quote/{id}/details` shows Toyota Corolla 2022, no client, and the Extended warranty row with no contract number. Ids recorded |
| 2 | [Pre-Condition] Start contract generation with the *Shared rule — starting contract generation* (vehicle rule if needed), click the Client card's add / edit control, type the *client values* for `010` plus Company `Compagnie Élan`, Address 2 `App. 2B`, Drivers license `T1234-56789-01234` → **Save** | The save returns with no error page and no HTTP 5xx; the page shown after saving is recorded (Q-010) |
| 3 | Open `/quote/{id}/checkout?_locale=en` again and reload the page (F5) | The check-out page is shown with no error page and no HTTP 5xx |
| 4 | [Verification] Verify the Client card shows the client exactly as typed, and open its add / edit control to read the form's values; close it without saving | The card and the form show `Client`, `Card2560-010`, `client.stage.2560010@yopmail.com`, `Compagnie Élan`, `300 Rue Test`, `App. 2B`, `Montréal` (accent kept), Québec, `H2X 1Y4`, `514-555-0010`, `514-555-1010`, `T1234-56789-01234`. A value lost or changed (accent, dash, case) fails this step |
| 5 | [Verification] Open `/quote/{id}/details?_locale=en` and `/quote/{id}/client?_locale=en` and read the client shown there (do not save) | *Record-and-accept (Q-012):* where the client is saved is recorded. Where a value is shown, it equals the value typed; a different stored value is an objective fault and fails this step |
