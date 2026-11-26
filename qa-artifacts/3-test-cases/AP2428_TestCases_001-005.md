# Test Cases — AP2428 (File 1 of 4)

**Project:** Avantage Plus v2 — AP-2428 Dealer Permaplate Contract
**Requirement:** AP2428 — Dealer creates a Permaplate contract from a quote (REQ-001 to REQ-003)
**Source:** `requirements/AP-2428-dealer-permaplate-contract.md` · `qa-artifacts/1-requirements-analysis/AP-2428_requirements-analysis.md` · `qa-artifacts/2-test-plan/AP-2428_test-plan.md` (v2.0)
**Date:** 2026-11-01 · **Redesigned:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**Revisions:**

| Date | Change |
|---|---|
| 2026-11-02 | s4 worker: the clear-text login and password in the Execution Context **Login** row were replaced with a reference to the `env` source (credential policy). No step or expected result changed |
| 2026-11-19 | Redesign for the next design pass (plan rule P11 resume). Environment changed to **Dev** (registry `execution_env`). The steps follow the redesigned Esthetic protection contract page on Dev (row ⋯ → Generate Contract; "Vehicle details" panel; owner card with the client form's inputs; "Product Summary"). Accepted questions Q-004, Q-005, Q-007 are now record-and-accept. Later Stories applied per batch decision D-3 where they redesign a point (AP-2544 vehicle read-only fields, AP-2545 owner card inputs and heading "Owner information"). Known open bugs named so they are not filed twice. AP2428_003: the word "editable" removed from step 4 (R3 2026-11-02 F-2). Every status reset to `Not Run`, except AP2428_004 (still BLOCKED by Q-001). Previous results (Dev, 2026-11-02): 001 PASS, 002 PASS, 003 PASS, 004 BLOCKED, 005 FAIL (AP-2513, AP-2514) |
| 2026-11-19 | R2 round 1 rework 2026-11-19 (qa-reviewer, review record 2026-11-19T04:27:39Z). F-1: AP2428_001 steps 4–5 no longer fail on the control's place — if the row menu has no "Generate Contract", any other control on `/quote/{id}/details` that opens the contract page is used and its place recorded for Q-004 (the header button to `/quote/{id}/checkout` does not count); AP2428_005 step 4 fails a phone field only when it is empty or holds a number the client does not have, and records swapped home/work numbers for Q-007. F-3: AP2428_002 step 4 records a different refusal message or landing page for Q-005 instead of failing it. F-4: AP2428_005 step 4 says why AP-2490 is recorded, not failed. AP2428_003 and AP2428_004 unchanged |

**TC Range:** AP2428_001 to AP2428_005 (5 test cases)
**Coverage:** Functional · Negative · UI

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Filled in by the
designer from the sources the knowledge registry binds. Once this section is complete the
executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer for every case; Admin only for the Permaplate product-link check in AP2428_001 step 1 | `navigation` |
| **Entry route** | `/vehicle/915/details` → **Create quote** (the `fromVehicleId` entry point; never the bare `/quote/new/client`, which answers HTTP 500 on save). Quote hub `/quote/{id}/details`; vehicle step `/quote/{id}/vehicle`; Permaplate step `/quote/{id}/permaplate` (heading "Permaplate Quote"). The contract page is reached from the quote details card "Summary of products" → **Esthetic protection** row → **⋯** → **Generate Contract** → `/quote/{id}/permaplate-create-contract` (heading "Esthetic protection Contract"). The quote page header also has a "Generate Contract" button that opens the check-out page `/quote/{id}/checkout` (AP-2551) — that is **not** this ticket's control; do not use it. Admin product link: `/admin/dealer/1380/permaplate` ("Link a product" opens a modal; "Unlink" per row) | `navigation` → `domain` quote-creation.md (Dev sections 2026-11-02, 2026-11-08, 2026-11-15) |
| **Page facts (Dev)** | On `/quote/{id}/permaplate` the term radio and each option checkbox are covered by their labels: click `label[for=permaplate_3]` and `label[for=option_{id}]`, not the inputs. For vehicle 915 under "10 ans" the options appear as 20 Antirouille – Rust+Sound (combo) 80$ · 17 Peinture – Céramique + Graphene 75$ · 18 Extra care (5 ans couverture ) 70$ (enabled only after 17 is ticked; ticking 17 also ticks 18). On the contract page the vehicle is one read-only line ("Ford · Focus · 2008 · 1FAHP35NX8W239204 · CA$…") with a collapsed **"Vehicle details"** panel holding the VIN input `#permaplate_contract_vehicleVIN` and read-only Make, Model, Odometer at delivery and Delivery date. The owner card holds the client form's inputs. The right column "Product Summary" holds Program Term, Start Date, End date, a required **Financing company** picker, Selected protection products and Total | `domain` quote-creation.md; batch hand-off 2026-11-19 (automation sync of 2026-11-16, PR #28) |
| **Viewport** | 1280 × 800 | `navigation` (registry `admin_viewport`) |
| **Environment** | **Dev** — `https://v2dev.garantieavantageplus.ca/` (registry `execution_env: Dev`) | `env` → "Dev Environment" section |
| **Login** | Dealer portal `/login` and Admin portal `/admin/login`, the shared QA accounts of the `env` "Dev Environment" section (dealership 1380, province QC). Read the login and password there at run time, type them only into the login form, and never write them into the log or this file | `env` |
| **Test data** | Vehicle **915** on Dev — Ford Focus 2008, VIN `1FAHP35NX8W239204`, 5000 km — used read-only as the source of each new quote (never edit or save vehicle 915 itself). Client inboxes `client.stage.2428NNN@yopmail.com` are reserved for AP-2428 (this file uses `2428001` and `2428002`; if one is refused as already used, add 100 and record it). Dealer 1380's Permaplate product link is **Configuration** — product 3 "10 ans" was the only one linked on 2026-11-15 | `test-data`, `domain` |
| **Not to be used** | Quotes 6456–6460 (AP-2428, 2026-11-02), 6689–6695 (AP-2459, AP-2506), 6709 (AP-2501) and any other ticket's quote. Never pick a quote or contract by "newest" | `test-data`, `domain` |
| **Known open bugs** | **AP-2513** (Medium, Backlog) — "Other name on file" not prefilled with the client's company · **AP-2514** (Medium, Backlog) — Province a free-text box, not a dropdown · **AP-2555** (Medium, Backlog) — the page shows "Owner identification" instead of "Owner information" (its "Product Summary" point is superseded by AP-2544/AP-2550) · **AP-2490** (Low) — the province list spells Nunavut "Nanavut" · **AP-2556** (High, Backlog) — the vehicle line showed the inventory price instead of the quote's price. A step under test that meets one of these is a FAIL naming the bug, so Gate C comments on it instead of filing it again | `domain`; `qa-artifacts/5-testing-report/AP-2428_bug-report.md`, `AP-2506_bug-report.md` |
| **Language** | EN — add `?_locale=en` to the first dealer address; it switches the session. The UI labels Permaplate "Esthetic protection"; routes still say `permaplate` | `domain` |
| **Leaves behind** | One client and one quote "AP2428 quote A" (AP2428_001, Esthetic protection saved, no contract until AP2428_009 runs); one client and one quote with no product (AP2428_002). If AP2428_001 step 1 had to link a Permaplate product to dealer 1380, that link (see the note below). Record every quote id and inbox in the execution log | `cleanup` (missing — recorded here) |

**Standing facts only.** The clients and quotes these cases need are created in their
`[Pre-Condition]` steps with every value written in the case.

**Product-link note (Configuration).** AP2428_001 step 1 records whether dealer 1380 has a
Permaplate product linked and links one if none is. That link must stay in place for the
rest of this ticket's cases (all 15 depend on it), so it is **restored by unlinking it
after the last AP-2428 case has run**, from the row's "Unlink" on
`/admin/dealer/1380/permaplate`, only if step 1 had to create it. This is the one
deliberate exception to "restore in the same case".

**Known blockers** — a fact these test cases need that nobody has supplied yet:

| # | Missing fact | Affects | Status |
|---|---|---|---|
| 1 | The value the Year field should be prefilled with — the ticket says "Text field with the vehicle's model prefilled" | AP2428_004 | Open — Q-001 (Blocking), asked on AP-2428 in comments 19434 (2026-11-01) and 19538 (2026-11-08); no answer |

> AP2428_004 ships **BLOCKED**. The other four are `Not Run`.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2428_001 | A quote with a saved Permaplate selection offers a Generate Contract control on the quote page, which opens the contract page | Functional | High | PASS |
| AP2428_002 | A quote with no Permaplate selection offers no contract action, and the contract page address sends the dealer back | Negative | Medium | PASS |
| AP2428_003 | The contract page shows the quote vehicle's make, model, VIN, odometer and delivery date | Functional | High | PASS |
| AP2428_004 | The contract page's Year field is prefilled with the value the ticket specifies | Functional | Medium | BLOCKED |
| AP2428_005 | The contract page's Owner information card is prefilled with the client's name, company, address, province, phones and email | Functional | High | FAIL |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2428_001 — A quote with a saved Permaplate selection offers a Generate Contract control on the quote page, which opens the contract page

| Field | Value |
|---|---|
| **TC ID** | AP2428_001 |
| **Title** | A quote with a saved Permaplate selection offers a Generate Contract control on the quote page, which opens the contract page |
| **Requirement** | AP2428 — REQ-001, AC 1 ("There is a button to create the contract") and AC 2; the control's place is record-and-accept for Q-004 (Accepted: "Generate Contract" in the ⋯ menu of the Esthetic protection row on the quote details page). AC 1 does not name the place, so another place on the quote page is recorded, not failed |
| **Route** | `/vehicle/915/details` → Create quote → `/quote/{id}/details` → Esthetic protection row ⋯ → Generate Contract (or the control recorded in step 4) |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 — Environment: Dev (stlc-worker, batch 2026-11-23) |
| **Result** | PASS — Control in the row ⋯ menu opens /quote/6914/permaplate-create-contract with all sections. Log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2428_2026-11-23.md` |
| **Revisions** | 2026-11-19 — R2 round 1 rework 2026-11-19 (qa-reviewer, review record 2026-11-19T04:27:39Z) F-1: the row-menu place is recorded for Q-004, not failed; the case fails only when no control on the quote page opens the contract page, or on an error page / HTTP 5xx |

**Why this matters:** This is the only way into the feature. It also creates "AP2428 quote
A", which AP2428_003 to AP2428_010, _013 and _014 reuse. The section headings are only
recorded here; AP2428_003, _005 and _006 judge them section by section.

**Test Data:**

| Variable | Value |
|---|---|
| Client email | `client.stage.2428001@yopmail.com` (if refused as already used, `client.stage.2428101@yopmail.com`; record it) |
| First name / Last name | `Perma` / `Contrat2428` |
| Company | `Garage Test 2428 Inc` |
| Address / City / Province / Postal code | `123 rue Principale` / `Montréal` / "Québec" / `H2X 1Y4` |
| Home phone / Work phone | `5145550100` / `5145550101` |
| Delivered at (quote vehicle step) | The run date (UTC), entered with the date picker if typing is refused; record it as **DELIVERY_DATE** |
| Vehicle price on the quote | `20000` |
| Permaplate selection | Term "10 ans" and every option that is or becomes enabled (on 2026-11-08: Antirouille – Rust+Sound (combo), Peinture – Céramique + Graphene, Extra care (5 ans couverture )). Record each name and the "Cost" shown |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Admin portal, open `/admin/dealer/1380/permaplate` and record the linked products. If none is linked, click "Link a product", choose "10 ans" in "Permaplate product" → **Save**, and record that this step linked it | Dealer 1380 shows at least one linked product (expected "10 ans"), and whether this step linked it is recorded |
| 2 | [Pre-Condition] Sign in to the Dealer portal, open `/vehicle/915/details?_locale=en`, click **Create quote**, enter the client Test Data values (First name, Last name, Company, Email, Address, City, Province, Postal code, Home phone, Work phone), tick "I agree to the policy" → **Save**; then at `/quote/{id}/vehicle` keep vehicle 915, set Delivered at = DELIVERY_DATE and Price `20000` → **Save** | `/quote/{id}/details` loads with heading `#{id} - Perma Contrat2428 …`; the vehicle step saves without "This value should not be blank."; the quote id is recorded as **"AP2428 quote A"** |
| 3 | [Pre-Condition] At `/quote/{id}/permaplate` click the "10 ans" term label, tick every enabled option (tick Peinture – Céramique + Graphene before Extra care) → **Save** | Back on `/quote/{id}/details` with "Esthetic protection quote saved successfully"; the Esthetic protection row names the term and shows the cost; option names and Cost are recorded |
| 4 | In the "Summary of products" card open the **Esthetic protection** row's **⋯** menu and record its items. If it lists **Generate Contract**, click it. If it does not, look on `/quote/{id}/details` for any other control that opens `/quote/{id}/permaplate-create-contract`, record where it is and click it. The page header's "Generate Contract" button opens the check-out page `/quote/{id}/checkout` (AP-2551) and does not count | The control's place is recorded (Q-004 Accepted: the row's ⋯ menu → "Generate Contract"); a control in another place on the quote page is recorded as a changed accepted value for Q-004, not failed. The browser opens `/quote/{id}/permaplate-create-contract` with no error page and no HTTP 5xx. Every later AP-2428 case opens the contract page through the control recorded here |
| 5 | [Verification] Verify a control on the quote page opened `/quote/{id}/permaplate-create-contract`, and the page is a contract page with a vehicle section, an owner section, a summary section and a **Generate Contract** submit button. Record the page heading and every section heading word for word | The three sections and the "Generate Contract" button are all present (AC 1: "There is a button to create the contract"; AC 2: "A form is available to confirm the selection and other details"). No control on the quote page that opens the contract page (the header button to `/quote/{id}/checkout` does not count), a missing section or submit button, an error page or HTTP 5xx is a FAIL. Where the control sits is recorded only (Q-004). The headings are recorded here and judged in AP2428_003, _005 and _006 |

