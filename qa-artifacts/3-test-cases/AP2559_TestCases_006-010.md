# Test Cases — AP2559 (File 2 of 3)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2559 — Quote checkout: Update vehicle card UX (Vehicle card errors, edit modal, save and re-validate; "Financing information" card hidden without GAP / Creditor insurance)
**Source:** requirements/AP-2559-quote-checkout-update-vehicle-card-ux.md · qa-artifacts/1-requirements-analysis/AP-2559_requirements-analysis.md · qa-artifacts/2-test-plan/AP-2559_test-plan.md (v1.0)
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2559_006 to AP2559_010 (5 test cases)
**Coverage:** Functional · Edge-case · UI · Regression

**Revisions:**

| Date | Change | Reason |
|---|---|---|
| 2026-11-19 | AP2559_006 step 3 and AP2559_007 step 3: any other empty required modal field (e.g. Price, Delivery date) is filled with a stated value and recorded; a save refused on a non-VIN field is record-and-accept (Q-003). AP2559_006: the success-flash check moved to step 3; step 4 judges only "VIN exactly as typed and no VIN error" — badge and other vehicle-card errors record-and-accept (Q-005 / Q-003). AP2559_007 step 4 judges the VIN only. Step 1 of AP2559_006, _007: fallback "empty VIN refused → BLOCKED (test data not on Dev)"; *Entry route* softened; *Leaves behind* and Known blockers updated | R2 round 1 findings F-1 (Blocker) and F-2 (Minor); Gate B rule B2 promotion of AP2559_011 (file 3), by reviewer |

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Once this section is
complete the executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` |
| **Entry route** | AP2559_006 – _007: "Create a quote" `/quote/new/edit-vehicle?_locale=en` (vehicle-first; expected to save a vehicle with an **empty VIN** — the `domain` source records only Brand, Model and Year as refused when blank; a refusal makes the case BLOCKED "test data not on Dev", see step 1). AP2559_008 – _010: new inventory vehicle `/vehicle/new/edit/PASSENGER?_locale=en` → `/vehicle/{vehicleId}/details` → **Create quote** (the `fromVehicleId` entry) → client form → `/quote/{id}/details`. Never the bare `/quote/new/client` entry. Then the quote page header **"Generate Contract"** → the check-out page `/quote/{id}/checkout` (H1 "Checkout quote #{id}") | `navigation` → `domain` (quote-creation.md, Dev 2026-11-01 – 2026-11-15) |
| **Page under test** | The check-out page `/quote/{id}/checkout`: its vehicle card and edit modal (AP2559_006, _007) and the **card headings** of the whole page (AP2559_008 – _010). If the header button lands on another check-out page of the quote (for example an AP-2567 wizard step), record its address and heading, then also open `/quote/{id}/checkout?_locale=en` directly and judge REQ-006 on every check-out page shown — without submitting anything | Requirements analysis REQ-006; test plan §9 |
| **Why AP2559_006 and _007 are BLOCKED** | **Q-015 (Blocking, Open, posted on AP-2559 on 2026-11-19, comment 19597).** AP-2567 says an invalid vehicle sends the dealer to a separate "Vehicle checkout page (Step 1)"; AP-2559 says the error is in the Vehicle card and the edit opens a modal. Until the author answers, AC 5 cannot be judged. If s4 opens these pages for another reason, what it sees is an **observation only** — never a PASS or FAIL, never used to choose a Story. **REQ-006 (AP2559_008 – _010) is not affected and runs now** | Requirements analysis Q-015; Gate A rule A2 |
| **REQ-006 judged result** | On the check-out page of a quote with **no GAP and no Creditor insurance**, **no card headed "Financing information"** is shown. That is the only PASS / FAIL check. A visible card headed **"Financing"** (the AC 5 image shows one) is **record-only** (Q-012): record its heading and contents word for word; it is reported in the s7 comment and is never a FAIL on its own. The "Financing company" select inside a product card (e.g. the Extended warranty card) is **not** that card and is not judged | Requirements analysis REQ-006, Q-012 |
| **Record-only / record-and-accept rules** | *Record-only* (Judgement + Open — Q-006, Q-008, Q-012) and *record-and-accept* (Accepted — Q-010, Q-011, Q-013) steps record what the build shows and pass unless there is an **objective fault**: an HTTP 5xx, an error page, a value lost, a value stored or shown different from what was typed, a value nobody typed (record-and-accept also fails where AP-2559's AC text states a different result). Set-up is judged on saved state (a product row with its amount, the financing line on the quote page), never on a flash message's wording | Test plan §3.2; checklist 2.5 |
| **Viewport** | 1280 × 800 | `navigation` |
| **Environment** | **Dev** (v2dev) — dealer portal address from the `env` source's "Dev Environment" section. Write "Environment: Dev" in the execution log header | `env`, registry `execution_env` |
| **Login** | The shared dealer account (dealer 1380) named in the `env` source's Dev section; the password is read there at run time and never written into the log | `env` |
| **Test data** | Every vehicle, client, quote, financing and product is created by the case itself (see *Shared build values*). **Never used:** vehicle 915, vehicles 1370–1377, any VIN, quote or client of another ticket (e.g. VINs `…NC518…`, `…NC551…`; quotes 6276, 6533–6544, 6557–6566, 6593–6602, 6703–6711, 6856–6857). Never pick a record by "newest" | `test-data`, `domain` |
| **Language** | English — add `?_locale=en` to addresses. The technical-error page is French ("Erreur — Désolé, l'application éprouve des difficultés techniques") whatever the setting | `navigation`, `domain` |
| **Known defects on the path** | AP-2532 (a warranty on a quote without financing asks for a Financing company — an error in the Extended warranty card, not judged here), AP-2556 (inventory price shown instead of the quote price — never change the price), AP-2538 (raw codes in the GAP / Creditor financing card — relevant to AP2559_010's recorded card), AP-2552 (engine size unit). A **set-up** step that hits one is **BLOCKED naming the bug**; the same fault at the step under test is a FAIL (Gate C links it) | tracker; requirements analysis |
| **Leaves behind** | AP2559_006 – _007: one vehicle (with the VIN typed in the modal, and any Price / Delivery date the modal required, if the save works) and one quote with an Extended warranty, no contract; a client on _007 only. AP2559_008 – _010: one vehicle, client and quote each with an Extended warranty, a financing on _008 and _010, a GAP quote on _010; **no contract** and **no submit**. The `cleanup` source is missing — nothing is removed. Record every vehicle id, VIN, quote id and client email in the execution log | `cleanup` (missing) |

**Shared build values — quote with a vehicle that has no VIN (AP2559_006, _007).** Open
`/quote/new/edit-vehicle?_locale=en` ("Create a quote"), keep Vehicle type "Passenger", and enter:
Quote name `AP2559-{NNN}`, **leave VIN empty** and do **not** click "Décoder", Brand `Toyota` (wait
about 1.5 s for Model to reload), Model `Corolla`, Year `2022` → **Save**. Expected:
`/quote/{id}/details` with the vehicle Toyota Corolla 2022; record the quote id, and the vehicle id
from the vehicle link (`/vehicle/{vehicleId}/details`), whose VIN line is empty.

**Shared build values — vehicle with a VIN and its quote (AP2559_008 – _010).** Open
`/vehicle/new/edit/PASSENGER?_locale=en` ("Add a vehicle") and enter: VIN `2T1BURHE0NC559{NNN}`
(`{NNN}` = the case number, e.g. `…559008`), Brand `Toyota` (wait about 1.5 s for Model to reload),
Model `Corolla`, Year `2022`, Vehicle Price `20000`, Kilometers `15000`, Condition "used", Fuel type
"GASOLINE", Transmission "Automatic", Cylinders `4`, Engine size `1.8`, Engine size unit "Litre",
Designation "Particular" → **Save**. Expected: `/vehicle/{vehicleId}/details` with "Vehicle saved";
record the vehicle id. If the VIN is refused as already used, add 100 to `{NNN}` (e.g. `…559108`),
record it and continue. Then click **Create quote** and fill the client (below) → **Save**. Expected:
`/quote/{id}/details`; record the quote id.

**Shared build values — client.** First name `Vehicle`, Last name `Card2559-{NNN}`, Email
`client.stage.2559{NNN}@yopmail.com`, Address `300 Rue Test`, City `Montréal`, Province `Québec`,
Postal code `H2X 1Y4`, Home phone `514-555-0{NNN}` (dashed), Work phone `514-555-1{NNN}`, tick the
consent box "I confirm that I have provided a copy of FORM-L25, …" if shown (leave "Send a copy of
the privacy policy…" unticked) → **Save**. On a vehicle-first quote (AP2559_007) the form is the
quote's client form `/quote/{id}/client?_locale=en`; if the quote offers none, record that and
continue without a client — the client is not judged by AP-2559.

**Shared build values — Extended warranty.** On `/quote/{id}/details` click the red "+" on the
Extended warranty row → modal. If the modal opens its vehicle form expanded (a vehicle with no
kilometres — AP2559_006, _007), enter Kilometers `15000`, Fuel type "GASOLINE" → **Update vehicle**
(do not change Brand, Model or Year). Then program "Automation Test Program", term "20m/20000km" (if
absent, the first program and term listed — record them), Sale price `1500` → **Save**. Expected:
the Extended warranty row shows an amount and a "⋯" menu, and no contract number.

**Shared build values — financing (AP2559_008, _010).** On `/quote/{id}/details` click "Add a
financing" (or open `/quote/{id}/financing?_locale=en`) and enter: Date of birth `1985-06-15`,
Province "Québec", Type "Financing", Net amount financed `25000`, Residual `0`, Payment frequency
"Monthly", Term months `60`, Interest rate `6.99`, Financing company "AutoCapital Canada" (if absent,
the first company listed — record its name) → **Save**. Expected: `/quote/{id}/details` shows the
financing (e.g. "Financing · 60 months · 25,000.00$ · AutoCapital Canada").

**Timing and evidence notes:** an HTTP status is not visible in a screenshot: wherever a step judges
one, save the request lines (method, address, status only — never cookies, tokens or credentials)
to `{TC_ID}-step{N}-network.txt` next to the screenshots. A step that checks a saved value survives a
reload also saves `{TC_ID}-step{N}-values.txt` (capture time and the values read). Every
`[Verification]` step needs a screenshot.

**Known blockers:**

| # | Missing fact | Affects | Status |
|---|---|---|---|
| 1 | Which Story governs the vehicle part of the check-out page — AP-2559's Vehicle card with its error box and edit modal, AP-2567's Vehicle step page, or both (Q-015) | AP2559_006, AP2559_007 (and AP2559_001 – _005 in file 1; AP2559_011 in file 3) | Open — Q-015 (Blocking), asked on AP-2559 on 2026-11-19, comment 19597 |

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2559_006 | Saving a VIN in the edit modal flashes success, clears the Vehicle card error and keeps the other errors listed | Functional | High | BLOCKED |
| AP2559_007 | A VIN saved from the check-out edit modal is kept exactly as typed after the page is reloaded | Regression | High | BLOCKED |
| AP2559_008 | The check-out page of a financed quote with only an Extended warranty shows no "Financing information" card | Functional | High | PASS |
| AP2559_009 | The check-out page of a quote with no financing and no GAP or Creditor insurance shows no "Financing information" card | Edge-case | Medium | PASS |
| AP2559_010 | A financed quote with GAP insurance — record which financing card its check-out page shows | Edge-case | Low | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2559_006 — Saving a VIN in the edit modal flashes success, clears the Vehicle card error and keeps the other errors listed

| Field | Value |
|---|---|
| **TC ID** | AP2559_006 |
| **Title** | Saving a VIN in the edit modal flashes success, clears the Vehicle card error and keeps the other errors listed |
| **Requirement** | AP2559 — REQ-005, AC 5: "Given the dealer submit the vehicle information When it saves the data Then it flashes a success message, re-validates the checkout form and show error messages."; Q-011 record-and-accept (flash wording; AC image "Vehicle saved"); Q-008 record-only (modal fields) |
| **Route** | `/quote/{id}/checkout` — Checkout quote (edit modal) |
| **Type** | Functional · UI |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | Q-015 (Blocking — unanswered): AP-2559 Vehicle card vs AP-2567 Vehicle step page |
| **Executed on** | — (not executed 2026-11-23; BLOCKED by Q-015) |
| **Result** | BLOCKED — not executed: Q-015 (Blocking, Open; asked 2026-11-19 in comment 19597, no reply on 2026-11-23). Execution log execution-log_AP-2559_2026-11-23.md |

**Why this matters:** after fixing the VIN the dealer needs to see it was saved and what is still missing, without pressing "Generate Contract" again. This quote deliberately has **no client**, so the client errors are the "other errors" that must still be listed after the save (as in the AC 5 image, where the warranty card keeps 8 errors).

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `006` — Quote name `AP2559-006`, VIN **empty** at creation; **no client** |
| VIN typed in the modal | `2T1BURHE0NC559006` (17 characters) |
| Products | Extended warranty only |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380) and build the quote with a vehicle that has no VIN and the Extended warranty with the *Shared build values* for `{NNN}` = `006` — **do not add a client** | `/quote/{id}/details` shows Toyota Corolla 2022, no client, and an Extended warranty row with no contract number; VIN empty. Ids recorded. If "Create a quote" refuses the empty VIN, record the message, mark the case BLOCKED "test data not on Dev: a vehicle without a VIN cannot be made on Dev" and stop |
| 2 | [Pre-Condition] Click the header **"Generate Contract"**; if no VIN error is shown, press the check-out page's **"Generate Contract"** once. Record every card heading with its error count badge and the errors listed outside the vehicle card | The check-out page shows the VIN error in the vehicle card and at least one other error outside it (client errors, since the quote has no client); the list is recorded |
| 3 | Click the vehicle card's **"Edit"** and type `2T1BURHE0NC559006` in the modal's VIN field. If the modal shows any **other** field marked required that is empty, fill it with a stated value — Price `20000`, Delivery date = the execution date (any other: record the value used) — and record which fields had to be filled. A Price already shown is left unchanged (AP-2556). Leave every other field as it is. Click **"Save"** | The modal closes, the check-out page of this quote is shown (no error page, no HTTP 5xx) and a success flash is shown (wording recorded — Q-011, record-and-accept; the AC image shows "Vehicle saved"). The fields that had to be filled are recorded. A save refused with a message naming a field **other than the VIN** (one that was empty) is *record-and-accept* (Q-003), not a FAIL: record the field and message, fill that field as above and save once more; if it is still refused on a non-VIN field, mark the remaining steps BLOCKED "edit modal save refused on <field>" |
| 4 | [Verification] Verify the vehicle card shows "VIN: 2T1BURHE0NC559006" and no VIN error; record the card's badge and any other error it lists | Judged: the vehicle card shows the VIN **exactly** as typed and **no VIN error**. A VIN different from the typed one is an objective fault. The badge and any other vehicle-card error (e.g. a value the modal did not offer) are *record-and-accept* (Q-005 / Q-003) |
| 5 | [Verification] Without pressing "Generate Contract" again, verify the other errors recorded in step 2 are still shown, and record their cards and badges | The page has been re-validated: the errors of every section that is still invalid (at least the client errors) are still listed, with no new submit. The card each one sits in and the badge counts are recorded |

---

### AP2559_007 — A VIN saved from the check-out edit modal is kept exactly as typed after the page is reloaded

| Field | Value |
|---|---|
| **TC ID** | AP2559_007 |
| **Title** | A VIN saved from the check-out edit modal is kept exactly as typed after the page is reloaded |
| **Requirement** | AP2559 — REQ-005, AC 5 ("When it saves the data"); Q-010 (Judgement, **Accepted**) record-and-accept: where else the VIN shows (vehicle record) |
| **Route** | `/quote/{id}/checkout` — Checkout quote; `/vehicle/{vehicleId}/details` |
| **Type** | Regression · Edge-case |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | Q-015 (Blocking — unanswered): AP-2559 Vehicle card vs AP-2567 Vehicle step page |
| **Executed on** | — (not executed 2026-11-23; BLOCKED by Q-015) |
| **Result** | BLOCKED — not executed: Q-015 (Blocking, Open; asked 2026-11-19 in comment 19597, no reply on 2026-11-23). Execution log execution-log_AP-2559_2026-11-23.md |

**Why this matters:** the VIN saved here goes onto every contract of the quote. A VIN shown after the save but lost on reload, or stored with a changed character, would put a wrong identifier on real contracts.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `007` — Quote name `AP2559-007`, VIN **empty** at creation, client `client.stage.2559007@yopmail.com`, last name `Card2559-007` |
| VIN typed in the modal | `2T1BURHE0NC559007` (17 characters) |
| Products | Extended warranty only |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380) and build the quote with a vehicle that has no VIN, the client and the Extended warranty with the *Shared build values* for `{NNN}` = `007` | `/quote/{id}/details` shows Toyota Corolla 2022, client "Vehicle Card2559-007" and an Extended warranty row with no contract number; VIN empty. Ids recorded. If "Create a quote" refuses the empty VIN, record the message, mark the case BLOCKED "test data not on Dev: a vehicle without a VIN cannot be made on Dev" and stop |
| 2 | [Pre-Condition] Click the header **"Generate Contract"**; if no VIN error is shown, press the check-out page's **"Generate Contract"** once | The check-out page shows the VIN error in the vehicle card |
| 3 | Click the vehicle card's **"Edit"** and type `2T1BURHE0NC559007` in the modal's VIN field. If the modal shows any **other** field marked required that is empty, fill it with a stated value — Price `20000`, Delivery date = the execution date (any other: record the value used) — and record which fields had to be filled. A Price already shown is left unchanged (AP-2556). Leave every other field as it is. Click **"Save"** | The modal closes and the check-out page of this quote is shown with a success flash (wording recorded). The fields that had to be filled are recorded. A save refused with a message naming a field **other than the VIN** (one that was empty) is *record-and-accept* (Q-003), not a FAIL: record the field and message, fill that field as above and save once more; if it is still refused on a non-VIN field, mark the remaining steps BLOCKED "edit modal save refused on <field>" |
| 4 | [Verification] Reload `/quote/{id}/checkout?_locale=en` and read the vehicle card; save `AP2559_007-step4-values.txt` with the capture time and the VIN read | Judged on the VIN only: after the reload the vehicle card shows "VIN: 2T1BURHE0NC559007" exactly and no VIN error. An empty or different VIN is an objective fault (value lost or changed). The badge and any other vehicle-card error are recorded, not judged (Q-005 / Q-003) |
| 5 | [Verification] Open `/vehicle/{vehicleId}/details?_locale=en` and record the VIN shown there | *Record-and-accept (Q-010):* the VIN on the vehicle's own page is recorded. A VIN shown there that is neither empty nor `2T1BURHE0NC559007` (a value nobody typed) is an objective fault |

---

### AP2559_008 — The check-out page of a financed quote with only an Extended warranty shows no "Financing information" card

| Field | Value |
|---|---|
| **TC ID** | AP2559_008 |
| **Title** | The check-out page of a financed quote with only an Extended warranty shows no "Financing information" card |
| **Requirement** | AP2559 — REQ-006, Additional fixes: "Given the dealer is checking-out a quote without a GAP/Creditor insurance When the checkout page is shown Then the “Financing information” card is not visible."; Q-012 record-only (a card headed "Financing") |
| **Route** | `/quote/{id}/checkout` — Checkout quote |
| **Type** | Functional · UI · Regression |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 (Dev; 2026-11-24T02:01Z–02:02Z UTC), execution-log_AP-2559_2026-11-23.md |
| **Result** | PASS — quote 7050: no "Financing information" (and no "Financing") card on any check-out page |

**Why this matters:** a quote with a financing is the case where a financing card is most likely to appear by mistake. If it is shown on a quote with no GAP or Creditor insurance, the dealer is asked to review lender details no contract of this quote needs.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `008` — VIN `2T1BURHE0NC559008`, client `client.stage.2559008@yopmail.com`, last name `Card2559-008` |
| Financing | Yes — 25000 / 60 months / 6.99% / AutoCapital Canada |
| Products | Extended warranty only — **no GAP, no Creditor insurance** |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380) and build the vehicle, client and quote with the *Shared build values* for `{NNN}` = `008` | `/quote/{id}/details` shows Toyota Corolla 2022 (VIN `2T1BURHE0NC559008`) and client "Vehicle Card2559-008"; vehicle id and quote id are recorded |
| 2 | [Pre-Condition] Add the **financing** and the **Extended warranty** with the *Shared build values* | The quote page shows the financing line (AutoCapital Canada, 25,000.00$, 60 months) and an Extended warranty row with an amount and no contract number; the Gap Insurance and Creditors insurance rows have no amount |
| 3 | Click the header **"Generate Contract"** on `/quote/{id}/details?_locale=en` and record the address it lands on; if it is not `/quote/{id}/checkout`, also open `/quote/{id}/checkout?_locale=en`. Do not press any submit button | The check-out page of this quote is shown without an error page or HTTP 5xx; every address visited is recorded |
| 4 | [Verification] Record every card heading on each check-out page shown (in page order), and verify none of them is "Financing information" | **No card headed "Financing information"** is shown on any check-out page of this quote. The full list of card headings is recorded |
| 5 | [Verification] If a card headed "Financing" (or any other card with lender details) is shown, record its heading and contents word for word | *Record-only (Q-012):* a "Financing" card is recorded with its heading and contents for the s7 comment and is **not** a FAIL on its own. Objective faults still fail: lender values different from the financing saved in step 2 (e.g. another company, amount or term) |

---

### AP2559_009 — The check-out page of a quote with no financing and no GAP or Creditor insurance shows no "Financing information" card

| Field | Value |
|---|---|
| **TC ID** | AP2559_009 |
| **Title** | The check-out page of a quote with no financing and no GAP or Creditor insurance shows no "Financing information" card |
| **Requirement** | AP2559 — REQ-006, Additional fixes: "Given the dealer is checking-out a quote without a GAP/Creditor insurance When the checkout page is shown Then the “Financing information” card is not visible."; Q-012 record-only |
| **Route** | `/quote/{id}/checkout` — Checkout quote |
| **Type** | Edge-case · Functional · UI |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 (Dev; 2026-11-24T02:02Z–02:03Z UTC), execution-log_AP-2559_2026-11-23.md |
| **Result** | PASS — quote 7051: no "Financing information" (and no "Financing") card on any check-out page |

**Why this matters:** a quote with no financing at all is the simplest quote a dealer checks out. An empty financing card here would show blank lender fields and suggest something is missing when nothing is.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `009` — VIN `2T1BURHE0NC559009`, client `client.stage.2559009@yopmail.com`, last name `Card2559-009` |
| Financing | **None** |
| Products | Extended warranty only — **no GAP, no Creditor insurance** |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380) and build the vehicle, client and quote with the *Shared build values* for `{NNN}` = `009` | `/quote/{id}/details` shows Toyota Corolla 2022 (VIN `2T1BURHE0NC559009`) and client "Vehicle Card2559-009"; ids recorded |
| 2 | [Pre-Condition] Add the **Extended warranty** with the *Shared build values* — **do not add a financing** | The quote page shows an Extended warranty row with an amount and no contract number, and no financing line |
| 3 | Click the header **"Generate Contract"** on `/quote/{id}/details?_locale=en` and record the address it lands on; if it is not `/quote/{id}/checkout`, also open `/quote/{id}/checkout?_locale=en`. Do not press any submit button | The check-out page of this quote is shown without an error page or HTTP 5xx; every address visited is recorded |
| 4 | [Verification] Record every card heading on each check-out page shown (in page order), and verify none of them is "Financing information" | **No card headed "Financing information"** is shown on any check-out page of this quote. The full list of card headings is recorded |
| 5 | [Verification] If a card headed "Financing" (or any other card offering lender fields) is shown, record its heading and contents word for word. A "Financing company" select inside the Extended warranty card is noted but is not that card | *Record-only (Q-012):* recorded for the s7 comment, not a FAIL on its own. Objective faults still fail: lender values shown that nobody entered on this quote |

---

### AP2559_010 — A financed quote with GAP insurance — record which financing card its check-out page shows

| Field | Value |
|---|---|
| **TC ID** | AP2559_010 |
| **Title** | A financed quote with GAP insurance — record which financing card its check-out page shows |
| **Requirement** | AP2559 — REQ-006 converse; Q-013 (Judgement, **Accepted** — no Story/Task defines the card for a quote **with** GAP / Creditor insurance): record-and-accept |
| **Route** | `/quote/{id}/checkout` — Checkout quote |
| **Type** | Edge-case |
| **Priority** | Low |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 (Dev; 2026-11-24T02:03Z–02:05Z UTC), execution-log_AP-2559_2026-11-23.md |
| **Result** | PASS (record-and-accept) — quote 7052: Summary shows a card headed "Financing" whose values match the saved financing; no "Financing information" card |

**Why this matters:** REQ-006 only says when the card is hidden. Recording what a GAP quote shows gives the author the other half of the picture — a page that never shows any financing card would pass REQ-006 and still leave GAP contracts without their lender details.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `010` — VIN `2T1BURHE0NC559010`, client `client.stage.2559010@yopmail.com`, last name `Card2559-010` |
| Financing | Yes — 25000 / 60 months / 6.99% / AutoCapital Canada |
| Products | Extended warranty and **GAP insurance** (Gap Term `60`) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380) and build the vehicle, client and quote with the *Shared build values* for `{NNN}` = `010`, then add the **financing** and the **Extended warranty** | `/quote/{id}/details` shows Toyota Corolla 2022 (VIN `2T1BURHE0NC559010`), client "Vehicle Card2559-010", the financing line and an Extended warranty row with no contract number; ids recorded |
| 2 | [Pre-Condition] Click the red "+" on the **Gap Insurance** row, wait for the modal to load (the text "Interest rate" or the collapsed financing line), and in "Gap Insurance Quote" set Rate table "TGGAP", Language "English", Tax exempt "No", Gap Term `60` → **Get Quote** | The quote page reloads and the Gap Insurance row shows a premium and no contract number (wording of the flash recorded only) |
| 3 | Click the header **"Generate Contract"** on `/quote/{id}/details?_locale=en` and record the address it lands on; if it is not `/quote/{id}/checkout`, also open `/quote/{id}/checkout?_locale=en`. Do not press any submit button | The check-out page of this quote is shown without an error page or HTTP 5xx; every address visited is recorded |
| 4 | [Verification] Record every card heading on each check-out page shown (in page order), and whether a card headed "Financing information" or "Financing" is shown | *Record-and-accept (Q-013):* the headings are recorded and accepted; whether a financing card is shown here is never a FAIL |
| 5 | [Verification] If a financing card is shown, record its contents and compare them with the financing saved in step 1 | *Record-and-accept:* contents recorded. Objective faults fail: lender values different from the saved financing (company, 25,000.00$, 60 months, 6.99%). Raw codes instead of labels are linked to known bug AP-2538, not re-filed |
