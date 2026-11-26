# Test Cases — AP2428 (File 5 of 5)

**Project:** Avantage Plus v2 — AP-2428 Dealer Permaplate Contract
**Requirement:** AP2428 — Generate Contract re-sent from a cached page after a contract exists (REQ-001, REQ-006)
**Source:** `requirements/AP-2428-dealer-permaplate-contract.md` · `qa-artifacts/1-requirements-analysis/AP-2428_requirements-analysis.md` · `qa-artifacts/2-test-plan/AP-2428_test-plan.md` (v2.0) · promoted from `qa-artifacts/3-test-cases/AP2428_ReviewFindings_2026-11-19.md` Pass 2 row 1 by Gate B rule B2 (qa-reviewer R2 round 1, 2026-11-19T04:27:39Z)
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**Revisions:**

| Date | Change |
|---|---|
| 2026-11-19 | Created. Gate B rule B2 promoted review findings Pass 2 row 1 (High, error guessing) — decided by qa-reviewer R2 round 1. Status `Not Run` |

**TC Range:** AP2428_016 to AP2428_016 (1 test case)
**Coverage:** Negative (error guessing)

---

## Execution Context

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` |
| **Entry route** | `/vehicle/915/details` → **Create quote** → `/quote/{id}/details` → "Summary of products" → **Esthetic protection** row → **⋯** → **Generate Contract** (or the control AP2428_001 step 4 recorded) → `/quote/{id}/permaplate-create-contract`. The quote page header's "Generate Contract" button opens `/quote/{id}/checkout` (AP-2551) and is **not** used. After generation the row shows the contract number linked to `/quote/{id}/permaplate-contract`. Dealer contract list `/permaplate-contracts` ("Esthetic protection contracts": VIN · Client name · Client phone · Contract cost price · Actions), paged on the current Dev build. Invoices `/invoice` | `navigation` → `domain` quote-creation.md, billing-invoices.md; batch hand-off 2026-11-19 |
| **Page facts (Dev)** | On `/quote/{id}/permaplate` click `label[for=permaplate_3]` and `label[for=option_{id}]`, not the inputs. Financing company is required on the contract page; blank is refused with "This value should not be blank." | `domain` quote-creation.md |
| **Viewport** | 1280 × 800 | `navigation` |
| **Environment** | **Dev** — `https://v2dev.garantieavantageplus.ca/` (registry `execution_env: Dev`) | `env` → "Dev Environment" section |
| **Login** | Dealer `/login`, the shared QA account of the `env` "Dev Environment" section (dealership 1380). Read at run time, typed only into the login form, never written into the log or this file | `env` |
| **Test data** | Vehicle 915 — Ford Focus 2008, VIN `1FAHP35NX8W239204`, read-only. Financing company "AutoCapital Canada". Inbox `client.stage.2428016@yopmail.com` (if refused, `client.stage.2428116@yopmail.com`; record it). Dealer 1380 must have a Permaplate product linked (checked in AP2428_001 step 1). Never use another case's or another ticket's quote | `test-data`, `domain` |
| **Known open bugs** | **AP-2446** — invoices for Permaplate contracts are out of this ticket's scope; the invoice count is recorded only | test plan §2.2 |
| **Language** | EN (`?_locale=en` on the first dealer address) | `domain` |
| **Leaves behind** | One client, one quote, one Permaplate contract and its invoice — at most two contracts and two invoices if the defect this case looks for is present. Record every id | `cleanup` (missing — recorded here) |

**Known blockers:** None.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2428_016 | Clicking Generate Contract again on the cached contract page reached with the browser's Back button creates no second contract | Negative | High | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2428_016 — Clicking Generate Contract again on the cached contract page reached with the browser's Back button creates no second contract

