# Test Cases — AP2428 (File 3 of 4)

**Project:** Avantage Plus v2 — AP-2428 Dealer Permaplate Contract
**Requirement:** AP2428 — Negative and edge cases on the contract page, and stored contract values (REQ-001, REQ-002, REQ-003, REQ-006, REQ-008)
**Source:** `requirements/AP-2428-dealer-permaplate-contract.md` · `qa-artifacts/1-requirements-analysis/AP-2428_requirements-analysis.md` · `qa-artifacts/2-test-plan/AP-2428_test-plan.md` (v2.0)
**Date:** 2026-11-01 · **Redesigned:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**Revisions:**

| Date | Change |
|---|---|
| 2026-11-02 | s4 worker: the clear-text login and password in the Execution Context **Login** row were replaced with a reference to the `env` source (credential policy). No step or expected result changed |
| 2026-11-19 | Redesign for the next design pass (plan rule P11 resume). Environment changed to **Dev**. Q-005 and Q-006 Accepted → record-and-accept (AP2428_011 refusal message, AP2428_013 redirect). AP2428_012 no longer depends on the PDF (AP-2512): it reads the address on the contract page `/quote/{id}/permaplate-contract` and records the client record, where AP-2545 (later Story, D-3) and the 2026-11-02 observation disagree. Every submit chooses Financing company "AutoCapital Canada". AP2428_014 pages through the dealer contract list and uses option 20 explicitly. Statuses reset to `Not Run`. Previous results (Dev, 2026-11-02): 011 PASS, 012 FAIL (PDF HTTP 500, AP-2512), 013 PASS, 014 PASS |
| 2026-11-19 | R2 round 1 rework 2026-11-19 (qa-reviewer, review record 2026-11-19T04:27:39Z). F-2: AP2428_012 step 5 no longer passes on "no error" when the contract page shows no address — it tries the PDF link once, and if that shows no address or answers HTTP 5xx (AP-2512) the case is BLOCKED. F-3: AP2428_011 and AP2428_013 step 4 record a different message or landing page that still refuses the action for Q-006 / Q-005, not failed. AP2428_014 unchanged |

**TC Range:** AP2428_011 to AP2428_014 (4 test cases)
**Coverage:** Negative · Edge-case · Regression

---

## Execution Context

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer; Admin for AP2428_014 steps 2 and 4 | `navigation` |
| **Entry route** | `/vehicle/915/details` → **Create quote** → `/quote/{id}/details` → "Summary of products" → **Esthetic protection** row → **⋯** → **Generate Contract** → `/quote/{id}/permaplate-create-contract`. After generation the row shows the contract number linked to `/quote/{id}/permaplate-contract` and a PDF icon link. Dealer contract list `/permaplate-contracts` ("Esthetic protection contracts": VIN · Client name · Client phone · Contract cost price · Actions), **paged** on the current Dev build. Client form of a quote `/quote/{id}/client`. Admin Permaplate catalogue `/admin/permaplate` → `/admin/permaplate/3/details` → option form `/admin/permaplate/3/option/{optionId}/edit` (field "Dealer Cost", `permaplate_option[dealerCost]`; Save → "Option saved successfully") | `navigation` → `domain` quote-creation.md (Dev 2026-11-02, 2026-11-08); batch hand-off 2026-11-19 |
| **Page facts (Dev)** | The VIN input `#permaplate_contract_vehicleVIN` sits in the collapsed "Vehicle details" panel — click "Vehicle details" to reach it. The owner card holds the client form's inputs (Last name required). Financing company is required; blank is refused with "This value should not be blank." | `domain` quote-creation.md (2026-11-08, 2026-11-15) |
| **Viewport** | 1280 × 800 | `navigation` |
| **Environment** | **Dev** — `https://v2dev.garantieavantageplus.ca/` (registry `execution_env: Dev`) | `env` → "Dev Environment" section |
| **Login** | Dealer `/login` and Admin `/admin/login`, the shared QA accounts of the `env` "Dev Environment" section. Read at run time, typed only into the login form, never written into the log or this file | `env` |
| **Test data** | Vehicle 915 — Ford Focus 2008, VIN `1FAHP35NX8W239204`, 5000 km, read-only. Financing company "AutoCapital Canada". Option **20** "Antirouille – Rust+Sound (combo)" of product 3 "10 ans", Dealer Cost **80.00** on Dev (2026-11-02) — **Configuration**, changed and restored inside AP2428_014. Inboxes `client.stage.2428011@yopmail.com` and `client.stage.2428012@yopmail.com` (if refused, add 100 and record it) | `test-data`, `domain` |
| **Known open bugs** | **AP-2512** (High) — the contract PDF download answers HTTP 500. Only AP2428_012 step 5 opens the PDF, once, and only when the contract page shows no address; an HTTP 5xx there makes AP2428_012 BLOCKED, not FAIL | `qa-artifacts/5-testing-report/AP-2428_bug-report.md` |
| **Language** | EN (`?_locale=en` on the first dealer address) | `domain` |
| **Leaves behind** | AP2428_011: a client and a quote with Esthetic protection saved and no contract. AP2428_012: a client, a quote, a Permaplate contract and its invoice. AP2428_013 and AP2428_014 create nothing; AP2428_014 restores the Dealer Cost it changes. Record every id | `cleanup` (missing — recorded here) |

