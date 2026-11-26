# Test Cases — AP2560 (File 1 of 3)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2560 — Quote checkout: Update client card UX (client errors inside the Client card, the reduced client form, save and re-validate)
**Source:** requirements/AP-2560-quote-checkout-update-client-card-ux.md · qa-artifacts/1-requirements-analysis/AP-2560_requirements-analysis.md · qa-artifacts/2-test-plan/AP-2560_test-plan.md (v1.0)
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2560_001 to AP2560_005 (5 test cases)
**Coverage:** Functional · Negative · Edge-case · UI · Regression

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

No case in this file is BLOCKED at design. AP2560_002 and AP2560_003 depend on data the client form
may refuse; if it does, the case is BLOCKED "test data not on Dev" at execution, never FAIL.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2560_001 | A quote with no client shows the client errors inside the Client card once contract generation is started | Functional | High | PASS |
| AP2560_002 | A client missing only the work phone shows that one error inside the Client card | Negative | High | BLOCKED |
| AP2560_003 | A client with a wrongly formatted postal code — record what the Client card shows | Edge-case | Low | PASS |
| AP2560_004 | A quote with a complete client shows no client error in the Client card | Regression | Medium | PASS |
| AP2560_005 | Client errors appear only in the Client card, not in the Vehicle card, a product card or a page alert | Functional | Medium | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2560_001 — A quote with no client shows the client errors inside the Client card once contract generation is started

| Field | Value |
|---|---|
| **TC ID** | AP2560_001 |
| **Title** | A quote with no client shows the client errors inside the Client card once contract generation is started |
| **Requirement** | AP2560 — REQ-001, AC block 1: "Given a dealer generates contract of a quote When the current quote is missing a value from the Client Information Then the error message is shown in the the Client card in the checkout page"; AC block 2 judged under both readings (Q-003 record-only: which button starts it); Q-005 record-only with the count check; Q-004 record-only (layout); Q-006 record-and-accept ("Add" / "Edit"); Q-007 record-and-accept (which fields) |
| **Route** | `/quote/{id}/checkout` — Checkout quote (or the page the build shows, recorded) |
| **Type** | Functional · Negative · UI |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 (batch date; UTC clock 2026-11-24T02:09Z–02:26Z) — Dev |
| **Result** | PASS — quote 7053: 9 "This value should not be blank." messages inside the Client card of the Client step page after "Next"; no count badge; no contract — see qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2560_2026-11-23.md |

**Why this matters:** a contract needs the client's name, address and phones. If the dealer is not told, inside the Client card, what is missing, the sale is stuck at the last step and the dealer does not know why.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `001` — Quote name `AP2560-001`, VIN `2T1BURHE0NC560001`, **no client** |
| Products | Extended warranty only |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the quote with no client and the Extended warranty with the *Shared build values* for `{NNN}` = `001` | `/quote/{id}/details` shows vehicle Toyota Corolla 2022, no client, and an Extended warranty row with an amount and no contract number. Quote id and vehicle id are recorded |
| 2 | Start contract generation with the *Shared rule — starting contract generation* (and the vehicle rule if a vehicle-only page comes first). Save the request lines of each submit to `AP2560_001-step2-network.txt` | A page with a card headed "Client" is shown with no error page and no HTTP 5xx. The address of every page, the order of pages and the button that produced the client errors are recorded (Q-003, record-only). No "Generate Contract" on both the details page and the check-out is a FAIL |
| 3 | [Verification] Verify the Client card shows error messages for the missing client information, inside the card's own box | One or more client error messages (the AC image lists First name, Last name, Address, City, Province, Postal code, Email, Home phone, Work phone — each "This value should not be blank.") are shown **inside the card headed "Client"**. Which fields are listed is record-and-accept (Q-007); their layout — list at the top or message under each field — is record-only (Q-004) |
| 4 | [Verification] Count the client error messages listed in the Client card and record any count badge on the card, and the card's add / edit control label | *Record-only (Q-005):* whether a badge is shown and its number are recorded. **When a badge is shown, its number equals the number of client error messages counted** — a mismatch fails this step, with both numbers recorded. The control label ("Add" in the AC image) is record-and-accept (Q-006) |
| 5 | [Verification] Open `/quote/{id}/details?_locale=en` and look at the Extended warranty row | The row still shows **no contract number** — no contract was made for a quote without a client. A contract number is an objective fault, logged with its id |

---

### AP2560_002 — A client missing only the work phone shows that one error inside the Client card

