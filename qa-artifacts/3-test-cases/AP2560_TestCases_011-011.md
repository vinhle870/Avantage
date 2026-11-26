# Test Cases — AP2560 (File 3 of 3)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2560 — Quote checkout: Update client card UX (client errors inside the Client card, the reduced client form, save and re-validate)
**Source:** requirements/AP-2560-quote-checkout-update-client-card-ux.md · qa-artifacts/1-requirements-analysis/AP-2560_requirements-analysis.md · qa-artifacts/2-test-plan/AP-2560_test-plan.md (v1.0)
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2560_011 to AP2560_011 (1 test case)
**Coverage:** Negative · Edge-case

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Once this section is
complete the executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` |
| **Entry route** | "Create a quote" form `/quote/new/edit-vehicle?_locale=en` (vehicle-first; saves a quote **without a client**) → `/quote/{id}/details` → header **"Generate Contract"** → the check-out page `/quote/{id}/checkout` (H1 "Checkout quote #{id}") or whatever page the build shows (recorded) | `navigation` → `domain` (quote-creation.md, Dev 2026-11-01, 2026-11-07, 2026-11-15) |
| **Page under test** | The **Client card** of the check-out page (the card headed "Client"), its add / edit control and the client form it opens; the other cards on the same page (Vehicle, Extended warranty, "Summary of products") only as places where a client error must **not** appear | Requirements analysis |
| **Two QC Stories describe this page** | AP-2560 (this ticket) and the later Story AP-2567 ("Quote checkout : Add a step wizard", also in QC) read differently on three points. Every expected result below is written to hold under **both**. **Which "Generate Contract" starts the check (Q-003), where the dealer is taken after saving (Q-010) and whether an error count is shown (Q-005) are record-only.** AP-2567's step indicator and redirects are never asserted here, and the build never decides which Story is right | Requirements analysis Q-003, Q-005, Q-010 |
| **Q-001 (Blocking)** | Whether the client form is a **modal** (AP-2560) or the **Client step page** (AP-2567) is BLOCKED until the author answers (posted on AP-2560 on 2026-11-19, comment 19599). Only AP2560_007 asserts it. Every other case records the container it sees and never judges it | Requirements analysis Q-001; Gate A rule A2 |
| **Record-only rule** | A step marked *record-only* (Judgement + Open — Q-002, Q-003, Q-004, Q-005, Q-010) records what the build shows and passes unless there is an **objective fault**: an HTTP 5xx, an error page, a value lost, a value stored or shown different from what was typed, a value nobody typed. One objective check always applies: **an error count, when shown on the Client card, equals the number of client error messages listed** | Requirements analysis Step 1c; checklist 2.5 |
| **Record-and-accept rule** | A step marked *record-and-accept* (Accepted — Q-006, Q-007, Q-008, Q-011, Q-012, Q-013) records what the build shows and accepts it. It fails only on an objective fault, or where AP-2560's AC text states a different result. Set-up is judged on saved state (the vehicle and product row on the details page, the client name), never on a flash message's wording | Test plan §3.2; checklist 2.5 |
| **Viewport** | 1280 × 800 | `navigation` |
| **Environment** | **Dev** (v2dev) — dealer portal address from the `env` source's "Dev Environment" section. Write "Environment: Dev" in the execution log header | `env`, registry `execution_env` |
| **Login** | The shared dealer account (dealer 1380) named in the `env` source's Dev section; the password is read there at run time and never written into the log | `env` |
| **Test data** | Every vehicle, quote, client and product is created by the case itself (see *Shared build values*). **Never used:** vehicle 915, vehicles 1370–1377, any inbox, VIN or quote of another ticket (e.g. `client.stage.2559NNN`, VINs `…NC559…`, `…NC544…`, `…NC550…`; quotes 6276, 6533–6544, 6557–6566, 6593–6602, 6703–6711, 6856–6857). Never pick a record by "newest" | `test-data`, `domain` |
| **Language** | English — add `?_locale=en` to addresses. The technical-error page is French ("Erreur — Désolé, l'application éprouve des difficultés techniques") whatever the setting | `navigation`, `domain` |
| **Known defects on the path** | AP-2532 (a warranty on a quote without financing asks for a Financing company — the Extended warranty card may list that error; it is that card's own error), AP-2556 (the vehicle price shown is the inventory price), AP-2552 (engine size unit). A **set-up** step that hits one is **BLOCKED naming the bug**; the same fault at the step under test is a FAIL (Gate C links it) | tracker; requirements analysis |
| **Leaves behind** | Per case: one vehicle, one quote `AP2560-{NNN}` with an Extended warranty and **no contract**, and the client the case types (none in AP2560_001 until it ends). The `cleanup` source is missing — nothing is removed. Record every vehicle id, VIN, quote id and client email in the execution log | `cleanup` (missing) |

**Shared build values — quote with no client (one per case).** Open
`/quote/new/edit-vehicle?_locale=en` ("Create a quote"), keep Vehicle type "Passenger", and enter:
Quote name `AP2560-{NNN}` (`{NNN}` = the case number), VIN `2T1BURHE0NC560{NNN}` (or **empty** where
the case says so) and do **not** click "Décoder", Brand `Toyota` (wait about 1.5 s for Model to
reload), Model `Corolla`, Year `2022` → **Save**. Expected: `/quote/{id}/details` with the vehicle
Toyota Corolla 2022 and **no client**; record the quote id and the vehicle id from the vehicle link
(`/vehicle/{vehicleId}/details`).

**Shared build values — Extended warranty.** On `/quote/{id}/details` click the red "+" on the
Extended warranty row → modal. The vehicle has no kilometres, so the modal opens its vehicle form
expanded: Kilometers `15000`, Fuel type "GASOLINE" → **Update vehicle** (do not change Brand, Model
or Year). Then program "Automation Test Program", term "20m/20000km" (if absent, the first program
and term listed — record them), Sale price `1500` → **Save**. Expected: the Extended warranty row
shows an amount and a "⋯" menu, and no contract number.

**Shared build values — client values.** Wherever a case types the client (on the check-out's
client form or on `/quote/{id}/client?_locale=en`): First name `Client`, Last name
`Card2560-{NNN}`, Email `client.stage.2560{NNN}@yopmail.com`, Address `300 Rue Test`, City
`Montréal`, Province `Québec`, Postal code `H2X 1Y4`, Home phone `514-555-0{NNN}`, Work phone
`514-555-1{NNN}`; on `/quote/{id}/client` also tick the consent box "I confirm that I have provided a
copy of FORM-L25, …" if shown. A case that changes one value says so.

**Shared rule — starting contract generation.** On `/quote/{id}/details?_locale=en` click the
header **"Generate Contract"** and record the address and heading of the page shown. If that page
shows no client error and offers its own **"Generate Contract"**, press it once and wait up to
30 s. Record which button produced the client errors (Q-003, record-only). **A "Generate Contract"
missing on both the details page and the check-out is a FAIL** — no route under either Story then
reaches the errors.

**Shared rule — the vehicle is not under test.** If the build reports a vehicle error before any
client error can be seen (a page or step for the vehicle only), fix it with the build's own vehicle
edit: VIN `2T1BURHE0NC560{NNN}`, Price `25000`, Delivery date today, any other value the form asks
for recorded → **Save**, then continue. Record the order of the pages the dealer is taken through.
A vehicle error shown **on the same page** as the client errors is left as it is.

**Timing and evidence notes:** wait up to 30 s after any submit before judging. An HTTP status is
not visible in a screenshot: wherever a step judges one, save the request lines (method, address,
status only — never cookies, tokens or credentials) to `{TC_ID}-step{N}-network.txt` next to the
screenshots. Every `[Verification]` step needs a screenshot.

**Known blockers:**

| # | Missing fact | Affects | Status |
|---|---|---|---|
| 1 | Whether editing the client opens a modal (AP-2560) or the Client step page (AP-2567) (Q-001) | AP2560_007 (file 2) only | Open — Q-001 (Blocking), asked on AP-2560 on 2026-11-19, comment 19599 |

No case in this file is BLOCKED at design.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2560_011 | Saving the client form with the email left blank — record whether it is refused and confirm nothing typed is changed | Negative | Low | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2560_011 — Saving the client form with the email left blank — record whether it is refused and confirm nothing typed is changed

| Field | Value |
|---|---|
| **TC ID** | AP2560_011 |
| **Title** | Saving the client form with the email left blank — record whether it is refused and confirm nothing typed is changed |
| **Requirement** | AP2560 — REQ-004, AC block 5 ("Given the dealer submit the client information When it saves the data …"); Q-013 (Judgement, **Accepted** — no Story/Task defines an invalid save of this form): record-and-accept; a lost value or a stored value different from what was typed is still a FAIL |
| **Route** | `/quote/{id}/checkout` — Checkout quote → client form |
| **Type** | Negative · Edge-case |
| **Priority** | Low |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 (batch date; UTC clock 2026-11-24T02:09Z–02:26Z) — Dev |
| **Result** | PASS (record-and-accept, Q-013) — quote 7062: save refused with "Email: This value should not be blank." inside the form; other values kept; no client saved — see qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2560_2026-11-23.md |

**Why this matters:** a dealer in a hurry will press Save with a value missing. The form may refuse it or save a partial client; either way, what the dealer did type must not be lost or changed.

**Test Data:**

| Variable | Value |
|---|---|
| `{NNN}` | `011` — Quote name `AP2560-011`, VIN `2T1BURHE0NC560011`, **no client** at the start; client typed in the check-out's form with the *client values* for `011` **except Email (left empty)**, last name `Card2560-011` |
| Products | Extended warranty only |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dev dealer portal (dealer 1380) and build the quote with no client and the Extended warranty with the *Shared build values* for `{NNN}` = `011` | `/quote/{id}/details` shows Toyota Corolla 2022, no client, and the Extended warranty row with no contract number. Ids recorded |
| 2 | [Pre-Condition] Start contract generation with the *Shared rule — starting contract generation* (vehicle rule if needed) and click the Client card's add / edit control | A page with client errors in the card headed "Client" is shown and the client form opens |
| 3 | Type the *client values* for `011` **except Email**, leaving Email empty → **Save**; wait up to 30 s; save the request lines to `AP2560_011-step3-network.txt` | The page answers with no error page and no HTTP 5xx (status in the network file). Whether the save is refused (message inside the form, nothing saved) or accepted (a success message, then an Email error in the Client card) is recorded (*record-and-accept, Q-013*) |
| 4 | [Verification] Record what the form or the Client card shows: the message for Email and where it is, and whether the other values typed are still in the form (if refused) or shown on the card (if saved) | *Record-and-accept (Q-013):* the behaviour is recorded and accepted. Objective faults fail this step: a value typed in another field is lost or changed, or a value nobody typed appears |
| 5 | [Verification] Open `/quote/{id}/details?_locale=en` (do not save anything else) and read the client part | *Record-and-accept:* whether a client was saved is recorded. If one was, every value shown equals the value typed and the email is empty; a different stored value is an objective fault |
