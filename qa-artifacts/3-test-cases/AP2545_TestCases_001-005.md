# Test Cases — AP2545 (File 1 of 3)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2545 — Standardize the owner form when generating a contract
**Source:** requirements/AP-2545-standardize-the-owner-form-when-generating.md · qa-artifacts/1-requirements-analysis/AP-2545_requirements-analysis.md (Gate A rule A3 by reviewer, R1 round 1) · qa-artifacts/2-test-plan/AP-2545_test-plan.md (v1.1)
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2545_001 to AP2545_005 (5 test cases)
**Coverage:** Functional · UI · Edge-case · Regression

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Once this section is
complete the executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` |
| **Entry route** | `/vehicle/915/details?_locale=en` → **Create quote** → `/quote/new/client?fromVehicleId=915` → Save → `/quote/{id}/details`. Never the bare `/quote` or `/quote/new/client` (a quote with no vehicle returns HTTP 500) | `navigation` → `domain` (quote-creation.md) |
| **Pages under test** | Each product's own Generate Contract page, reached from the product's row in the quote page's "Summary of products" card → **"⋯"** → **"Generate Contract"**: Extended warranty `/quote/{id}/warranty/generate-contract` · Esthetic protection `/quote/{id}/permaplate-create-contract` · Gap Insurance `/quote/{id}/insurance/create-contract/gap` · Creditors insurance `/quote/{id}/insurance/create-contract` · Roadside Protection `/quote/{id}/road-side-protection-create-contract` | `domain` (quote-creation.md, AP-2493 section); analysis Q-001 |
| **Not under test** | The quote page **header** "Generate Contract" → `/quote/{id}/checkout` and its "Client" card (AP-2551/AP-2560/AP-2561/AP-2562/AP-2567). Never use it. The GAP/Creditor "Co-owner information" card — recorded only if seen | Analysis Q-001, REQ-001 Out of Scope |
| **Reference inputs** | The quote's client form `/quote/{id}/client` of the **same quote on the same build**, read in the case. On the create form (Dev, `domain`): Email\*, First name\*, Last name\*, Company, Distributor name, Address\*, Address2, City\*, Province\* (select), Postal code\*, Tel home\*, Tel work\*, Indian status certificate, Drivers license, the FORM-L25 checkbox\* and the "Send a copy of the privacy policy to the client's email address" checkbox. This list is background only — the case's own reading is the reference | Analysis REQ-002 AC 1 |
| **Row menu rule** | If a product row's "⋯" menu has no "Generate Contract", record it with a screenshot, type the product's address from *Pages under test* into the address bar and continue. The case is **BLOCKED "contract page not reachable"** (no bug) only if the typed address does not open that product's contract page either (for example it redirects to `/quote/{id}/checkout`). An error page or HTTP 5xx on the address is a **FAIL** | Batch design rule (orchestrator, 2026-11-19) |
| **Setup rule** | A `[Pre-Condition]` step is met by the **saved state** it names (a row showing an amount and a "⋯" menu; a heading with the quote id), never by the exact wording of a flash message. Record any flash text; never judge it | Batch design rule |
| **Record-and-accept rule** | A step marked *record-and-accept* records what the build shows and passes. It fails **only** on an objective fault — an error page, an HTTP 5xx, a value lost or different from the one entered, a value nobody entered — or where AP-2545's acceptance-criteria text states a different result. A value that only differs from one seen on an earlier date is never a failure. Applies to: label wording and order (Q-006), which owner inputs are required (Q-007, second part), the client after a refused submit (Q-008), the Roadside phone format (Q-009) | Test plan §3.2; R1 F-2 |
| **Hidden-values rule (REQ-004)** | The client's Indian status certificate, Drivers license, FORM-L25 checkbox and privacy-policy checkbox are read on `/quote/{id}/client` **just before** opening the Generate Contract page and **just after** the generation. A change between those two readings fails; nothing else does. If the privacy-policy checkbox reads unticked in both although it was ticked at creation, it is a send action that is not stored — record "privacy-policy choice not stored", not a failure | Analysis REQ-004 AC 3; reviewer R1 F-1 |
| **Third-party services** | GAP and Creditor generation call Chubb (~6–8 s); Roadside generation and the Roadside "Continue" call AutoShield (~20–30 s for the contract — the established Dev flow). A refusal message from the service that names the test data (VIN, dealer set-up, quote date, phone format) is recorded word for word and the case is **BLOCKED "third party refused test data"**. If any page, link or message of the roadside flow shows that Dev talks to AutoShield **production**, stop before submitting and report it (AP-2543 Q-001 is open) | `domain` (quote-creation.md, chubb-insurance.md); batch design rule |
| **Viewport** | 1280 × 800 | `navigation` / registry `admin_viewport` |
| **Environment** | **Dev** (v2dev) — dealer portal URL from the `env` source's "Dev Environment" section. Write "Environment: Dev" in the execution log header | `env`, registry `execution_env` |
| **Login** | The shared dealer account (dealer 1380) named in the `env` source's Dev section; the password is read there at run time and never written into the log | `env` |
| **Test data** | Vehicle **915** on Dev — Ford Focus 2008, VIN `1FAHP35NX8W239204`, 5000 km — only as the source of each new quote; **its VIN is never changed on a contract page** (AP-2544 saves a typed VIN to the vehicle). Every client, quote, product, financing and contract is created by the case itself. Other tickets' clients, quotes and contracts (e.g. roadside contracts 2697, 2698, 2782, 2793, 2794) are never opened for editing | `test-data` |
| **Language** | EN for every judgement — keep `?_locale=en` on dealer URLs | `domain` (quote-creation.md) |
| **Leaves behind** | One client and quote per case (`client.stage.2545NNN@yopmail.com`; a privacy-policy email may reach that inbox). Contracts: extended warranty (+ invoice) in AP2545_002, _011 only if wrongly accepted, _012; Esthetic protection (+ invoice) in AP2545_004; Chubb GAP in _006; Chubb creditor in _008; AutoShield roadside in _010. Every quote id, contract number and invoice id goes into the execution log. The `cleanup` source is missing — nothing is removed | `cleanup` (missing) |

**Shared build values — client and quote.** Open `/vehicle/915/details?_locale=en`, click
**Create quote**, fill: Email `client.stage.2545NNN@yopmail.com`, First name `Contract`,
Last name `Owner2545-NNN`, Company — **card cases** (odd numbers 001–009) `Societe2545-NNN`,
**update cases** (002–012 even, and 011) left **empty**; Distributor name `Distrib2545` if
the form shows it; Address `200 Rue Test`, Address2 `Bureau 5`, City `Montréal`, Province
`Québec`, Postal code `H2X 1Y4`, Tel home `514-555-1NNN`, Tel work `514-555-2NNN` (dashed
form, needed by AutoShield), Indian status certificate `ISC2545NNN`, Drivers license
`DL2545NNN`; tick the FORM-L25 confirmation box and the "Send a copy of the privacy policy
to the client's email address" box → **Save**. `NNN` = the case number (re-run: add 100).
Met when `/quote/{id}/details` shows the heading `#{id} - Contract Owner2545-NNN …`. Record
the quote id.

