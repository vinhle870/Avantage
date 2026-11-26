# Test Cases — AP2504 (File 2 of 3)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2504 — Generate contract for a quote's GAP/Creditor Insurance product
**Source:** requirements/AP-2504-generate-contract-for-a-quotes-gap.md · qa-artifacts/1-requirements-analysis/AP-2504_requirements-analysis.md (re-checked 2026-11-19) · qa-artifacts/2-test-plan/AP-2504_test-plan.md (v2.0)
**Date:** 2026-11-03 · **Re-designed:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2504_006 to AP2504_010 (5 test cases)
**Coverage:** Functional · Negative · Edge-case · Regression · UI

**Revisions (file):**

| Date | Change | Reason |
|---|---|---|
| 2026-11-19 | Execution Context re-written as in file 1 (expected layout, withdrawn-route rule, record-and-accept rule, Chubb test-data refusal rule, consent box, fresh inboxes, known defects); every case re-designed on the superseded points and reset to `Not Run`. Per-case rows below | Requirements analysis 2026-11-19 (batch decision D-3) — reviewer R1 round 2; R2 2026-11-03 minor findings F-1 and F-2 applied |
| 2026-11-19 | Withdrawn-route rule split: (a) AP2504_001 / _010 keep BLOCKED on a withdrawn row action; (b) AP2504_006 – _009 type the page address and continue, BLOCKED only if the address does not open the page. "One-line summary" in the expected layout → "a summary of the financing (recorded word for word) with its detailed fields hidden". AP2504_006 – _010 reworked (rows below) | Reviewer R2 round 1 (2026-11-19T04:43:27Z) F-1, F-2 |

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Once this section is
complete the executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` |
| **Entry route** | `/vehicle/915/details` → **Create quote** → `/quote/new/client?fromVehicleId=915` — never the bare `/quote` or `/quote/new/client`, which leaves a quote with no vehicle that returns HTTP 500 → `/quote/{id}/details`, the quote page. Pages under test: `/quote/{id}/insurance/create-contract/gap` (GAP) and `/quote/{id}/insurance/create-contract` (creditor) | `navigation` → `domain` (quote-creation.md) |
| **Generate Contract action (per row — the route under test)** | On `/quote/{id}/details` the right-hand card "Summary of products" lists Extended warranty · Roadside Protection · **Gap Insurance** · **Creditors insurance** · Esthetic protection. A saved product without a contract has a chevron and a **"⋯"** dropdown: **Edit · Generate Contract · Delete** (plain links, no modal). Routes on Dev (2026-11-03): GAP `/quote/{id}/insurance/create-contract/gap`, creditor `/quote/{id}/insurance/create-contract`. A product with a contract has no "⋯" — only the contract number and a PDF link | `domain` (quote-creation.md, Dev AP-2493 and AP-2504 sections) |
| **Quote-level "Generate Contract" (not under test)** | The quote page **header** "Generate Contract" link → `/quote/{id}/checkout` (AP-2551 / AP-2567, a separate route). **Never use it to reach the GAP or creditor page or to make a contract.** AP2504_010 only records its address (Q-014). AP-2567's redirects to its Step 1 – 3 pages apply only to that route | `domain` (quote-creation.md lines 489–494, 949); analysis REQ-004 criterion 3 |
| **Expected page layout (2026-11-19)** | Left column: **"Vehicle information"** first, **"Owner information"** directly below it, **"Co-owner information"** only with a co-applicant, **"Financing information"** — a summary of the financing (recorded word for word) with its detailed fields hidden, revealed by **"More"**. Right column: **"Product summary"** and the **"Generate Contract"** button. Vehicle values read-only except the **VIN**; owner and co-owner editable. An invalid value is shown **inside its card** (vehicle or client / owner) with an **error count on the card** (AP-2559, AP-2560, AP-2550) | Requirements analysis REQ-002 – REQ-004 |
| **After a successful submit** | The dealer lands on the quote details `/quote/{id}/details` (AP-2562, judged), and the quote's client is updated with the owner values from the page (AP-2545, judged). *Record-and-accept (Q-008):* the flash (2026-11-03: "Chubb insurance contract created successfully"), no invoice, the contract number and PDF link on the row | Analysis REQ-004, Q-008 |
| **Contract lists** | Dealer sidebar → Contracts: Gap Insurance `/gap-insurance-contracts` (columns Contract ID · Borrower · Loan · Coverage · Download), Creditors insurance `/creditor-insurance-contracts` | `navigation`, `domain` |
| **Withdrawn-route rule (Q-014, D-3)** | **(a) AP2504_001 and AP2504_010 only** — the cases that judge the row action: if the Gap Insurance or Creditors insurance row no longer offers "Generate Contract", or a typed address no longer opens the contract page (for example it redirects to `/quote/{id}/checkout`), record it with the address and a screenshot, **file no bug**, and set the case **BLOCKED "per-row route withdrawn (D-3, Q-014)"** — never PASS. **(b) Every other case** (AP2504_006 – _009 here; they judge the page — pre-fill, read-only fields, submit, validation — not the row action): if the row menu has no "Generate Contract", record that (Q-014) with a screenshot, type `/quote/{id}/insurance/create-contract/gap` (GAP) or `/quote/{id}/insurance/create-contract` (creditor) into the address bar and **continue the case** on that page. Set the case **BLOCKED "per-row route withdrawn (D-3, Q-014)"** (no bug) only if the typed address does not open the contract page (for example it redirects to `/quote/{id}/checkout`). In (a) and (b), an error page or HTTP 5xx on either address is still a FAIL | Requirements analysis Q-014; reviewer R2 round 1 F-1 |
| **Record-and-accept rule** | A step marked *record-and-accept* records what the build shows and passes. It fails **only** on an objective fault — an error page, an HTTP 5xx, a value lost or different from the one entered, a value nobody entered — or where AP-2504's acceptance-criteria text states a different result. A value that merely differs from the one seen on 2026-11-03 is **not** a failure | Test plan §3.2 |
| **Chubb contract service** | Contract creation calls Chubb (~6–8 s). A banner from the service (search role `alert` or the text "HTTP") that names the test data — the VIN, dealer 1380's product set-up, or the quote date ("Contract date entered was at least 10 days older than the original quote date") — is recorded word for word and the case is **BLOCKED "Chubb refused test data"**. Any other failure at submit is a FAIL | `domain` (chubb-insurance.md §5); R2 2026-11-03 F-1 |
| **Viewport** | 1280 × 800 | `navigation` / registry `admin_viewport` |
| **Environment** | **Dev** (v2dev) — dealer portal URL from the `env` source's "Dev Environment" section. Write "Environment: Dev" in the execution log header | `env`, registry `execution_env` |
| **Login** | The shared dealer account (dealer 1380) named in the `env` source's Dev section; the password is read there at run time and never written into the log | `env` |
| **Test data** | Vehicle **915** on Dev — Ford Focus 2008, VIN `1FAHP35NX8W239204`, 5000 km — only as the source of each new quote. **Its VIN is never changed on a contract page** (AP-2544 saves it to the shared vehicle). Every client, quote, financing, GAP / creditor quote and contract is created by the case itself. Quotes and contracts of other tickets, and the AP-2504 quotes of 2026-11-03 (6562–6566), are never used | `test-data` |
| **Language** | EN for every judgement. `?_locale=en` on any dealer URL switches the session to English | `domain` (quote-creation.md) |
| **Leaves behind** | AP2504_007 creates **one real Chubb GAP contract** (quote C), which AP2504_009 reuses; AP2504_009 creates one only if AP2504_007 made none; AP2504_008 creates one only if the page wrongly accepts the emptied field (quote D). Each case's client and quote. Every contract number, quote id and invoice id is written into the execution log. The `cleanup` source is missing — nothing is removed | `cleanup` (missing) |

**Shared build values — client and quote.** Open `/vehicle/915/details?_locale=en`, click
**Create quote**, then: First name `Contract`, Last name `Owner2504-NNN-{MMDD}`, Email
`client.stage.2504NNN.{MMDD}@yopmail.com` (`NNN` = the case number, `{MMDD}` = today's month
and day), Address `200 Rue Test`, City `Montréal`, Province `Québec`, Postal code `H2X 1Y4`,
Home phone `5145550201`, Work phone `5145550202`, tick the consent box "I confirm that I have
provided a copy of FORM-L25, …" → **Save**. Record the quote id.

**Shared build values — financing.** Open `/quote/{id}/financing`: Date of birth
`1985-06-15` (never empty), Province `Québec`, Type "Financing", Net amount financed `25000`,
Residual `0`, Payment frequency "Monthly", Term months `60`, Interest rate `6.99`, Financing
company the **first company listed** (record its name) → **Save**. Expected: flash
"Financing saved".

**Shared build values — GAP quote.** Open `/quote/{id}/gap-insurance?_locale=en` as a page:
leave any "Financing" block as it is; in "Gap Insurance Quote" set Rate table "TGGAP",
Language "English", Tax exempt "No", Gap Term `60` → **Get Quote**. Expected: flash "GAP
insurance quote saved successfully"; the "Gap Insurance" row shows a premium and a "⋯"
menu.

**Shared build values — creditor quote.** Open `/quote/{id}/insurance?_locale=en` as a
page: leave any "Financing" block as it is; in "Creditors Insurance Quote" set Language
"English", Tax exempt "No", Form "Monthly Premium PM30", Life type "Decreasing", Life term
`60`, Life for "Borrower", leave Critical illness and Disability unset → **Get Quote**.
Expected: flash "Chubb insurance quote saved successfully"; the "Creditors insurance" row
shows a monthly premium and a "⋯" menu.

**Known defects** (all open, Backlog): setup path — **AP-2526**, **AP-2527**, **AP-2528**
(the GAP / creditors **add modal**); the setup opens the routes as pages to stay clear of
them, and a setup still stopped by one of them is **BLOCKED** naming the bug. On the pages
under test — **AP-2538** (raw codes `FREQUENCY_MONTHLY` / `TYPE_FINANCING` in "Financing
information"), **AP-2539** (High — Chubb GAP and creditor contract PDFs return HTTP 500),
**AP-2540** (the GAP address on a quote with a GAP contract flashes "Creditor insurance
already created"). A fault at the step under test that matches one of these is still a
FAIL; Gate C links it. A login failure, timeout or HTTP 5xx before the step under test is
BLOCKED (environment), after one retry.

**Known blockers** — None at design time for this file.

> No case in this file ships BLOCKED. All five are `Not Run`.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2504_006 | The GAP contract page shows the quote's financing as a collapsed summary that opens with "More", with every value correct and locked | Functional · Negative | High | FAIL |
| AP2504_007 | Clicking "Generate Contract" on the GAP page creates the GAP contract, lands on the quote details and updates the quote's client | Functional · Regression | High | PASS |
| AP2504_008 | Submitting the GAP page with the owner's last name emptied shows the error in the owner card and creates no contract | Negative | Medium | PASS |
| AP2504_009 | On a quote whose GAP contract already exists, the GAP row and the GAP page address do not end on an error page or a second contract | Edge-case | Medium | PASS |
| AP2504_010 | Clicking "Generate Contract" on the creditors insurance row opens the creditor contract page in the same tab with the standard cards | Functional · UI | High | FAIL |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2504_006 — The GAP contract page shows the quote's financing as a collapsed summary that opens with "More", with every value correct and locked

| Field | Value |
|---|---|
| **TC ID** | AP2504_006 |
| **Title** | The GAP contract page shows the quote's financing as a collapsed summary that opens with "More", with every value correct and locked |
| **Requirement** | AP2504 — REQ-003: AC 3 "Given the quote has … a financing, when the page renders, then … financing values are pre-filled and financing is read-only"; display redesigned (D-3): "the “Financing information” show a resume of the financing contract and the detailed content is collapsed." and "**WHEN** the dealer click on “More” **THEN** the content is revealed" (AP-2546); Q-005 (Accepted: field list recorded) |
| **Route** | `/quote/{id}/details` → Gap Insurance "⋯" → "Generate Contract" → `/quote/{id}/insurance/create-contract/gap` |
| **Type** | Functional · Negative |
| **Priority** | High |
| **Status** | FAIL |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev: FAIL — execution-log_AP-2504_2026-11-23.md · — (previous run 2026-11-03, Dev: FAIL — raw codes, bug AP-2538) |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | New step 3 judges the collapsed summary; step 4 opens the detail with "More" and tries to change each value; step 5 judges the values (a raw code still FAILs — AP-2538 re-check on the collapsed card); field list is record-and-accept; entry through the row action; status reset | AP-2546 delivered (D-3): the financing card is now a summary with the detail behind "More"; AC 3's pre-fill and read-only still stand | Requirements analysis 2026-11-19 |
| 2026-11-19 | Step 2: a row menu without "Generate Contract" is recorded (Q-014) and the GAP address is typed instead — BLOCKED only if the address does not open the page (rule b); step 3: "one-line summary" → "a summary of the financing (recorded word for word) with its detailed fields hidden"; quote A reused whenever it still has no GAP contract | AP-2546 says only "a resume of the financing contract and the detailed content is collapsed"; this case judges the financing card, not the row action | Reviewer R2 round 1 F-1, F-2 |

**Why this matters:** GAP insurance is priced on the loan, so a financing value that is
wrong or can be changed on the contract page would put a different loan on the contract
than the one quoted. The 2026-11-03 run found the payment frequency and financing type
shown as internal codes (bug AP-2538); this case checks whether the redesigned card still
does. Nothing is submitted.

**Test Data:**

| Variable | Value |
|---|---|
| Quote | Quote A from AP2504_001 (financing 25000 / 0 / Monthly / 60 / 6.99 / recorded company), if its Gap Insurance row still shows no contract number (no GAP contract); otherwise build one (last name `Owner2504-006-{MMDD}`, email `client.stage.2504006.{MMDD}@yopmail.com`, shared financing and GAP quote) |
| Value typed into each field | `99999` for amounts, terms and rates; `Edited2504` for text; another option for a drop-down |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev (`?_locale=en`). Use quote A from AP2504_001 if its Gap Insurance row still shows no contract number; otherwise build a quote from vehicle 915 with the shared client values (last name `Owner2504-006-{MMDD}`), the shared financing and the shared GAP quote | A quote with a financing and a GAP quote, no GAP contract; its id and the financing company are recorded |
| 2 | Open the Gap Insurance row's "⋯" menu → **"Generate Contract"**. If the menu has no "Generate Contract", record that (Q-014) with a screenshot, type `/quote/{id}/insurance/create-contract/gap` into the address bar and press Enter | `/quote/{id}/insurance/create-contract/gap` loads without an error page or HTTP 5xx. Reached by the typed address → continue the case. BLOCKED "per-row route withdrawn (D-3, Q-014)" (no bug) only if the typed address does not open the contract page (withdrawn-route rule b) |
| 3 | [Verification] Read the "Financing information" card before clicking anything in it | The card shows a summary of the financing (recorded word for word) with its detailed fields hidden; a control labelled **"More"** is shown. Every value shown in the summary matches the stored financing (the recorded company, 25,000 in any number format, 60 months, 6.99 %, Monthly) |
| 4 | Click **"More"**; then, for each revealed financing field in turn, click into it and type the test value (or pick another option, or open its date or company picker) | The detailed fields are revealed. No field accepts a change: each is plain text, or a disabled / read-only control, and keeps its value. A field whose value changes FAILs this step — record which field and the value it shows |
| 5 | [Verification] Read every revealed financing field | Every value matches the stored financing: amount financed `25000` (any number format), residual `0`, payment frequency "Monthly", financing type "Financing", term `60`, rate `6.99`, the recorded financing company. An internal code such as `FREQUENCY_MONTHLY` or `TYPE_FINANCING` in place of a value is a FAIL (known bug AP-2538, linked at Gate C). *Record-and-accept (Q-005):* record the list of fields shown. Leave the page without submitting |

---

### AP2504_007 — Clicking "Generate Contract" on the GAP page creates the GAP contract, lands on the quote details and updates the quote's client

| Field | Value |
|---|---|
| **TC ID** | AP2504_007 |
| **Title** | Clicking "Generate Contract" on the GAP page creates the GAP contract, lands on the quote details and updates the quote's client |
| **Requirement** | AP2504 — REQ-004: AC 4 "Given valid form values, when the dealer submits, then contract is created following the current process"; description "Contract creation, invoice, financing, and PDF behaviour stay unchanged"; landing and client update (D-3): "it will create the contracts and redirects to the quote detail" (AP-2562), "**WHEN** a dealer generates a contract and is succesfull. **THEN** it update the quote’s client information" (AP-2545); Q-008 (Accepted), Q-009 (Answered: PDF from the GAP contract list, AP-2431) |
| **Route** | `/quote/{id}/details` → Gap Insurance "⋯" → "Generate Contract" → `/quote/{id}/insurance/create-contract/gap` → submit |
| **Type** | Functional · Regression |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev: PASS — execution-log_AP-2504_2026-11-23.md · — (previous run 2026-11-03, Dev: PASS — contract AVPG000064) |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 2 edits the owner Work phone before submit; step 3 judges the landing on the quote details; step 4 judges that the quote's client carries the edited Work phone; flash, invoice and PDF are record-and-accept; Chubb test-data refusal rule added; status reset | AP-2562 (landing) and AP-2545 (client update) delivered (D-3); R2 2026-11-03 F-1 | Requirements analysis 2026-11-19 |
| 2026-11-19 | Step 2: a row menu without "Generate Contract" is recorded (Q-014) and the GAP address is typed instead — BLOCKED only if the address does not open the page (rule b) | This case judges the submit, not the row action | Reviewer R2 round 1 F-1 |

**Why this matters:** Creating the contract is what the dealer comes to the page for, and it
produces the insurance document the client signs. The redesigned page also promises that
an owner detail corrected on the page is saved back to the quote's client, so the next
contract does not repeat the old value. This creates a real Chubb GAP contract (quote C),
which AP2504_009 reuses.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name | `Owner2504-007-{MMDD}` |
| Client email | `client.stage.2504007.{MMDD}@yopmail.com` |
| Financing / GAP quote | Shared values, saved the same day as the submit |
| Owner Work phone typed on the page | `5145550277` (replaces `5145550202`) |
| Value for any required field the page leaves empty | Text `Test2504`, phone `5145550207`, postal code `H2X 1Y4`, the first option of a drop-down (each recorded). Never the VIN |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev (`?_locale=en`), build quote C from vehicle 915 with the shared client values (last name `Owner2504-007-{MMDD}`), the shared financing and the shared GAP quote (all today) | The quote page shows the financing and a Gap Insurance row with a premium and a "⋯" menu, no contract number; the quote id (quote C) and the premium are recorded |
| 2 | Open the Gap Insurance row's "⋯" menu → **"Generate Contract"** (no such item → record it (Q-014) with a screenshot, type `/quote/{id}/insurance/create-contract/gap` and press Enter); in "Owner information" replace Work phone with `5145550277`; fill only a field the page marks required and leaves empty (test values above, recorded) | `/quote/{id}/insurance/create-contract/gap` loads without an error page or HTTP 5xx (typed address that does not open the page → BLOCKED "per-row route withdrawn (D-3, Q-014)", rule b); the Work phone shows `5145550277`; the other fields filled, if any, are recorded |
| 3 | Click **"Generate Contract"** and wait up to 30 seconds for the response | The browser lands on `/quote/{id}/details` (quote C's id), with no error page, no HTTP 5xx and no `alert` banner containing "HTTP" or an error from the contract service (a refusal naming the test data → BLOCKED "Chubb refused test data"). *Record-and-accept (Q-008):* record the flash message |
| 4 | [Verification] On `/quote/{id}/details` read the "Gap Insurance" row; open `/gap-insurance-contracts`; then open `/quote/{id}/client` and read the Work phone | A GAP contract exists for quote C: the Gap Insurance row shows a contract number (instead of the "⋯" menu with "Generate Contract"), or `/gap-insurance-contracts` lists a contract for client `Contract Owner2504-007-{MMDD}` — record the contract number and which evidence showed it. The quote's client Work phone is now `5145550277` (any phone format) |
| 5 | [Verification] On the quote page, record any invoice line or link for the GAP contract and open the GAP contract's PDF link if one is shown | *Record-and-accept (Q-008, Q-009):* record whether an invoice was created (id, amount) and the PDF address and response (status, content type, page count). A PDF returning HTTP 500 is recorded with its address for Gate C (known bug AP-2539); it does not fail this step |

---

### AP2504_008 — Submitting the GAP page with the owner's last name emptied shows the error in the owner card and creates no contract

| Field | Value |
|---|---|
| **TC ID** | AP2504_008 |
| **Title** | Submitting the GAP page with the owner's last name emptied shows the error in the owner card and creates no contract |
| **Requirement** | AP2504 — REQ-004: AC 4 "Given valid form values, when the dealer submits, then contract is created" (its negative side); Q-007 (Answered): "**When** a dealer submit without a valid client information **Then** the error message will be shown in the client card" and "only shown in the "Client" card" (AP-2560), "Add an error count on each card when form is invalid." (AP-2550), "The Owner and Co-owner information can always be updated." (AP-2550); message wording and required fields other than the VIN — the 2026-11-03 result is accepted ("This value should not be blank.") |
| **Route** | `/quote/{id}/details` → Gap Insurance "⋯" → "Generate Contract" → `/quote/{id}/insurance/create-contract/gap` → submit |
| **Type** | Negative |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev: PASS — execution-log_AP-2504_2026-11-23.md · — (previous run 2026-11-03, Dev: PASS — "This value should not be blank.") |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Title and step 3 now judge the error inside the owner (client) card with an error count, the page kept at its address and no contract; the message wording is record-and-accept; a Last name that cannot be edited is a FAIL (AP-2550) instead of a fallback; entry through the row action; status reset | Q-007 Answered by AP-2560 and AP-2550 (D-3); AP-2567's step redirects apply only to `/quote/{id}/checkout` | Requirements analysis 2026-11-19 |
| 2026-11-19 | Step 2: a row menu without "Generate Contract" is recorded (Q-014) and the GAP address is typed instead — BLOCKED only if the address does not open the page (rule b) | This case judges validation, not the row action | Reviewer R2 round 1 F-1 |
| 2026-11-19 | Step 3: a redirect to a `/quote/{id}/checkout` step page is now a FAIL (record the step page's address and any error, then run step 4) instead of BLOCKED "per-row route withdrawn" | The GAP page already opened at its own address in step 2, so the route is not withdrawn; REQ-004 criterion 3 says AP-2567's step redirects do not apply to the GAP page and AC 4's Supersession row expects the error in the right card; consistent with AP2504_007 step 3 | Reviewer R2 round 2 F-1 (2026-11-19T04:49:57Z) |

**Why this matters:** A dealer who misses a required owner detail must see what to fix,
in the card where it belongs, and no contract may be created with a blank name. The case
uses the owner's last name because the owner card is the client card the delivered
Stories name, and because changing the VIN would touch the shared vehicle 915.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name | `Owner2504-008-{MMDD}` |
| Client email | `client.stage.2504008.{MMDD}@yopmail.com` |
| Field emptied | "Owner information" → Last name |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev (`?_locale=en`), build quote D from vehicle 915 with the shared client values (last name `Owner2504-008-{MMDD}`), the shared financing and the shared GAP quote (all today) | The Gap Insurance row shows a "⋯" menu; the quote id (quote D) is recorded |
| 2 | Open the Gap Insurance row's "⋯" menu → **"Generate Contract"** (no such item → record it (Q-014) with a screenshot, type `/quote/{id}/insurance/create-contract/gap` and press Enter); in "Owner information" clear the Last name field | `/quote/{id}/insurance/create-contract/gap` loads without an error page or HTTP 5xx (typed address that does not open the page → BLOCKED "per-row route withdrawn (D-3, Q-014)", rule b); the Last name field is empty. A Last name that cannot be edited FAILs this step (AP-2550 "can always be updated") — record it and go to step 4 without submitting |
| 3 | Click **"Generate Contract"** and wait up to 30 seconds | No error page and no HTTP 5xx. The page stays on (or comes back to) `/quote/{id}/insurance/create-contract/gap`; an error message is shown **inside the "Owner information" card**, at the Last name field, and the card shows an **error count**; no error is shown in any other card. *Record-and-accept (Q-007):* record the message text (2026-11-03: "This value should not be blank.") and the count. A redirect to `/quote/{id}/details` with a success flash is a FAIL. A redirect to a `/quote/{id}/checkout` step page is a FAIL (the error is not shown in the Owner information card on the GAP page — REQ-004 criterion 3): record the step page's address and any error it shows, then run step 4. |
| 4 | [Verification] Open `/quote/{id}/details` and read the "Gap Insurance" row and the client name | No GAP contract exists for quote D: the row still shows the "⋯" menu with "Generate Contract" and no contract number. Record the client's last name; FAIL only if it is a value that is neither `Owner2504-008-{MMDD}` nor empty — a value nobody entered |

---

### AP2504_009 — On a quote whose GAP contract already exists, the GAP row and the GAP page address do not end on an error page or a second contract

| Field | Value |
|---|---|
| **TC ID** | AP2504_009 |
| **Title** | On a quote whose GAP contract already exists, the GAP row and the GAP page address do not end on an error page or a second contract |
| **Requirement** | AP2504 — REQ-001: AC 1 "Given a quote with a GAP insurance quote and no contract" (the opposite case — a contract exists — is not stated); Q-010 (Accepted: the row's "⋯" and "Generate Contract" are withdrawn; the address redirects to `/quote/{id}/details` with a red flash; wording stays bug AP-2540); Q-014 (record-only) |
| **Route** | `/quote/{id}/details` → `/quote/{id}/insurance/create-contract/gap` |
| **Type** | Edge-case |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev: PASS — execution-log_AP-2504_2026-11-23.md · — (previous run 2026-11-03, Dev: PASS — redirect with "Creditor insurance already created") |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Quote C reused whenever AP2504_007 recorded a contract by either evidence, and steps 2 and 4 compare against that contract number; steps 2 – 3 are record-and-accept on Q-010 (accepted result stated) and record Q-014; a fallback contract is made through the row action and lands on the details; status reset | R2 2026-11-03 F-2; Q-010 Accepted 2026-11-15; landing redesigned by AP-2562 | Requirements analysis 2026-11-19 |
| 2026-11-19 | Step 1 fallback contract: a row menu without "Generate Contract" is recorded (Q-014) and the GAP address is typed instead — BLOCKED "per-row route withdrawn (D-3, Q-014)" only if the address does not open the page (rule b) | This case judges a quote that already has a contract, not the row action | Reviewer R2 round 1 F-1 |

**Why this matters:** A dealer who reaches the GAP page again after the contract was made
could create a second contract for the same loan — two premiums for one loan — or hit an
error. The case records what the row and the address show and fails on an error page or
a second contract. It does not submit again.

**Test Data:**

| Variable | Value |
|---|---|
| Quote | Quote C from AP2504_007, if AP2504_007 recorded a GAP contract for it (row contract number or `/gap-insurance-contracts` row); otherwise build one (last name `Owner2504-009-{MMDD}`, email `client.stage.2504009.{MMDD}@yopmail.com`, shared financing and GAP quote) and generate its GAP contract with the pre-filled values |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev (`?_locale=en`). Use quote C if AP2504_007 recorded its GAP contract; otherwise build a quote from vehicle 915 with the shared client values (last name `Owner2504-009-{MMDD}`), the shared financing and GAP quote, open the Gap Insurance row's "⋯" → **"Generate Contract"** (no such item → record it (Q-014) with a screenshot and type `/quote/{id}/insurance/create-contract/gap`) and click **"Generate Contract"** on the page | A GAP contract exists for the quote (row contract number, or a `/gap-insurance-contracts` row for the client); the quote id and contract number are recorded. If the typed address does not open the contract page, the case is BLOCKED "per-row route withdrawn (D-3, Q-014)" (rule b, no bug); if no contract can be created otherwise, the case is BLOCKED naming AP2504_007's result |
| 2 | [Verification] On `/quote/{id}/details` inspect the Gap Insurance row | *Record-and-accept (Q-010):* the row offers no "⋯" menu and no "Generate Contract" (accepted 2026-11-03 result); record what the row shows (contract number, PDF link). A "Generate Contract" still offered is recorded, not failed |
| 3 | Type `/quote/{id}/insurance/create-contract/gap` into the address bar and press Enter | No error page and no HTTP 5xx. *Record-and-accept (Q-010, Q-014):* record the address landed on and the flash (2026-11-03: redirect to `/quote/{id}/details` with a red flash; the wording "Creditor insurance already created" is known bug AP-2540). If the contract form is shown again, record it and do **not** click "Generate Contract" |
| 4 | [Verification] Open `/quote/{id}/details` again, then `/gap-insurance-contracts` | The Gap Insurance row (or the list) still shows the same single contract number recorded in step 1 — no second contract for this quote or client, and no change to the first |

---

### AP2504_010 — Clicking "Generate Contract" on the creditors insurance row opens the creditor contract page in the same tab with the standard cards

| Field | Value |
|---|---|
| **TC ID** | AP2504_010 |
| **Title** | Clicking "Generate Contract" on the creditors insurance row opens the creditor contract page in the same tab with the standard cards |
| **Requirement** | AP2504 — REQ-005 criterion 1 (not superseded): Note "For Creditor Insurance, the process is similar to GAP except the dealer will be redirected to `/quote/{quoteId}/insurance/create-contract` when clicking on “Generate contract”"; Q-011 (Answered): AP-2544, AP-2545, AP-2546 each list "Creditor Insurance" among "all quote products" whose contract cards are standardised; REQ-002 criterion 3: the two columns stay AC 2's expectation on the creditor page too; Q-003, Q-013, Q-014 (Accepted / record-only) |
| **Route** | `/quote/{id}/details` → Creditors insurance "⋯" → "Generate Contract" → `/quote/{id}/insurance/create-contract` |
| **Type** | Functional · UI |
| **Priority** | High |
| **Status** | FAIL |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev: FAIL — execution-log_AP-2504_2026-11-23.md · — (previous run 2026-11-03, Dev: PASS) |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 3 records the header "Generate Contract" address and whether the row menu still offers the action (Q-014) and applies the withdrawn-route rule; step 4 now judges the standard cards and the two columns on the creditor page (Q-011 Answered) instead of recording them; "same tab, no modal" now cited to the Note's "will be redirected to …"; status reset | The creditor note is not superseded; AP-2544 – 2546 name Creditor Insurance; R2 2026-11-03 F-3; reviewer R1 round 2 F-4 | Requirements analysis 2026-11-19 |
| 2026-11-19 | Step 4: "one-line summary" → "a summary of the financing (recorded word for word) with its detailed fields hidden"; step 3 keeps withdrawn-route rule (a) — this case judges the row action | AP-2546 says only "a resume of the financing contract and the detailed content is collapsed" | Reviewer R2 round 1 F-1, F-2 |

**Why this matters:** The note extends the change to creditor insurance and names its own
address, and the delivered card Stories name Creditor Insurance too, so the creditor page
must look and behave like the GAP one. "Will be redirected to" an address means the browser
leaves the quote page for that address in the same tab, not a pop-up over it. The quote
built here (quote E) is submitted by AP2504_011.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name | `Owner2504-010-{MMDD}` |
| Client email | `client.stage.2504010.{MMDD}@yopmail.com` |
| Financing / creditor quote | Shared financing; shared creditor quote (English, No, PM30, Decreasing / `60` / Borrower) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev (`?_locale=en`), build quote E from vehicle 915 with the shared client values (last name `Owner2504-010-{MMDD}`) and the shared financing on `/quote/{id}/financing` | The quote page shows the financing; the quote id (quote E) is recorded |
| 2 | [Pre-Condition] Open `/quote/{id}/insurance?_locale=en` as a page and save the shared creditor quote (English, No, PM30, Decreasing / `60` / Borrower) → **Get Quote** | Flash "Chubb insurance quote saved successfully"; the "Creditors insurance" row shows a premium and a "⋯" menu, no contract number. If it cannot be saved because of AP-2526 / AP-2527 / AP-2528, the case is BLOCKED naming that bug |
| 3 | Record the address of the quote page header's "Generate Contract" link without clicking it (Q-014). Note the number of open tabs. Open the **Creditors insurance** row's "⋯" menu and click **"Generate Contract"** | The header link's address is recorded (not judged). The browser navigates in the **same tab** (tab count unchanged) to `/quote/{id}/insurance/create-contract` and the page loads without an error page or HTTP 5xx. No "Generate Contract" in the menu, or another address → withdrawn-route rule (a) (record, BLOCKED, no bug) |
| 4 | [Verification] Inspect the page | The address is exactly `/quote/{id}/insurance/create-contract` with quote E's id (no `/gap` suffix); a full page — no modal dialog, the quote page not visible behind it. Left column: **"Vehicle information"** above **"Owner information"**, then **"Financing information"** showing a summary of the financing (recorded word for word) with its detailed fields hidden and a **"More"** control; right column, beside it: **"Product summary"** and a **"Generate Contract"** button. *Record-and-accept (Q-003):* record every Product summary line. Leave the page without submitting |

---

## Coverage Matrix

_Which test cases check which requirement. A requirement with no test case beside it is
one we currently have no way of proving works._

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| REQ-001 — description: GAP row action opens a dedicated page; route unchanged (+ Q-014 record) | AP2504_001 | — | AP2504_009 | AP2504_001 |
| REQ-001 — AC 1 as written (Extended Warranty row) | AP2504_002 (BLOCKED, Q-001) | — | — | — |
| REQ-002 — AC 2 two columns, card names and order (AP-2544, AP-2546, AP-2550) | AP2504_003, AP2504_010 | — | AP2504_004 | — |
| REQ-003 — AC 3 pre-fill (vehicle, owner, co-owner); vehicle read-only except VIN; owner / co-owner editable | AP2504_005 | AP2504_005 | ✅ PASS (2026-11-23) | `AP2504_005-step3-VehicleDetailsReadOnlyVinInput-Nov23_pass.png` |
| REQ-003 — AC 3 financing pre-filled, collapsed with "More", read-only | AP2504_006 | AP2504_006 | ❌ FAIL (2026-11-23) | `AP2504_006-step3-FinancingToggleNotLabelledMore-Nov23_fail.png` |
| REQ-004 — AC 4 submit creates the contract, lands on the quote details, client updated (AP-2562, AP-2545) | AP2504_007 | AP2504_008 (error in the owner card) | — | AP2504_007 |
| REQ-005 — Note: creditor page at its own address, standard cards, contract | AP2504_010 | — | — | AP2504_011 |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually. Reset on
> 2026-11-19 by the re-design; the 2026-11-03 results stay in
> `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2504_2026-11-03.md`.)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2504_006 | ❌ FAIL (2026-11-23) | `AP2504_006-step3-FinancingToggleNotLabelledMore-Nov23_fail.png` |
| AP2504_007 | ✅ PASS (2026-11-23; step 4 re-checked 12:54Z) | `AP2504_007-step4-ClientPhonesFull-Nov23_pass.png`, `AP2504_007-step4-values.txt` |
| AP2504_008 | ✅ PASS (2026-11-23) | `AP2504_008-step3-LastNameErrorInOwnerCard-Nov23_pass.png` |
| AP2504_009 | ✅ PASS (2026-11-23) | `AP2504_009-step4-SingleGapContract-Nov23_pass.png` |
| AP2504_010 | ❌ FAIL (2026-11-23) | `AP2504_010-step4-CreditorPageFinancingRightColumn-Nov23_fail.png` |