---

### AP2428_002 — A quote with no Permaplate selection offers no contract action, and the contract page address sends the dealer back

| Field | Value |
|---|---|
| **TC ID** | AP2428_002 |
| **Title** | A quote with no Permaplate selection offers no contract action, and the contract page address sends the dealer back |
| **Requirement** | AP2428 — REQ-001, AC 1 condition "a permaplate quote exists"; record-and-accept for Q-005 (Accepted: with no Permaplate selection there is no control, and the direct URL redirects with "Please create a quote first") |
| **Route** | `/vehicle/915/details` → Create quote → `/quote/{id}/details` |
| **Type** | Negative |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 — Environment: Dev (stlc-worker, batch 2026-11-23) |
| **Result** | PASS — No ⋯ menu; direct URL → details with "Please create a quote first" (quote 6915). Log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2428_2026-11-23.md` |
| **Revisions** | 2026-11-01 — reviewer R2 independent round 1 F-1: step 4 made record-only for Q-005. 2026-11-19 — Q-005 Accepted: step 4 now checks the accepted result. 2026-11-19 — R2 round 1 rework 2026-11-19 (qa-reviewer, review record 2026-11-19T04:27:39Z) F-3: a different message or landing page that still refuses is recorded for Q-005, not failed |

**Why this matters:** The ticket shows the control only "when a permaplate quote exists".
A contract started on a quote with nothing selected would carry no product and could still
raise an invoice.

**Test Data:**

| Variable | Value |
|---|---|
| Client email | `client.stage.2428002@yopmail.com` (if refused, `client.stage.2428102@yopmail.com`; record it) |
| First name / Last name | `Sans` / `Permaplate2428` |
| Address / City / Province / Postal code | `456 rue Saint-Denis` / `Montréal` / "Québec" / `H2J 2K6` |
| Home phone / Work phone | `5145550200` / `5145550201` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal, open `/vehicle/915/details?_locale=en`, click **Create quote**, enter the Test Data values, tick "I agree to the policy" → **Save** | `/quote/{id}/details` loads for `Sans Permaplate2428`; the quote id is recorded. No Permaplate selection is saved on it |
| 2 | In the "Summary of products" card read the **Esthetic protection** row and record every control it shows (expected "-" and a red "+"); open `/quote/{id}/permaplate` and record its buttons. Do not save anything | The row's controls and the Permaplate page's buttons are recorded |
| 3 | Open `/quote/{id}/permaplate-create-contract` directly by URL and record the address the browser lands on, its heading and any message | The response is recorded |
| 4 | [Verification] Verify the Esthetic protection row offers no "Generate Contract" item, the direct URL lands on `/quote/{id}/details` with the message "Please create a quote first", and no step showed an error page or HTTP 5xx. Do **not** click Generate Contract anywhere | No contract action on the row; the direct URL sends the dealer back to the quote details page with "Please create a quote first" (Q-005 Accepted); no error page. A different message or landing page that still refuses the action is recorded for Q-005, not failed. A contract page that opens and lets a contract be generated with no product, or an error page, is a FAIL |

---

### AP2428_003 — The contract page shows the quote vehicle's make, model, VIN, odometer and delivery date

| Field | Value |
|---|---|
| **TC ID** | AP2428_003 |
| **Title** | The contract page shows the quote vehicle's make, model, VIN, odometer and delivery date |
| **Requirement** | AP2428 — REQ-002, AC 1, 2, 4, 5, 6 (the prefilled values). Which fields are editable: AP-2544 — "All inputs are read-only except for the VIN input." — replaces the AC's "Text field" on that point (batch decision D-3); recorded only here, judged in AP-2544's own run |
| **Route** | `/quote/{id}/details` → Esthetic protection row ⋯ → Generate Contract |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 — Environment: Dev (stlc-worker, batch 2026-11-23) |
| **Result** | PASS — Make Ford, Model Focus, VIN, Odometer 5000, Delivery date 2026-11-23 correct (quote 6914). Log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2428_2026-11-23.md` |
| **Revisions** | 2026-11-19 — "editable text field" removed from step 4 (R3 2026-11-02 F-2; AP-2544); steps follow the "Vehicle details" panel; section heading recorded only |