**Known blockers:** None.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2428_011 | Submitting the contract page with Last name and VIN cleared is refused with a message and creates no contract | Negative | Medium | PASS |
| AP2428_012 | An address edited on the contract page is the address the generated contract carries | Edge-case | Medium | BLOCKED |
| AP2428_013 | A quote whose contract was already generated offers no second Generate Contract and its contract page address sends the dealer back | Edge-case | Medium | PASS |
| AP2428_014 | An existing contract keeps its cost price after an administrator changes the option's Dealer Cost | Regression | Medium | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2428_011 — Submitting the contract page with Last name and VIN cleared is refused with a message and creates no contract

| Field | Value |
|---|---|
| **TC ID** | AP2428_011 |
| **Title** | Submitting the contract page with Last name and VIN cleared is refused with a message and creates no contract |
| **Requirement** | AP2428 — REQ-002, REQ-003, REQ-006; record-and-accept for Q-006 (Accepted: blank Last name or VIN is refused with "This value should not be blank." and no contract is made) |
| **Route** | `/quote/{id}/details` → Esthetic protection row ⋯ → Generate Contract |
| **Type** | Negative |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 — Environment: Dev (stlc-worker, batch 2026-11-23) |
| **Result** | PASS — "This value should not be blank." at Last name and VIN; no contract (quote 6916). Log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2428_2026-11-23.md` |
| **Revisions** | 2026-11-19 — Q-006 Accepted: the refusal message and "no contract" are now asserted; VIN reached through "Vehicle details"; Financing company chosen so only the two cleared fields can cause the refusal. 2026-11-19 — R2 round 1 rework 2026-11-19 (qa-reviewer, review record 2026-11-19T04:27:39Z) F-3: a different refusal message or landing page is recorded for Q-006, not failed |

**Why this matters:** A contract without an owner name or VIN cannot identify what it
protects, yet it would still raise an invoice.

**Test Data:**

| Variable | Value |
|---|---|
| Client email | `client.stage.2428011@yopmail.com` (if refused, `client.stage.2428111@yopmail.com`; record it) |
| First name / Last name | `Vide` / `Champs2428` |
| Address / City / Province / Postal code | `789 boul. René-Lévesque` / `Montréal` / "Québec" / `H3B 1X9` |
| Home phone / Work phone | `5145550300` / `5145550301` |
| Delivered at / Price | The run date (UTC) / `20000` |
| Permaplate selection | Term "10 ans" and every enabled option |
| Financing company | "AutoCapital Canada" |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal, open `/vehicle/915/details?_locale=en`, click **Create quote**, enter the client Test Data values, tick "I agree to the policy" → **Save**; at `/quote/{id}/vehicle` keep vehicle 915, set Delivered at = the run date and Price `20000` → **Save** | `/quote/{id}/details` loads for `Vide Champs2428`; quote id recorded |
| 2 | [Pre-Condition] At `/quote/{id}/permaplate` click the "10 ans" label, tick every enabled option → **Save**; then Esthetic protection row **⋯** → **Generate Contract**; choose Financing company "AutoCapital Canada" | The contract page opens with every value prefilled and the company chosen |
| 3 | Clear "Last name"; click **"Vehicle details"** and clear the VIN; click **Generate Contract**. If the browser's own "fill in this field" bubble stops the submit, record it and treat it as a refusal | The response is recorded: every message word for word, the address the browser is on, and whether the other values are kept |
| 4 | [Verification] Verify no error page or HTTP 5xx appeared, the page stayed on the contract page with "This value should not be blank." at the cleared field(s) (or the browser's required-field bubble stopped the submit), and back on `/quote/{id}/details` the Esthetic protection row still offers **⋯** → Generate Contract with no contract number | The blank fields are refused and no contract is created (Q-006 Accepted). A different message or landing page that still refuses the action is recorded for Q-006, not failed. An error page, a contract number on the row, or a redirect to the details page with a success message is a FAIL |

---

### AP2428_012 — An address edited on the contract page is the address the generated contract carries

| Field | Value |
|---|---|
| **TC ID** | AP2428_012 |
| **Title** | An address edited on the contract page is the address the generated contract carries |
| **Requirement** | AP2428 — REQ-003, REQ-006 (AC 1: the form is there "to confirm the selection and other details"). Where the edit lands — Q-006 (Accepted for the 2026-11-02 build: the client record is not updated) conflicts with AP-2545 (later Story, QC): "WHEN a dealer generates a contract and is succesfull. THEN it update the quote’s client information". Because the two sources disagree, the client record is **recorded only** here; AP-2545 is judged in its own run, and the conflict goes to the next analysis run |
| **Route** | `/quote/{id}/details` → Esthetic protection row ⋯ → Generate Contract → contract-number link `/quote/{id}/permaplate-contract` |
| **Type** | Edge-case |
| **Priority** | Medium |
| **Status** | BLOCKED |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 — Environment: Dev (stlc-worker, batch 2026-11-23) |
| **Result** | BLOCKED — No screen shows the contract's stored address (contract page shows none; PDF AP-2512) — quote 6917, PNA-0000000032. Log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2428_2026-11-23.md` |
| **Revisions** | 2026-11-19 — the address is read on the contract page reached by the contract-number link, not on the PDF (AP-2512 is re-tested by AP2428_010 only); client record recorded only (Q-006 vs AP-2545); Financing company chosen. 2026-11-19 — R2 round 1 rework 2026-11-19 (qa-reviewer, review record 2026-11-19T04:27:39Z) F-2: when the contract page shows no address, the PDF is tried once; if neither shows the stored address the case is BLOCKED, never PASS |

