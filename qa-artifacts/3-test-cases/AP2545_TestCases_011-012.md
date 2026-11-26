# Test Cases — AP2545 (File 3 of 3)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2545 — Standardize the owner form when generating a contract
**Source:** requirements/AP-2545-standardize-the-owner-form-when-generating.md · qa-artifacts/1-requirements-analysis/AP-2545_requirements-analysis.md (Gate A rule A3 by reviewer, R1 round 1) · qa-artifacts/2-test-plan/AP-2545_test-plan.md (v1.1)
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2545_011 to AP2545_012 (2 test cases)
**Coverage:** Negative · Edge-case · Regression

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
| AP2545_011 | Submitting the extended-warranty contract page with the owner's last name emptied shows the error in the owner card and creates no contract | Negative | Medium | PASS |
| AP2545_012 | After a warranty contract saves an edited owner, the same quote's Esthetic protection page pre-fills the owner card with the edited values | Edge-case · Regression | Medium | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2545_011 — Submitting the extended-warranty contract page with the owner's last name emptied shows the error in the owner card and creates no contract

| Field | Value |
|---|---|
| **TC ID** | AP2545_011 |
| **Title** | Submitting the extended-warranty contract page with the owner's last name emptied shows the error in the owner card and creates no contract |
| **Requirement** | AP2545 — REQ-004 (AC 2 "**WHEN** a dealer generates a contract and is succesfull. …" — the unsuccessful side); Q-007 (Answered for the location: "Add an error count on each card when form is invalid. if the input is hidden, the content will be not be collapsed to show the error." — AP-2550; which inputs are required — record-and-accept, reviewer R1 F-2); Q-008 (Accepted — the client after a refused submit is recorded); Q-004 (Answered — Last name editable) |
| **Route** | `/quote/{id}/details` → Extended warranty "⋯" → "Generate Contract" → `/quote/{id}/warranty/generate-contract` → submit |
| **Type** | Negative |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev (v2dev), dealer 1380 |
| **Result** | PASS — Error and count "1" in the owner card; no contract; client unchanged |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 3: added "fill any other empty required field with the shared fallback values (recorded)". Step 4: "no error is shown in another card" → "the Last name error is not shown in another card instead of the owner card; any error or alert in another card is recorded, not judged" | Neither AC 1/AC 2 nor the quoted AP-2550 sentence states that other cards show no error; an unrelated required field or the warranty delivery-date alert could have failed the case | qa-reviewer R2 round 1 F-1 (qa-artifacts/7-reviews/AP-2545_review.md) |
| 2026-11-19 | Known-defect note: a missing error count is linked to the AP-2550 bug at Gate C, not filed twice | The error count is also AP-2550 REQ-003 | qa-reviewer R2 round 1 F-2 |

**Why this matters:** A dealer who blanks a required owner detail must be told where to
fix it — in the owner card — and no contract may be issued without the buyer's name. The
case also records whether a refused submit already changed the client (Q-008), which the
Story does not decide. Uses the warranty page because it calls no third party.

**Known defects (Gate C note):** the error count judged in step 4 is also AP-2550's own
REQ-003 (same batch). If the count is missing, link the FAIL to the AP-2550 bug at Gate C
instead of filing a second bug; file one only if AP-2550's run has not filed it.

**Test Data:**