| Field | Value |
|---|---|
| **TC ID** | AP2428_016 |
| **Title** | Clicking Generate Contract again on the cached contract page reached with the browser's Back button creates no second contract |
| **Requirement** | AP2428 — REQ-006, AC 1 (one submission of the form creates the contract); REQ-001 with Q-005 Accepted (once a contract exists the control is gone and the contract page address redirects to quote details) |
| **Route** | `/quote/{id}/details` → Esthetic protection row ⋯ → Generate Contract → **Generate Contract** submit → browser **Back** → **Generate Contract** submit on the cached page |
| **Type** | Negative |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23 — Environment: Dev (stlc-worker, batch 2026-11-23) |
| **Result** | PASS — Back showed quote details, not the form; one contract PNA-0000000034 (quote 6919). Log: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2428_2026-11-23.md` |
| **Revisions** | 2026-11-19 — added by Gate B rule B2 (review findings 2026-11-19 Pass 2 row 1), decided by qa-reviewer R2 round 1 |

**Why this matters:** AP2428_013 checks only that opening the contract page address after
a contract exists sends the dealer back (a page request). A form re-sent from the
browser's cached page is a different request and may not be guarded the same way. Each
Permaplate contract raises an invoice, so a dealer who goes back and clicks again could be
billed twice for one sale.

**Test Data:**

| Variable | Value |
|---|---|
| Client email | `client.stage.2428016@yopmail.com` (if refused, `client.stage.2428116@yopmail.com`; record it) |
| First name / Last name | `Retour` / `Arriere2428` |
| Address / City / Province / Postal code | `5 rue Sainte-Catherine Est` / `Montréal` / "Québec" / `H2X 1K4` |
| Home phone / Work phone | `5145550600` / `5145550601` |
| Delivered at / Price | The run date (UTC) / `20000` |
| Permaplate selection | Term "10 ans" and every enabled option |
| Financing company | "AutoCapital Canada" |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal, open `/vehicle/915/details?_locale=en`, click **Create quote**, enter the client Test Data values, tick "I agree to the policy" → **Save**; at `/quote/{id}/vehicle` keep vehicle 915, set Delivered at = the run date and Price `20000` → **Save** | `/quote/{id}/details` loads for `Retour Arriere2428`; quote id recorded |
| 2 | [Pre-Condition] At `/quote/{id}/permaplate` click the "10 ans" label, tick every enabled option (Peinture – Céramique + Graphene before Extra care) → **Save**; on `/permaplate-contracts` count the rows for client `Retour Arriere2428` across every page (expected 0); on `/invoice` record the highest invoice ID | Selection saved; row count and highest invoice ID recorded |
| 3 | [Pre-Condition] Open the Esthetic protection row **⋯** → **Generate Contract**, choose Financing company "AutoCapital Canada" and click **Generate Contract** once | The browser returns to `/quote/{id}/details` with a success message (recorded word for word) and a contract number in the Esthetic protection row, recorded as **FIRST_CONTRACT**. If no contract number appears, stop: the case is BLOCKED "first submit made no contract" (judged in AP2428_009) |
| 4 | On `/quote/{id}/details` press the browser's **Back** button once and record the address and heading of the page shown. If it is the contract form, keep every value as shown (choose "AutoCapital Canada" again only if the Financing company is blank) and click **Generate Contract** once. If the browser asks to re-send the form, accept, and record the prompt. If Back does not show the contract form, record the page and do not submit | The page Back shows, any prompt, and the response to the click are recorded: the address the browser lands on and every message word for word (a refusal message is recorded only — no AC sentence states one) |
| 5 | [Verification] Open `/quote/{id}/details` and read the Esthetic protection row; on `/permaplate-contracts` count the rows for `Retour Arriere2428` with VIN `1FAHP35NX8W239204` across every page; on `/invoice` record how many invoices above the ID from step 2 belong to this client | The row shows one contract number, FIRST_CONTRACT, and the list has exactly one row for `Retour Arriere2428`. Two contract numbers for this quote, two rows for the client on `/permaplate-contracts`, or an error page / HTTP 5xx at step 4 is a FAIL against AP-2428. A row whose number changed from FIRST_CONTRACT is recorded. The invoice count is recorded only — invoices are out of scope (test plan §2.2, AP-2446) |