**Shared build values — products** (added on the quote page `/quote/{id}/details?_locale=en`):

- **Extended warranty:** red **+** on the "Extended warranty" row → the first program and
  term offered (Dev 2026-11-02: "Automation Test Program", 20m/20000km — record what is
  chosen), Sale price `1500` → **Save**. Met when the row shows an amount and a "⋯" menu.
- **Esthetic protection:** open `/quote/{id}/permaplate?_locale=en` as a page → choose the
  product "10 ans" (click its label), tick "Antirouille – Rust+Sound (combo)" → **Save**.
  Met when the "Esthetic protection" row shows a "⋯" menu.
- **Financing** (GAP and Creditor only): open `/quote/{id}/financing?_locale=en` → Date of
  birth `1985-06-15`, Province "Québec", Type "Financing", Net amount financed `25000`,
  Residual `0`, Payment frequency "Monthly", Term months `60`, Interest rate `6.99`,
  Financing company "AutoCapital Canada" → **Save**. Met when the quote page shows a
  financing of 25,000.
- **GAP quote:** open `/quote/{id}/gap-insurance?_locale=en` as a page → in "Gap Insurance
  Quote" Rate table "TGGAP", Language "English", Tax exempt "No", Gap Term `60` → **Get
  Quote**. Met when the "Gap Insurance" row shows a premium and a "⋯" menu.