| Variable | Value |
|---|---|
| Client | Shared client values, `NNN` = `011`, Company empty: last name `Owner2545-011`, email `client.stage.2545011@yopmail.com`, Tel home `514-555-1011`, Tel work `514-555-2011`, Indian status certificate `ISC2545011`, Drivers license `DL2545011`, both checkboxes ticked |
| Product | Extended warranty, first program and term offered, Sale price `1500` |
| Owner changes on the card | Last name **cleared**; Work phone `514-555-3011` |
| Product summary | Financing company "AutoCapital Canada" if it shows "Choose" (so the only invalid field is the Last name) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev, build the client and quote from vehicle 915 with the shared client values (`NNN` = 011, Company empty), then add the shared extended warranty | Met by the saved state: the "Extended warranty" row shows an amount and a "⋯" menu. Quote id recorded |
| 2 | [Pre-Condition] Take the shared reading of `/quote/{id}/client` without saving — the **before** reading | Every value and both checkbox states recorded with a screenshot |
| 3 | Open the "Extended warranty" row's **"⋯"** → **"Generate Contract"** (row menu rule if missing). In "Owner information" clear Last name and type Work phone `514-555-3011`; choose Financing company "AutoCapital Canada" if it shows "Choose"; fill any other empty required field with the shared fallback values (recorded) — never the Last name | The page opens with no error page or HTTP 5xx; Last name is empty and Work phone shows `514-555-3011`. A Last name that cannot be cleared is a FAIL (Q-004) — record it and go to step 5 without submitting |
| 4 | Click **"Generate Contract"** and wait up to 30 seconds | No error page and no HTTP 5xx. The page stays on, or comes back to, `/quote/{id}/warranty/generate-contract`; an error is shown **inside the "Owner information" card** at Last name and that card shows an **error count**; the Last name error is not shown in another card instead of the owner card. Any error or alert in another card (e.g. the warranty page's delivery-date alert) is recorded, not judged. A landing on `/quote/{id}/details` with a contract is a FAIL. *Record-and-accept (Q-007):* the message text, the count, and which other owner inputs are marked required |
| 5 | [Verification] Open `/quote/{id}/details` and read the "Extended warranty" row; then open `/quote/{id}/client?_locale=en` and compare it with the step-2 reading | The row still offers "⋯" → "Generate Contract" and shows no contract number. *Record-and-accept (Q-008):* record the client's Last name and Work phone; FAIL only on a value nobody entered (a Last name other than `Owner2545-011` or empty; a Work phone other than `514-555-2011` or `514-555-3011`). Indian status certificate, Drivers license and both checkbox states equal the before reading — a lost or changed one is an objective fault (FAIL) |

---

### AP2545_012 — After a warranty contract saves an edited owner, the same quote's Esthetic protection page pre-fills the owner card with the edited values

| Field | Value |
|---|---|
| **TC ID** | AP2545_012 |
| **Title** | After a warranty contract saves an edited owner, the same quote's Esthetic protection page pre-fills the owner card with the edited values |
| **Requirement** | AP2545 — REQ-004 (AC 2 "… THEN it update the quote’s client information"); REQ-002 (AC 1 "the same input from `/quote/{quoteId}/client`"; Q-003 Answered "the form is pre-filled with the quote’s client" — AP-2503, "then vehicle and owner values are pre-filled" — AP-2506) |
| **Route** | `/quote/{id}/warranty/generate-contract` → submit → `/quote/{id}/client` → `/quote/{id}/permaplate-create-contract` |
| **Type** | Edge-case · Regression |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev (v2dev), dealer 1380 |
| **Result** | PASS — Esthetic card pre-filled with the owner saved by warranty contract 26df1-862 |

**Why this matters:** A dealer often sells two products on one quote. If the second
product's page pre-fills from a stale copy instead of the updated client, the dealer must
correct the same owner twice, and the two contracts can carry different owners. This walks
the chain the Story creates: edit on one page → client updated → next page pre-filled.
Creates one warranty contract and its invoice; the Esthetic page is not submitted.

**Test Data:**

| Variable | Value |
|---|---|
| Client | Shared client values, `NNN` = `012`, Company empty: last name `Owner2545-012`, email `client.stage.2545012@yopmail.com`, Tel home `514-555-1012`, Tel work `514-555-2012`, Indian status certificate `ISC2545012`, Drivers license `DL2545012`, both checkboxes ticked |
| Products | Shared extended warranty (Sale price `1500`) and shared Esthetic protection ("10 ans" + "Antirouille – Rust+Sound (combo)") on the same quote |
| Owner values typed on the warranty card | Last name `Owner2545-012-Edit`, Company `Compagnie2545`, Address `250 Rue Modifiee`, City `Laval`, Work phone `514-555-3012` |
| Product summary (warranty) | Financing company "AutoCapital Canada" if it shows "Choose" |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev, build the client and quote from vehicle 915 with the shared client values (`NNN` = 012, Company empty), then add the shared extended warranty and the shared Esthetic protection product | Met by the saved state: the "Extended warranty" and "Esthetic protection" rows each show a "⋯" menu. Quote id recorded |
| 2 | Open the "Extended warranty" row's **"⋯"** → **"Generate Contract"** (row menu rule if missing); type the owner values from the Test Data; choose the Financing company if needed; fill any other empty required field with the shared fallback values (recorded); click **"Generate Contract"** and wait up to 30 seconds | The browser lands on `/quote/{id}/details` with no error page and no HTTP 5xx; the "Extended warranty" row shows a contract number. Contract number and invoice line recorded. An owner input the card lacks is recorded and skipped |
| 3 | [Verification] Open `/quote/{id}/client?_locale=en` and record every value (the **after** reading) | The client carries each value typed in step 2 (phones in any format). If it does not, record which values are missing: the case FAILs on the same fault as AP2545_002, and step 5 is still run and recorded |
| 4 | Back on the quote page, open the "Esthetic protection" row's **"⋯"** → **"Generate Contract"** (row menu rule if missing) | `/quote/{id}/permaplate-create-contract` opens in the same tab with no error page and no HTTP 5xx |
| 5 | [Verification] Read every input of the Esthetic page's owner card and compare it with the step-3 reading | Each owner input shows the client's current value from step 3 — Last name `Owner2545-012-Edit`, Company `Compagnie2545`, Address `250 Rue Modifiee`, City `Laval`, Work phone `514-555-3012` where the card has the input — and the other inputs show the client's other values. A value from before the edit, or any value the client does not hold, is a FAIL. An input the card lacks is recorded only (judged in AP2545_003). Leave without submitting |

---

## Coverage Matrix

_Which test cases check which requirement. The full matrix for AP2545_001–012 is in file 1
(`AP2545_TestCases_001-005.md`); this table covers this file's cases._

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| REQ-002 — pre-filled from the client | — | — | AP2545_012 | AP2545_012 |
| REQ-004 — client updated only after a successful generation | — | AP2545_011 | AP2545_012 | AP2545_012 |
| Q-007 — error shown inside the owner card with a count | — | AP2545_011 | — | — |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2545_011 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_011-step4-LastNameErrorInOwnerCardCount1_Nov23_pass.png` (log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2545_2026-11-23.md`) |
| AP2545_012 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/AP2545_012-step5-EstheticCardPrefilledEditedOwner_Nov23_pass.png` (log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2545_2026-11-23.md`) |
