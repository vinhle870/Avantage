# Test Cases — AP2518 (File 1 of 2)

**Project:** Avantage Plus v2
**Requirement:** AP2518 — Bug re-test: opening the roadside "Generate Contract" page of a quote returns an HTTP 500 error page
**Source:** requirements/AP-2518-roadside-generate-contract-page-http-500.md (bug re-test flow — the steps to reproduce and the **Expected** line are the requirement; s1 and s2 skipped)
**Date:** 2026-11-19 (revised 2026-11-19 after review R2 rounds 1 and 2)
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2518_001 to AP2518_005 (5 test cases — 4 active, AP2518_005 retired)
**Coverage:** Functional (re-test of the reported steps), Edge-case (VIN that already has roadside contracts), Regression (one earlier failing quote)

**Pass condition (from the capture, verbatim):** _"The roadside contract page opens and the dealer can generate the
contract; if none can be created for this VIN, a message says so instead of an error page."_

**Scope note (batch decision 2026-11-19, capture blockquote; revised after R2 F-3):** the redesigned check-out Stories
AP-2544, AP-2545, AP-2546, AP-2550, AP-2559, AP-2560, AP-2562 and AP-2567 own the page layout. These cases do **not**
judge headings, columns or field layout (AP-2553 and the check-out Stories own them); they judge only whether the
contract page opens, whether it hangs on "Loading...", and whether a contract can be generated or a message explains why
not. Whether the page "opens" is decided by the **page-open rule** below, never by "any page that answers 200".

**Page-open rule** (source: `domain` quote-creation.md, Dev 2026-11-07 — the ⋯ → Generate Contract link and the typed
address both open `/quote/{id}/road-side-protection-create-contract` at HTTP 200, H1 "Road Side protection program",
with a red **Generate Contract** submit button):

- **Opens (PASS)** only when the final page is **either** (a) a roadside contract form for **this quote** — it shows the
  quote's roadside product (tier / Road Side Protection option) and a **Generate Contract** submit button — **or** (b) a
  page that shows a readable message saying why no roadside contract can be created for this quote or VIN.
- **Record** for every page-open check: the final address, the page heading (H1) text, and the method, address and status
  of each request in the page load (redirect hops included). The heading text is recorded, never judged.