**Why this matters:** The VIN and delivery date identify the protected vehicle and set the
contract start date. A wrong value puts the wrong car or the wrong dates on a legal
contract. Year is tested separately in AP2428_004 because its expected value is disputed.

**Test Data:**

| Variable | Value |
|---|---|
| Quote | "AP2428 quote A" from AP2428_001, while it has no contract. If it already has one, create a new quote exactly as AP2428_001 steps 2–3 with inbox `client.stage.2428003@yopmail.com` |
| VIN | `1FAHP35NX8W239204` |
| Odometer | `5000` km (confirmed on `/vehicle/915/details` in step 1) |
| Delivery date | DELIVERY_DATE recorded in AP2428_001 |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal, open `/vehicle/915/details` and record the Make, Model, Year, VIN and mileage shown. Do not edit or save the vehicle | The vehicle's values are recorded (expected Ford, Focus, 2008, `1FAHP35NX8W239204`, 5000 km) |
| 2 | [Pre-Condition] Open "AP2428 quote A" at `/quote/{id}/details` → Esthetic protection row **⋯** → **Generate Contract** | The contract page opens with its vehicle section |
| 3 | Record the vehicle section heading and the one-line vehicle summary word for word; click **"Vehicle details"** to expand the panel; record the Make, Model, VIN, Odometer at delivery and Delivery date values and, for each, whether it can be typed into | Every heading, value and editability is recorded. The price in the summary line is recorded too (AP-2556 territory, not judged here) |
| 4 | [Verification] Verify Make and Model equal the values from step 1, VIN = `1FAHP35NX8W239204`, Odometer at delivery = `5000`, and Delivery date = DELIVERY_DATE (in any date format) | All five values are shown and equal these values. An empty value, a different value, or a VIN, make or model of another vehicle is a FAIL. The section heading (AC "Vehicle information"; AP-2506 "Vehicle identification") and which fields are editable are recorded only |

