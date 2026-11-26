# Execution Log — AP-2560 "Quote checkout: Update client card UX"

**Environment: Dev** (v2dev — dealer portal from the `env` source's "Dev Environment" section; registry `execution_env` = Dev)

## Execution Summary

**Executed by:** QA Agent — Manual Executor Skill (stlc-worker, batch 2026-11-23, Wave 2 slot 13, plan P11 resume — first execution)
**Date:** 2026-11-23 (batch date and the application's local date; the real UTC clock read 2026-11-24T02:08Z–02:26Z — 2026-11-23 evening in Montréal)
**Base URL:** https://v2dev.garantieavantageplus.ca (dealer account "Test QA staging", dealer 1380 — credentials read from the `env` source, typed into the login form only, never written here)
**Browser:** Chromium (Playwright MCP), viewport 1280 × 800, `?_locale=en`
**Duration:** 2026-11-24T02:09:28Z → 2026-11-24T02:25:57Z (browser closed afterwards)
**Test cases:** `qa-artifacts/3-test-cases/AP2560_TestCases_001-005.md`, `AP2560_TestCases_006-010.md`, `AP2560_TestCases_011-011.md` (Gate B: rule B3 by reviewer — R2 round 1 APPROVE 0/0/4; execute the 11 cases, promote nothing; AP2560_007 BLOCKED by Q-001)
**Health check:** the login page answered and sign-in reached the dashboard at 02:09:37Z — environment up. The `env-check` source is `missing`; this sign-in was the check.
**Jira read (read-only, 2026-11-24T02:08Z):** AP-2560 status QC, one comment (19599, our Q-001 question of 2026-11-19), **no reply** from anyone. Nothing to re-gate. No Jira write was made (draft mode).
**Helper scripts:** the set-up (vehicle-first quote, Extended warranty, check-out entry with the vehicle rule), the client-step submits and the read-only page scans ran as Playwright snippets kept under `playwright-log/ap2560-helpers/` (throwaway, not evidence). No credential passed through any script; the login was typed into the form.

| Metric | Value |
|---|:---:|
| Total test cases | 11 |
| Passed | 8 |
| Failed | 0 |
| Blocked | 3 |
| Skipped | 0 |
| **Pass rate** | **72.7% (8 of 11; 0 SKIPPED)** |

### Rulings applied in this run

- **Gate B (rule B3, by reviewer):** all 11 cases were run as written; nothing was promoted. R2 minor findings F-1 to F-4 were applied as executor notes: F-1 (AP2560_004 records whether a check visibly ran), F-2 (the empty-VIN save was accepted by the "Create a quote" form, so no fallback VIN was needed), F-3 (AP2560_002 tried the check-out's own client form before going BLOCKED), F-4 (AP2560_010 — every optional field was present, all typed).
- **Q-001 (Blocking, Open):** AP2560_007 was not executed and stays BLOCKED. Where another case met the client form, its container was recorded only and decides nothing.
- **What the build does on Dev (recorded, never used to choose between AP-2560 and AP-2567):** the header "Generate Contract" goes to `/quote/{id}/checkout`, which answers 302 to the first incomplete step of a 4-step wizard (Vehicle · Client · Products · Summary). The client form is shown **on the Client step page itself** (`/quote/{id}/checkout/client`), headed "Client", with "Previous" and "Next" — there is no "Add" / "Edit" control and no window over the page. The client messages appear inside that card after "Next" is pressed with missing values. This is the AP-2567 Step 2 reading; Q-001 asks which one the author wants.
- **Sibling Stories rank equally — one contradiction recorded:** AP2560_006 step 5 ("close the form without saving … the check-out still shows the client errors") only has a meaning for AP-2560's modal. On the AP-2567 step page there is nothing to close; leaving through "Back" goes to the quote page, where no client error is shown. The check was marked BLOCKED by Q-001 and is left for R3.
- **Vehicle rule:** every quote built by "Create a quote" has no vehicle price, so the check-out opened the Vehicle step first with the alert `vehicle.vehicle.priceThis value should not be blank.` (`vehicle.vehicle.VINThis value should not be blank.` when the VIN was empty). The Vehicle step only offers VIN and Delivery date, so the price was set through the vehicle's own edit form `/vehicle/{id}/edit` (Price 25000, Cylinders 4, Engine size 1.8 — the form requires all three; VIN `2T1BURHE0NC560005` added for AP2560_005). The delivery date was already pre-filled with today's date.
- **No contract made:** no "Generate Contract" submit of the Summary step was reached or pressed. Every case's Extended warranty row still has no contract number. Nothing voided or cancelled.
- **Known bugs and drafts named where they match:** AP-2558 (untyped co-applicant email ken@nekken.ca / phone 514-690-6330) — no co-applicant on any quote, not met. AP-2541 (co-applicant date of birth one day early) — no date of birth shown on any page used, not met. AP-2545 drafts A–D (owner-card field sets on the per-product pages) — the warranty step carries the owner fields only as hidden inputs, filled from the saved client; out of AP-2560's scope, not judged. AP-2532 — the warranty step shows a required "Financing company" on these no-financing quotes; seen, not submitted, not judged. AP-2559's finding of 2026-11-23 (no "Financing information" card unless GAP / Creditor applies) — consistent: no financing card appeared on any wizard step. Nothing filed.

---

## Result Overview

| TC ID | Title | Priority | Result | Steps Passed | Steps Failed | Screenshot | Comment |
|---|---|:---:|:---:|:---:|:---:|---|---|
| AP2560_001 | Quote with no client → client errors inside the Client card | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_001-step3-ClientErrorsInsideClientCard_Nov23_pass.png` | Quote 7053; 9 messages under the fields of the "Client" card |
| AP2560_002 | Client missing only Work phone → one error | High | 🚫 | 0 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_002-step1-CheckoutClientFormRefusesEmptyWorkPhone_Nov23_blocked.png` | Pre-condition cannot be created: Work phone is required |
| AP2560_003 | Postal code 12345 — record the Client card | Low | ✅ | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_003-step3-ClientStepPostal12345NoError_Nov23_pass.png` | Quote 7055; 12345 accepted, shown as typed (Q-008) |
| AP2560_004 | Complete client → no client error | Medium | ✅ | 3 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_004-step3-CompleteClientNoError_Nov23_pass.png` | Quote 7056; wizard skipped the Client step |
| AP2560_005 | Client errors only in the Client card | Medium | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_005-step4-ClientErrorsOnlyInClientCard_Nov23_pass.png` | Quote 7057; no client error outside the card |
| AP2560_006 | Reduced client form, fewer fields | Medium | 🚫 | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_006-step5-BackToDetailsNoClientSaved_Nov23_blocked.png` | Quote 7058; 14 vs 16 inputs PASS; step 5 BLOCKED by Q-001 |
| AP2560_007 | Container the author confirms | Medium | 🚫 | 0 | 0 | — | BLOCKED by Q-001 (not executed) |
| AP2560_008 | Save flashes success, removes client errors | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_008-step5-ClientStepNoErrorValuesAsTyped_Nov23_pass.png` | Quote 7059; "Client saved" |
| AP2560_009 | Remaining errors still shown after the save | Medium | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_009-step5-VinErrorStillShownAfterClientSave_Nov23_pass.png` | Quote 7060; VIN error shown on the next page |
| AP2560_010 | Saved values kept after reload and on the quote | High | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_010-step4-ClientValuesKeptAfterReload_Nov23_pass.png` | Quote 7061; accents, dashes, case kept |
| AP2560_011 | Email left blank — refused, nothing lost | Low | ✅ | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_011-step4-EmailRefusedOtherValuesKept_Nov23_pass.png` | Quote 7062; refused in the form (Q-013) |

> Result icons: ✅ PASS · ❌ FAIL · 🚫 BLOCKED · ⏭️ SKIPPED

---

## Test data built on Dev (all reserved for AP-2560 — do not reuse for another ticket)

| Case | Vehicle id (VIN) | Quote (name) | Client (inbox) | Products | Contracts left behind |
|---|---|---|---|---|---|
| 001 | 1491 (`2T1BURHE0NC560001`) | 7053 (`AP2560-001`) | none | Extended warranty "Automation Test Program" 20m/20000km CA$1,500 | none |
| 002 | 1492 (`2T1BURHE0NC560002`) | 7054 (`AP2560-002`) | none expected — both client forms refused the save and stayed open (the quote page was not re-read afterwards) | as 001 | none |
| 003 | 1493 (`2T1BURHE0NC560003`) | 7055 (`AP2560-003`) | Client Card2560-003 (`client.stage.2560003@yopmail.com`), postal code 12345 | as 001 | none |
| 004 | 1494 (`2T1BURHE0NC560004`) | 7056 (`AP2560-004`) | Client Card2560-004 (`client.stage.2560004@yopmail.com`) | as 001 | none |
| 005 | 1495 (saved with no VIN, then `2T1BURHE0NC560005`) | 7057 (`AP2560-005`) | none | as 001 | none |
| 006 | 1496 (`2T1BURHE0NC560006`) | 7058 (`AP2560-006`) | none | as 001 | none |
| 008 | 1497 (`2T1BURHE0NC560008`) | 7059 (`AP2560-008`) | Client Card2560-008 (`client.stage.2560008@yopmail.com`) | as 001 | none |
| 009 | 1498 (**VIN empty**, no price) | 7060 (`AP2560-009`) | Client Card2560-009 (`client.stage.2560009@yopmail.com`) | as 001 | none |
| 010 | 1499 (`2T1BURHE0NC560010`) | 7061 (`AP2560-010`) | Client Card2560-010 (`client.stage.2560010@yopmail.com`), Compagnie Élan, App. 2B, T1234-56789-01234 | as 001 | none |
| 011 | 1500 (`2T1BURHE0NC560011`) | 7062 (`AP2560-011`) | none — the save without email was refused | as 001 | none |

Every vehicle got Kilometers 15000 and Fuel type GASOLINE through the warranty modal's "Update vehicle", and (except 1498) Price 25000, Cylinders 4 and Engine size 1.8 through `/vehicle/{id}/edit` under the vehicle rule. No case 007 data was built. The `cleanup` source is missing — nothing was removed. No vehicle 915, 1370–1377, or another ticket's VIN, quote or inbox was touched.

---

## AP2560_001 — A quote with no client shows the client errors inside the Client card once contract generation is started ✅ PASS

**Executed:** 2026-11-24T02:09:46Z – 02:12:00Z

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Log in; build the quote with no client and the Extended warranty (`001`) | `/quote/{id}/details`: Toyota Corolla 2022, no client, warranty row with an amount, no contract | "Create a quote" → `/quote/7053/details`, flash "Vehicle saved", header "#7053-AP2560-001", VIN 2T1BURHE0NC560001, Client card shows only "Add". Warranty modal asked for kilometers first (15000, GASOLINE → Update vehicle), then "Automation Test Program" 20m/20000km, 1500 → "Warranty saved", row "Extended warranty CA$1,500.00", no contract number | ✅ | Vehicle 1491, quote 7053 |
| 2 | Start contract generation (shared rule, vehicle rule) and save the request lines | Page with a card headed "Client", no error page / 5xx; addresses, page order and starting button recorded | Header "Generate Contract" (`/quote/7053/checkout`) → 302 → `/quote/7053/checkout/vehicle` with the alert `vehicle.vehicle.priceThis value should not be blank.`; the step has only VIN and Delivery date, and its "Next" saved ("Vehicle saved") but stayed there. Vehicle rule applied on `/vehicle/1491/edit` (Price 25000, Cylinders 4, Engine size 1.8). Header "Generate Contract" again → 302 → `/quote/7053/checkout/client` (200): card headed **"Client"** with an empty form, no message yet. "Next" with the form empty → `POST /quote/7053/checkout/client` 200 → client messages. **Q-003 (record-only): the client errors were produced by the Client step's "Next", not by a "Generate Contract".** No Summary-step "Generate Contract" was reachable | ✅ | Network: `AP2560_001-step2-network_Nov23.txt`. Page order: Vehicle step → (vehicle edit) → Client step |
| 3 `[Verification]` | Client card shows the missing-client messages inside its own box | One or more client messages inside the card headed "Client" | 9 messages, each "ERROR This value should not be blank." directly under its field, all inside the "Client" card: Email, First name, Last name, Address, City, Province, Postal code, Home phone, Work phone. No list box at the top (Q-004 layout: message under each field). The "Summary of products" card has no message | ✅ | Q-007 record-and-accept: the 9 fields equal the AC image list |
| 4 `[Verification]` | Count the messages; record any count badge and the add / edit control label | When a badge is shown, its number equals the message count | 9 messages counted. **No count badge** — the red "ERROR" tags are one per message, not a count (Q-005 record-only). **No "Add" / "Edit" control on the card:** the form is open on the step page (Q-006 record-and-accept; tied to Q-001) | ✅ | Magenta outline around the Client card is **QA-added** (CSS outline) |
| 5 `[Verification]` | Open `/quote/{id}/details` and look at the Extended warranty row | No contract number | `/quote/7053/details` 200: Extended warranty CA$1,500.00, no contract number; the row's own "⋯ → Generate Contract" link is still offered; Client card "Add" | ✅ | No contract made |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_001-step2-CheckoutVehicleStepFirst_Nov23_pass.png` — the Vehicle step shown first, with the raw "vehicle.vehicle.price…" alert
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_001-step2-CheckoutClientStepBeforeSubmit_Nov23_pass.png` — the Client step page before "Next": empty form, no message
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_001-step3-ClientErrorsInsideClientCard_Nov23_pass.png` — 9 messages inside the "Client" card
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_001-step4-NineMessagesNoCountBadge_Nov23_pass.png` — same page, Client card outlined in magenta (QA-added CSS outline); no count badge
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_001-step5-DetailsWarrantyNoContract_Nov23_pass.png` — quote page, warranty row without a contract
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_001-step2-network_Nov23.txt` — request lines of step 2

---

## AP2560_002 — A client missing only the work phone shows that one error inside the Client card 🚫 BLOCKED

**Executed:** 2026-11-24T02:12:46Z – 02:14:08Z

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build the quote (`002`), then save the client on `/quote/{id}/client` without Work phone | Quote shows client "Client Card2560-002"; if the form refuses the empty Work phone → BLOCKED | Quote 7054 built (vehicle 1492, warranty CA$1,500.00). `POST /quote/7054/client` → 200, the form stayed open with "Tel work: This value should not be blank."; nothing saved. **F-3 fallback:** entered the check-out (Vehicle step first → vehicle rule → `/quote/7054/checkout/client`) and typed the same values there → `POST /quote/7054/checkout/client` 200, the form stayed open with one message "Work phone: This value should not be blank." inside the "Client" card; nothing saved | 🚫 | BLOCKED — the pre-condition cannot be created: Work phone is required by both client forms and by the AC block 4 image ("Work phone*"); not a product failure. Observed: the check-out Client step refused the save with one Work-phone message inside the Client card |
| 2 | Start contract generation | — | Not run | 🚫 | Blocked by step 1 |
| 3 `[Verification]` | Work-phone error inside the Client card | — | Not judged. Observation only: the check-out form's own refusal showed exactly one message, for Work phone, inside the "Client" card | 🚫 | Blocked by step 1 |
| 4 `[Verification]` | Record every client message and any badge | — | Not run | 🚫 | Blocked by step 1 |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_002-step1-FullClientFormRefusesEmptyWorkPhone_Nov23_blocked.png` — `/quote/7054/client` refusing the empty Work phone
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_002-step1-CheckoutClientFormRefusesEmptyWorkPhone_Nov23_blocked.png` — the check-out Client step refusing it too (one message, inside the card)

---

## AP2560_003 — A client with a wrongly formatted postal code — record what the Client card shows ✅ PASS (record-and-accept, Q-008)

**Executed:** 2026-11-24T02:14:09Z – 02:15:10Z

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build the quote (`003`), save the client with Postal code `12345` | Quote shows client "Client Card2560-003" | Quote 7055 (vehicle 1493). `POST /quote/7055/client` → 302 → details, flash "Client saved"; Client card "Client Card2560-003 · 300 Rue Test · Montréal Québec · 12345 · client.stage.2560003@yopmail.com · 514-555-0003", control "Edit" | ✅ | The full form accepts 12345 |
| 2 | Start contract generation; no second "Generate Contract" | No error page / 5xx; order and starting button recorded | Header "Generate Contract" → 302 → Vehicle step (price alert) → vehicle rule → header again → 302 → **`/quote/7055/checkout/product/warranty`** (200): the wizard marked Vehicle and Client done and opened the Extended warranty step (Warranty date start, Financing company "Choose"). No other submit pressed | ✅ | The Client step was skipped as complete |
| 3 `[Verification]` | Record the Client card: messages, badge, postal code | Record-and-accept; postal code shown = `12345` | Client step opened by address `/quote/7055/checkout/client` (GET 200): card "Client", **no message**, no badge; Postal code = `12345`, every other value as typed | ✅ | Values file `AP2560_003-step3-values_Nov23.txt` |
| 4 `[Verification]` | Open the quote page; record whether a contract exists | Record-and-accept | `/quote/7055/details` 200: Extended warranty CA$1,500.00, **no contract number** | ✅ | No contract |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_003-step3-ClientStepPostal12345NoError_Nov23_pass.png` — Client step with postal code 12345 and no message
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_003-step3-values_Nov23.txt` — values read at 02:14:55Z
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_003-step4-DetailsNoContract_Nov23_pass.png` — quote page, no contract

---

## AP2560_004 — A quote with a complete client shows no client error in the Client card ✅ PASS

**Executed:** 2026-11-24T02:15:14Z – 02:16:20Z

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build the quote (`004`), save the complete client on `/quote/{id}/client` | Quote shows client "Client Card2560-004", warranty without contract | Quote 7056 (vehicle 1494); "Client saved"; Client card "Client Card2560-004 · 300 Rue Test · Montréal Québec · H2X 1Y4 · client.stage.2560004@yopmail.com · 514-555-0004"; warranty CA$1,500.00, no contract | ✅ | |
| 2 | Header "Generate Contract" (vehicle rule if needed); no further "Generate Contract" | Page showing the client; no error page / 5xx; address and heading recorded | Header → 302 → Vehicle step (price alert) → vehicle rule → header again → 302 → `/quote/7056/checkout/product/warranty` (200), H1 "#7056-AP2560-004", step bar with Vehicle and Client done (Q-003 record-only). No further submit | ✅ | The page shown has no client card |
| 3 `[Verification]` | Client card holds no client error; badge; values equal those typed; control label | No client message; values as typed | **F-1:** a check visibly ran — the wizard skipped the completed Client step and opened the warranty step. Client step opened by address (GET 200): card "Client", **no message**, no badge; values Client / Card2560-004 / 300 Rue Test / Montréal / Québec / H2X 1Y4 / client.stage.2560004@yopmail.com / 514-555-0004 / 514-555-1004 — all as typed. Controls: Back, Previous, Next (no "Edit", Q-006 recorded) | ✅ | Values file `AP2560_004-step3-values_Nov23.txt` |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_004-step2-CheckoutLandsOnWarrantyStep_Nov23_pass.png` — the page the header button led to (warranty step)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_004-step3-CompleteClientNoError_Nov23_pass.png` — Client step, complete client, no message
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_004-step3-values_Nov23.txt` — values read at 02:16:11Z

---

## AP2560_005 — Client errors appear only in the Client card, not in the Vehicle card, a product card or a page alert ✅ PASS

**Executed:** 2026-11-24T02:16:56Z – 02:18:00Z

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build the quote (`005`) with the VIN empty | Quote with Toyota Corolla 2022, no client, warranty without contract | **F-2:** "Create a quote" accepted the empty VIN — `POST /quote/new/edit-vehicle` 302 → `/quote/7057/details`, "VIN:" blank. Vehicle 1495; warranty CA$1,500.00, no contract | ✅ | No fallback VIN needed |
| 2 | Start contract generation; fix the vehicle on a vehicle-only page; continue to the client errors | Page with client errors; order and errors per page recorded | Header → 302 → **Vehicle step** with only the alert `vehicle.vehicle.VINThis value should not be blank.` (no client error). Vehicle fixed on `/vehicle/1495/edit` (VIN 2T1BURHE0NC560005, Price 25000, Cylinders 4, Engine size 1.8) → header again → 302 → Client step → "Next" empty → `POST /quote/7057/checkout/client` 200 with 9 client messages | ✅ | Page order: Vehicle step (vehicle error only) → Client step (client errors) |
| 3 | Record each client message; search the page for each field name; note every card or alert with one | Each place listed by card | Page cards: "Client", "Summary of products". All 9 messages ("This value should not be blank.") are inside "Client". Scan for First name, Last name, Address, City, Province, Postal code, Email, Home phone, Work phone outside the Client card: **0 hits**. Page-level alerts: none | ✅ | Read-only page scan |
| 4 `[Verification]` | Client errors only inside the Client card | No client error in another card or alert | True: 0 client messages outside "Client"; the "Summary of products" card shows only products and prices. This wizard step shows no Vehicle or Extended warranty card at all | ✅ | Magenta outline is **QA-added** (CSS outline) |
| 5 `[Verification]` | Repeat on every page that showed client errors | Client errors only inside the Client card on each page | Client errors appeared on **one page** only (the Client step). The Vehicle step (re-opened by address) shows cards "Vehicle", "Summary of products" and no client message | ✅ | "one page" |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_005-step4-ClientErrorsOnlyInClientCard_Nov23_pass.png` — Client step, 9 messages inside the outlined (QA-added) Client card, none elsewhere
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_005-step5-VehicleStepNoClientError_Nov23_pass.png` — Vehicle step without any client message

---

## AP2560_006 — Editing the client from the Client card shows a reduced form with fewer fields than the full client form 🚫 BLOCKED (step 5, Q-001)

**Executed:** 2026-11-24T02:18:04Z – 02:19:55Z

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build the quote (`006`) | Quote with no client, warranty without contract | Quote 7058 (vehicle 1496), warranty CA$1,500.00, no contract | ✅ | |
| 2 `[Pre-Condition]` | Record the full client form `/quote/{id}/client` (no save); start contract generation | Full form inputs recorded; client errors in the "Client" card | `/quote/7058/client` (GET 200, not saved): **16 inputs** — Email, First name, Last name, Secondary owner or company, Distributor name, Address, Address2, City, Province, Postal code, Tel home, Tel work, Indian status certificate, Drivers license, and 2 checkboxes (FORM-L25 consent, send privacy policy). Check-out: Vehicle step first (price) → vehicle rule → Client step → "Next" empty → 9 client messages in "Client" | ✅ | |
| 3 | Click the Client card's add / edit control | A client form opens, no error page; container recorded only | **No add / edit control exists:** the client form is already open on the Client step page `/quote/7058/checkout/client`, H1 "#7058-AP2560-006", step bar 1–4. Container recorded: a page step, not a window over the page (Q-001, observation only) | ✅ | Not judged — Q-001 |
| 4 `[Verification]` | Record the form's title, inputs and buttons; compare with the AC image and the full form | Fewer inputs than `/quote/{id}/client`, none it lacks; exact list record-only (Q-002) | Card title "Client" (AC image: "Edit client"). **14 inputs:** Email*, First name*, Last name*, Company, Distributor name, Address*, Address 2, City*, Province*, Postal code*, Home phone*, Work phone*, Indian status certificate, Drivers license — no checkbox. Buttons "Previous" and "Next" (AC image: "Save"). 14 < 16, and every input maps to a full-form field (`checkout_client[…]` names = `quote_client[…]` names). Field list equals the AC image exactly; title and button wording differ (Q-002, recorded) | ✅ | |
| 5 `[Verification]` | Close the form without saving; look at the client part of the page | The check-out still shows the client errors; no client saved | The step page has no "×" or "Cancel". The only exits without saving are "Previous" (Vehicle step) and "Back". "Back" → `/quote/7058/details`: Client card shows "Add" (no client saved), and **no client message is shown** there. Whether "the check-out still shows the client errors" after closing applies depends on the container: it holds for AP-2560's modal, while AP-2567's step page has nothing to close | 🚫 | **BLOCKED by Q-001** — contradiction between the sibling Stories, recorded for R3. "No client saved" holds |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_006-step4-ReducedClientForm14Inputs_Nov23_pass.png` — the check-out client form: 14 inputs, Previous / Next
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_006-step5-BackToDetailsNoClientSaved_Nov23_blocked.png` — after "Back": quote page, Client "Add", no client saved
- The Q-001 screen is already captured as `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP-2560_Q-001_highlighted.png` (2026-11-19); not re-taken

---

## AP2560_007 — Editing the client from the Client card opens the form in the container the author confirms 🚫 BLOCKED

**Executed:** not executed

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build the quote (`007`) | — | Not run; no data built | 🚫 | BLOCKED by Q-001 (Blocking, Open) — comment 19599 unanswered on 2026-11-23 |
| 2 `[Pre-Condition]` | Start contract generation | — | Not run | 🚫 | Q-001 |
| 3 | Click the add / edit control | — | Not run | 🚫 | Q-001 |
| 4 `[Verification]` | Record the container | Not known — Q-001 | Not judged. What other cases saw is recorded under AP2560_006 step 3 as an observation only | 🚫 | Q-001 |

---

## AP2560_008 — Saving the missing client values flashes a success message and removes the client errors from the Client card ✅ PASS

**Executed:** 2026-11-24T02:20:01Z – 02:21:15Z

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build the quote (`008`) | Quote with no client, warranty without contract | Quote 7059 (vehicle 1497), warranty CA$1,500.00, no contract | ✅ | |
| 2 `[Pre-Condition]` | Start contract generation; record the message count; open the client form | Client errors in the "Client" card; count recorded | Vehicle step first (price) → vehicle rule → Client step → "Next" empty → **9** messages (Email, First name, Last name, Address, City, Province, Postal code, Home phone, Work phone), no badge. The form is already open on the step page (no add / edit control) | ✅ | |
| 3 | Type all client values (`008`) → save ("Next"); save the request lines | No error page / 5xx; page after saving recorded (Q-010) | `POST /quote/7059/checkout/client` → **302** → `/quote/7059/checkout` 302 → `/quote/7059/checkout/product/warranty` 200, H1 "#7059-AP2560-008". **Q-010 (record-only): after saving, the dealer is taken to the next incomplete step (Extended warranty)** | ✅ | Network: `AP2560_008-step3-network_Nov23.txt` |
| 4 `[Verification]` | A success message is shown; record its wording | A success message (Q-011) | Flash **"Client saved"** at the top of the warranty step | ✅ | Same wording as the AC image |
| 5 `[Verification]` | Client card on the page after saving (open the Client step if needed) | No client message; values as typed | Build landed on the warranty step, so the Client step was opened by address (GET 200): card "Client", **0 messages** (was 9), no badge; values Client / Card2560-008 / 300 Rue Test / Montréal / Québec / H2X 1Y4 / client.stage.2560008@yopmail.com / 514-555-0008 / 514-555-1008 — all as typed | ✅ | Values file `AP2560_008-step5-values_Nov23.txt` |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_008-step4-ClientSavedFlash_Nov23_pass.png` — "Client saved" on the warranty step
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_008-step5-ClientStepNoErrorValuesAsTyped_Nov23_pass.png` — Client step after the save, no message, values as typed
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_008-step3-network_Nov23.txt` — request lines of the save
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_008-step5-values_Nov23.txt` — values read at 02:21:10Z

---

## AP2560_009 — After the client is saved, the errors that remain on the quote are still shown ✅ PASS

**Executed:** 2026-11-24T02:21:50Z – 02:23:00Z

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build the quote (`009`) with the VIN empty | Quote with no client, warranty without contract | **F-2:** the empty VIN was accepted (quote 7060, vehicle 1498, "VIN:" blank); warranty CA$1,500.00, no contract | ✅ | |
| 2 `[Pre-Condition]` | Start contract generation without fixing the VIN (unless the client form cannot be reached) | Client errors in the "Client" card; every error recorded with its card and page order | Header → 302 → Vehicle step with the alert `vehicle.vehicle.VINThis value should not be blank.`. The vehicle rule's edit form `/vehicle/1498/edit` refused the save without a VIN ("This value is required."), so **no vehicle value was changed and the VIN stays empty** (price also still empty). The Client step was reachable by its address `/quote/7060/checkout/client` (GET 200) → "Next" empty → 9 client messages inside "Client"; the only other card, "Summary of products", shows the vehicle at CA$0.00 | ✅ | VIN not fixed. Page order: Vehicle step (VIN alert) → Client step (client errors) |
| 3 | Type all client values (`009`) → save | No error page / 5xx; page after saving and success message recorded | `POST /quote/7060/checkout/client` → **302** → `/quote/7060/checkout` 302 → **`/quote/7060/checkout/vehicle`** 200 (Q-010: the dealer is sent to the first incomplete step). Flashes: **"Client saved"** (Q-011) and `vehicle.vehicle.VINThis value should not be blank.` | ✅ | |
| 4 `[Verification]` | Client card after the save (Client step by address) | No client message; "Client Card2560-009" as typed | Client step (GET 200): **0 messages**, no badge; Client / Card2560-009 and every other value as typed | ✅ | Values file `AP2560_009-step4-values_Nov23.txt` |
| 5 `[Verification]` | The remaining error is still shown after the save, without another "Generate Contract" | At least one remaining error shown (where = record-only) | On the page shown right after the save (Vehicle step), the VIN error is shown as a page alert next to "Client saved"; the VIN field is empty. Where it is shown (a page alert rather than inside the Vehicle card) is record-only here (Q-010) and belongs to AP-2559 | ✅ | No "Generate Contract" pressed |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_009-step2-ClientErrorsWithVinEmpty_Nov23_pass.png` — Client step with 9 messages while the VIN is empty
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_009-step5-VinErrorStillShownAfterClientSave_Nov23_pass.png` — page after the save: "Client saved" and the VIN error
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_009-step4-ClientStepNoErrorAfterSave_Nov23_pass.png` — Client step after the save, no message
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_009-step4-values_Nov23.txt` — values read at 02:22:52Z

---

## AP2560_010 — Client values saved from the check-out are kept exactly as typed after a reload and on the quote details page ✅ PASS

**Executed:** 2026-11-24T02:23:28Z – 02:24:40Z

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build the quote (`010`) | Quote with no client, warranty without contract | Quote 7061 (vehicle 1499), warranty CA$1,500.00, no contract | ✅ | |
| 2 `[Pre-Condition]` | Start contract generation; type the `010` values plus Company, Address 2, Drivers license → save | No error page / 5xx; page after saving recorded | Vehicle step first (price) → vehicle rule → Client step. **F-4:** Company, Address 2 and Drivers license were all present and typed. `POST /quote/7061/checkout/client` → 302 → warranty step 200, flash "Client saved" | ✅ | |
| 3 | Open `/quote/{id}/checkout?_locale=en` again and reload | No error page / 5xx | GET → 302 → `/quote/7061/checkout/product/warranty` 200; reload 200 | ✅ | |
| 4 `[Verification]` | Client card and form show the client exactly as typed (Client step by address, reloaded) | All values as typed, accents / dashes / case kept | email client.stage.2560010@yopmail.com · First name Client · Last name Card2560-010 · Company **Compagnie Élan** · Address 300 Rue Test · Address 2 **App. 2B** · City **Montréal** · Province Québec · Postal code H2X 1Y4 · Home 514-555-0010 · Work 514-555-1010 · Drivers license **T1234-56789-01234**. No message | ✅ | Values file `AP2560_010-step4-values_Nov23.txt` |
| 5 `[Verification]` | Read the client on `/quote/{id}/details` and `/quote/{id}/client` (no save) | Record-and-accept (Q-012); every value shown equals the one typed | `/details` Client card: "Client Card2560-010 · 300 Rue Test · Montréal Québec · H2X 1Y4 · client.stage.2560010@yopmail.com · 514-555-0010", control "Edit". `/client`: all 12 typed values identical ("Secondary owner or company" = Compagnie Élan); consent checkboxes unticked. **Q-012: the check-out saves the quote's own client record** | ✅ | Values file `AP2560_010-step5-values_Nov23.txt` |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_010-step4-ClientValuesKeptAfterReload_Nov23_pass.png` — Client step after the reload, values as typed
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_010-step5-FullClientFormValuesMatch_Nov23_pass.png` — full client form with the same values (not saved)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_010-step4-values_Nov23.txt` — values read at 02:24:27Z
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_010-step5-values_Nov23.txt` — values read at 02:24:32Z

---

## AP2560_011 — Saving the client form with the email left blank — record whether it is refused and confirm nothing typed is changed ✅ PASS (record-and-accept, Q-013)

**Executed:** 2026-11-24T02:24:46Z – 02:25:50Z

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build the quote (`011`) | Quote with no client, warranty without contract | Quote 7062 (vehicle 1500), warranty CA$1,500.00, no contract | ✅ | |
| 2 `[Pre-Condition]` | Start contract generation; open the client form | Client errors in "Client"; form open | Vehicle step first (price) → vehicle rule → Client step → "Next" empty → 9 messages in "Client" | ✅ | |
| 3 | Type the `011` values except Email → save; save the request lines | No error page / 5xx; refused or accepted is recorded (Q-013) | `POST /quote/7062/checkout/client` → **200**, the page stayed on the Client step: **refused**, no success message | ✅ | Network: `AP2560_011-step3-network_Nov23.txt` |
| 4 `[Verification]` | Record the Email message and whether the other values are still in the form | Record-and-accept; no value lost or changed | One message, "Email — ERROR This value should not be blank.", under the Email field inside "Client". Every other value still in the form as typed: Client / Card2560-011 / 300 Rue Test / Montréal / Québec / H2X 1Y4 / 514-555-0011 / 514-555-1011. No value nobody typed | ✅ | |
| 5 `[Verification]` | Open `/quote/{id}/details` and read the client part | Record-and-accept; if saved, values equal those typed | `/quote/7062/details` 200: Client card "Add" — **no client saved**. Warranty row without contract | ✅ | |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_011-step4-EmailRefusedOtherValuesKept_Nov23_pass.png` — refused save: Email message, other values kept
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_011-step5-DetailsNoClientSaved_Nov23_pass.png` — quote page, no client
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2560/AP2560_011-step3-network_Nov23.txt` — request lines of the refused save

---

## Blocked / Skipped Test Cases

| TC ID | Status | Reason |
|---|:---:|---|
| AP2560_002 | 🚫 | BLOCKED — the pre-condition cannot be created: Work phone is required by both client forms and by the AC block 4 image ("Work phone*"); not a product failure. Observed: the check-out Client step refused the save with one Work-phone message inside the Client card. Re-design after Q-001 (R3 F-3): submit the check-out Client step with only Work phone empty |
| AP2560_006 | 🚫 | Steps 1–4 PASS. Step 5 BLOCKED by Q-001: "close the form … the check-out still shows the client errors" only has a meaning for AP-2560's modal; the build shows AP-2567's step page. Left for R3; re-run once the author answers Q-001 |
| AP2560_007 | 🚫 | Q-001 (Blocking, Open) — comment 19599 unanswered on 2026-11-23. Not executed; re-run `AP-2560 --from analyze` once answered |

---

## Environment Observations

- **The check-out is AP-2567's wizard on Dev.** `/quote/{id}/checkout` answers 302 to the first incomplete step: Vehicle when the vehicle has no price or VIN, Client when the quote has no complete client, otherwise the Extended warranty step (Financing company "Choose", required). The client form lives on `/quote/{id}/checkout/client` (card "Client", 14 inputs, "Previous" / "Next"); there is no "Edit client" modal and no add / edit control. This is the subject of Q-001 and was not used to decide it.
- **Raw translation keys in the Vehicle step alert:** `vehicle.vehicle.priceThis value should not be blank.` and `vehicle.vehicle.VINThis value should not be blank.` appear as a page-level alert above the wizard, not inside the Vehicle card. That is AP-2559's area (vehicle errors inside the Vehicle card); not judged by AP-2560, nothing filed.
- **The Vehicle step cannot fix the price it complains about:** it shows only VIN and Delivery date, and its "Next" saves ("Vehicle saved") but stays on the step while the price is missing. A dealer has to leave the check-out and use the vehicle's own edit form, which also requires Cylinders and Engine size, and refuses to save without a VIN. Not AP-2560's scope; recorded for AP-2559 / AP-2567.
- **Client saved from the check-out without the FORM-L25 consent:** the check-out client form has no consent checkbox, so clients 7059–7061 were saved with "I confirm that I have provided a copy of FORM-L25 …" unticked, while the full client form offers it. AP-2560's AC image also shows no checkbox (Q-002). Recorded only; not judged.
- **Default delivery date:** default delivery date = the local date of creation (Nov 23, 2026, created 21:09–21:25 Montréal), as the domain source records; not BUG-003, which shifts a typed date. Record-only; no AP-2560 step judges it.
- **No count badge** on any Client card. Each message carries a red "ERROR" tag; there is no number (Q-005).
- **Quote page header:** the "Generate Contract" link appears only once the quote has a product (absent on 7053 before the warranty was added), matching the `domain` source.
- No HTTP 5xx, no error page and no console error affecting a step.
- Knowledge lookup: none needed beyond the case text, the `domain` check-out notes of 2026-11-23 and the AP-2559 helper recipes.

---

## Operator notes (not product behaviour)

- 02:15:02Z — a QA helper script requested `/quote/__Q__/details`, an address with an unfilled placeholder instead of a quote id, and got HTTP 500. This was a tester's mistake, not a step of any test case; no test step and no product page sent that request. The step (AP2560_003 step 4) was re-run with quote 7055 and answered 200. Not evaluated, not a finding, not to be reported or filed.

_Revision 2026-11-24 (R3 round 1 minor findings): F-1 moved the operator note above out of Environment Observations; F-2 removed the AP-2544 BUG-003 link from the delivery-date note; F-3 restated the AP2560_002 BLOCKED reason._
