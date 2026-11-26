# Test Cases — AP2553 (File 1 of 1)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2553 — Bug re-test: the roadside contract page shows "Product Summary" and "Owner identification" and has no "Financing information" section
**Source:** requirements/AP-2553-the-roadside-contract-page-shows-product.md (bug re-test flow — the steps to reproduce, the **Expected** line and the dated scope clarification of 2026-11-19 are the requirement; analyze, plan and review-cases are skipped)
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2553_001 to AP2553_003 (3 test cases)
**Coverage:** Functional (re-test of the reported steps on a roadside-only quote), Regression (the AP2505_001 / AP2505_003 quote shape, with a GAP insurance quote), Edge-case (roadside-only quote with no financing)

**What the bug's Expected line asked for (verbatim):** _"AP-2505 AC 2: left column "Owner information" and "Financing
information"; right column "Vehicle identification" and "Program Summary" with the Generate Contract button."_

**How these cases judge each of the bug's points** — from the capture's scope clarification of 2026-11-19 (batch
decision: the redesigned check-out Stories supersede AP-2505 AC 2 where they redesign the page):

| Point in the bug | Judged how | Why |
|---|---|---|
| "Product Summary" shown instead of "Program Summary" | **Asserted: “Program Summary” — the bug's Expected line; the Product/Program naming conflict is AP-2550 Q-013 (Open), judged on AP-2544 / AP-2550, not here** (corrected 2026-11-19 by Gate C rule C1, R3 round 1) | C1 quote (requirement capture, the bug's own description, verbatim): _"**Expected:** AP-2505 AC 2: left column "Owner information" and "Financing information"; right column "Vehicle identification" and "Program Summary" with the **Generate Contract** button."_ — quoting AP-2505 line 41: _"then it shows the “Owner information”, “Financing information” in the left column, and “Vehicle identification”, “Program Summary” with a “Generate Contract” button in a right column."_ (qa-artifacts/7-reviews/AP-2553_review.md, R3 round 1) |
| "Owner identification" shown instead of "Owner information" | **Asserted: "Owner information" is expected** | The bug's own Expected line ("left column "Owner information" and "Financing information""); AP-2505 AC 2 ("it shows the “Owner information”, “Financing information” in the left column"); AP-2545 ("THEN the “Owner information” card show the same input from /quote/{quoteId}/client"); AP-2544 still names the card: "THEN the “Vehicle information” card is shown above the “Owner information”". No ticket names the owner card "Owner identification". Other products' contract pages on Dev (Permaplate, extended warranty) showing "Owner identification" carry the same unfixed defect (AP-2555, Backlog) and are **not** an oracle for this page |
| No "Financing information" section — roadside-only quote (no GAP, no Creditor insurance) | **Record-only** (AP2553_001 step 5, AP2553_003 step 5) | The two newer Stories disagree for this quote: AP-2546 "The roadside protection, use the current financing form and prefill the fields" vs AP-2559 "Given the dealer is checking-out a quote without a GAP/Creditor insurance … Then the “Financing information” card is not visible". Neither answer can be asserted without guessing |
| No "Financing information" section — quote **with** a GAP insurance quote and a financing (the shape of quote 6593, where the bug was seen) | **Asserted: the "Financing information" section is present** (AP2553_002) | AP-2505 AC 2 (the bug's Expected) and AP-2546 ("THEN the “Financing information” show a resume of the financing contract …") both show it; AP-2559 hides it only "without a GAP/Creditor insurance", which does not hold here. No source hides it on this quote |
| Which column each section sits in | **Not judged — recorded only** | AP-2505 Q-001 (the vehicle section's column) is still open, and AP-2544 stacks the vehicle card "above" the owner card rather than the two-column split of AP-2505 AC 2 |
| Name of the vehicle section ("Vehicle identification" vs AP-2544's "Vehicle information") | **Not judged — recorded only** | Not one of the bug's points (the bug's title names only the Product Summary, Owner and Financing sections); the two sources name it differently |
| Financing values and lender (Purchase type, Financed amount, Interest rate, Financing company) | **Never judged here — recorded only** | They belong to AP-2554 (High, In Progress). Ken Nguyen, 2026-11-17: "for now, it is acceptable to let the dealer enter the information twice and different." |

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Once this section is
complete the executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` §1 |
| **Entry route** | Inventory add form `/vehicle/new/edit/PASSENGER?_locale=en` → `/vehicle/{vehicleId}/details` → **Create quote** → `/quote/{id}/details`. The page under test is reached from the quote page's right-hand card "Summary of products" → **Roadside Protection** row → **⋯** → **Generate Contract**, which on Dev (2026-11-07) opened `/quote/{id}/road-side-protection-create-contract` in the same tab. Never start from the bare `/quote` entry (a quote with no vehicle answers HTTP 500) | `navigation` → `domain` quote-creation.md (Dev sections 2026-11-02, 2026-11-07) |
| **Viewport** | 1280 × 800 | `navigation` §1 |
| **Environment** | **Dev** — `https://v2dev.garantieavantageplus.ca/` (registry `execution_env: Dev`) | `env` → "Dev Environment" section |
| **Login** | The shared dealer account of the `env` "Dev Environment" section (dealership 1380, "Test QA staging"). Read the login and password there at run time, type them only into the login form, and never write them into the log or this file | `env` |
| **Test data** | All dynamic — every vehicle, client, quote, financing, GAP quote and roadside product is created in the cases' `[Pre-Condition]` steps with the shared build values below. Static lists: the roadside tier "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$" and the financing company "AutoCapital Canada" (both seen on Dev 2026-11-03 / 11-07) | `test-data`, `domain` |
| **Not to be used** | Quotes **6593–6599** and vehicles **1148–1154** (AP-2505 run — never reuse or modify); VIN **`2T1BURHE0NC518003`** (created by AP-2518 in this batch); vehicle **915** and quote **6597** (roadside contract 2782); vehicles 1106–1118 / quotes 6514–6526 (AP-2498); quotes 6479–6483 (AP-2494). Never pick a record by "newest" | `test-data`; `domain`; batch hand-off 2026-11-19 |
| **Known bugs** | **AP-2518** (status QC, fix deployed 2026-11-17; re-tested **before** AP-2553 in Wave 2 of this batch, decision D-2) — the roadside contract page answered HTTP 500 / a dialog stuck on "Loading..." before 2026-11-07. An HTTP 500 or the French "Erreur — Désolé, l'application éprouve des difficultés techniques" page when opening the contract page (step 3) is **BLOCKED — AP-2518 only when AP-2518's own re-test in this batch reproduced the 500** (AP-2518 FAIL / reopened — check its run summary before running these cases). Otherwise (AP-2518 passed its re-test, or its re-test did not reproduce the 500) the same result is a **FAIL of this case at step 3**: an HTTP 5xx on the page under test is an objective fault, it contradicts this bug's own Actual line ("The page opens fine (HTTP 200, same tab)"), and this bug's fix changed this same page, so it may be a regression of the fix. **AP-2508** — name it only when the failure matches AP-2508's recorded symptom (a Road side protection page with missing fields and no Generate Contract button) → **BLOCKED — AP-2508**; a product-save failure with any other symptom is BLOCKED "roadside product cannot be saved: <message>" with no bug named. **AP-2554** (High, In Progress) — financing values and lender on the roadside page; never a FAIL of this bug | tracker; `domain`; capture |
| **Language** | English for every judgement — add `?_locale=en` to the first dealer address; it switches the session. Note the language found at the start and switch back when the run ends. The technical-error page is French whatever the setting | `navigation`, `domain` |
| **Leaves behind** | Three inventory vehicles (VINs `2T1BURHE0NC553001`, `…553002`, `…553003`, or `+100` when refused), three clients (`client.stage.2553{NNN}.{HHMMSS}@yopmail.com`, last names `Owner2553-001/002/003`) and three quotes, each with a roadside product (CA$250.00, no contract); a financing on the 001 and 002 quotes; a GAP insurance quote (no GAP contract) on the 002 quote. No case submits the contract page, so no roadside contract and no invoice are created. The `cleanup` source is missing — nothing is removed. Record every vehicle id, VIN, quote id and client email in the execution log | `cleanup` (missing) |

**Shared build values — vehicle (one per case).** Open `/vehicle/new/edit/PASSENGER?_locale=en` ("Add a vehicle") and
enter: VIN `2T1BURHE0NC553{NNN}` (`{NNN}` = the case number, e.g. `…553001`), Brand `Toyota` (wait for Model to reload),
Model `Corolla`, Year `2022`, Vehicle Price `20000`, Kilometers `15000`, Condition "used", Fuel type "GASOLINE",
Transmission "Automatic", Cylinders `4`, Engine size `1.8`, Engine size unit "Litre", Designation "Particular" →
**Save**. Expected: `/vehicle/{vehicleId}/details` with "Vehicle saved"; record the vehicle id. If the VIN is refused as
already used, add 100 to `{NNN}` (e.g. `…553101`), record it and continue. Never use `2T1BURHE0NC518003`.

**Shared build values — client and quote.** On `/vehicle/{vehicleId}/details` click **Create quote** and enter: First
name `Roadside`, Last name as given in the case, Email `client.stage.2553{NNN}.{HHMMSS}@yopmail.com` (`{HHMMSS}` = UTC
time of the build), Address `300 Rue Test`, City `Montréal`, Province "Québec", Postal code `H2X 1Y4`, Home phone
`5145550501`, Work phone `5145550502`, "I agree to the policy" ticked → **Save**. Expected: `/quote/{id}/details`; record
the quote id. Then open `/quote/{id}/vehicle`, keep the attached vehicle, set Delivered at = **the run date** (UTC) and
Price `20000` → **Save** (no "This value should not be blank." message).

**Shared build values — financing.** Open `/quote/{id}/financing` and enter: Date of birth `1985-06-15`, Province
"Québec", Type "Financing", Net amount financed `25000`, Residual `0`, Payment frequency "Monthly", Term months `60`,
Interest rate `6.99`, Financing company "AutoCapital Canada" → **Save**. Expected: back on `/quote/{id}/details` with
"Financing saved".

**Shared build values — GAP insurance quote (AP2553_002 only).** On the quote page click the "+" on the **Gap Insurance**
row (or open `/quote/{id}/gap-insurance`), wait for "Gap Insurance Quote", and enter: Rate table "TGGAP", Language
"English", Tax exempt "No", Gap Term `60` → **Get Quote**. Expected: "GAP insurance quote saved successfully"; the Gap
Insurance row shows a premium and no contract number. Do not generate a GAP contract.

**Shared build values — roadside product.** On `/quote/{id}/details?_locale=en` click the red **+** of the **Roadside
Protection** row. In the dialog choose Make "Toyota", Model "Corolla", Year `2022` (VIN pre-filled from the vehicle) →
**Continue**; choose the tier "Protection Hasards PNEU + ROUE | Standard | 12 months | 200$" and type Policy Sale price
`250` → **Save**. Expected: flash "The Roadside protection coverage has been saved successfully"; the Roadside
Protection row shows "CA$250.00", a **⋯** menu and no "Contract #".

**Evidence notes for the executor:** for the page-opening step, save the request line (method, address, status only — no
cookies or tokens) to a .txt next to the screenshots; an HTTP status is not visible in a screenshot. Every
`[Verification]` step needs a screenshot of the whole contract page at 1280 × 800 (scroll or full-page capture so every
heading is in the evidence). Do not submit the contract page in any case.

**Known blockers:** None at design time. The two conflicting Stories (AP-2546 vs AP-2559) are not a blocker: the
dependent check is record-only, so no case waits for an answer.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2553_001 | The roadside contract page for a financed roadside-only quote shows "Owner information" and "Program Summary" with its button | Functional | High | PASS |
| AP2553_002 | On a quote with a financing and a GAP insurance quote, the roadside contract page shows a "Financing information" section | Regression | High | PASS |
| AP2553_003 | On a roadside-only quote with no financing, the roadside contract page shows "Owner information" and "Program Summary" | Edge-case | Medium | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2553_001 — The roadside contract page for a financed roadside-only quote shows "Owner information" and "Program Summary" with its button

| Field | Value |
|---|---|
| **TC ID** | AP2553_001 |
| **Title** | The roadside contract page for a financed roadside-only quote shows "Owner information" and "Program Summary" with its button |
| **Requirement** | AP2553 — steps to reproduce 1–6 and the **Expected** line, as narrowed by the capture's scope clarification of 2026-11-19: "Owner information" (the bug's Expected line, AP-2505 AC 2, AP-2545 "THEN the “Owner information” card show the same input from /quote/{quoteId}/client", AP-2544 — still expected; other products' pages showing "Owner identification" are AP-2555, Backlog, and not an oracle here) and "Program Summary" (the bug's Expected line, AP-2505 AC 2 — Gate C rule C1, 2026-11-19; the Product/Program naming conflict is AP-2550 Q-013, judged on AP-2544 / AP-2550). "Financing information" on this quote is record-only (AP-2546 vs AP-2559) |
| **Route** | `/quote/{id}/details` → Roadside Protection row → ⋯ → Generate Contract → `/quote/{id}/road-side-protection-create-contract` |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-19, Dev (s4c re-run of step 4 after correction) |
| **Result** | PASS at step 4 (re-run) — "Owner information" present, no "Owner identification"; right-column H3 "Program Summary" with the "Generate Contract" button under it (quote 6874); steps 1–3 and 5 from the first run, unchanged |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 4 (c): "Product Summary" present with a "Generate Contract" button → the right-column summary section headed "Program Summary" is present with a "Generate Contract" button; title and Requirement field renamed to match | First run FAIL at step 4 (c) (heading "Program Summary") is not a bug — the bug's own Expected line names "Program Summary" (AP-2505 AC 2) | qa-reviewer, Gate C rule C1, R3 round 1, 2026-11-19 (qa-artifacts/7-reviews/AP-2553_review.md) |

**Why this matters:** This repeats the bug's own steps on a new quote: a roadside product on a quote with a financing
and no GAP or Creditor insurance. The dealer sees the owner card under a wrong name today ("Owner identification"); the
fix must show "Owner information". "Program Summary" is the product section's name in the bug's Expected line, so it must be
there with the Generate Contract button. Whether the financing section should show on this quote is disputed between
two Stories, so step 5 only records it.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `001` — VIN `2T1BURHE0NC553001`, email `client.stage.2553001.{HHMMSS}@yopmail.com` |
| Client last name | `Owner2553-001` |
| Quote products | Financing (shared values: AutoCapital Canada, 25000, 60 months, 6.99) and roadside product (shared values, Policy Sale price 250). **No GAP quote, no Creditor insurance** |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev (account from the `env` Dev section) and open `/vehicle/new/edit/PASSENGER?_locale=en`. Build the vehicle (`{NNN}` = `001`), then the client and quote (last name `Owner2553-001`) and the vehicle step (Delivered at = run date, Price `20000`) with the shared build values | "Vehicle saved"; `/quote/{id}/details` shows the client "Roadside Owner2553-001". Record the vehicle id, VIN, quote id and email |
| 2 | [Pre-Condition] Add the financing, then the roadside product, each with the shared build values; return to `/quote/{id}/details?_locale=en`. Do **not** add a GAP or Creditor insurance quote | "Financing saved"; the Gap Insurance and Creditors insurance rows show no product; the Roadside Protection row shows "CA$250.00" with a ⋯ menu and no "Contract #". A product that cannot be saved → BLOCKED — AP-2508 only when it matches AP-2508's symptom (a Road side protection page with missing fields and no Generate Contract button); otherwise BLOCKED "roadside product cannot be saved: <message>" |
| 3 | [Pre-Condition] On the Roadside Protection row open the **⋯** menu and click **Generate Contract**. If the menu no longer offers it, type `/quote/{id}/road-side-protection-create-contract?_locale=en` in the address bar and press Enter instead, and record which way was used | A contract page for the roadside product opens with no error page, no HTTP 5xx and no dialog left on "Loading...". Record the address reached (a redesigned address such as `/quote/{id}/checkout` is recorded, not judged), the page heading, and the page request line. HTTP 500 or the French technical-error page → **BLOCKED — AP-2518 only if AP-2518's re-test in this batch reproduced the 500**; otherwise **FAIL at this step** (HTTP 5xx on the page under test — the bug's Actual says "The page opens fine (HTTP 200, same tab)"; possible regression of this fix). See the Known bugs row |
| 4 | [Verification] Read every section heading on the page (the whole page, scrolled) | **Pass when all hold:** (a) a section headed **"Owner information"** is present; (b) **no** heading reads "Owner identification"; (c) the right-column summary section headed **“Program Summary”** is present with a **“Generate Contract”** button (the bug's Expected line, AP-2505 AC 2). A missing "Owner information" heading, or "Owner identification" still shown, fails the step. Screenshot the page |
| 5 | [Verification] Record the rest of the page, without judging it | Record: the owner fields under "Owner information" (First name, Last name, Address, City, Province, Postal code, Email, Home phone) and whether they hold this client's values (AP-2505 AC 3 — not judged here); the colour of the "Generate Contract" button (no ticket states one — not judged); whether a **"Financing information"** section (heading or card) is shown and, if so, what it holds (a resume line, a collapsed card, a read-only form) — **record-only: AP-2546 ("use the current financing form and prefill the fields") and AP-2559 ("without a GAP/Creditor insurance … the “Financing information” card is not visible") disagree for this quote**; the name of the vehicle section ("Vehicle identification", "Vehicle information" or other) and the order and column of every section (AP-2505 Q-001 open — not judged); where the financing values (Purchase type, Financed amount, Interest rate, Financing company) appear and their values (AP-2554 — never a fault of this bug). This step fails only on an objective fault: an error page or an HTTP 5xx. Leave without submitting |

---

### AP2553_002 — On a quote with a financing and a GAP insurance quote, the roadside contract page shows a "Financing information" section

| Field | Value |
|---|---|
| **TC ID** | AP2553_002 |
| **Title** | On a quote with a financing and a GAP insurance quote, the roadside contract page shows a "Financing information" section |
| **Requirement** | AP2553 — **Expected** line ("left column "Owner information" and "Financing information""), on the quote shape where the bug was seen (quote 6593: financing + GAP quote + roadside product, AP2505_001 / AP2505_003). Backed by AP-2546 "THEN the “Financing information” show a resume of the financing contract and the detailed content is collapsed."; AP-2559 hides the card only "without a GAP/Creditor insurance", which does not hold here. Owner and Program Summary points as in AP2553_001 |
| **Route** | `/quote/{id}/details` → Roadside Protection row → ⋯ → Generate Contract → `/quote/{id}/road-side-protection-create-contract` |
| **Type** | Regression |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-19, Dev (s4c re-run of step 4 after correction) |
| **Result** | PASS at step 4 (re-run) — "Financing information", "Owner information" present, no "Owner identification"; right-column H3 "Program Summary" with the "Generate Contract" button (quote 6875); steps 1–3 and 5 from the first run, unchanged |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 4 (c): "Product Summary" present with a "Generate Contract" button → the right-column summary section headed "Program Summary" is present with a "Generate Contract" button; Requirement field and the step 5 section name renamed to match | First run FAIL at step 4 (c) (heading "Program Summary") is not a bug — the bug's own Expected line names "Program Summary" (AP-2505 AC 2) | qa-reviewer, Gate C rule C1, R3 round 1, 2026-11-19 (qa-artifacts/7-reviews/AP-2553_review.md) |

**Why this matters:** The bug was found on quote 6593, which had a financing and a GAP insurance quote, and its page had
no financing section at all. On this quote shape every source agrees the section should be there, so the fix can be
judged on it without guessing. Only the section's presence is judged: what it holds and its values belong to AP-2546 and
AP-2554, and its column is open (AP-2505 Q-001).

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `002` — VIN `2T1BURHE0NC553002`, email `client.stage.2553002.{HHMMSS}@yopmail.com` |
| Client last name | `Owner2553-002` |
| Quote products | Financing (shared values), **GAP insurance quote** (TGGAP, English, Tax exempt No, Gap Term 60 — no GAP contract), roadside product (shared values, Policy Sale price 250) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev (account from the `env` Dev section) and open `/vehicle/new/edit/PASSENGER?_locale=en`. Build the vehicle (`{NNN}` = `002`), then the client and quote (last name `Owner2553-002`) and the vehicle step (Delivered at = run date, Price `20000`) with the shared build values | "Vehicle saved"; `/quote/{id}/details` shows the client "Roadside Owner2553-002". Record the vehicle id, VIN, quote id and email |
| 2 | [Pre-Condition] Add the financing, then the GAP insurance quote, then the roadside product, each with the shared build values; return to `/quote/{id}/details?_locale=en` | "Financing saved"; "GAP insurance quote saved successfully" and the Gap Insurance row shows a premium with no contract number; the Roadside Protection row shows "CA$250.00" with a ⋯ menu and no "Contract #". A product that cannot be saved → BLOCKED — AP-2508 only when it matches AP-2508's symptom (a Road side protection page with missing fields and no Generate Contract button); otherwise BLOCKED "roadside product cannot be saved: <message>" |
| 3 | [Pre-Condition] On the Roadside Protection row open the **⋯** menu and click **Generate Contract** (if it is not offered, type `/quote/{id}/road-side-protection-create-contract?_locale=en` and press Enter; record which way was used) | A contract page for the roadside product opens with no error page, no HTTP 5xx and no dialog left on "Loading...". Record the address, the page heading and the page request line. HTTP 500 or the French technical-error page → **BLOCKED — AP-2518 only if AP-2518's re-test in this batch reproduced the 500**; otherwise **FAIL at this step** (HTTP 5xx on the page under test — the bug's Actual says "The page opens fine (HTTP 200, same tab)"; possible regression of this fix). See the Known bugs row |
| 4 | [Verification] Read every section heading on the page (the whole page, scrolled) | **Pass when all hold:** (a) a section headed **"Financing information"** is present (a heading or a card title, collapsed or not); (b) a section headed **"Owner information"** is present and no heading reads "Owner identification"; (c) the right-column summary section headed **“Program Summary”** is present with a **“Generate Contract”** button (the bug's Expected line, AP-2505 AC 2). A missing "Financing information" section fails the step. The column or order of any section is **not** judged. Screenshot the page |
| 5 | [Verification] Record, without judging, what the "Financing information" section holds and where the financing values sit | Record: the owner fields under "Owner information" and whether they hold this client's values (AP-2505 AC 3 — not judged here); the colour of the "Generate Contract" button (not judged); the "Financing information" section's form (resume line such as "AutoCapital Canada · CA$25,000.00 · 60 months · 6.9900% · …", collapsed card, read-only form, editable form), which of its fields are editable, whether the Program Summary still also lists Purchase type / Financed amount / Interest rate / Financing company, and every financing value shown against the quote's financing (AutoCapital Canada, 25000, 60 months, 6.99%). A value or lender that differs is recorded for **AP-2554**, never failed here (Ken Nguyen, 2026-11-17). Record the vehicle section's name and every section's column (AP-2505 Q-001 open). This step fails only on an error page or an HTTP 5xx. Leave without submitting |

---

### AP2553_003 — On a roadside-only quote with no financing, the roadside contract page shows "Owner information" and "Program Summary"

| Field | Value |
|---|---|
| **TC ID** | AP2553_003 |
| **Title** | On a roadside-only quote with no financing, the roadside contract page shows "Owner information" and "Program Summary" |
| **Requirement** | AP2553 — the two renamed sections ("Owner information" — the bug's Expected line, AP-2505 AC 2, AP-2545, AP-2544; "Program Summary" — the bug's Expected line, AP-2505 AC 2, Gate C rule C1 2026-11-19) on a second quote shape: a roadside product with no financing, no GAP and no Creditor insurance (the shape of AP-2505 quote 6596). "Financing information" here is record-only (AP-2546 vs AP-2559) |
| **Route** | `/quote/{id}/details` → Roadside Protection row → ⋯ → Generate Contract → `/quote/{id}/road-side-protection-create-contract` |
| **Type** | Edge-case |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-19, Dev (s4c re-run of step 4 after correction) |
| **Result** | PASS at step 4 (re-run) — "Owner information" present, no "Owner identification"; right-column H3 "Program Summary" with the "Generate Contract" button (quote 6876); steps 1–3 and 5 from the first run, unchanged |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 4 (b): "Product Summary" present with a "Generate Contract" button → the right-column summary section headed "Program Summary" is present with a "Generate Contract" button; title and Requirement field renamed to match | First run FAIL at step 4 (b) (heading "Program Summary") is not a bug — the bug's own Expected line names "Program Summary" (AP-2505 AC 2) | qa-reviewer, Gate C rule C1, R3 round 1, 2026-11-19 (qa-artifacts/7-reviews/AP-2553_review.md) |

**Why this matters:** A dealer can sell roadside protection on a cash deal with no financing (Dev allowed it on
2026-11-03 and 2026-11-07). The fix to the section names must hold on that page too, and the page must still open now
that its financing part has been redesigned. Whether a financing section or form should appear without any financing is
disputed between AP-2546 and AP-2559, so it is only recorded.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `003` — VIN `2T1BURHE0NC553003`, email `client.stage.2553003.{HHMMSS}@yopmail.com` |
| Client last name | `Owner2553-003` |
| Quote products | Roadside product only (shared values, Policy Sale price 250). **No financing, no GAP quote, no Creditor insurance** |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev (account from the `env` Dev section) and open `/vehicle/new/edit/PASSENGER?_locale=en`. Build the vehicle (`{NNN}` = `003`), then the client and quote (last name `Owner2553-003`) and the vehicle step (Delivered at = run date, Price `20000`) with the shared build values | "Vehicle saved"; `/quote/{id}/details` shows the client "Roadside Owner2553-003". Record the vehicle id, VIN, quote id and email |
| 2 | [Pre-Condition] Add **only** the roadside product with the shared build values — no financing, no GAP, no Creditor insurance; return to `/quote/{id}/details?_locale=en` | The quote shows no financing; the Roadside Protection row shows "CA$250.00" with a ⋯ menu and no "Contract #". A product that cannot be saved → BLOCKED — AP-2508 only when it matches AP-2508's symptom (a Road side protection page with missing fields and no Generate Contract button); otherwise BLOCKED "roadside product cannot be saved: <message>" |
| 3 | [Pre-Condition] On the Roadside Protection row open the **⋯** menu and click **Generate Contract** (if it is not offered, type `/quote/{id}/road-side-protection-create-contract?_locale=en` and press Enter; record which way was used). Record any message that refuses the quote | A contract page for the roadside product opens with no error page, no HTTP 5xx and no dialog left on "Loading...". Record the address, the page heading and the page request line. HTTP 500 or the French technical-error page → **BLOCKED — AP-2518 only if AP-2518's re-test in this batch reproduced the 500**; otherwise **FAIL at this step** (HTTP 5xx on the page under test — the bug's Actual says "The page opens fine (HTTP 200, same tab)"; possible regression of this fix). See the Known bugs row. A readable message refusing the quote because it has no financing is recorded (screenshot, message text) and the case ends **BLOCKED — the contract page refuses a quote without financing (message recorded); headings not verifiable on this quote shape** (steps 4–5 Not Run) — never PASS, and not a fault of this bug |
| 4 | [Verification] Read every section heading on the page (the whole page, scrolled) | **Pass when all hold:** (a) a section headed **"Owner information"** is present and no heading reads "Owner identification"; (b) the right-column summary section headed **“Program Summary”** is present with a **“Generate Contract”** button (the bug's Expected line, AP-2505 AC 2). Screenshot the page |
| 5 | [Verification] Record the rest of the page, without judging it | Record: the owner fields under "Owner information" and whether they hold this client's values (AP-2505 AC 3 — not judged here); the colour of the "Generate Contract" button (not judged); whether a **"Financing information"** section or a financing form is shown and what it holds — **record-only: AP-2559 hides the card "without a GAP/Creditor insurance", AP-2546 says the roadside page uses "the current financing form" pre-filled; they disagree**; the financing controls shown anywhere on the page and their values (AP-2554 — not judged); the vehicle section's name and every section's order and column (AP-2505 Q-001 open). This step fails only on an error page or an HTTP 5xx. Leave without submitting |

---

## Coverage Matrix

_Which test cases check which point of the bug. A point with no test case beside it is one we currently have no way of
proving fixed._

| Requirement / point | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| "Owner information" shown, not "Owner identification" (AP-2544) | AP2553_001 | — | AP2553_003 | AP2553_002 |
| "Program Summary" with the Generate Contract button (the bug's Expected line, AP-2505 AC 2 — Gate C rule C1; the Product/Program naming is AP-2550 Q-013, judged on AP-2544 / AP-2550) | AP2553_001 | — | AP2553_003 | AP2553_002 |
| "Financing information" on a quote with financing + GAP (AP-2505 AC 2, AP-2546) | — | — | — | AP2553_002 |
| "Financing information" on a roadside-only quote — record-only (AP-2546 vs AP-2559 conflict) | AP2553_001 (record) | — | AP2553_003 (record) | — |
| Section columns / vehicle section name — record-only (AP-2505 Q-001) | AP2553_001 (record) | — | AP2553_003 (record) | AP2553_002 (record) |
| Financing values and lender — record-only (AP-2554) | AP2553_001 (record) | — | — | AP2553_002 (record) |

No negative case: the bug concerns section names and presence on a page the dealer opens; there is no invalid input to
reject. Submitting the page is AP-2518's ground (contract creation) and is not repeated here.

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2553_001 | ✅ PASS (s4c re-run; first run ❌ FAIL on the old "Product Summary" condition) | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2553/AP2553_001-step4-ProgramSummaryRerun_Nov19_pass.png` (first run: `AP2553_001-step4-ProgramSummaryNotProductSummary_Nov19_fail.png`) |
| AP2553_002 | ✅ PASS (s4c re-run; first run ❌ FAIL on the old "Product Summary" condition) | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2553/AP2553_002-step4-ProgramSummaryRerun_Nov19_pass.png` (first run: `AP2553_002-step4-FinancingShownProgramSummary_Nov19_fail.png`) |
| AP2553_003 | ✅ PASS (s4c re-run; first run ❌ FAIL on the old "Product Summary" condition) | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2553/AP2553_003-step4-ProgramSummaryRerun_Nov19_pass.png` (first run: `AP2553_003-step4-ProgramSummaryNotProductSummary_Nov19_fail.png`) |

---

## Revisions

| Date (UTC) | By | Change |
|---|---|---|
| 2026-11-19T04:10:48Z | QA Agent — stlc-worker (R2 round 1 rework, qa-artifacts/7-reviews/AP-2553_review.md) | F-1: AP-2518 rule made conditional in the Known bugs row and step 3 of 001/002/003 — BLOCKED — AP-2518 only when AP-2518's re-test in this batch reproduced the 500, otherwise FAIL at step 3. F-2: "pre-filled with this client's values" and "red" removed from the step 4 pass conditions of 001/002/003 and moved to step 5 as record-only. F-3: AP2553_003 step 3 states the BLOCKED status when the page refuses a quote without financing. F-4: "Owner information" sources (bug Expected line, AP-2505 AC 2, AP-2545, AP-2544) cited in the judgement table and the Requirement fields of 001/003, with the AP-2555 not-an-oracle line. Executor note: AP-2508 named only when its recorded symptom matches (Known bugs row and step 2 of each case) |
| 2026-11-19T05:28:00Z | QA Agent — stlc-worker (s4c, Gate C rule C1 by qa-reviewer, R3 round 1, qa-artifacts/7-reviews/AP-2553_review.md) | Correction mode: step 4 (c) of AP2553_001 / AP2553_002 and step 4 (b) of AP2553_003 now assert the right-column summary section headed “Program Summary” with a “Generate Contract” button (the bug's Expected line, AP-2505 AC 2); judgement-table row re-written with the C1 quote and the AP-2550 Q-013 note; titles of 001/003, Requirement fields, 001 "Why this matters", the 002 step 5 section name, Summary Table and Coverage Matrix row renamed "Program Summary". Statuses reset to Not Run, then set from the s4c re-run of step 4 (3 PASS). Each case has its own Revisions table |