**Why this matters:** A dealer may correct an address on this page. If the contract kept
the old address, or showed an address nobody typed, the client's legal contract would be
wrong.

**Test Data:**

| Variable | Value |
|---|---|
| Client email | `client.stage.2428012@yopmail.com` (if refused, `client.stage.2428112@yopmail.com`; record it) |
| First name / Last name | `Adresse` / `Modifiee2428` |
| Original address / City / Province / Postal code | `10 rue Ontario Est` / `Montréal` / "Québec" / `H2X 1G8` |
| Edited address on the contract page | `99 avenue du Parc` |
| Home phone / Work phone | `5145550400` / `5145550401` |
| Delivered at / Price | The run date (UTC) / `20000` |
| Financing company | "AutoCapital Canada" |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal, open `/vehicle/915/details?_locale=en`, click **Create quote**, enter the client Test Data values (original address), tick "I agree to the policy" → **Save**; at `/quote/{id}/vehicle` keep vehicle 915, set Delivered at = the run date and Price `20000` → **Save** | `/quote/{id}/details` loads for `Adresse Modifiee2428`; quote id recorded |
| 2 | [Pre-Condition] At `/quote/{id}/permaplate` click the "10 ans" label, tick every enabled option → **Save**; then Esthetic protection row **⋯** → **Generate Contract** | The contract page opens with Address = `10 rue Ontario Est` |
| 3 | Replace Address with `99 avenue du Parc`, choose Financing company "AutoCapital Canada" and click **Generate Contract** | The browser returns to `/quote/{id}/details` with a success message (recorded word for word); no error page |
| 4 | Click the contract number in the Esthetic protection row and record every owner value the page `/quote/{id}/permaplate-contract` shows; then open `/quote/{id}/client` and record the client's address (do not save) | Both addresses recorded |
| 5 | [Verification] Verify no step showed an error page, and the contract page shows the address `99 avenue du Parc`. If the contract page shows no address at all, click the PDF link in the Esthetic protection row once and record the address it shows, or its HTTP status | The contract carries the address typed on the contract page — on the contract page, or on the PDF when the contract page shows none. `10 rue Ontario Est`, an empty address field, or an address nobody entered is a FAIL. If the contract page shows no address and the PDF also shows none or answers HTTP 5xx (open bug **AP-2512**), the case is **BLOCKED** "no screen shows the contract's stored address (contract page shows none; PDF AP-2512)", not PASS. The client record's address is recorded only (Q-006 vs AP-2545) |

---

### AP2428_013 — A quote whose contract was already generated offers no second Generate Contract and its contract page address sends the dealer back