| Field | Value |
|---|---|
| **TC ID** | AP2560_002 |
| **Title** | A client missing only the work phone shows that one error inside the Client card |
| **Requirement** | AP2560 — REQ-001, AC block 1 ("missing a value from the Client Information") and AC block 2 ("without a valid client information"); Q-007 record-and-accept (Work phone is required in the AC image); Q-005 record-only with the count check |
| **Route** | `/quote/{id}/checkout` — Checkout quote (or the page the build shows, recorded) |
| **Type** | Negative · Functional · UI |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | — (becomes BLOCKED "test data not on Dev: a quote client missing one value" if step 1 cannot store the client) |
| **Executed on** | 2026-11-23 (batch date; UTC clock 2026-11-24T02:09Z–02:26Z) — Dev |
| **Result** | BLOCKED — the pre-condition cannot be created: Work phone is required by both client forms and by the AC block 4 image ('Work phone*'); not a product failure. Observed: the check-out Client step refused the save with one Work-phone message inside the Client card — see qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2560_2026-11-23.md |

**Why this matters:** in real use a client is rarely missing everything — usually one value was skipped. The dealer must be told exactly which one, not a list of nine.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `002` — Quote name `AP2560-002`, VIN `2T1BURHE0NC560002`, client `client.stage.2560002@yopmail.com`, last name `Card2560-002`, **Work phone left empty** |
| Products | Extended warranty only |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380) and build the quote with no client and the Extended warranty with the *Shared build values* for `{NNN}` = `002`. Then open `/quote/{id}/client?_locale=en`, type the *client values* for `002` **except Work phone (left empty)** → **Save** | `/quote/{id}/details` shows client "Client Card2560-002" and the Extended warranty row with no contract number. **If the client form refuses the empty Work phone**, record its message, mark the case BLOCKED "test data not on Dev: a quote client missing one value cannot be stored through the client form" and stop |
| 2 | Start contract generation with the *Shared rule — starting contract generation* (vehicle rule if needed) | A page with a card headed "Client" is shown with no error page and no HTTP 5xx; page order and starting button recorded (Q-003) |
| 3 | [Verification] Verify the Client card shows an error message for the work phone, inside the card's own box | An error message naming the work phone (e.g. "Work phone: This value should not be blank.") is shown **inside the card headed "Client"**. Wording is record-and-accept |
| 4 | [Verification] Record every client error message in the Client card and any count badge | *Record-and-accept (Q-007):* the list is recorded. A message for a value that **was** typed (first name, email, …) is an objective fault and fails this step. When a badge is shown its number equals the number of client messages (Q-005) |

---

### AP2560_003 — A client with a wrongly formatted postal code — record what the Client card shows

| Field | Value |
|---|---|
| **TC ID** | AP2560_003 |
| **Title** | A client with a wrongly formatted postal code — record what the Client card shows |
| **Requirement** | AP2560 — REQ-001, AC block 2 ("without a valid client information"); Q-008 (Judgement, **Accepted** — no Story/Task defines client format checks on the check-out): record-and-accept |
| **Route** | `/quote/{id}/checkout` — Checkout quote (or the page the build shows, recorded) |
| **Type** | Edge-case · Negative |
| **Priority** | Low |
| **Status** | PASS |
| **Blocked by** | — (becomes BLOCKED "test data not on Dev: a client with postal code 12345" if step 1 cannot store it) |
| **Executed on** | 2026-11-23 (batch date; UTC clock 2026-11-24T02:09Z–02:26Z) — Dev |
| **Result** | PASS (record-and-accept, Q-008) — quote 7055: postal code 12345 accepted and shown as typed, no client error; no contract — see qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2560_2026-11-23.md |

**Why this matters:** AP-2560 says "a valid client information" but shows only blank values. A US-style postal code is a likely real mistake; this case records whether the check-out catches it, so the author can see it.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `003` — Quote name `AP2560-003`, VIN `2T1BURHE0NC560003`, client `client.stage.2560003@yopmail.com`, last name `Card2560-003`, **Postal code `12345`** |
| Products | Extended warranty only |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380) and build the quote with no client and the Extended warranty with the *Shared build values* for `{NNN}` = `003`. Then open `/quote/{id}/client?_locale=en`, type the *client values* for `003` with **Postal code `12345`** → **Save** | `/quote/{id}/details` shows client "Client Card2560-003". If the client form refuses `12345`, record its message, mark the case BLOCKED "test data not on Dev: postal code 12345 cannot be stored through the client form" and stop |
| 2 | Start contract generation with the *Shared rule — starting contract generation* (vehicle rule if needed). Do **not** press a second "Generate Contract" if the first page already shows the client with no error | The page shown has no error page and no HTTP 5xx; page order and starting button recorded |
| 3 | [Verification] Record what the Client card shows: any error message and its wording, any badge, and the postal code displayed | *Record-and-accept (Q-008):* whatever the build shows is recorded and accepted. Objective faults still fail: an error page, an HTTP 5xx, or a postal code displayed different from `12345` |
| 4 | [Verification] Open `/quote/{id}/details?_locale=en` and record whether the Extended warranty row shows a contract number | *Record-and-accept:* recorded. If a contract was made, log its number in the execution log (a real record with an invalid postal code) |

---

### AP2560_004 — A quote with a complete client shows no client error in the Client card