---

### AP2428_004 — The contract page's Year field is prefilled with the value the ticket specifies

| Field | Value |
|---|---|
| **TC ID** | AP2428_004 |
| **Title** | The contract page's Year field is prefilled with the value the ticket specifies |
| **Requirement** | AP2428 — REQ-002, AC 3 ("Text field with the vehicle's model prefilled", verbatim) |
| **Route** | `/quote/{id}/details` → Esthetic protection row ⋯ → Generate Contract |
| **Type** | Functional |
| **Priority** | Medium |
| **Status** | BLOCKED |
| **Blocked by** | Q-001 (Blocking — unanswered): the ticket says the Year field is prefilled with the vehicle's model. Asked in comments 19434 and 19538 |
| **Executed on** | 2026-11-23 — Environment: Dev (stlc-worker, batch 2026-11-23) |
| **Result** | BLOCKED — Q-001 unanswered; Year shows 2008 as read-only text (recorded). Log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2428_2026-11-23.md` |
| **Revisions** | 2026-11-19 — steps follow the "Vehicle details" panel; still BLOCKED by Q-001 (2026-11-02: Year "2008", read-only, recorded only) |

**Why this matters:** The label says Year, the description says model. Taking it as the
year would be a guess. The steps are written so the case runs as soon as the author answers.

**Test Data:**

| Variable | Value |
|---|---|
| Quote | "AP2428 quote A" from AP2428_001, while it has no contract; otherwise a new quote created exactly as AP2428_001 steps 2–3 with inbox `client.stage.2428004@yopmail.com` |
| Vehicle 915 year / model | Read from `/vehicle/915/details` in step 1 (recorded in test data as a 2008 Ford Focus) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal, open `/vehicle/915/details` and record the Year and Model shown | Year and Model recorded |
| 2 | [Pre-Condition] Open "AP2428 quote A" → Esthetic protection row **⋯** → **Generate Contract**, and click **"Vehicle details"** | The contract page opens with the vehicle panel expanded |
| 3 | Read the Year field (or the year in the one-line vehicle summary if the panel has no Year field): its value and whether it can be typed into | Value, place and field type recorded |
| 4 | [Verification] Verify the Year field is prefilled with the value Q-001's answer specifies | Not known — Q-001. Until answered, record the value shown |

---

### AP2428_005 — The contract page's Owner information card is prefilled with the client's name, company, address, province, phones and email

| Field | Value |
|---|---|
| **TC ID** | AP2428_005 |
| **Title** | The contract page's Owner information card is prefilled with the client's name, company, address, province, phones and email |
| **Requirement** | AP2428 — REQ-003, AC 1–6 ("Owner information" / "Information about the client pre-filled"; "Other name on file — Text field with client's company prefilled"; "Province — Dropdown of provinces"). Phone mapping record-and-accept for Q-007 (Accepted: home → Phone (res), work → Phone (cell)). The card's inputs: AP-2545 — "THEN the “Owner information” card show the same input from /quote/{quoteId}/client" (D-3) — so the labels are recorded and the values judged. Re-tests AP-2513 and AP-2514 |
| **Route** | `/quote/{id}/details` → Esthetic protection row ⋯ → Generate Contract |
| **Type** | Functional |
| **Priority** | High |
| **Status** | FAIL |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 — Environment: Dev (stlc-worker, batch 2026-11-23) |
| **Result** | FAIL — Heading "Owner identification" (AP-2555); every value correct — AP-2513 and AP-2514 no longer reproduce. Log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2428_2026-11-23.md` |
| **Revisions** | 2026-11-19 — heading "Owner information" asserted (AC, AP-2544, AP-2545; open bug AP-2555); company and province re-test AP-2513 / AP-2514; phone mapping record-and-accept (Q-007); field labels recorded only (AP-2545). 2026-11-19 — R2 round 1 rework 2026-11-19 (qa-reviewer, review record 2026-11-19T04:27:39Z) F-1: a phone field fails only when empty or holding a number the client does not have; swapped home/work numbers recorded for Q-007. F-4: AP-2490 recorded because no AC sentence covers the spelling |