- **Creditor quote:** open `/quote/{id}/insurance?_locale=en` as a page → Language
  "English", Tax exempt "No", Form "Monthly Premium PM30", Life type "Decreasing", Life term
  `60`, Life for "Borrower", Critical illness and Disability unset → **Get Quote**. Met when
  the "Creditors insurance" row shows a monthly premium and a "⋯" menu.
- **Roadside protection:** red **+** on the "Roadside Protection" row → in the dialog Make
  "Ford", Model "Focus" (pick them on the native selects if the styled ones stay on
  "Choose"), Year `2008` → **Continue** → tier "Protection Hasards PNEU + ROUE | Standard |
  12 months | 200$", Policy Sale price `250` → **Save**. Met when the row shows a price and
  a "⋯" menu with no "Contract #". Record any "already a contract for the same VIN" warning.

**Shared reading — the client form.** Open `/quote/{id}/client?_locale=en` and, without
saving, record every input and checkbox in page order: its label, its kind (text, email,
select, checkbox) and its value or ticked state. For the Province select also record its
option list. Take a screenshot. This reading is the case's **reference**.

**Owner values typed on the card by the update cases** (where the card has the input):
Last name `Owner2545-NNN-Edit`, Company `Compagnie2545`, Address `250 Rue Modifiee`, City
`Laval`, Work phone `514-555-3NNN`. Leave every other owner input as pre-filled. If the
page marks another field required and leaves it empty, fill it once with: date
`1985-06-15`, phone `514-555-4NNN`, text `Test2545`, postal code `H2X 1Y4`, the first
option of a select — and record which field (never the VIN).

**Known defects** — **AP-2555** (Esthetic owner card headed "Owner identification"): a
FAIL here, linked at Gate C. **AP-2490** (province option "Nanavut"): if both the client
form and the card list it, it is the same list and not an AP-2545 fault — record it and
link AP-2490. **AP-2512**, **AP-2539** (contract PDFs return HTTP 500) and **AP-2563** (no
warranty contract preview): no case opens a PDF or a preview; if one is met it is recorded
only. A setup step stopped by a filed bug is **BLOCKED** naming it. A login failure,
timeout or HTTP 5xx before the step under test is BLOCKED (environment) after one retry.

**Known blockers** — None at design time.

> No case in this batch ships BLOCKED. All twelve are `Not Run`.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2545_001 | The extended-warranty contract page shows an "Owner information" card with the client form's inputs, pre-filled, minus the four client-only items | Functional · UI | High | FAIL |
| AP2545_002 | Generating an extended-warranty contract saves the owner values edited on the page, including a new province, to the quote's client | Functional · Edge-case · Regression | High | PASS |
| AP2545_003 | The Esthetic protection contract page shows an "Owner information" card with the client form's inputs, pre-filled, minus the four client-only items | Functional · UI | High | FAIL |
| AP2545_004 | Generating an Esthetic protection contract saves the owner values edited on the page to the quote's client | Functional · Regression | High | PASS |
| AP2545_005 | The GAP contract page shows an "Owner information" card with the client form's inputs, pre-filled, minus the four client-only items | Functional · UI | High | FAIL |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2545_001 — The extended-warranty contract page shows an "Owner information" card with the client form's inputs, pre-filled, minus the four client-only items