| Field | Value |
|---|---|
| **TC ID** | AP2428_013 |
| **Title** | A quote whose contract was already generated offers no second Generate Contract and its contract page address sends the dealer back |
| **Requirement** | AP2428 — REQ-001; record-and-accept for Q-005 (Accepted: once a contract exists the control is gone and the direct URL redirects to quote details) |
| **Route** | `/quote/{id}/details` |
| **Type** | Edge-case |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 — Environment: Dev (stlc-worker, batch 2026-11-23) |
| **Result** | PASS — No second-contract control; direct URL redirects to details. Log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2428_2026-11-23.md` |
| **Revisions** | 2026-11-19 — Q-005 Accepted: the missing control and the redirect are now asserted; the contract-number link is recorded. 2026-11-19 — R2 round 1 rework 2026-11-19 (qa-reviewer, review record 2026-11-19T04:27:39Z) F-3: a different message or landing page that still refuses is recorded for Q-005, not failed |

**Why this matters:** If the control were still offered after a contract exists, a dealer
could create, and be billed for, a second contract on the same sale. The case never
submits a second time, so it leaves no duplicate on Dev.

**Test Data:**

| Variable | Value |
|---|---|
| Quote | "AP2428 quote A" with the contract generated in AP2428_009. If AP2428_009 made no contract, this case is BLOCKED by that result |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal and open "AP2428 quote A" at `/quote/{id}/details` | The Esthetic protection row shows the contract number and the PDF link from AP2428_009 |
| 2 | Record every control in the Esthetic protection row (contract-number link, PDF link, any ⋯ menu and its items) and the buttons on `/quote/{id}/permaplate` | Controls recorded |
| 3 | Open `/quote/{id}/permaplate-create-contract` directly by URL and record the address the browser lands on and any message. Do **not** click Generate Contract | Response recorded |
| 4 | [Verification] Verify the Esthetic protection row offers no "Generate Contract" item, the direct URL lands on `/quote/{id}/details` without the contract page, and no step showed an error page or HTTP 5xx | No second-contract control; the direct URL sends the dealer back to quote details (Q-005 Accepted); no error page. A different message or landing page that still refuses the action is recorded for Q-005, not failed. A contract page that opens again, or an error page, is a FAIL. Whether the Permaplate page can still be edited is recorded only |

---

### AP2428_014 — An existing contract keeps its cost price after an administrator changes the option's Dealer Cost

| Field | Value |
|---|---|
| **TC ID** | AP2428_014 |
| **Title** | An existing contract keeps its cost price after an administrator changes the option's Dealer Cost |
| **Requirement** | AP2428 — REQ-008 (comment by Ken Nguyen, 2026-08-06: "Using joins can create issues if the admin changes the values in the backend and will cascade all the existing contracts") |
| **Route** | `/permaplate-contracts` (dealer) · `/admin/permaplate/3/option/20/edit` (admin) |
| **Type** | Regression |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 — Environment: Dev (stlc-worker, batch 2026-11-23) |
| **Result** | PASS — Cost price stayed 225.00$ at Dealer Cost 90.00; restored to 80.00. Log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2428_2026-11-23.md` |
| **Revisions** | 2026-11-19 — option 20 named; the dealer list is paged, so the row is found by paging (or the list's search); the contract page reached by the contract-number link replaces the PDF as the second place to read; restore kept in the same case |

**Why this matters:** The reporter asked for each contract to keep its own copy of option
values and prices, so that a later admin price change does not rewrite contracts already
sold. The admin change is shared configuration, so it is restored in the same case.

**Test Data:**

| Variable | Value |
|---|---|
| Contract | The contract generated in AP2428_009 on "AP2428 quote A" for `Perma Contrat2428`, VIN `1FAHP35NX8W239204`. If AP2428_009 made no contract, this case is BLOCKED by that result |
| Option to change | Option 20 "Antirouille – Rust+Sound (combo)" of product 3 "10 ans" (one of the options on the contract) |
| Temporary Dealer Cost | Original value + `10.00` (expected 80.00 → 90.00) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal, open `/permaplate-contracts`, find the row for `Perma Contrat2428` with VIN `1FAHP35NX8W239204` (page through `?page=N`, or use the list's search if it has one) and record its Contract cost price; then open "AP2428 quote A", click its contract number and record the option names and every amount the contract page shows | Cost price, option names and amounts recorded |
| 2 | [Pre-Condition] Sign in to the Admin portal, open `/admin/permaplate/3/option/20/edit`, record "Dealer Cost", set it to original + `10.00` → **Save** | "Option saved successfully"; the option shows the new value; the original is recorded |
| 3 | In the Dealer portal reload the same `/permaplate-contracts` page and record the row's Contract cost price; reload the contract page and record its option names and amounts | Values recorded |
| 4 | In the Admin portal open `/admin/permaplate/3/option/20/edit`, set "Dealer Cost" back to the original value → **Save** | "Option saved successfully"; the option shows its original Dealer Cost again |
| 5 | [Verification] Verify the Contract cost price and the contract page's option names and amounts from step 3 equal those from step 1, and the option's Dealer Cost equals the original | The existing contract did not change when the option price changed, and the option is restored. A cost price or amount that moved by 10.00 is a FAIL. If step 4 cannot restore the value, stop and report it as left behind |
