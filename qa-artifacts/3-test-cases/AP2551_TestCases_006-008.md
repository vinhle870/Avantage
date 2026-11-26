# Test Cases — AP2551 (File 2 of 2)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2551 — Generate all quote contract (quote-level "Generate Contract" → check-out page → one submit)
**Source:** requirements/AP-2551-generate-all-quote-contract.md · qa-artifacts/1-requirements-analysis/AP-2551_requirements-analysis.md · qa-artifacts/2-test-plan/AP-2551_test-plan.md (v1.0)
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2551_006 to AP2551_008 (3 test cases)
**Coverage:** Functional · Edge-case · UI · Regression

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Once this section is
complete the executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` |
| **Entry route** | New inventory vehicle `/vehicle/new/edit/PASSENGER?_locale=en` → `/vehicle/{vehicleId}/details` → **Create quote** (the `fromVehicleId` entry) → client form → `/quote/{id}/details`, the quote page. Never the bare `/quote` entry | `navigation` → `domain` (quote-creation.md) |
| **Control under test** | The quote page **header** button **"Generate Contract"** (red, between "Back" and "Send compliance documents", ticket image 1). On Dev it links to `/quote/{id}/checkout`. It is **not** the "Generate Contract" item of a product row's ⋯ menu — that per-product action is used only as set-up (AP2551_007) | Requirements analysis REQ-001, REQ-002; `domain` |
| **The check-out page** | Any check-out page of the quote counts: `/quote/{id}/checkout` or one of its wizard steps (AP-2567, Q-011). Its card layout belongs to AP-2559 / AP-2560 / AP-2561 / AP-2562 / AP-2567 and the per-product page layout to AP-2544 / AP-2545 / AP-2546: **record it, do not judge it here** (Q-010) | Requirements analysis Q-010, Q-011 |
| **Generation safety (Q-012)** | Each successful submit in this file creates **real** contracts, some at outside providers: AP2551_006 up to five (warranty, Esthetic protection, Chubb GAP, Chubb creditor, AutoShield roadside), AP2551_007 two (warranty, AutoShield roadside), AP2551_008 (BLOCKED) two (warranty, Esthetic protection). These are the only full generate-all runs of the ticket — **never repeat a submit that succeeded**. Log every contract id, AutoShield App Number and invoice id. **Stop at once and mark every remaining roadside step BLOCKED** if any page, contract detail or PDF link shows that Dev called AutoShield's **production** system, or if AP-2543 Q-001 is answered "production" before or during the run | Requirements analysis Q-012; test plan §6, §8.1 |
| **Duplicate rule (Q-005)** | Whether a product that already has a contract is shown on the check-out page is *record-and-accept*. A **second** contract created for a product that already had one is an objective fault — a **FAIL**, logged with both ids | Requirements analysis Q-005 |
| **Record-and-accept rule** | A step marked *record-and-accept* (an `Accepted` question — Q-005, Q-007, Q-009) records what the build shows and passes. It fails **only** on an objective fault — an error page, an HTTP 5xx, a missing or duplicate contract, a value lost or different from the one entered — or where AP-2551's acceptance-criteria text states a different result. Set-up is judged on saved state (a contract number on a row), never on the wording of a flash message | Test plan §3.2; checklist 2.5 |
| **Viewport** | 1280 × 800 | registry `admin_viewport` |
| **Environment** | **Dev** (v2dev) — dealer portal address from the `env` source's "Dev Environment" section. Write "Environment: Dev" in the execution log header | `env`, registry `execution_env` |
| **Login** | The shared dealer account (dealer 1380) named in the `env` source's Dev section; the password is read there at run time and never written into the log | `env` |
| **Test data** | Every vehicle, client, quote, financing, product and contract is created by the case itself (see *Shared build values*). **Never used:** vehicle 915, vehicles 1370–1377, any VIN, quote, client or contract of another ticket (e.g. quotes 6276, 6533–6544, 6557–6566, 6593–6602, 6703–6711, 6856–6857, 6874–6876; roadside contracts 2697, 2698, 2782, 2793, 2794). Never pick a record by "newest" | `test-data`, `domain` |
| **Contract lists (dealer)** | Roadside `/road-side-protection-contracts` (Autoshield contract ID, VIN, Client, Phone, Price) · Esthetic protection `/permaplate-contracts` (VIN, Client name — no contract number) · GAP `/gap-insurance-contracts` · creditor `/creditor-insurance-contracts`. A contracted product row on `/quote/{id}/details` shows its contract number (roadside "Contract #N" → `/quote/{id}/auto-shield-contract/{N}`) and no "⋯" | `domain` (quote-creation.md, chubb-insurance.md) |
| **Language** | English — add `?_locale=en` to addresses. The technical-error page is French ("Erreur — Désolé, l'application éprouve des difficultés techniques") whatever the setting | `navigation`, `domain` |
| **Known defects on the path** | AP-2532 (warranty contract needs a financing company on a quote without financing), AP-2554 (roadside page financing controls), AP-2564 (empty warranty start date → HTTP 500), AP-2512 (Permaplate PDF HTTP 500 — never open a PDF in these cases), AP-2552 (engine size unit). A **set-up** step that hits one is **BLOCKED naming the bug**; the same fault at the step under test is a FAIL (Gate C links it instead of re-filing) | tracker; requirements analysis |
| **Leaves behind** | AP2551_006: one vehicle, client, quote and financing, and up to five contracts (warranty, Esthetic protection, Chubb GAP, Chubb creditor, AutoShield roadside) with any invoices. AP2551_007: one vehicle, client, quote and financing, one Esthetic protection contract made from its row (set-up) and up to two contracts from the submit (warranty, AutoShield roadside). AP2551_008 is BLOCKED and leaves nothing until Q-002 is answered. The `cleanup` source is missing — nothing is removed. Record every vehicle id, VIN, quote id, client email, contract id, App Number and invoice id in the execution log | `cleanup` (missing) |

**Shared build values — vehicle, client and quote (one per case).** Open
`/vehicle/new/edit/PASSENGER?_locale=en` ("Add a vehicle") and enter: VIN `2T1BURHE0NC551{NNN}`
(`{NNN}` = the case number, e.g. `…551006`), Brand `Toyota` (wait about 1.5 s for Model to
reload), Model `Corolla`, Year `2022`, Vehicle Price `20000`, Kilometers `15000`, Condition
"used", Fuel type "GASOLINE", Transmission "Automatic", Cylinders `4`, Engine size `1.8`,
Engine size unit "Litre", Designation "Particular" → **Save**. Expected: `/vehicle/{vehicleId}/details`
with "Vehicle saved"; record the vehicle id. If the VIN is refused as already used, add 100 to
`{NNN}` (e.g. `…551106`), record it and continue. Then click **Create quote** and enter: First
name `Checkout`, Last name `Owner2551-{NNN}`, Email `client.stage.2551{NNN}@yopmail.com`,
Address `300 Rue Test`, City `Montréal`, Province `Québec`, Postal code `H2X 1Y4`, Home phone
`514-555-0{NNN}` (dashed — AutoShield refuses an undashed phone), Work phone `514-555-1{NNN}`,
tick the consent box "I confirm that I have provided a copy of FORM-L25, …" (leave "Send a copy
of the privacy policy…" unticked) → **Save**. Expected: `/quote/{id}/details`; record the quote id.
Then open `/quote/{id}/vehicle?_locale=en`, keep the attached vehicle, set Delivered at = **the
run date** (recorded as `RUN_DATE`) and Price `20000` → **Save**.

**Shared build values — financing.** Open `/quote/{id}/financing?_locale=en` and enter: Date of
birth `1985-06-15` (never empty), Province "Québec", Type "Financing", Net amount financed
`25000`, Residual `0`, Payment frequency "Monthly", Term months `60`, Interest rate `6.99`,
Financing company "AutoCapital Canada" (if absent, the first company listed — record its name)
→ **Save**. Expected: back on `/quote/{id}/details` with the financing shown.

**Shared build values — products** (each added from `/quote/{id}/details` → "Summary of
products"; the row then shows an amount and a "⋯" menu, no contract number):
- **Extended warranty:** red "+" on the Extended warranty row → modal → program "Automation Test
  Program", term "20m/20000km" (if absent, the first program and term listed — record them),
  Sale price `1500` → **Save**.
- **Esthetic protection:** red "+" on the Esthetic protection row (or `/quote/{id}/permaplate?_locale=en`)
  → click the product label (e.g. "10 ans"), tick the first enabled option (record it) → **Save**.
- **Roadside Protection:** red "+" on the Roadside Protection row → modal → if the fields are
  collapsed click **Edit**; Make `Toyota`, Model `Corolla`, Year `2022` → **Continue** → tier
  "Protection Hasards PNEU + ROUE | Standard | 12 months" (if absent, the first tier — record it),
  Policy Sale price `250` → **Save**.
- **Gap Insurance** (needs the financing): red "+" on the Gap Insurance row (or
  `/quote/{id}/gap-insurance?_locale=en` as a page), wait for "Gap Insurance Quote": Rate table
  "TGGAP", Language "English", Tax exempt "No", Gap Term `60` → **Get Quote** (calls Chubb's quote
  service). The row shows a premium and no contract number.
- **Creditors insurance** (needs the financing): red "+" on the Creditors insurance row (or
  `/quote/{id}/insurance?_locale=en` as a page): Language "English", Tax exempt "No", Form
  "Monthly Premium PM30", Life "Decreasing" / term `60` / "Borrower" → **Get Quote** (calls
  Chubb's quote service). The row shows a monthly premium and no contract number.

**Shared fill values — check-out page** (the exact required list is not defined anywhere —
Q-007 — so fill every field the page marks as required with the value below, and record any
other required field and the value given to it): Roadside Stock number `STK2551{NNN}`, Roadside
In service date `2022-06-01` (the page asks for the vehicle's year), Home phone `514-555-0{NNN}`,
any Financing company select → "AutoCapital Canada" or else the first company listed, any
warranty start / delivery date → `RUN_DATE`, owner date of birth → `1985-06-15`, any VIN → the
case's VIN unchanged, every owner field → the client values above unchanged.

**Timing and evidence notes:** a roadside contract submit took about 20–30 s on Dev and a Chubb
submit about 8 s, so wait up to 90 s after a generate-all submit before judging, and **never
click the submit control twice** (a second click could create a second set of contracts). An
HTTP status is not visible in a screenshot: wherever a step judges one, save the request lines
(method, address, status only — never cookies, tokens or credentials) to
`{TC_ID}-step{N}-network.txt` next to the screenshots.

**Known blockers:**

| # | Missing fact | Affects | Status |
|---|---|---|---|
| 1 | Which button "The “Checkout” button will not be visible" means — the header "Generate Contract" of AC block 1, or a control labelled "Checkout" | AP2551_008 | Open — Q-002 (Blocking), posted on AP-2551 on 2026-11-19 (comment 19596) |

> AP2551_008 ships with **Status: BLOCKED**. What the quote page header shows after a
> generate-all submit is still **recorded** in AP2551_006 step 5, so the answer can be checked
> against it without spending another generate-all run.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2551_006 | One check-out submit on a quote with all five products creates every contract and returns to the quote page | Functional | High | PASS |
| AP2551_007 | A product contracted before check-out is not contracted again when the rest of the quote is generated in one submit | Edge-case | High | PASS |
| AP2551_008 | After every contract is generated in one submit, the "Checkout" button is no longer shown on the quote page | Functional | Medium | BLOCKED |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2551_006 — One check-out submit on a quote with all five products creates every contract and returns to the quote page

| Field | Value |
|---|---|
| **TC ID** | AP2551_006 |
| **Title** | One check-out submit on a quote with all five products creates every contract and returns to the quote page |
| **Requirement** | AP2551 — REQ-004, AC block 4: "WHEN the dealer fills all the required fields THEN all the contract will be generated and the dealer will be redirected to the quote’s details page."; Q-004 Answered (every product without a contract gets one; the five types from AP-2544); Q-009 Accepted (success message recorded) |
| **Route** | `/quote/{id}/details` → `/quote/{id}/checkout` → `/quote/{id}/details` |
| **Type** | Functional · Regression |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 — Environment: Dev (execution-log_AP-2551_2026-11-23.md) |
| **Result** | PASS — One Summary submit made 26df1-865, PNA-0000000050, AutoShield #2839, AVPG000094, AVP000201; back on details |

**Why this matters:** this is the purpose of the ticket — one submit instead of five product pages. A product left without a contract, or a dealer left on the check-out page, means the feature does not do what was asked.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `006` — VIN `2T1BURHE0NC551006`, client `client.stage.2551006@yopmail.com`, last name `Owner2551-006` |
| Products | Extended warranty, Esthetic protection, Roadside Protection, Gap Insurance, Creditors insurance (all five, no contract) |
| Fill values | *Shared fill values* with `{NNN}` = `006` (Stock number `STK2551006`, In service date `2022-06-01`, Home phone `514-555-0006`) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the vehicle, client, quote and financing with the *Shared build values* for `{NNN}` = `006` | The quote page opens with vehicle Toyota Corolla 2022 (VIN `2T1BURHE0NC551006`) and the financing shown; vehicle id and quote id are recorded |
| 2 | [Pre-Condition] Add all five products — **Extended warranty**, **Esthetic protection**, **Roadside Protection**, **Gap Insurance**, **Creditors insurance** — with the *Shared build values — products* | All five rows show an amount (or premium) and a "⋯" menu, and none shows a contract number; the header shows "Generate Contract" |
| 3 | Click the header **"Generate Contract"**; on the check-out page fill every required field with the *Fill values*, record the required fields met (Q-007), then click the page's submit control **once** and wait up to 90 s. Right after the click, **observe only** whether the control disables or shows a wait state and record it — never click it again | The browser is redirected to `/quote/{id}/details` of the same quote, with no error page and no HTTP 5xx. Record any message shown (Q-009 — record-and-accept) and the control's state after the click (record-only) |
| 4 | [Verification] On `/quote/{id}/details?_locale=en` check all five product rows and record each contract number | **Each of the five rows** shows a contract number and no "⋯" menu: Extended warranty (e.g. `APOP01-…`), Esthetic protection (`PNA-…` or a PDF link), Gap Insurance and Creditors insurance (Chubb contract numbers), Roadside Protection ("Contract #N"). A row without a contract is a **FAIL** (REQ-004) |
| 5 | [Verification] Open `/road-side-protection-contracts` and `/permaplate-contracts` and find the rows for VIN `2T1BURHE0NC551006`; open `/gap-insurance-contracts` and `/creditor-insurance-contracts` and find the rows by Borrower "Checkout Owner2551-006" and the contract number recorded in step 4 (the GAP list has no VIN column); open the roadside contract page `/quote/{id}/auto-shield-contract/{N}` and record its contract id, App Number and status. Back on `/quote/{id}/details`, **record** which buttons the header now shows (input for REQ-005 / Q-002 — recorded, not judged). Then open `/quote/{id}/checkout?_locale=en` by address and **record** whether a submit control is shown — observe only, **do not click it** | Each list has **exactly one** row for this quote's VIN / Borrower and contract number (more than one is a **FAIL**, logged with every id); the roadside contract page opens for this quote; record its contract id, App Number and status (record-only). Every contract id, App Number and invoice id is logged. The header buttons and the check-out page's state after generation are recorded (record-only). If anything shows AutoShield's production system, stop per *Generation safety* |

---

### AP2551_007 — A product contracted before check-out is not contracted again when the rest of the quote is generated in one submit

| Field | Value |
|---|---|
| **TC ID** | AP2551_007 |
| **Title** | A product contracted before check-out is not contracted again when the rest of the quote is generated in one submit |
| **Requirement** | AP2551 — REQ-004, AC block 4, with Q-005 (Judgement, **Accepted**: whether the contracted product is shown is recorded; a second contract is a FAIL); REQ-001, AC block 1 (a quote with at least one product left without a contract still offers "Generate Contract"; Q-001 Answered) |
| **Route** | `/quote/{id}/details` → `/quote/{id}/permaplate-create-contract` (set-up) → `/quote/{id}/checkout` → `/quote/{id}/details` |
| **Type** | Edge-case · Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 — Environment: Dev (execution-log_AP-2551_2026-11-23.md) |
| **Result** | PASS — Esthetic PNA-0000000051 kept, one row; submit added 26df1-866 and AutoShield #2840 (quote 7010) |

**Why this matters:** dealers will often contract one product first (for example the esthetic protection at delivery) and the rest later. A second contract for the same product would bill the client twice and leave a duplicate record.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `007` — VIN `2T1BURHE0NC551007`, client `client.stage.2551007@yopmail.com`, last name `Owner2551-007` |
| Products | Extended warranty, Esthetic protection, Roadside Protection; **Esthetic protection contracted first** from its own row (no outside provider) |
| Fill values | *Shared fill values* with `{NNN}` = `007` (Stock number `STK2551007`, In service date `2022-06-01`, Home phone `514-555-0007`) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the vehicle, client, quote and financing with the *Shared build values* for `{NNN}` = `007`, then add the **Extended warranty**, **Esthetic protection** and **Roadside Protection** products with the *Shared build values — products* | The quote page shows the three rows with an amount and a "⋯" menu and no contract number; vehicle id and quote id are recorded |
| 2 | [Pre-Condition] On the **Esthetic protection** row click "⋯" → **Generate Contract** (`/quote/{id}/permaplate-create-contract?_locale=en`), set Financing company "AutoCapital Canada" (or the first listed), keep every other pre-filled value → **Generate Contract** | Back on `/quote/{id}/details`; the Esthetic protection row shows its contract (a `PNA-…` number or a PDF link) and no "⋯"; the warranty and roadside rows still have no contract. Record the Esthetic protection contract number and any invoice id |
| 3 | [Verification] Check the page header, then click **"Generate Contract"** in it and, on the check-out page, record whether the Esthetic protection product is shown and in what state (Q-005 — record-and-accept) | Before the click the header shows "Generate Contract" (REQ-001 — two products still have no contract; **FAIL** if it is missing). The check-out page opens for this quote with content for the warranty and roadside products and a submit control |
| 4 | Fill every required field with the *Fill values* (if Esthetic protection fields are shown, leave them as they are) and click the page's submit control **once**; wait up to 90 s | The browser is redirected to `/quote/{id}/details` with no error page and no HTTP 5xx |
| 5 | [Verification] On `/quote/{id}/details` check the three rows; then open `/permaplate-contracts` and `/road-side-protection-contracts` and count the rows for VIN `2T1BURHE0NC551007` | Extended warranty and Roadside Protection now show a contract number (a missing one is a **FAIL** — REQ-004); Esthetic protection shows the **same** contract recorded in step 2. `/permaplate-contracts` has **exactly one** row for this VIN — a second one is a **FAIL** (Q-005), logged with both ids. `/road-side-protection-contracts` has exactly one row for this VIN. Every contract id, App Number and invoice id is logged |

---

### AP2551_008 — After every contract is generated in one submit, the "Checkout" button is no longer shown on the quote page

| Field | Value |
|---|---|
| **TC ID** | AP2551_008 |
| **Title** | After every contract is generated in one submit, the "Checkout" button is no longer shown on the quote page |
| **Requirement** | AP2551 — REQ-005, AC block 4, second sentence: "The “Checkout” button will not be visible" — **Q-002 (Blocking, Open)**: reading (a) the header "Generate Contract" of AC block 1; reading (b) a control labelled "Checkout" |
| **Route** | `/quote/{id}/details` → `/quote/{id}/checkout` → `/quote/{id}/details` |
| **Type** | Functional · UI |
| **Priority** | Medium |
| **Status** | BLOCKED |
| **Blocked by** | Q-002 (Blocking — unanswered): which button "The “Checkout” button" means. Posted on AP-2551 on 2026-11-19 (comment 19596) |
| **Executed on** | 2026-11-23 — Environment: Dev — not executed |
| **Result** | BLOCKED — Q-002 unanswered (comment 19596, no reply on 2026-11-23) |

**Why this matters:** once nothing is left to contract, a button that still offers check-out misleads the dealer into starting it again. The steps are written so the case runs as soon as the author answers Q-002; until then it is not executed, and AP2551_006 step 5 records what the header shows after generation.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `008` — VIN `2T1BURHE0NC551008`, client `client.stage.2551008@yopmail.com`, last name `Owner2551-008` |
| Products | Extended warranty and Esthetic protection (no outside provider) |
| Fill values | *Shared fill values* with `{NNN}` = `008` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380, `env` Dev section) and build the vehicle, client, quote and financing with the *Shared build values* for `{NNN}` = `008`, then add the **Extended warranty** and **Esthetic protection** products with the *Shared build values — products* | The quote page shows both rows with an amount and a "⋯" menu and no contract number, and the header shows "Generate Contract"; vehicle id and quote id are recorded |
| 2 | Click the header **"Generate Contract"**; on the check-out page fill every required field with the *Fill values* and click the page's submit control **once**; wait up to 90 s | The browser is redirected to `/quote/{id}/details`; both rows show a contract number. Record both contract numbers and any invoice id |
| 3 | [Verification] Reload `/quote/{id}/details?_locale=en` and check the page header for the button Q-002's answer names | Not known — Q-002. Under reading (a) the header no longer shows "Generate Contract"; under reading (b) no control labelled "Checkout" is shown. Record the header's buttons either way |

---

## Coverage Matrix

_Which test cases check which requirement. A requirement with no test case beside it is
one we currently have no way of proving works._

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| REQ-001 — header "Generate Contract" when a product has no contract (AC 1) | AP2551_001 (file 1) | — | AP2551_002 (file 1), AP2551_007 | AP2551_001 |
| REQ-002 — button opens the check-out page (AC 2) | AP2551_003 (file 1) | — | — | AP2551_003 |
| REQ-003 — error messages for empty required fields, no contract (AC 3, Q-008) | — | AP2551_004, AP2551_005 (file 1) | AP2551_005 | — |
| REQ-004 — one submit generates every contract, redirect to details (AC 4) | AP2551_006 | — | AP2551_007 (Q-005) | AP2551_006 |
| REQ-005 — "Checkout" button not visible afterwards (AC 4) | AP2551_008 (BLOCKED — Q-002) | — | — | — |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2551_006 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_006-step4-FiveContractsOnRows_Nov23_pass.png` |
| AP2551_007 | ✅ PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP2551_007-step5-RowsWarrantyRoadsideSameEsthetic_Nov23_pass.png` |
| AP2551_008 | 🚫 BLOCKED — Q-002 (no reply on 2026-11-23) | — |

---

## Revisions

| Date | TC ID | Change | Reason |
|---|---|---|---|
| 2026-11-19T05:41:44Z | AP2551_006 | Step 4: warranty contract example `26df1-NNN` → `APOP01-…` (Dev format) | Gate B REWORK round 1 — by reviewer — R2 F-5 |
| 2026-11-19T05:41:44Z | AP2551_006 | Step 5: GAP and creditor rows matched by Borrower "Checkout Owner2551-006" and contract number (the GAP list has no VIN column); expected result → "the roadside contract page opens for this quote; record its contract id, App Number and status (record-only)" | R2 F-5, F-3 — AP-2551 states nothing about contract contents |
| 2026-11-19T05:41:44Z | AP2551_006 | Folded Pass 2 proposals 1 and 2 as observe-only steps that need no extra submit: step 3 records whether the submit control disables or shows a wait state after the one click; step 5 opens `/quote/{id}/checkout` by address after generation and records whether a submit control is shown, without clicking it | R2 (rule B3 — not promoted as cases; folded as allowed by the reviewer) |