| Field | Value |
|---|---|
| **TC ID** | AP2560_004 |
| **Title** | A quote with a complete client shows no client error in the Client card |
| **Requirement** | AP2560 — REQ-001 (the control case of AC block 1: errors are shown when a value is missing, so none is shown when nothing is missing); Q-003 record-only (page shown); Q-006 record-and-accept ("Edit") |
| **Route** | `/quote/{id}/checkout` — Checkout quote (or the page the build shows, recorded) |
| **Type** | Regression · Functional · UI |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 (batch date; UTC clock 2026-11-24T02:09Z–02:26Z) — Dev |
| **Result** | PASS — quote 7056: header "Generate Contract" skipped the completed Client step to the warranty step; Client step shows no error, values as typed, no badge — see qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2560_2026-11-23.md |

**Why this matters:** a Client card that shows errors for a complete client would stop every sale. This proves the errors depend on the client data, not on the page.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `004` — Quote name `AP2560-004`, VIN `2T1BURHE0NC560004`, complete client `client.stage.2560004@yopmail.com`, last name `Card2560-004` |
| Products | Extended warranty only |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380) and build the quote with no client and the Extended warranty with the *Shared build values* for `{NNN}` = `004`. Then open `/quote/{id}/client?_locale=en`, type all *client values* for `004` → **Save** | `/quote/{id}/details` shows client "Client Card2560-004" and the Extended warranty row with an amount and no contract number |
| 2 | On `/quote/{id}/details?_locale=en` click the header **"Generate Contract"** (vehicle rule if a vehicle-only page comes first). Do **not** press any further "Generate Contract" — this case must not make a contract | A page showing the client is displayed with no error page and no HTTP 5xx; its address and heading are recorded (Q-003, record-only) |
| 3 | [Verification] Verify the card headed "Client" (or the client section of the page shown) holds no client error message, record any count badge, and check the client's name, address, email and phones | No client error message is shown for the client. A count badge, if shown, reads 0 (*record-only, Q-005*: whether one is shown is recorded). The client values shown equal those typed (`Client Card2560-004`, `300 Rue Test`, `Montréal`, `H2X 1Y4`, `client.stage.2560004@yopmail.com`, `514-555-0004`, `514-555-1004`); a value shown different from what was typed is an objective fault. The control label is recorded (Q-006) |

---

### AP2560_005 — Client errors appear only in the Client card, not in the Vehicle card, a product card or a page alert

| Field | Value |
|---|---|
| **TC ID** | AP2560_005 |
| **Title** | Client errors appear only in the Client card, not in the Vehicle card, a product card or a page alert |
| **Requirement** | AP2560 — REQ-002, AC block 3: "When the client errors are shown Then these errors only shown in the "Client" card" — judged on every page where client errors appear; the AC image shows the Extended warranty card with only its own "Financing company" error |
| **Route** | `/quote/{id}/checkout` — Checkout quote (and any page the build takes the dealer through, recorded) |
| **Type** | Functional · UI · Regression |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 (batch date; UTC clock 2026-11-24T02:09Z–02:26Z) — Dev |
| **Result** | PASS — quote 7057: client errors only inside the Client card; no other card or page alert names a client field; one page — see qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2560_2026-11-23.md |

**Why this matters:** before this Story client errors were repeated in each product card. A dealer who sees the same error in three places does not know which form to fix.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `005` — Quote name `AP2560-005`, VIN **empty** (a second card with its own error), **no client** |
| Products | Extended warranty only |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380) and build the quote with no client and the Extended warranty with the *Shared build values* for `{NNN}` = `005`, **leaving the VIN empty** | `/quote/{id}/details` shows Toyota Corolla 2022, no client, and the Extended warranty row with no contract number. Ids recorded |
| 2 | Start contract generation with the *Shared rule — starting contract generation*. If a vehicle-only page comes first, record it and fix the vehicle there with VIN `2T1BURHE0NC560005`, Price `25000`, Delivery date today → **Save**, then continue until client errors are shown | A page with client errors is reached with no error page and no HTTP 5xx. The order of the pages is recorded, with which errors each page showed |
| 3 | Record the full text of each client error shown in the Client card, then search the whole page for each field name ("First name", "Last name", "Address", "City", "Province", "Postal code", "Email", "Home phone", "Work phone") with the browser's find, and note every card or alert where an error for it appears | Each place a client error appears is listed by card heading in the execution log |
| 4 | [Verification] Verify the client errors appear **only** inside the Client card on this page: not in the Vehicle card, not in the Extended warranty card, not in "Summary of products" and not in a page-level alert above the cards | Every client error message is inside the card headed "Client". A client error in any other card or alert fails this step (name the card). The other cards' **own** errors (a VIN error in the Vehicle card, "Financing company" in the warranty card, AP-2532) are not client errors and are recorded only. Field labels of the Client card itself are not counted |
| 5 | [Verification] If the build showed client errors on more than one page (step 2), repeat the step 4 check on each such page | On every page where client errors appear, they are only inside the Client card. If they appeared on one page only, this step records "one page" and passes |
