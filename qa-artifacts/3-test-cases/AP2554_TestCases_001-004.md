# Test Cases — AP2554 (File 1 of 1)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2554 — Bug re-test: the roadside contract page does not pre-fill the quote's financing, lets the dealer change it, and saves the contract as "Cash" with no lender
**Source:** requirements/AP-2554-the-roadside-contract-page-does-not.md (bug re-test flow — the steps to reproduce, the **Expected** line and the dated scope clarification of 2026-11-19 are the requirement; analyze, plan and review-cases are skipped)
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2554_001 to AP2554_004 (4 test cases)
**Coverage:** Functional (re-test of the reported steps: pre-fill, read-only, the generated contract), Negative (changing the locked financing values), Regression (the page follows a changed quote financing)

**Why this matters (whole file):** Derived directly from the raw requirement — no formal requirements analysis exists
for a bug (bug re-test flow, routing.md §4). The ticket is **In Progress**: these cases are designed now and run in a
later batch, once the bug reaches QC.

**What the bug's Expected line asked for (verbatim):** _"AP-2505 AC 3: the quote's financing is pre-filled (AutoCapital
Canada, a financed purchase type, 25000, 6.99) and read-only, and the contract carries it."_

**How these cases judge each of the bug's points** — from the capture's scope clarification of 2026-11-19 and the batch
hand-off of 2026-11-19:

| Point in the bug | Judged how | Why |
|---|---|---|
| **Purchase type** pre-filled from the quote's financing | **Asserted:** a financed purchase type — **not CASH, not empty**. The exact value (FINANCE, LEASE, LINE OF CREDIT) is recorded | The bug's Expected line ("a financed purchase type") and AP-2546 ("use the current financing form and prefill the fields") both state the pre-fill. CASH is the page's **unfilled default** on a financed quote (`domain` quote-creation.md, Dev 2026-11-07: "defaults to **CASH** even on a financed quote"; AP-2546 R2 review ruling, qa-artifacts/7-reviews/AP-2546_review.md), so CASH fails the pre-fill check. Which non-CASH value a Type "Financing" quote should give is not written anywhere — candidate question CQ-3 |
| **Financed amount** and **Interest rate** pre-filled from the quote's financing | **Asserted:** `25000` (25,000.00) and `6.99` (6.9900) — the values the case saves on the quote | Bug Expected line ("25000, 6.99") and AP-2546 ("prefill the fields") |
| Purchase type, Financed amount and Interest rate **read-only** | **Asserted:** none of the three accepts a change, and each still shows the quote's value after a reload | Bug Expected line ("pre-filled … and read-only") and AP-2546 ("All fields are required and read-only except the “Financing company”") agree for these three |
| The generated contract **carries** the financed purchase type | **Asserted:** the contract details page's purchase type is not CASH, and the en PDF does not tick "Cash" | The bug's Expected line ("and the contract carries it") and its Actual line ("Contract 2782 … was saved with purchaseType CASH … its PDFs tick "Cash""). No later ticket text says otherwise: AP-2546's "Only save the financing company in road_side_protection_program" is about the app's own table, not the contract sent to AutoShield — candidate question CQ-4 lets the reviewer confirm this reading |
| **Financing company pre-filled** with the quote's lender (AutoCapital Canada) | **Record-only** | Ken Nguyen, 2026-11-17 (in `not_developers` — context only, never an answer): "we cannot map the lender with financing company. for now, it is acceptable to let the dealer enter the information twice and different." Minh Lưu's question 1 (2026-11-16) is unanswered. The bug and AP-2546 R2 (Q-006) read "prefill" as covering the lender, but the bug's point cannot be judged without guessing which reading the fix follows — candidate question CQ-1 |
| **Financing company editable or read-only** | **Record-only** | The bug's Expected line says all financing values are "read-only"; AP-2546 says "read-only except the “Financing company”". They contradict — candidate question CQ-1 |
| The **lender list's contents** (Desjardins / BMO / Banque Scotia vs the quote financing page's list) | **Record-only** | The bug's Note; Minh Lưu's question 1 (AutoShield's lender list differs from the app's); no answer from a developer |
| The **pre-filled Home phone's format** (`5145550501` vs `514-555-0501`) | **Record-only** | Minh Lưu's question 3 (2026-11-16), unanswered. Dev pre-filled a dashed phone on 2026-11-19 (AP-2518 re-test, `domain`) |
| The contract's **lender** and the PDF's **lienholder** | **Record-only** | Follow the Financing company points above |