| Field | Value |
|---|---|
| **TC ID** | AP2545_001 |
| **Title** | The extended-warranty contract page shows an "Owner information" card with the client form's inputs, pre-filled, minus the four client-only items |
| **Requirement** | AP2545 — REQ-001 (description "Update the “Owner information” section … all quote products: Extended Warranty …"; AC 1 "the “Owner information” card"); REQ-002 (AC 1 "show the same input from `/quote/{quoteId}/client`"; Q-003 Answered "the form is pre-filled with the quote’s client" (AP-2503); Q-004 Answered "The Owner and Co-owner information can always be updated." (AP-2550); Q-005 Answered — an input the client form lacks fails); REQ-003 (AC 1 "The `Indian status certificate`, `Drivers license`, and the 2 checkboxes are not shown."; Q-002 Answered); Q-006, Q-007 required inputs — record-and-accept |
| **Route** | `/quote/{id}/details` → Extended warranty "⋯" → "Generate Contract" → `/quote/{id}/warranty/generate-contract` |
| **Type** | Functional · UI |
| **Priority** | High |
| **Status** | FAIL |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev (v2dev), dealer 1380 |
| **Result** | FAIL — Heading "Owner identification"; Indian status certificate and Drivers license shown; no Distributor name |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 5 expected result: added "phones are compared by their digits; the format shown is recorded (Q-009)" | A phone shown with the same digits in another format must not be read as a different value; the update cases already allow any format (Q-009 Accepted) | qa-reviewer R2 round 1 F-4 (qa-artifacts/7-reviews/AP-2545_review.md) |

**Why this matters:** On 2026-11-15 the Dev warranty page still called the card "Owner
identification" and still asked for the Indian status certificate and Drivers license.
This is the product most dealers sell, so it is the first place a dealer would see whether
the owner card was standardised. Nothing is submitted.

**Test Data:**

| Variable | Value |
|---|---|
| Client | Shared client values, `NNN` = `001`: last name `Owner2545-001`, email `client.stage.2545001@yopmail.com`, Company `Societe2545-001`, Tel home `514-555-1001`, Tel work `514-555-2001`, Indian status certificate `ISC2545001`, Drivers license `DL2545001`, both checkboxes ticked |
| Product | Extended warranty, first program and term offered, Sale price `1500` |
| Character typed to test editing | `x` (removed again at once) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev, build the client and quote from vehicle 915 with the shared client values (`NNN` = 001), then add the shared extended warranty | Met by the saved state: `/quote/{id}/details` shows `#{id} - Contract Owner2545-001` and an "Extended warranty" row with an amount and a "⋯" menu, no contract number. Quote id, program and term recorded; any flash text recorded, not judged |
| 2 | [Pre-Condition] Take the shared reading of the client form `/quote/{id}/client` (reference), without saving | The form loads with no error page or HTTP 5xx; every input, its kind and value, the Province option list and the two checkbox states are recorded with a screenshot |
| 3 | Back on `/quote/{id}/details`, open the "Extended warranty" row's **"⋯"** menu → **"Generate Contract"** (row menu rule if the item is missing) | `/quote/{id}/warranty/generate-contract` opens in the same tab with no error page and no HTTP 5xx |
| 4 | [Verification] Read the owner card's heading; open every collapsed part, toggle or "more" control inside that card and look for "Indian status certificate", "Drivers license", the FORM-L25 confirmation checkbox and the "Send a copy of the privacy policy to the client's email address" checkbox | The card heading reads **"Owner information"** ("Owner identification" or any other heading is a FAIL). None of the four items is shown in the card. If any of them appears elsewhere on the page, record where |
| 5 | [Verification] Compare the card with the step-2 reference input by input, matching by meaning and by the value shown; click into each card input, type `x` and remove it again (do not submit) | Every reference input except the four items has one matching input in the card, of the same kind (Province is a select with the same option list as the client form), pre-filled with the client's value from step 2, and accepts typing. A reference input missing from the card, an input of another kind, a value that differs, or an input that cannot be edited is a FAIL — name it. A card input the reference lacks (e.g. a date of birth) is a FAIL — name it and record where else it appears on the page. Phones are compared by their digits; the format shown is recorded (Q-009). *Record-and-accept (Q-006, Q-007):* record each label, the input order and the required marks. "Nanavut" in both option lists → record, link AP-2490. Leave without submitting |

---

### AP2545_002 — Generating an extended-warranty contract saves the owner values edited on the page, including a new province, to the quote's client

| Field | Value |
|---|---|
| **TC ID** | AP2545_002 |
| **Title** | Generating an extended-warranty contract saves the owner values edited on the page, including a new province, to the quote's client |
| **Requirement** | AP2545 — REQ-004 (AC 2 "**WHEN** a dealer generates a contract and is succesfull. **THEN** it update the quote’s client information"; AC 3 of the analysis — values the card does not show are kept, compared per reviewer R1 F-1); REQ-002 (Q-004 Answered: owner inputs editable) |
| **Route** | `/quote/{id}/details` → Extended warranty "⋯" → "Generate Contract" → `/quote/{id}/warranty/generate-contract` → submit → `/quote/{id}/client` |
| **Type** | Functional · Edge-case · Regression |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev (v2dev), dealer 1380 |
| **Result** | PASS — All seven edits (incl. Province Ontario) saved to the client; hidden values kept; contract 26df1-861 |

