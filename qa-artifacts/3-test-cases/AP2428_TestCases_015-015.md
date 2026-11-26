# Test Cases — AP2428 (File 4 of 4)

**Project:** Avantage Plus v2 — AP-2428 Dealer Permaplate Contract
**Requirement:** AP2428 — Generate Contract submit under a double click (REQ-006)
**Source:** `requirements/AP-2428-dealer-permaplate-contract.md` · `qa-artifacts/1-requirements-analysis/AP-2428_requirements-analysis.md` · `qa-artifacts/2-test-plan/AP-2428_test-plan.md` (v2.0) · promoted from `qa-artifacts/3-test-cases/AP2428_ReviewFindings_2026-11-01.md` Pass 2 row 1 by Gate B rule B2
**Date:** 2026-11-01 · **Redesigned:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**Revisions:**

| Date | Change |
|---|---|
| 2026-11-02 | s4 worker: the clear-text login and password in the Execution Context **Login** row were replaced with a reference to the `env` source (credential policy). No step or expected result changed |
| 2026-11-19 | Redesign for the next design pass (plan rule P11 resume). Environment changed to **Dev**. Financing company "AutoCapital Canada" chosen before the double click (blank is refused on the current Dev build). The count of contracts is read on the quote's own Esthetic protection row and on the paged dealer list. Status reset to `Not Run`. Previous result (Dev, 2026-11-02): PASS |

**TC Range:** AP2428_015 to AP2428_015 (1 test case)
**Coverage:** Negative (error guessing)

---

## Execution Context

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` |
| **Entry route** | `/vehicle/915/details` → **Create quote** → `/quote/{id}/details` → "Summary of products" → **Esthetic protection** row → **⋯** → **Generate Contract** → `/quote/{id}/permaplate-create-contract`. Dealer contract list `/permaplate-contracts` ("Esthetic protection contracts": VIN · Client name · Client phone · Contract cost price · Actions), paged on the current Dev build. Invoices `/invoice` | `navigation` → `domain` quote-creation.md, billing-invoices.md; batch hand-off 2026-11-19 |
| **Viewport** | 1280 × 800 | `navigation` |
| **Environment** | **Dev** — `https://v2dev.garantieavantageplus.ca/` (registry `execution_env: Dev`) | `env` → "Dev Environment" section |
| **Login** | Dealer `/login`, the shared QA account of the `env` "Dev Environment" section (dealership 1380). Read at run time, typed only into the login form, never written into the log or this file | `env` |
| **Test data** | Vehicle 915 — Ford Focus 2008, VIN `1FAHP35NX8W239204`, read-only. Financing company "AutoCapital Canada". Inbox `client.stage.2428015@yopmail.com` (if refused, `client.stage.2428115@yopmail.com`; record it). Dealer 1380 must have a Permaplate product linked (checked in AP2428_001 step 1) | `test-data`, `domain` |
| **Language** | EN (`?_locale=en` on the first dealer address) | `domain` |
| **Leaves behind** | One client, one quote, and one Permaplate contract with its invoice — two contracts and two invoices if the defect this case looks for is present. Record every id | `cleanup` (missing — recorded here) |

**Known blockers:** None.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2428_015 | Double-clicking Generate Contract creates exactly one contract for the quote | Negative | High | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2428_015 — Double-clicking Generate Contract creates exactly one contract for the quote

| Field | Value |
|---|---|
| **TC ID** | AP2428_015 |
| **Title** | Double-clicking Generate Contract creates exactly one contract for the quote |
| **Requirement** | AP2428 — REQ-006, AC 1 (one submission of the form creates the contract) |
| **Route** | `/quote/{id}/details` → Esthetic protection row ⋯ → Generate Contract → **Generate Contract** submit |
| **Type** | Negative |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 — Environment: Dev (stlc-worker, batch 2026-11-23) |
| **Result** | PASS — One contract PNA-0000000033, one invoice #970 (quote 6918). Log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2428_2026-11-23.md` |
| **Revisions** | 2026-11-01 — added by Gate B rule B2 (review findings Pass 2 row 1, error guessing). 2026-11-19 — Financing company chosen; contracts counted on the quote row and the paged list |

**Why this matters:** A dealer on a slow connection often clicks twice. Each Permaplate
contract raises an invoice automatically, so two contracts for one sale means the dealer
is billed twice. One sale submitted once must produce one contract.

**Test Data:**

| Variable | Value |
|---|---|
| Client email | `client.stage.2428015@yopmail.com` |
| First name / Last name | `Double` / `Clic2428` |
| Address / City / Province / Postal code | `22 rue Sherbrooke Ouest` / `Montréal` / "Québec" / `H2X 1X3` |
| Home phone / Work phone | `5145550500` / `5145550501` |
| Delivered at / Price | The run date (UTC) / `20000` |
| Permaplate selection | Term "10 ans" and every enabled option |
| Financing company | "AutoCapital Canada" |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal, open `/vehicle/915/details?_locale=en`, click **Create quote**, enter the client Test Data values, tick "I agree to the policy" → **Save**; at `/quote/{id}/vehicle` keep vehicle 915, set Delivered at = the run date and Price `20000` → **Save** | `/quote/{id}/details` loads for `Double Clic2428`; quote id recorded |
| 2 | [Pre-Condition] At `/quote/{id}/permaplate` click the "10 ans" label, tick every enabled option → **Save**; on `/permaplate-contracts` count the rows for client `Double Clic2428` across every page (expected 0); on `/invoice` record the highest invoice ID | Selection saved; row count and highest invoice ID recorded |
| 3 | Open the Esthetic protection row **⋯** → **Generate Contract**, choose Financing company "AutoCapital Canada", and double-click **Generate Contract** (two clicks in quick succession) | The response is recorded; every message word for word |
| 4 | [Verification] Verify `/quote/{id}/details` shows one contract number in the Esthetic protection row and `/permaplate-contracts` lists exactly one row for `Double Clic2428` with VIN `1FAHP35NX8W239204` (across every page); record how many new invoices above the ID from step 2 `/invoice` shows for this client | One contract for this quote. Two contract rows for `Double Clic2428`, or an error page, is a FAIL against AP-2428. The invoice count is recorded only — invoices are out of scope (test plan §2.2, AP-2446); two invoices for one contract row is reported against AP-2446, not this case |