**Gate B candidate questions** (flagged for the reviewer — not posted by this run):

| # | Question | Bears on | Addressed to |
|---|---|---|---|
| CQ-1 | On the roadside contract page, should "Financing company" be pre-filled with the quote's lender and locked (the bug's Expected line), or be the one editable field (AP-2546: "read-only except the “Financing company”"), possibly empty when the quote's lender is not in AutoShield's list (Ken Nguyen, 2026-11-17)? | AP2554_001 step 5, AP2554_002 step 4, AP2554_003 steps 4–5, AP2554_004 step 5 (all record-only today) | Minh Lưu (developer) / reporter |
| CQ-2 | Should a pre-filled Home phone such as `5145550501` be sent to AutoShield as `514-555-0501` inside this bug (Minh Lưu's question 3)? | AP2554_001 step 5, AP2554_003 step 3 (record-only) | Minh Lưu |
| CQ-3 | Which Purchase type should a quote whose financing Type is "Financing" pre-fill — FINANCE? And a "Lease" financing — LEASE? | AP2554_001 step 4 (only "not CASH" is judged; the exact value is recorded) | Minh Lưu |
| CQ-4 | Should the AutoShield contract carry the quote's purchase type (and amount and rate), as the bug's Expected line says — Minh Lưu's question 2 default "send the quote's values to AutoShield" — given AP-2546's "Only save the financing company in road_side_protection_program"? | AP2554_003 steps 4–5 (judged on the bug's Expected line) | Minh Lưu |

**Reviewer rulings (R2 round 1, 2026-11-19):** CQ-4 — the reading holds; AP2554_003 judges the contract's purchase type
on the bug's Expected line (not posted). CQ-1 and CQ-2 — not posted: they are already Minh Lưu's questions 1 and 3 on
AP-2554 (2026-11-16); the execution run's s7 outcome comment reports the recorded lender, editability and phone
observations against them. CQ-3 — record-and-accept (only "not CASH" is judged; the exact value is recorded).

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Once this section is
complete the executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` §1 |
| **Entry route** | Inventory add form `/vehicle/new/edit/PASSENGER?_locale=en` → `/vehicle/{vehicleId}/details` → **Create quote** → `/quote/{id}/details`. The page under test is reached from the quote page's Roadside Protection row → **⋯** → **Generate Contract**, which on Dev (2026-11-07, 2026-11-19) opens `/quote/{id}/road-side-protection-create-contract` in the same tab (HTTP 200). Contract details: `/quote/{id}/auto-shield-contract/{contractId}`. Never start from the bare `/quote` entry (a quote with no vehicle answers HTTP 500) | `navigation` → `domain` quote-creation.md (Dev sections 2026-11-07, 2026-11-19) |
| **Viewport** | 1280 × 800 | `navigation` §1 |
| **Environment** | **Dev** — `https://v2dev.garantieavantageplus.ca/` (registry `execution_env: Dev`) | `env` → "Dev Environment" section |
| **Login** | The shared dealer account of the `env` "Dev Environment" section (dealership 1380, "Test QA staging"). Read the login and password there at run time, type them only into the login form, and never write them into the log or this file | `env` |
| **Test data** | All dynamic — every vehicle, client, quote, financing and roadside product is created in the cases' `[Pre-Condition]` steps with the shared build values below. Static lists: the roadside tier "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$" and the quote financing company "AutoCapital Canada" (both seen on Dev 2026-11-07 and 2026-11-19) | `test-data`, `domain` |
| **Not to be used** | AP-2505's quotes **6593, 6597–6599** and contract **2782** (and its vehicles 1148–1154); AP-2553's vehicles **1375–1377** / quotes **6874–6876**; vehicle **915**; AP-2518's quotes 6856, 6857 and contracts 2793, 2794; every `2T1BURHE0NC546NNN` VIN and `client.stage.2546NNN` inbox (AP-2546). Never pick a record by "newest" | capture; batch hand-off 2026-11-19; `domain` |
| **AutoShield (roadside)** | Only **AP2554_003** submits the page, and that creates a contract at AutoShield. It is allowed, but **log every contract id** (Contract #N, App Number) in the execution log. If the contract details page, the PDF link or the response shows that Dev reached AutoShield's **production** service (`autoshieldweb.azurewebsites.net` rather than a `-test` host — AP-2543 Q-001, open), **stop**: record the ids already created, run no further submit, and report it. Every other case leaves the page **without submitting** | AP-2543 Q-001; batch hand-off 2026-11-19 |
| **Known bugs** | **AP-2518** (PASS on its re-test 2026-11-19) — an HTTP 500 on opening the contract page is therefore a **FAIL** of the case at the opening step (objective fault on the page under test; possible regression of this fix), not BLOCKED. **AP-2508** — name it only when a roadside product cannot be saved with AP-2508's recorded symptom (a Road side protection page with missing fields and no Generate Contract button) → **BLOCKED — AP-2508**; any other product-save failure is BLOCKED "roadside product cannot be saved: <message>" with no bug named | tracker; `domain`; AP-2518 run summary |
| **Language** | English for every judgement — add `?_locale=en` to the first dealer address; it switches the session. Note the language found at the start and switch back when the run ends. The technical-error page is French whatever the setting | `navigation`, `domain` |
| **Leaves behind** | Four inventory vehicles (VINs `2T1BURHE0NC554001` … `…554004`, or `+100` when refused), four clients (`client.stage.2554{NNN}@yopmail.com`, last names `Owner2554-001` … `-004`), four quotes, each with a financing and a roadside product (CA$250.00). AP2554_003 leaves **one AutoShield roadside contract** (no invoice was created by a roadside contract on Dev, 2026-11-07). AP2554_004's financing is edited once. The `cleanup` source is missing — nothing is removed. Record every vehicle id, VIN, quote id, client email and contract id in the execution log | `cleanup` (missing) |

**Shared build values — vehicle (one per case).** Open `/vehicle/new/edit/PASSENGER?_locale=en` ("Add a vehicle") and
enter: VIN `2T1BURHE0NC554{NNN}` (`{NNN}` = the case number, e.g. `…554001`), Brand `Toyota` (wait for Model to reload),
Model `Corolla`, Year `2022`, Vehicle Price `20000`, Kilometers `15000`, Condition "used", Fuel type "GASOLINE",
Transmission "Automatic", Cylinders `4`, Engine size `1.8`, Engine size unit "Litre", Designation "Particular" →
**Save**. Expected (saved state): `/vehicle/{vehicleId}/details` shows "Vehicle VIN:2T1BURHE0NC554{NNN}"; record the
vehicle id. If the VIN is refused as already used, add 100 to `{NNN}` (e.g. `…554101`), record it and continue.

**Shared build values — client and quote.** On `/vehicle/{vehicleId}/details` click **Create quote** and enter: First
name `Roadside`, Last name as given in the case, Email `client.stage.2554{NNN}@yopmail.com`, Address `300 Rue Test`, City
`Montréal`, Province "Québec", Postal code `H2X 1Y4`, Home phone `5145550501`, Work phone `5145550502`, "I agree to the
policy" ticked → **Save**. Then open `/quote/{id}/vehicle`, keep the attached vehicle, set Delivered at = **the run date**
(UTC) and Price `20000` → **Save**. Expected (saved state): `/quote/{id}/details` shows the client "Roadside
Owner2554-{NNN}" and the vehicle row at CA$20,000.00; record the quote id. If the inbox is refused as already used, add
`.{HHMMSS}` (UTC time) before `@` and record it.

**Shared build values — financing.** Open `/quote/{id}/financing` and enter: Date of birth `1985-06-15`, Province
"Québec", Type "Financing", Net amount financed `25000`, Residual `0`, Payment frequency "Monthly", Term months `60`,
Interest rate `6.99`, Financing company "AutoCapital Canada" → **Save**. Expected (saved state): back on
`/quote/{id}/details`, the Financing card shows 25,000, 60 months, 6.99 % and AutoCapital Canada.

**Shared build values — roadside product.** On `/quote/{id}/details?_locale=en` click the red **+** of the **Roadside
Protection** row. In the dialog choose Make "Toyota", Model "Corolla", Year `2022` (VIN pre-filled from the vehicle) →
**Continue**; choose the tier "Protection Hasards PNEU + ROUE | Standard | 12 months | 200$" and type Policy Sale price
`250` → **Save**. Expected (saved state): the Roadside Protection row shows "CA$250.00", a **⋯** menu and no "Contract #".

**Where the financing values sit on the page today** (Dev, 2026-11-19, `domain`): the right-column **"Program Summary"**
holds Purchase type (a select CASH / FINANCE / LEASE / LINE OF CREDIT), Financed amount, Interest rate and Financing
company (a select starting on "Choose"); the left-column **"Financing information"** card holds a read-only resume of the
quote's financing. The fix may move or rename these controls: read them wherever they are on the page and record where.
A financing value the page no longer shows at all is recorded and judged as **not pre-filled**.

**Evidence notes for the executor:** for each page-opening step and the submit, save the request line (method, address,
status only — no cookies or tokens) to a .txt next to the screenshots. Every `[Verification]` step needs a screenshot of
the financing controls at 1280 × 800. Screenshot names end `_pass`, `_fail` or `_blocked`.

**Known blockers:** None at design time. The four candidate questions do not block: every check that depends on them is
record-only.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2554_001 | On a financed quote, the roadside contract page opens with the quote's purchase type, financed amount and rate filled in | Functional | High | Not Run |
| AP2554_002 | The dealer cannot change the roadside page's purchase type, financed amount or interest rate, even after a reload | Negative | High | Not Run |
| AP2554_003 | A roadside contract generated from a financed quote is saved with a financed purchase type, not "Cash" | Functional | High | Not Run |
| AP2554_004 | After the quote's financing is edited, the roadside contract page shows the new amount and rate | Regression | Medium | Not Run |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2554_001 — On a financed quote, the roadside contract page opens with the quote's purchase type, financed amount and rate filled in

| Field | Value |
|---|---|
| **TC ID** | AP2554_001 |
| **Title** | On a financed quote, the roadside contract page opens with the quote's purchase type, financed amount and rate filled in |
| **Requirement** | AP2554 — steps to reproduce 1–4 and the **Expected** line ("the quote's financing is pre-filled (AutoCapital Canada, a financed purchase type, 25000, 6.99)"); AP-2546 "use the current financing form and prefill the fields". Lender, lender list and phone format record-only (CQ-1, CQ-2) |
| **Route** | `/quote/{id}/details` → Roadside Protection row → ⋯ → Generate Contract → `/quote/{id}/road-side-protection-create-contract` |
| **Type** | Functional |
| **Priority** | High |
| **Status** | Not Run |
| **Blocked by** | — |
| **Executed on** | _(filled by executor)_ |
| **Result** | _(filled by executor)_ |

**Why this matters:** This repeats the bug's own steps on a new financed quote. On Dev the page opened with Purchase type
CASH — the page's default, not the quote's financing — so the contract went to AutoShield as a cash sale. The fix must
fill the purchase type, the amount and the rate from the quote. Whether the lender is filled in is disputed (CQ-1), so it
is only recorded.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `001` — VIN `2T1BURHE0NC554001`, email `client.stage.2554001@yopmail.com` |
| Client last name | `Owner2554-001` |
| Quote financing | Type "Financing", `25000`, Residual `0`, Monthly, `60` months, `6.99` %, "AutoCapital Canada" |
| Product | Roadside product (shared values, Policy Sale price `250`) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev (account from the `env` Dev section) and open `/vehicle/new/edit/PASSENGER?_locale=en`. Build the vehicle (`{NNN}` = `001`), then the client and quote (last name `Owner2554-001`) and the vehicle step (Delivered at = run date, Price `20000`) with the shared build values | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC554001"; `/quote/{id}/details` shows the client "Roadside Owner2554-001". Record the vehicle id, VIN, quote id and email |
| 2 | [Pre-Condition] Add the financing, then the roadside product, each with the shared build values; return to `/quote/{id}/details?_locale=en` | The Financing card shows 25,000, 60 months, 6.99 % and AutoCapital Canada; the Roadside Protection row shows "CA$250.00" with a ⋯ menu and no "Contract #". A product that cannot be saved → BLOCKED — AP-2508 only when it matches AP-2508's symptom; otherwise BLOCKED "roadside product cannot be saved: <message>" |
| 3 | On the Roadside Protection row open the **⋯** menu and click **Generate Contract**. If the menu no longer offers it, type `/quote/{id}/road-side-protection-create-contract?_locale=en` and press Enter instead, and record which way was used | The roadside contract page opens with HTTP 200, no error page and no dialog left on "Loading...". Record the address, the H1 and the page request line. HTTP 500 or the French technical-error page → **FAIL at this step** (AP-2518 passed its re-test; see Known bugs) |
| 4 | [Verification] Before touching anything, read the **Purchase type**, **Financed amount** and **Interest rate** controls (wherever they are on the page; record the section) | **Pass when all hold:** (a) Purchase type shows a **financed** type — **not "CASH"** and not empty (record the exact value: FINANCE, LEASE or LINE OF CREDIT — CQ-3); (b) Financed amount shows `25000` (25000.00 / 25,000.00); (c) Interest rate shows `6.99` (6.9900). CASH, an empty control, a control missing from the page, or a value other than the quote's fails the step. Screenshot the controls |
| 5 | [Verification] Record, without judging, the lender and phone points | Record: the **Financing company** value shown (AutoCapital Canada, another company, "Choose" or empty) and whether it is a select, a text or read-only (CQ-1); open its list if it is a select and record every option, and whether "AutoCapital Canada" is in it; the "Financing information" card's resume line and its lender; the pre-filled **Home phone** and its format (`5145550501` or `514-555-0501` — CQ-2). This step fails only on an objective fault: an error page, an HTTP 5xx, or a client field (for example Home phone) whose digits differ from the client's saved value (`5145550501`; a dashed `514-555-0501` has the same digits and is recorded only). **Any Financing company value — AutoCapital Canada, another company, a pre-selected list option, "Choose" or empty — is recorded and never fails this step (CQ-1).** Leave the page **without submitting** |

---

### AP2554_002 — The dealer cannot change the roadside page's purchase type, financed amount or interest rate, even after a reload

| Field | Value |
|---|---|
| **TC ID** | AP2554_002 |
| **Title** | The dealer cannot change the roadside page's purchase type, financed amount or interest rate, even after a reload |
| **Requirement** | AP2554 — steps to reproduce 4–5 ("Type "X" into Financed amount and Interest rate, and pick another Purchase type …", "Reload the page") and the **Expected** line ("pre-filled … and read-only"); AP-2546 "All fields are required and read-only except the “Financing company”". Financing company editability record-only (CQ-1) |
| **Route** | `/quote/{id}/details` → Roadside Protection row → ⋯ → Generate Contract → `/quote/{id}/road-side-protection-create-contract` |
| **Type** | Negative |
| **Priority** | High |
| **Status** | Not Run |
| **Blocked by** | — |
| **Executed on** | _(filled by executor)_ |
| **Result** | _(filled by executor)_ |

**Why this matters:** On Dev every financing control on this page accepted a change, so a dealer could send AutoShield a
financed amount or rate different from the quote's. The bug and AP-2546 agree that the purchase type, the amount and the
rate are locked. They disagree on the lender, so the Financing company is only tried and recorded.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `002` — VIN `2T1BURHE0NC554002`, email `client.stage.2554002@yopmail.com` |
| Client last name | `Owner2554-002` |
| Quote financing | Shared values (AutoCapital Canada, `25000`, `60` months, `6.99` %) |
| Value typed into the number fields | `9` appended at the end of the value, then `X` (the bug's value) — removed again if a field takes it |
| Other Purchase type tried | "CASH" if the page shows a financed type, otherwise "LEASE" |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev (account from the `env` Dev section) and open `/vehicle/new/edit/PASSENGER?_locale=en`. Build the vehicle (`{NNN}` = `002`), then the client and quote (last name `Owner2554-002`) and the vehicle step with the shared build values | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC554002"; `/quote/{id}/details` shows the client "Roadside Owner2554-002". Record the vehicle id, VIN, quote id and email |
| 2 | [Pre-Condition] Add the financing and the roadside product with the shared build values, then open the Roadside Protection row's **⋯** → **Generate Contract** (typed-address fallback as in AP2554_001 step 3) | The Financing card shows 25,000, 60 months, 6.99 % and AutoCapital Canada; the contract page opens with HTTP 200 and no error page (HTTP 5xx → FAIL at this step). Record the Purchase type, Financed amount and Interest rate as first shown (screenshot) |
| 3 | Click into **Financed amount** and type `9` at the end, then `X`; do the same in **Interest rate**; open **Purchase type** and pick the other type from the Test Data table | **None of the three accepts a change:** Financed amount and Interest rate still show their first values (the control is disabled, read-only or plain text — record which); Purchase type keeps its first value (the select does not open, has no other option, or is plain text). A control that takes `9`, `X` or another option fails the step (screenshot). Remove anything a control took before going on |
| 4 | Open **Financing company** (if it is a select) and pick a different company, then set it back to its first value | Record whether Financing company accepts the other company (editable) or not (read-only), and whether it carries a required marker (`*`) — **record-only (CQ-1: the bug says read-only, AP-2546 says editable)**. Leave the page **without submitting** |
| 5 | [Verification] Reload the page (F5) and read the three controls again on the reloaded page | **Pass only when both hold:** (a) Purchase type, Financed amount and Interest rate show the **same values as in step 2**, and (b) those values are the **quote's** financing — Purchase type a financed type (**not "CASH"**, not empty), Financed amount `25000` (25000.00 / 25,000.00), Interest rate `6.99` (6.9900). Any value from step 3 still shown, a value differing from step 2, or a CASH or empty Purchase type fails the step. Screenshot the controls |

---

### AP2554_003 — A roadside contract generated from a financed quote is saved with a financed purchase type, not "Cash"

| Field | Value |
|---|---|
| **TC ID** | AP2554_003 |
| **Title** | A roadside contract generated from a financed quote is saved with a financed purchase type, not "Cash" |
| **Requirement** | AP2554 — steps to reproduce 5–6 and the **Expected** line ("and the contract carries it"); the Actual line ("Contract 2782 (quote 6597) was saved with purchaseType CASH and an empty lender; its PDFs tick "Cash" / "Comptant""). Lender / lienholder record-only (CQ-1); phone format record-only (CQ-2); CQ-4 for the reviewer |
| **Route** | `/quote/{id}/road-side-protection-create-contract` → **Generate Contract** → `/quote/{id}/details` → "Contract #N" → `/quote/{id}/auto-shield-contract/{N}` |
| **Type** | Functional |
| **Priority** | High |
| **Status** | Not Run |
| **Blocked by** | — |
| **Executed on** | _(filled by executor)_ |
| **Result** | _(filled by executor)_ |

**Why this matters:** The bug's real harm: AutoShield received contract 2782 as a cash sale with no lender, and its PDFs
told the client so. This is the only case that submits the page, so it creates one AutoShield contract. Run it only after
AP2554_001 passed step 4 (otherwise the page still pre-fills CASH and this case would only repeat the known failure —
record it **BLOCKED "AP2554_001 step 4 failed — the page still does not pre-fill the financing; no AutoShield contract generated"**, so no extra contract is sent to AutoShield for a known failure). When AP2554_001 is itself **BLOCKED** or **not run**, record AP2554_003 **BLOCKED with AP2554_001's own blocking cause** (for example "BLOCKED — AP-2508", or "AP2554_001 not run") and generate no contract. Watch for AutoShield production (Execution Context).

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `003` — VIN `2T1BURHE0NC554003`, email `client.stage.2554003@yopmail.com` |
| Client last name | `Owner2554-003` |
| Quote financing | Shared values (AutoCapital Canada, `25000`, `60` months, `6.99` %) |
| Stock number | `STK2554003` |
| In service date | `2022-06-01` (typed `yyyy-mm-dd`; must be the vehicle's year) |
| Home phone (only if the submit is refused for its format) | `514-555-0501` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev (account from the `env` Dev section) and open `/vehicle/new/edit/PASSENGER?_locale=en`. Build the vehicle (`{NNN}` = `003`), then the client and quote (last name `Owner2554-003`) and the vehicle step with the shared build values | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC554003"; `/quote/{id}/details` shows the client "Roadside Owner2554-003". Record the vehicle id, VIN, quote id and email |
| 2 | [Pre-Condition] Add the financing and the roadside product with the shared build values, then open the Roadside Protection row's **⋯** → **Generate Contract** (typed-address fallback as in AP2554_001 step 3) | The Financing card shows 25,000, 60 months, 6.99 % and AutoCapital Canada; the contract page opens with HTTP 200 (HTTP 5xx → FAIL at this step). Record (screenshot) Purchase type, Financed amount, Interest rate, Financing company and Home phone as pre-filled |
| 3 | Keep every pre-filled value. Fill **Stock number** `STK2554003` and **In service date** `2022-06-01`, then click **Generate Contract** once. If the page refuses the submit, record the message (screenshot) and change **only** what it names — the phone format → type Home phone `514-555-0501`; an empty Financing company → pick the first company in its list (record it) — then click once more; at most two more clicks | The page lands on `/quote/{id}/details` with the Roadside Protection row showing **"Contract #N"**. Record the contract id, every refusal message and every value changed to get through, and the POST request line. A refusal naming **Purchase type, Financed amount or Interest rate** (values the page itself filled and locked) **fails the step**. A refusal for any other reason that two more clicks do not clear → **BLOCKED "roadside contract not created on Dev: <message>"** (steps 4–5 Not Run) |
| 4 | [Verification] Click **"Contract #N"** on the Roadside Protection row and read the contract details page | The page `/quote/{id}/auto-shield-contract/{N}` opens with HTTP 200. **Pass when** its purchase type (purchaseType / Purchase type) is a **financed type — not "CASH"** and not empty. Record the App Number, the Status Code, the lender shown (AutoCapital Canada, the company picked in step 3, or empty — **record-only, CQ-1**), and any financed amount, interest rate and phone shown. If the page, a PDF link or a response names AutoShield's production host (`autoshieldweb.azurewebsites.net`), record it and **stop all further submits** (Execution Context). Screenshot |
| 5 | [Verification] Open the **"en"** PDF from the contract details page and read its purchase-type boxes and lienholder | **Pass when** the PDF does **not** tick "Cash" (it ticks a financed option — record which). The lienholder's name and address are **recorded only** (CQ-1). Record whether the "fr" PDF ticks "Comptant" (not judged). A PDF that does not open is recorded with its request line and the step is BLOCKED "contract PDF not available"; the step 4 result stands. Screenshot the boxes |

---

### AP2554_004 — After the quote's financing is edited, the roadside contract page shows the new amount and rate

| Field | Value |
|---|---|
| **TC ID** | AP2554_004 |
| **Title** | After the quote's financing is edited, the roadside contract page shows the new amount and rate |
| **Requirement** | AP2554 — the **Expected** line ("the quote's financing is pre-filled"), AP-2546 "use the current financing form and prefill the fields": the pre-fill must come from the quote's financing as saved, not from the first opening of the page or a stored copy. Lender record-only (CQ-1) |
| **Route** | `/quote/{id}/financing` → `/quote/{id}/details` → Roadside Protection row → ⋯ → Generate Contract |
| **Type** | Regression |
| **Priority** | Medium |
| **Status** | Not Run |
| **Blocked by** | — |
| **Executed on** | _(filled by executor)_ |
| **Result** | _(filled by executor)_ |

**Why this matters:** A dealer often corrects the financing after adding the roadside product. If the page keeps the
first values it showed (Dev saves some page values back to the quote, such as Stock number after a refused submit), the
contract would carry an old amount and rate. The new lender is one the roadside list may hold (Desjardins, BMO or Banque
Scotia), so the lender result is also recorded for CQ-1 in the case where a match is possible.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `004` — VIN `2T1BURHE0NC554004`, email `client.stage.2554004@yopmail.com` |
| Client last name | `Owner2554-004` |
| First financing | Shared values (AutoCapital Canada, `25000`, `60` months, `6.99` %) |
| Edited financing | Net amount financed `22000`, Interest rate `4.5`; Financing company = the first of "Desjardins", "BMO", "Banque Scotia" offered on the quote financing form, else keep "AutoCapital Canada" (record the name); every other value unchanged |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev (account from the `env` Dev section) and open `/vehicle/new/edit/PASSENGER?_locale=en`. Build the vehicle (`{NNN}` = `004`), then the client and quote (last name `Owner2554-004`) and the vehicle step with the shared build values | The vehicle details page shows "Vehicle VIN:2T1BURHE0NC554004"; `/quote/{id}/details` shows the client "Roadside Owner2554-004". Record the vehicle id, VIN, quote id and email |
| 2 | [Pre-Condition] Add the financing and the roadside product with the shared build values. Open the Roadside Protection row's **⋯** → **Generate Contract** once, record the Purchase type, Financed amount and Interest rate shown, and click **Back** without submitting | The Financing card shows 25,000, 60 months, 6.99 % and AutoCapital Canada; the contract page opens with HTTP 200 (HTTP 5xx → FAIL at this step). Record the three values (screenshot) |
| 3 | Open `/quote/{id}/financing?_locale=en`, change **Net amount financed** to `22000`, **Interest rate** to `4.5` and **Financing company** to the first of "Desjardins", "BMO", "Banque Scotia" offered (else keep "AutoCapital Canada"; record the name) → **Save** | Back on `/quote/{id}/details`, the Financing card shows 22,000, 60 months, 4.5 % and the company chosen (saved state). Record the company name |
| 4 | On the Roadside Protection row open **⋯** → **Generate Contract** again (typed-address fallback as in AP2554_001 step 3) | The contract page opens with HTTP 200 and no error page (HTTP 5xx → FAIL at this step). Record the page request line |
| 5 | [Verification] Read the Purchase type, Financed amount, Interest rate and Financing company controls | **Pass when all hold:** Financed amount shows `22000` (22000.00 / 22,000.00) and Interest rate shows `4.5` (4.50 / 4.5000) — the edited quote values, not 25000 / 6.99; Purchase type is a financed type, **not "CASH"** and not empty. **Record only (CQ-1):** the Financing company shown, whether it is the company chosen in step 3, and whether that company is in the page's list. Leave the page **without submitting**. Screenshot the controls |

---

## Coverage Matrix

_Which test cases check which point of the bug. A point with no test case beside it is one we currently have no way of
proving fixed._

| Requirement / point | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| Purchase type pre-filled with a financed type, not CASH (Expected line, AP-2546) | AP2554_001 | — | — | AP2554_004 |
| Financed amount and Interest rate pre-filled from the quote (Expected line, AP-2546) | AP2554_001 | — | — | AP2554_004 |
| Purchase type, Financed amount, Interest rate read-only, also after a reload (Expected line, AP-2546) | — | AP2554_002 | — | — |
| The contract carries a financed purchase type; the PDF does not tick "Cash" (Expected line, Actual line) | AP2554_003 | — | — | — |
| Financing company pre-filled / editable / list contents — record-only (CQ-1) | AP2554_001 (record), AP2554_003 (record) | AP2554_002 (record) | — | AP2554_004 (record) |
| Pre-filled phone format — record-only (CQ-2) | AP2554_001 (record), AP2554_003 (record) | — | — | — |

No edge case on a quote **without** a financing: no ticket says what the page should show there (AP2505_006 recorded
Purchase type CASH and empty amount and rate on Dev, 2026-11-07), and the "Financing information" question on such a quote
belongs to AP-2546 / AP-2559. Lease financing is left out for the same reason (CQ-3).

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2554_001 | _(pending)_ | — |
| AP2554_002 | _(pending)_ | — |
| AP2554_003 | _(pending)_ | — |
| AP2554_004 | _(pending)_ | — |

---

## Revisions

| Date | TC ID | Change | Reason |
|---|---|---|---|
| 2026-11-19 | AP2554_001 | Step 5: the objective-fault clause is narrowed to an error page, an HTTP 5xx, or a client field (e.g. Home phone) whose digits differ from the client's saved value; any Financing company value, including a pre-selected list option, is recorded and never fails the step | Gate B R2 round 1 — F-1 (Major): a default lender could fail a record-only step that rests on CQ-1 (check 2.5) |
| 2026-11-19 | AP2554_002 | Step 5: passes only when the reloaded values equal step 2 **and** are the quote's values (non-CASH purchase type, 25000, 6.99); CASH or empty fails | Gate B R2 round 1 — F-2 (Minor): step 2 only records, so step 5 could pass on CASH |
| 2026-11-19 | AP2554_003 | "Why this matters": when AP2554_001 is BLOCKED or not run, AP2554_003 is BLOCKED with AP2554_001's own cause and no contract is generated | Gate B R2 round 1 — F-3 (Minor): the dependency named only a step 4 failure |
| 2026-11-19 | — (header) | Added the reviewer's rulings on CQ-1–CQ-4 below the candidate-questions table | Gate B R2 round 1 — rulings to carry into the execution run's s7 comment |