**Why this matters:** The owner card is the last place a dealer corrects the buyer's
details before the contract is issued. If the correction does not reach the client, the
next document for the quote goes out with the old address or name. The case also changes
a select (Province) and fills an input that was empty on the client (Company), the two
kinds of change most easily lost. Creates one warranty contract and its invoice.

**Test Data:**

| Variable | Value |
|---|---|
| Client | Shared client values, `NNN` = `002`, Company **empty**: last name `Owner2545-002`, email `client.stage.2545002@yopmail.com`, Tel home `514-555-1002`, Tel work `514-555-2002`, Indian status certificate `ISC2545002`, Drivers license `DL2545002`, both checkboxes ticked |
| Product | Extended warranty, first program and term offered, Sale price `1500` |
| Owner values typed on the card | Last name `Owner2545-002-Edit`, Company `Compagnie2545`, Address `250 Rue Modifiee`, City `Laval`, Province "Ontario", Postal code `K1A 0B1`, Work phone `514-555-3002` |
| Product summary | Financing company "AutoCapital Canada" if it shows "Choose" |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev, build the client and quote from vehicle 915 with the shared client values (`NNN` = 002, Company empty), then add the shared extended warranty | Met by the saved state: the quote page shows `#{id} - Contract Owner2545-002` and an "Extended warranty" row with an amount and a "⋯" menu. Quote id recorded |
| 2 | [Pre-Condition] Take the shared reading of `/quote/{id}/client` just before generation, without saving — the **before** reading | Every value and both checkbox states are recorded with a screenshot (Company empty, Province "Québec") |
| 3 | Open the "Extended warranty" row's **"⋯"** → **"Generate Contract"** (row menu rule if missing). In "Owner information" type the owner values from the Test Data; in the product summary choose Financing company "AutoCapital Canada" if it shows "Choose"; fill any other empty required field with the shared fallback values (recorded) | The page opens with no error page or HTTP 5xx; each typed value is shown as typed. An owner input from the Test Data that the card lacks is recorded and skipped (it is judged in AP2545_001) |
| 4 | Click **"Generate Contract"** and wait up to 30 seconds | The browser lands on `/quote/{id}/details` with no error page and no HTTP 5xx; the "Extended warranty" row shows a contract number in place of the "⋯" menu. Contract number and any invoice line recorded; flash text recorded, not judged |
| 5 | [Verification] Open `/quote/{id}/client?_locale=en` (the **after** reading) and compare it with the step-3 values and the step-2 reading | Each owner value typed in step 3 is now the client's value (Last name `Owner2545-002-Edit`, Company `Compagnie2545`, Address `250 Rue Modifiee`, City `Laval`, Province "Ontario", Postal code `K1A 0B1`, Work phone `514-555-3002` — phones in any format). Every value not typed (Email, First name, Address2, Tel home) equals the before reading. Indian status certificate, Drivers license and the two checkbox states equal the before reading (hidden-values rule); a lost or changed one is a FAIL |

---

### AP2545_003 — The Esthetic protection contract page shows an "Owner information" card with the client form's inputs, pre-filled, minus the four client-only items

| Field | Value |
|---|---|
| **TC ID** | AP2545_003 |
| **Title** | The Esthetic protection contract page shows an "Owner information" card with the client form's inputs, pre-filled, minus the four client-only items |
| **Requirement** | AP2545 — REQ-001 (description "… all quote products: … Esthetic Protection …"; AC 1); REQ-002 (AC 1; Q-003, Q-004, Q-005 Answered); REQ-003 (AC 1; Q-002 Answered); Q-006, Q-007 required inputs — record-and-accept |
| **Route** | `/quote/{id}/details` → Esthetic protection "⋯" → "Generate Contract" → `/quote/{id}/permaplate-create-contract` |
| **Type** | Functional · UI |
| **Priority** | High |
| **Status** | FAIL |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev (v2dev), dealer 1380 |
| **Result** | FAIL — Heading "Owner identification" (AP-2555); no Address2 and no Distributor name |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 5 expected result: added "phones are compared by their digits; the format shown is recorded (Q-009)" | A phone shown with the same digits in another format must not be read as a different value; the update cases already allow any format (Q-009 Accepted) | qa-reviewer R2 round 1 F-4 (qa-artifacts/7-reviews/AP-2545_review.md) |