**Why this matters:** The owner card names the person the contract protects, and the
province drives the taxes. The 2026-11-02 run found the company empty and the province a
free-text box (AP-2513, AP-2514); the page has been redesigned since, so this case also
tells the team whether those bugs are gone.

**Test Data:**

| Variable | Value |
|---|---|
| Quote | "AP2428 quote A" from AP2428_001, while it has no contract; otherwise a new quote created exactly as AP2428_001 steps 2–3 with inbox `client.stage.2428005@yopmail.com` and these values |
| Last name / First name | `Contrat2428` / `Perma` |
| Company | `Garage Test 2428 Inc` |
| Address / City / Province / Postal code | `123 rue Principale` / `Montréal` / "Québec" / `H2X 1Y4` |
| Client phones | home `5145550100`, work `5145550101` |
| Email | the inbox recorded in AP2428_001 |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal, open "AP2428 quote A" at `/quote/{id}/details` → Esthetic protection row **⋯** → **Generate Contract** | The contract page opens with its owner card |
| 2 | Record the owner card's heading word for word, then every field in it — label, value and field type (text box or drop-down) | Heading and every label, value and type are recorded |
| 3 | Open the Province drop-down and record every option in order and the selected one | Options and selection recorded |
| 4 | [Verification] Verify the card heading is "Owner information"; Last name = `Contrat2428`; First name = `Perma`; the company field = `Garage Test 2428 Inc`; Address = `123 rue Principale`; City = `Montréal`; Province is a drop-down of the Canadian provinces and territories with "Québec" selected; Postal code = `H2X 1Y4`; Email = the recorded inbox; the two phone fields hold `5145550100` and `5145550101` (Q-007 Accepted: home → Phone (res), work → Phone (cell)) | Every value equals the client's. A different heading (open bug **AP-2555** — "Owner identification"), an empty company (**AP-2513**), a Province that is a text box (**AP-2514**), any other non-phone field empty or different, or a phone field that is empty or holds a number the client does not have is a FAIL. Home and work numbers shown in each other's fields are recorded as a changed accepted value for Q-007, not failed, because the AC's "phone1/phone2" is not defined. A misspelled province name is recorded and named as **AP-2490**, not a new FAIL, because no AC sentence covers the spelling (the AC says only "Dropdown of provinces"). The labels and the Financing company picker are recorded only |