- **FAIL** on: HTTP 5xx; the French technical-error page ("Erreur — Désolé, l'application éprouve des difficultés
  techniques"); a blank page; a dialog still on "Loading..." after 15 s; a landing on `/quote/{id}/details`, on `/login`,
  or on any other page that has neither the form of (a) nor the message of (b).
- **`/quote/{id}/checkout`** counts as (a) only when that page itself shows the Roadside product and a **Generate
  Contract** submit button. Record its address as an observation for AP-2505 (the route is recorded on Dev only as the
  quote header's link, AP-2551).

---

## Execution Context

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` §1 |
| **Entry route** | `/vehicle/915/details` (Create quote) and `/quote/{id}/details` (Roadside Protection row ⋯ → Generate Contract); direct address `/quote/{id}/road-side-protection-create-contract` | `navigation` §3 → `domain` quote-creation.md (Dev sections 2026-11-02, 11-03, 11-07) |
| **Viewport** | 1280 × 800 | `navigation` §1 |
| **Environment** | **Dev** — `https://v2dev.garantieavantageplus.ca/` (`execution_env: Dev`) | `env` → "Dev Environment" section |
| **Login** | Dealer account of the `env` "Dev Environment" section (`DEALER_USERNAME`; password `[SET IN env: Dev Environment section]`), dealership 1380 shown as "Test QA staging" | `env` |
| **Test data** | Static: vehicle **915** (Ford Focus 2008, VIN `1FAHP35NX8W239204`, already holds AutoShield roadside contracts 2697 and 2698). Candidate earlier-failing quotes **6479, 6480, 6568, 6569, 6570, 6571, 6572, 6573** (existence and state checked in AP2518_004 step 1). **Never use quote 6597** (it already holds roadside contract 2782). Every other quote, vehicle and client is dynamic and is created in the cases' `[Pre-Condition]` steps | `test-data`, `domain` |
| **Language** | English — add `?_locale=en` to addresses. The technical-error page is French ("Erreur — Désolé, l'application éprouve des difficultés techniques") whatever the setting | `navigation`, `domain` |
| **Leaves behind** | AP2518_001/002: one quote on vehicle 915 (client `client.stage.2518001.{HHMMSS}@yopmail.com`) with a roadside product and possibly a third AutoShield contract on VIN `1FAHP35NX8W239204`. AP2518_003: one new inventory vehicle (VIN `2T1BURHE0NC518003`), one quote and one AutoShield roadside contract. Nothing is created by AP2518_004. Record every id in the execution log | `cleanup` (missing — nothing is cleaned up) |

**Timing and evidence notes for the executor:** the roadside Generate Contract submit took about 20 s on Dev
(2026-11-07); wait up to 30 s before judging. An HTTP status is not visible in a screenshot: wherever a step says so,
save the request lines (method, address, status only — never cookies, tokens or credentials) to
`{TC_ID}-step{N}-network.txt` next to the screenshots.

**Known blockers:** None at design time. AP2518_001–003 create their own quote and vehicle data. AP2518_004 needs one
earlier-failing quote that is still usable (Test Data of that case): **if none of the candidates is usable, AP2518_004
ends `SKIPPED`** with the reason "no earlier-failing quote with a roadside product and no contract is left on Dev" and
the per-candidate list — never BLOCKED and never FAIL, because a data gap says nothing about the fix.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2518_001 | Roadside contract page opens from the ⋯ menu and by its address on a new quote for vehicle 915, with no HTTP 500 | Functional | High | PASS |
| AP2518_002 | Generating a roadside contract for vehicle 915, whose VIN already has contracts, gives a contract or a clear message | Edge-case | High | PASS |
| AP2518_003 | A dealer generates a roadside contract for a new vehicle with no earlier roadside contract | Functional | High | PASS |
| AP2518_004 | The roadside contract page opens without an error on a quote that returned HTTP 500 earlier in November | Regression | Medium | PASS |
| AP2518_005 | The quote list's Contracts cell shows the roadside contract just generated (AP2494_005 trigger) — **retired** | Regression | Medium | SKIPPED |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2518_001 — Roadside contract page opens from the ⋯ menu and by its address on a new quote for vehicle 915, with no HTTP 500

| Field | Value |
|---|---|
| **TC ID** | AP2518_001 |
| **Title** | Roadside contract page opens from the ⋯ menu and by its address on a new quote for vehicle 915, with no HTTP 500 |
| **Requirement** | AP2518 — Expected: "The roadside contract page opens …" (steps to reproduce 1–5) |
| **Route** | `/vehicle/915/details` → `/quote/{id}/details` → ⋯ → Generate Contract; `/quote/{id}/road-side-protection-create-contract` |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-19, Dev (https://v2dev.garantieavantageplus.ca/) — execution-log_AP-2518_2026-11-19.md |
| **Result** | Quote 6856: ⋯ → Generate Contract and the typed address both open the roadside contract form at HTTP 200 (H1 "Road Side protection program", Generate Contract submit); no 500 in the console |

**Why this matters:** This repeats the reported steps on the reported vehicle (VIN `1FAHP35NX8W239204`, which already
holds roadside contracts 2697 and 2698) on a quote made today, through both entry points that failed: the ⋯ menu
(dialog stuck on "Loading...") and the direct address (HTTP 500). The quote it creates is reused by AP2518_002.

**Test Data:**

| Variable | Value |
|---|---|
| Client | First name `Retest`, Last name `Roadside2518-001`, Email `client.stage.2518001.{HHMMSS}@yopmail.com` ({HHMMSS} = UTC time of the run), Address `300 Rue Test`, City `Montréal`, Province "Québec", Postal code `H2X 1Y4`, Home phone `514-555-0518`, Work phone `514-555-0519`, "I agree" ticked |
| Quote vehicle step | Delivered at = today (UTC date), Price `20000` |
| Roadside product | Make "Ford", Model "Focus", Year `2008` (VIN pre-filled `1FAHP35NX8W239204`); tier "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$"; Policy Sale price `25000` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal on Dev (account from the `env` Dev section). Open `/vehicle/915/details?_locale=en` → **Create quote**; fill the client from the Test Data → **Save**. Then open `/quote/{id}/vehicle`, set Delivered at = today and Price `20000` → **Save** | Met by the saved state, not by a flash: `/quote/{id}/details` loads with no error page, and the vehicle step saves with no "This value should not be blank." message. Record the quote id and the email used. Record the exact text of any flash — its wording is never judged |
| 2 | [Pre-Condition] On `/quote/{id}/details?_locale=en` click the red **+** of the "Roadside Protection" row. In the dialog choose Make "Ford", Model "Focus", Year `2008` → **Continue**; choose the tier from the Test Data, type Policy Sale price `25000` → **Save** | Met by the saved state, not by a flash: the Roadside Protection row shows a price and a **⋯** menu, and no "Contract #". Record the exact text of any flash — its wording is never judged. Record the text of any warning about existing contracts for this VIN (e.g. "Contract #2697, 2698") |
| 3 | Open the Roadside Protection row's **⋯** menu and click **Generate Contract**. Wait up to 15 s. **Do not submit the form** | The final page meets the **page-open rule** (scope note): a roadside contract form for this quote with its roadside product and a **Generate Contract** submit button, or a message saying why no roadside contract can be created. Record the final address, H1 and the page request status. **FAIL** on 5xx, the French technical-error page, a blank page, a dialog still on "Loading..." after 15 s, or a landing on `/quote/{id}/details`, `/login` or any page without that form or message. `/quote/{id}/checkout` counts only with the Roadside product and a Generate Contract submit (record it for AP-2505). Save the request lines to `AP2518_001-step3-network.txt` |
| 4 | Open `/quote/{id}/details?_locale=en` again, then type `/quote/{id}/road-side-protection-create-contract?_locale=en` in the address bar and press Enter. **Do not submit the form** | The final page meets the **page-open rule**, exactly as in step 3 (same FAIL list). Record the final address, H1, and the status of every request in the load (redirect hops included). Save the request lines to `AP2518_001-step4-network.txt` |
| 5 | [Verification] Compare the pages reached in steps 3 and 4, and read the browser console for steps 3–4 | Both pages met the page-open rule, and the console shows no HTTP 500 for `road-side-protection-create-contract`. Screenshot each final page (name with the result suffix). A FAIL in step 3 or 4 makes the case FAIL |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Steps 3–5: "a page that answers 200 / Generate Contract button or equivalent / a different address is not a fault" replaced by the page-open rule (form for this quote with a Generate Contract submit, or a message why none can be created; `/details`, `/login`, blank page = FAIL; `/checkout` only with Roadside product + submit). Request lines saved per step to `{TC_ID}-step{N}-network.txt` | R2 F-3 — a silent redirect to the quote page could have passed | Reviewer R2 round 1 finding |
| 2026-11-19 | Steps 1–2: the pre-conditions are met by the saved state (`/quote/{id}/details` loads with no error page and the quote id is recorded; no "This value should not be blank."; Roadside row with a price, a ⋯ menu and no "Contract #"), no longer by the flash texts "Client saved" / "The Roadside protection coverage has been saved successfully"; any flash is recorded, its wording never judged | R2 F-8 — flash wording from the Dev notes of 2026-11-07, not the bug; a changed wording could make the case BLOCKED and reopen a fixed bug | Reviewer R2 round 2 finding |

---

### AP2518_002 — Generating a roadside contract for vehicle 915, whose VIN already has contracts, gives a contract or a clear message

| Field | Value |
|---|---|
| **TC ID** | AP2518_002 |
| **Title** | Generating a roadside contract for vehicle 915, whose VIN already has contracts, gives a contract or a clear message |
| **Requirement** | AP2518 — Expected: "… the dealer can generate the contract; if none can be created for this VIN, a message says so instead of an error page" (Note: only this VIN was tried in the report) |
| **Route** | `/quote/{id}/details` → ⋯ → Generate Contract → submit |
| **Type** | Edge-case |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-19, Dev (https://v2dev.garantieavantageplus.ca/) — execution-log_AP-2518_2026-11-19.md |
| **Result** | Quote 6856 (VIN 1FAHP35NX8W239204): one submit → POST 302 → Roadside row "Contract #2793"; no refusal |

**Why this matters:** The report's only VIN already carries roadside contracts 2697 and 2698. The bug's Expected line
accepts either outcome for such a VIN — a new contract, or a message saying none can be created — but never an error
page. This case submits the form on that VIN to see which outcome the fixed build gives.

**Test Data:**

| Variable | Value |
|---|---|
| Quote | The quote AP2518_001 created (Roadside row with ⋯ and no "Contract #"). If AP2518_001 did not create one, create it in step 1 with AP2518_001's Test Data values (client, quote vehicle step, roadside product), written again here: client `Retest` / `Roadside2518-002` / `client.stage.2518002.{HHMMSS}@yopmail.com` / `300 Rue Test` / `Montréal` / "Québec" / `H2X 1Y4` / Home `514-555-0518` / Work `514-555-0519` / "I agree"; Delivered at today, Price `20000`; roadside Ford / Focus / `2008`, tier "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$", Policy Sale price `25000` |
| Contract form | Stock number `STK2518-002`; In service date `2008-06-01` (the page hint asks for the vehicle's year, 2008; type it as `yyyy-mm-dd`); Home phone `514-555-0518` (dashed format `###-###-####` is required on Dev) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal on Dev (account from `env`) and open `/quote/{id}/details?_locale=en` for the quote AP2518_001 recorded. If there is none, create it now: `/vehicle/915/details` → **Create quote**, client from the Test Data → **Save**; `/quote/{id}/vehicle` Delivered at today, Price `20000` → **Save**; Roadside row red **+** → Ford / Focus / `2008` → **Continue** → tier and Policy Sale price `25000` → **Save** | Met by the saved state, not by a flash: when the quote is created here, `/quote/{id}/details` loads with no error page and the vehicle step saves with no "This value should not be blank." message; in every case the Roadside Protection row shows a price and a ⋯ menu and no "Contract #". Record the quote id. Record the exact text of any flash — its wording is never judged |
| 2 | Open the row's **⋯** → **Generate Contract**. On the page, fill Stock number, In service date and Home phone from the Test Data (leave every other pre-filled value as it is) → click **Generate Contract** once and wait up to 30 s | Before the submit, the page met the **page-open rule** (scope note); if it did not, the case FAILs here. After the submit the browser lands on a page within 30 s — not the French technical-error page, not a blank page, not HTTP 5xx, not a stuck "Loading..." dialog. Record the final address, the status of the page-open and submit requests, and the exact text of any flash or message. Save the page-open and submit request lines to `AP2518_002-step2-network.txt` |
| 3 | Only if step 2 came back with a validation refusal: either a message under a field ("This value should not be blank." or a format message) for a field not listed in the Test Data, **or** a page-level validation flash (for example the red "One or more validation errors occurred. …" flash on `/quote/{id}/details`). Record the exact text, correct the value it names once (record the field and the new value), reopen ⋯ → **Generate Contract** if the submit left the form, and click **Generate Contract** once more. Otherwise skip this step and record "not needed" | The resubmit lands on a page with no error page and no HTTP 5xx; save its request lines to `AP2518_002-step3-network.txt`. Do not resubmit a second time: a second refusal is the outcome for step 4. It counts as PASS condition (b) only when it says no contract can be created for this vehicle or VIN; any other second refusal is FAIL with its text recorded |
| 4 | [Verification] Open `/quote/{id}/details?_locale=en` and read the Roadside Protection row and any flash message | **PASS** when either (a) the row shows "Contract #N" (record N), or (b) a readable message says no roadside contract can be created for this vehicle or VIN (record its exact text). Record the exact text of any success flash — its wording is never judged. **FAIL** on an HTTP 500, the French technical-error page, a stuck "Loading..." dialog, or a refusal that gives no reason or a reason other than (b). Screenshot the row and the message |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 2: the page before submit must meet the page-open rule; page-open and submit request lines saved to `AP2518_002-step2-network.txt`. Step 3: also covers a page-level validation flash (record, correct once, resubmit). Step 4: PASS rests on "Contract #N" or the (b) message; the success-flash wording is record-only | R2 F-3, F-4, F-6, F-7 | Reviewer R2 round 1 findings |
| 2026-11-19 | Step 1 (including the "create it now" path): met by the saved state — quote page loads with no error page, no "This value should not be blank.", Roadside row with a price, a ⋯ menu and no "Contract #"; any flash recorded, its wording never judged | R2 F-8 — no setup step may depend on flash wording | Reviewer R2 round 2 finding |

---

### AP2518_003 — A dealer generates a roadside contract for a new vehicle with no earlier roadside contract

| Field | Value |
|---|---|
| **TC ID** | AP2518_003 |
| **Title** | A dealer generates a roadside contract for a new vehicle with no earlier roadside contract |
| **Requirement** | AP2518 — Expected: "… the dealer can generate the contract" (Note: "a VIN with no roadside contract was not [tried]"; 2026-11-03 comment: 500 also on fresh VINs) |
| **Route** | `/vehicle/new/edit/PASSENGER` (UI: vehicle inventory → select-vehicle menu → Passenger) → `/vehicle/{vid}/details` → Create quote → `/quote/{id}/details` → ⋯ → Generate Contract |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-19, Dev (https://v2dev.garantieavantageplus.ca/) — execution-log_AP-2518_2026-11-19.md |
| **Result** | Vehicle 1370 (VIN 2T1BURHE0NC518003), quote 6857: contract #2794 created and listed on /road-side-protection-contracts with that VIN |

**Why this matters:** The 2026-11-03 comment showed the HTTP 500 on six new VINs too, so "existing contracts on the
VIN" was not the cause. This case proves the end-to-end path the bug blocked: a contract is actually created for a VIN
with no roadside history.

**Test Data:**

| Variable | Value |
|---|---|
| Vehicle (dynamic) | VIN `2T1BURHE0NC518003` (if the inventory form refuses it as already used, use `2T1BURHE0NC518013` and record it), Brand "Toyota", Model "Corolla", Year `2022`, Vehicle Price `20000`, Kilometers `15000`, Condition "used", Fuel type "GASOLINE", Transmission "Automatic", Cylinders `4`, Engine size `1.8` Litre, Designation "Particular" |
| Client (dynamic) | First name `Retest`, Last name `Roadside2518-003`, Email `client.stage.2518003.{HHMMSS}@yopmail.com`, Address `300 Rue Test`, City `Montréal`, Province "Québec", Postal code `H2X 1Y4`, Home phone `514-555-0538`, Work phone `514-555-0539`, "I agree" ticked |
| Quote vehicle step | Delivered at = today, Price `20000` |
| Roadside product | Make "Toyota", Model "Corolla", Year `2022` (VIN pre-filled); tier "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$"; Policy Sale price `250` |
| Contract form | Stock number `STK2518-003`; In service date `2022-06-01`; Home phone `514-555-0538` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal on Dev (account from `env`). Open `/vehicle/new/edit/PASSENGER?_locale=en`. If that address does not show the passenger vehicle form, use the UI path instead (as in AP2477_011): sidebar vehicles → vehicle inventory `/vehicle` → select-vehicle menu (`#dropdownMenuLink1`) → **Passenger**, and record the address reached. Fill the vehicle from the Test Data → **Save** | The vehicle details page `/vehicle/{vid}/details` opens with the VIN entered. Record the vehicle id, the VIN and which path was used |
| 2 | [Pre-Condition] On that page click **Create quote**; fill the client from the Test Data → **Save**. Open `/quote/{id}/vehicle`, set Delivered at = today, Price `20000` → **Save** | Met by the saved state, not by a flash: `/quote/{id}/details` loads with no error page, and the vehicle step saves with no "This value should not be blank." message. Record the quote id and email. Record the exact text of any flash — its wording is never judged |
| 3 | [Pre-Condition] On `/quote/{id}/details?_locale=en` click the red **+** of the Roadside Protection row → Make "Toyota", Model "Corolla", Year `2022` → **Continue**; choose the tier, Policy Sale price `250` → **Save** | Met by the saved state, not by a flash: the Roadside Protection row shows a price and a ⋯ menu, and no "Contract #". Record the exact text of any flash — its wording is never judged |
| 4 | Open the row's **⋯** → **Generate Contract**. Check the page against the **page-open rule** (scope note) and record its address, H1 and page request status. Fill Stock number, In service date and Home phone from the Test Data; if the page flags another empty required field, or the submit returns a page-level validation flash, record the exact text, fill or correct that value once and resubmit once. Click **Generate Contract** once and wait up to 30 s | The contract page meets the page-open rule (a FAIL there fails the case). The submit lands within 30 s on a page that is not the French technical-error page, not blank and not HTTP 5xx. Record the final address and the submit request status. Save the page-open and submit request lines to `AP2518_003-step4-network.txt` |
| 5 | [Verification] Read the Roadside Protection row on `/quote/{id}/details?_locale=en`, then open `/road-side-protection-contracts?_locale=en` | **PASS** when the row shows "Contract #N" (record N) **and** the contract list has a row with contract N and the step-1 VIN; or when a readable message says no roadside contract can be created for this vehicle or VIN (record its exact text). Record the exact text of any success flash — its wording is never judged. **FAIL** on HTTP 500, the technical-error page, a stuck dialog, a refusal without that reason, or a "Contract #N" missing from the contract list. Screenshot the row and the list row |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 1: UI fallback to the passenger form (inventory → `#dropdownMenuLink1` → Passenger). Step 4: page-open rule; request lines saved to `AP2518_003-step4-network.txt`; page-level validation flash handled once. Step 5: PASS rests on "Contract #N" + list row with N and the step-1 VIN; success-flash wording record-only; sentence making AP2518_005/006 BLOCKED removed (those cases are retired). "Why this matters" no longer feeds 005/006 | R2 F-1, F-2, F-3, F-4, F-5, F-6 | Reviewer R2 round 1 findings |
| 2026-11-19 | Steps 2–3: met by the saved state (`/quote/{id}/details` loads with no error page and the quote id is recorded; no "This value should not be blank."; Roadside row with a price, a ⋯ menu and no "Contract #"), no longer by the flash texts "Client saved" / "The Roadside protection coverage has been saved successfully"; any flash recorded, its wording never judged | R2 F-8 — flash wording from the Dev notes of 2026-11-07, not the bug | Reviewer R2 round 2 finding |

---

### AP2518_004 — The roadside contract page opens without an error on a quote that returned HTTP 500 earlier in November

| Field | Value |
|---|---|
| **TC ID** | AP2518_004 |
| **Title** | The roadside contract page opens without an error on a quote that returned HTTP 500 earlier in November |
| **Requirement** | AP2518 — Expected: "The roadside contract page opens …"; description "Always (4 of 4 tries on quotes 6479 and 6480)"; 2026-11-03 comment (quotes 6568–6573) |
| **Route** | `/quote/{id}/details` → ⋯ → Generate Contract; `/quote/{id}/road-side-protection-create-contract` |
| **Type** | Regression |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-19, Dev (https://v2dev.garantieavantageplus.ca/) — execution-log_AP-2518_2026-11-19.md |
| **Result** | Quote 6479 (first candidate, usable): both entry points open the form at HTTP 200; not submitted; row unchanged (⋯, no contract) |

**Why this matters:** A fix that only works for quotes created after the deploy would leave every older quote broken.
This case re-opens the page on one of the exact quotes that failed. It is **read-only**: it never submits the form,
because quotes 6479–6483 are read by the AP-2494 automation and their Contracts cell must stay as it is.

**Test Data:**

| Variable | Value |
|---|---|
| Candidate quotes (static, checked in step 1) | In this order: `6479`, `6480`, `6568`, `6569`, `6570`, `6571`, `6572`, `6573`. **Never 6597** |
| Usable when | `/quote/{id}/details` answers 200 with no error page, and its Roadside Protection row shows a ⋯ menu with **Generate Contract** and no "Contract #" |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal on Dev (account from `env`). Open `/quote/{id}/details?_locale=en` for each candidate in the Test Data order and stop at the first usable one | A usable quote is found. Record, for every candidate opened, its id and why it was or was not usable (missing / error / archived without ⋯ / contract present). If none is usable: stop and end the case **`SKIPPED`** with the reason "no earlier-failing quote with a roadside product and no contract is left on Dev" and the per-candidate list (not BLOCKED, not FAIL) |
| 2 | Open the Roadside Protection row's **⋯** → **Generate Contract**. Wait up to 15 s. **Do not submit the form** | The final page meets the **page-open rule** (scope note): a roadside contract form for this quote with its roadside product and a **Generate Contract** submit button, or a message saying why no roadside contract can be created. **FAIL** on 5xx, the French technical-error page, a blank page, a dialog still on "Loading..." after 15 s, or a landing on `/quote/{id}/details`, `/login` or any page without that form or message (`/quote/{id}/checkout` only with the Roadside product and a Generate Contract submit — record it for AP-2505). Record the final address, H1 and page request status; save the request lines to `AP2518_004-step2-network.txt` |
| 3 | Open `/quote/{id}/details?_locale=en`, then type `/quote/{id}/road-side-protection-create-contract?_locale=en` and press Enter. **Do not submit the form** | The final page meets the **page-open rule**, exactly as in step 2 (same FAIL list). Record the final address, H1 and the status of every request in the load (redirect hops included); save them to `AP2518_004-step3-network.txt` |
| 4 | [Verification] Read the browser console for steps 2–3. Then click **Back** (or open `/quote/{id}/details?_locale=en`) without submitting and read the Roadside Protection row | Both entry points met the page-open rule; the console shows no 500 for `road-side-protection-create-contract`; the quote's Roadside row still shows ⋯ and no "Contract #" (nothing was created). Screenshot each final page and the row |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 1: no usable candidate → `SKIPPED` with reason and per-candidate list (was BLOCKED "test data not on Dev"). Steps 2–4: page-open rule replaces "a page that answers 200 / button or equivalent"; request lines saved per step to `{TC_ID}-step{N}-network.txt` | R2 F-2, F-3 | Reviewer R2 round 1 findings |

---

### AP2518_005 — The quote list's Contracts cell shows the roadside contract just generated (AP2494_005 trigger)

| Field | Value |
|---|---|
| **TC ID** | AP2518_005 |
| **Title** | The quote list's Contracts cell shows the roadside contract just generated (AP2494_005 trigger) |
| **Requirement** | AP2518 — title trigger AP2494_005 (AP-2494 REQ-002 AC 3: the Contracts cell shows the quote's contracts); regression of the path this bug blocked |
| **Route** | `/quotes` (search) |
| **Type** | Regression |
| **Priority** | Medium |
| **Status** | SKIPPED |
| **Blocked by** | — |
| **Executed on** | — (not run) |
| **Result** | Retired — judges AP-2494 REQ-002 AC 3 (the `/quotes` Contracts cell), not this bug's Expected line, and duplicates AP2494_005, which AP-2494 re-runs after this ticket in the same batch (2026-11-19) |

**Why this matters:** _(retired — kept for traceability; do not execute)_ AP2494_005 was BLOCKED on 2026-11-02 because
this bug stopped any roadside contract from being generated. That check belongs to AP-2494 and is re-run there.

**Test Data:**

| Variable | Value |
|---|---|
| Quote | The quote id, client email and roadside contract number N that AP2518_003 recorded |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal on Dev (account from `env`). Take the quote id, email and contract N recorded by AP2518_003 | AP2518_003 recorded a contract N. If it did not (no contract was generated), stop and record BLOCKED "no roadside contract was generated in AP2518_003" |
| 2 | Open `/quotes?_locale=en`, click the dark magnifier button beside "Create a quote", type the client email from AP2518_003 in "Quote name, client name, client email or VIN" → **Search** | The list shows the row of the quote id, with no error page |
| 3 | [Verification] Read the "Contracts" cell of that row | The cell holds exactly one entry, and it identifies roadside contract N (for example "N"). No "null", "undefined" or blank entry. Record the exact text. Screenshot the row |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Retired: status `SKIPPED`, steps kept as written for traceability, not executed | R2 F-1 — out of this bug's scope (AP-2494 REQ-002 AC 3), duplicate of AP2494_005 re-run by AP-2494 in the same batch; the bug flow asks for 1–2 regression cases | Reviewer R2 round 1 finding |

---

## Coverage Matrix

| Requirement / pass condition | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| Page opens from ⋯ → Generate Contract (page-open rule; no stuck "Loading...", no 500) | AP2518_001, AP2518_003 | — | AP2518_002 | AP2518_004 |
| Page opens by its direct address (page-open rule; no HTTP 500) | AP2518_001 | — | — | AP2518_004 |
| The dealer can generate the contract ("Contract #N"; for a new VIN also on the contract list) | AP2518_003 | — | AP2518_002 | — |
| A VIN that cannot get a contract gets a message, not an error page | — | — | AP2518_002 | — |

**Title triggers AP2494_005 and AP2494_008 (Contracts cell):** not covered here. AP-2494 re-runs AP2494_005 and
AP2494_008 in the same batch (2026-11-19), after this ticket. AP2518_005 and AP2518_006 (file 2) are retired (R2 F-1).

No Negative case: the bug's Expected line names no invalid input. Form validation on the contract page belongs to
AP-2505 and the check-out Stories.

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2518_001 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_001-step5-BothEntryPointsOpen_Nov19_pass.png` |
| AP2518_002 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_002-step4-RoadsideContract2793_Nov19_pass.png` |
| AP2518_003 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_003-step5-ContractListRow2794_Nov19_pass.png` |
| AP2518_004 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2518/AP2518_004-step4-Quote6479RowUnchanged_Nov19_pass.png` |
| AP2518_005 | ⏭️ SKIPPED | — (retired, R2 F-1) |