**Why this matters:** The Esthetic page has drifted the most: on Dev it has shown a free-text
province, a "Company's name" input that was not pre-filled, no Address2, and the heading
"Owner identification" (bug AP-2555, still in Backlog). A wrong heading here is expected to
fail and is linked to AP-2555; the input checks in step 5 are still recorded on their own.
Nothing is submitted.

**Test Data:**

| Variable | Value |
|---|---|
| Client | Shared client values, `NNN` = `003`: last name `Owner2545-003`, email `client.stage.2545003@yopmail.com`, Company `Societe2545-003`, Tel home `514-555-1003`, Tel work `514-555-2003`, Indian status certificate `ISC2545003`, Drivers license `DL2545003`, both checkboxes ticked |
| Product | Esthetic protection "10 ans" with "Antirouille – Rust+Sound (combo)" |
| Character typed to test editing | `x` (removed again at once) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev, build the client and quote from vehicle 915 with the shared client values (`NNN` = 003), then add the shared Esthetic protection product | Met by the saved state: the quote page shows `#{id} - Contract Owner2545-003` and an "Esthetic protection" row with a "⋯" menu. Quote id recorded |
| 2 | [Pre-Condition] Take the shared reading of the client form `/quote/{id}/client` (reference), without saving | The form loads with no error page or HTTP 5xx; inputs, kinds, values, Province options and checkbox states recorded with a screenshot |
| 3 | Back on the quote page, open the "Esthetic protection" row's **"⋯"** → **"Generate Contract"** (row menu rule if missing) | `/quote/{id}/permaplate-create-contract` opens in the same tab with no error page and no HTTP 5xx |
| 4 | [Verification] Read the owner card's heading; open every collapsed part or toggle inside that card and look for the four client-only items | The heading reads **"Owner information"** ("Owner identification" is a FAIL — known bug AP-2555, linked at Gate C). None of "Indian status certificate", "Drivers license", the FORM-L25 checkbox or the privacy-policy checkbox is in the card; if any appears elsewhere, record where |
| 5 | [Verification] Compare the card with the step-2 reference input by input, by meaning and value; click into each card input, type `x` and remove it (do not submit) | Every reference input except the four items has one matching card input of the same kind (Province a select with the client form's options — a free-text Province is a FAIL), pre-filled with the client's value (Company `Societe2545-003` included), and editable. A missing input, another kind, a different value, a non-editable input, or a card input the reference lacks is a FAIL — name it. Phones are compared by their digits; the format shown is recorded (Q-009). *Record-and-accept (Q-006, Q-007):* labels, order, required marks. "Nanavut" in both lists → link AP-2490. Leave without submitting |

---

### AP2545_004 — Generating an Esthetic protection contract saves the owner values edited on the page to the quote's client

| Field | Value |
|---|---|
| **TC ID** | AP2545_004 |
| **Title** | Generating an Esthetic protection contract saves the owner values edited on the page to the quote's client |
| **Requirement** | AP2545 — REQ-004 (AC 2 "**WHEN** a dealer generates a contract and is succesfull. **THEN** it update the quote’s client information"; hidden values kept, compared per reviewer R1 F-1); REQ-002 (Q-004 Answered) |
| **Route** | `/quote/{id}/details` → Esthetic protection "⋯" → "Generate Contract" → `/quote/{id}/permaplate-create-contract` → submit → `/quote/{id}/client` |
| **Type** | Functional · Regression |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev (v2dev), dealer 1380 |
| **Result** | PASS — All five edits saved; hidden values kept; PNA-0000000047 |

**Why this matters:** Before AP-2545 the Esthetic contract kept its own copy of the owner
("Other name on file") and nothing showed that a correction reached the client. This case
proves the Esthetic page now writes the corrected owner back like the other products.
Creates one Esthetic protection contract and its invoice.

**Test Data:**

| Variable | Value |
|---|---|
| Client | Shared client values, `NNN` = `004`, Company **empty**: last name `Owner2545-004`, email `client.stage.2545004@yopmail.com`, Tel home `514-555-1004`, Tel work `514-555-2004`, Indian status certificate `ISC2545004`, Drivers license `DL2545004`, both checkboxes ticked |
| Product | Esthetic protection "10 ans" with "Antirouille – Rust+Sound (combo)" |
| Owner values typed on the card | Last name `Owner2545-004-Edit`, Company `Compagnie2545`, Address `250 Rue Modifiee`, City `Laval`, Work phone `514-555-3004` |
| Product summary | Financing company "AutoCapital Canada" (a blank one is refused on Dev) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev, build the client and quote from vehicle 915 with the shared client values (`NNN` = 004, Company empty), then add the shared Esthetic protection product | Met by the saved state: the "Esthetic protection" row shows a "⋯" menu. Quote id recorded |
| 2 | [Pre-Condition] Take the shared reading of `/quote/{id}/client` just before generation, without saving — the **before** reading | Every value and both checkbox states recorded with a screenshot |
| 3 | Open the "Esthetic protection" row's **"⋯"** → **"Generate Contract"** (row menu rule if missing). In the owner card type the owner values from the Test Data; choose Financing company "AutoCapital Canada"; fill any other empty required field with the shared fallback values (recorded) | The page opens with no error page or HTTP 5xx; each typed value is shown as typed. An owner input the card lacks is recorded and skipped (judged in AP2545_003) |
| 4 | Click **"Generate Contract"** and wait up to 30 seconds | The browser lands on `/quote/{id}/details` with no error page and no HTTP 5xx; the "Esthetic protection" row no longer offers "Generate Contract" and shows the contract (number or PDF icon). Contract number and invoice line recorded; flash text recorded, not judged. Do not open the PDF (AP-2512) |
| 5 | [Verification] Open `/quote/{id}/client?_locale=en` (the **after** reading) and compare it with step 3 and the step-2 reading | Each owner value typed in step 3 is now the client's value (phones in any format). Every value not typed equals the before reading. Indian status certificate, Drivers license and both checkbox states equal the before reading (hidden-values rule); a lost or changed one is a FAIL |

---

### AP2545_005 — The GAP contract page shows an "Owner information" card with the client form's inputs, pre-filled, minus the four client-only items

| Field | Value |
|---|---|
| **TC ID** | AP2545_005 |
| **Title** | The GAP contract page shows an "Owner information" card with the client form's inputs, pre-filled, minus the four client-only items |
| **Requirement** | AP2545 — REQ-001 (description "… all quote products: … GAP …"; AC 1); REQ-002 (AC 1; Q-003, Q-004 Answered; Q-005 Answered — "an input the client form lacks is not “the same input”", e.g. the owner Date of birth); REQ-003 (AC 1; Q-002 Answered); Q-006, Q-007 required inputs — record-and-accept |
| **Route** | `/quote/{id}/details` → Gap Insurance "⋯" → "Generate Contract" → `/quote/{id}/insurance/create-contract/gap` |
| **Type** | Functional · UI |
| **Priority** | High |
| **Status** | FAIL |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev (v2dev), dealer 1380 |
| **Result** | FAIL — Heading "Owner identification"; ISC and Drivers license shown; extra Date of birth |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 5 expected result: added "phones are compared by their digits; the format shown is recorded (Q-009)" | A phone shown with the same digits in another format must not be read as a different value; the update cases already allow any format (Q-009 Accepted) | qa-reviewer R2 round 1 F-4 (qa-artifacts/7-reviews/AP-2545_review.md) |

**Why this matters:** On 2026-11-03 the GAP owner card had a required Date of birth (which
the client form does not have) and no Company. Chubb needs a date of birth, so it may have
moved to the product summary; this case records where it is and judges only the owner
card. Nothing is submitted, but the GAP quote calls Chubb once.

**Test Data:**

| Variable | Value |
|---|---|
| Client | Shared client values, `NNN` = `005`: last name `Owner2545-005`, email `client.stage.2545005@yopmail.com`, Company `Societe2545-005`, Tel home `514-555-1005`, Tel work `514-555-2005`, Indian status certificate `ISC2545005`, Drivers license `DL2545005`, both checkboxes ticked |
| Financing / GAP quote | Shared financing (date of birth `1985-06-15`, 25000 / 0 / Monthly / 60 / 6.99 / AutoCapital Canada) and shared GAP quote (TGGAP, English, No, 60) |
| Character typed to test editing | `x` (removed again at once) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev and build the client and quote from vehicle 915 with the shared client values (`NNN` = 005) | Met by the saved state: the quote page shows `#{id} - Contract Owner2545-005`. Quote id recorded |
| 2 | [Pre-Condition] Add the shared financing and then the shared GAP quote; then take the shared reading of `/quote/{id}/client` (reference), without saving | Met by the saved state: the "Gap Insurance" row shows a premium and a "⋯" menu. The client form is recorded with a screenshot |
| 3 | Open the "Gap Insurance" row's **"⋯"** → **"Generate Contract"** (row menu rule if missing) | `/quote/{id}/insurance/create-contract/gap` opens in the same tab with no error page and no HTTP 5xx |
| 4 | [Verification] Read the owner card's heading; open every collapsed part or toggle inside that card and look for the four client-only items | The heading reads **"Owner information"**. None of "Indian status certificate", "Drivers license", the FORM-L25 checkbox or the privacy-policy checkbox is in the card; if any appears elsewhere, record where. *Record only:* whether a "Co-owner information" card is shown (no co-applicant was added) |
| 5 | [Verification] Compare the card with the step-2 reference input by input, by meaning and value; click into each card input, type `x` and remove it (do not submit) | Every reference input except the four items has one matching card input of the same kind (Province a select with the client form's options), pre-filled with the client's value (Company `Societe2545-005` included), and editable. A missing input, another kind, a different value, a non-editable input, or a card input the reference lacks (e.g. "Date of birth") is a FAIL — name it and record where else on the page it appears (e.g. "Product summary"). Phones are compared by their digits; the format shown is recorded (Q-009). *Record-and-accept (Q-006, Q-007):* labels, order, required marks. "Nanavut" in both lists → link AP-2490. Leave without submitting |

---

## Coverage Matrix

_Which test cases check which requirement. A requirement with no test case beside it is
one we currently have no way of proving works. Covers the whole AP2545 set (files 1–3)._

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| REQ-001 — heading "Owner information" on the five pages | AP2545_001, _003, _005, _007, _009 | — | — | AP2545_001, _003, _005, _007, _009 |
| REQ-002 — same inputs as the client form, pre-filled, editable, nothing extra | AP2545_001, _003, _005, _007, _009 | — | AP2545_012 (pre-fill after an earlier generation) | AP2545_002, _004, _006, _008, _010 (editable) |
| REQ-003 — four client-only items not shown | AP2545_001, _003, _005, _007, _009 | — | — | — |
| REQ-004 — successful generation updates the client; hidden values kept | AP2545_002, _004, _006, _008, _010 | AP2545_011 (refused submit — error in the owner card, no contract; client recorded, Q-008) | AP2545_002 (Province select, empty Company filled), AP2545_012 | AP2545_002, _004, _006, _008, _010, _012 |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2545_001 | FAIL | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_001-step4-WarrantyOwnerIdentificationHeadingIscDl_Nov23_fail.png` (log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2545_2026-11-23.md`) |
| AP2545_002 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_002-step5-ClientAfterReadingUpdated_Nov23_pass.png` (log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2545_2026-11-23.md`) |
| AP2545_003 | FAIL | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_003-step4-EstheticOwnerIdentificationHeading_Nov23_fail.png` (log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2545_2026-11-23.md`) |
| AP2545_004 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_004-step5-ClientAfterReadingUpdated_Nov23_pass.png` (log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2545_2026-11-23.md`) |
| AP2545_005 | FAIL | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_005-step5-GapOwnerCardDateOfBirth_Nov23_fail.png` (log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2545_2026-11-23.md`) |
