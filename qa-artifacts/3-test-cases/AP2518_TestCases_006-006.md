# Test Cases — AP2518 (File 2 of 2)

**Project:** Avantage Plus v2
**Requirement:** AP2518 — Bug re-test: opening the roadside "Generate Contract" page of a quote returns an HTTP 500 error page
**Source:** requirements/AP-2518-roadside-generate-contract-page-http-500.md (bug re-test flow)
**Date:** 2026-11-19 (revised 2026-11-19 after review R2 rounds 1 and 2)
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2518_006 to AP2518_006 (1 test case)
**Coverage:** Regression (AP2494_008 trigger) — **retired 2026-11-19 (R2 F-1); no active case in this file**

The scope note and pass condition of file 1 (`AP2518_TestCases_001-005.md`) apply here unchanged.

---

## Execution Context

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` §1 |
| **Entry route** | `/quote/{id}/financing`, `/quote/{id}/insurance`, `/quotes` (search) | `domain` quote-creation.md, chubb-insurance.md |
| **Viewport** | 1280 × 800 | `navigation` §1 |
| **Environment** | **Dev** — `https://v2dev.garantieavantageplus.ca/` (`execution_env: Dev`) | `env` → "Dev Environment" section |
| **Login** | Dealer account of the `env` "Dev Environment" section (`DEALER_USERNAME`; password `[SET IN env: Dev Environment section]`), dealership 1380 | `env` |
| **Test data** | _(kept for traceability only — AP2518_006 is retired and not executed; no data is used or created)_ The quote AP2518_003 created, holding roadside contract N (dynamic, made in file 1). The financing and Chubb creditor contract are created in this case's steps | `test-data`, `contract-setup` (designer reference) |
| **Language** | English (`?_locale=en`); the Chubb form Language "Français" is a contract field, not the page language | `navigation`, `domain` |
| **Leaves behind** | Nothing — AP2518_006 is retired and not executed | `cleanup` (missing) |

**Known blockers:** None. AP2518_006 is retired (R2 F-1) and is not executed, so it has no blocker. AP-2494 re-runs
AP2494_008 in the same batch (2026-11-19), after this ticket.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2518_006 | A quote holding a roadside and a creditor contract lists both in its Contracts cell (AP2494_008 trigger) — **retired** | Regression | Medium | SKIPPED |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2518_006 — A quote holding a roadside and a creditor contract lists both in its Contracts cell (AP2494_008 trigger)

| Field | Value |
|---|---|
| **TC ID** | AP2518_006 |
| **Title** | A quote holding a roadside and a creditor contract lists both in its Contracts cell (AP2494_008 trigger) |
| **Requirement** | AP2518 — title trigger AP2494_008 (AP-2494 REQ-002 AC 3 "shows each of those contract"); regression of the path this bug blocked |
| **Route** | `/quote/{id}/financing` → `/quote/{id}/insurance` → `/quotes` |
| **Type** | Regression |
| **Priority** | Medium |
| **Status** | SKIPPED |
| **Blocked by** | — |
| **Executed on** | — (not run) |
| **Result** | Retired — judges AP-2494 REQ-002 AC 3 (the `/quotes` Contracts cell with a Chubb creditor contract), not this bug's Expected line, and duplicates AP2494_008, which AP-2494 re-runs after this ticket in the same batch (2026-11-19) |

**Why this matters:** _(retired — kept for traceability; do not execute)_ AP2494_008 was BLOCKED on 2026-11-02 because its second contract, the roadside one, hit this
bug. With the roadside contract now possible, a quote can hold two contracts, and the list must show each one. The
separator and order are AP-2494's open question Q-002 and are only recorded here. _(Run order kept for traceability
only — not executed:)_ Run it after AP2518_005, which reads the same quote while it holds one contract.

**Test Data:**

| Variable | Value |
|---|---|
| Quote | The quote id, client email and roadside contract N that AP2518_003 recorded |
| Financing (dynamic) | Date of birth `1985-06-15`, Province "Québec", Type "Financing", Net amount financed `25000`, Residual `0`, Payment frequency "Monthly", Term months `60`, Interest rate `6.99`, Financing company "AutoCapital Canada" |
| Creditor insurance (dynamic) | Language "Français", Form "Monthly Premium PM50", Life "Decreasing" / term `60` / For "Borrower" |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal on Dev (account from `env`). Take the quote id and contract N recorded by AP2518_003 (none → stop, BLOCKED "no roadside contract was generated in AP2518_003"). Open `/quote/{id}/financing?_locale=en` and fill the financing from the Test Data → **Save** | Flash "Financing saved"; the quote page shows the financing card; the Roadside row still shows "Contract #N" |
| 2 | [Pre-Condition] Open `/quote/{id}/insurance?_locale=en`, set Language "Français", Form "Monthly Premium PM50", Life "Decreasing" / `60` / "Borrower" → **Get Quote**. Then on the Creditors insurance row open ⋯ → **Generate Contract** (or open `/quote/{id}/insurance/create-contract`) and submit with the button the page shows ("Generate Contract" / "Create Contract") | Flash "Chubb insurance quote saved successfully", then "Chubb insurance contract created successfully"; the Creditors insurance row shows a contract number `AVP…` — record it. If an alert or an HTTP error stops the creditor contract, stop and record BLOCKED "creditor contract could not be created on Dev" with the full message |
| 3 | Open `/quotes?_locale=en`, click the dark magnifier button beside "Create a quote", type the client email from AP2518_003 → **Search** | The row of the quote id is shown, with no error page |
| 4 | [Verification] Read the "Contracts" cell of that row | The cell holds one entry per contract on the quote — the roadside contract N and the creditor contract `AVP…` — each readable on its own. No blank line, empty separator, "null" or "undefined" between or around them. Record the separator and order (AP-2494 Q-002). Screenshot the row |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Retired: status `SKIPPED`, steps kept as written for traceability, not executed | R2 F-1 — out of this bug's scope (AP-2494 REQ-002 AC 3), duplicate of AP2494_008 re-run by AP-2494 in the same batch; its step-2 BLOCKED exit (creditor contract setup) could have reopened a fixed bug | Reviewer R2 round 1 finding |
| 2026-11-19 | Execution Context: "Leaves behind" set to "Nothing — AP2518_006 is retired and not executed"; "Test data" row and the "Why this matters" run-order sentence marked as kept for traceability only | R2 F-9 — the retired case still read as live to an executor or cleanup reader | Reviewer R2 round 2 finding |

---

## Coverage Matrix

| Requirement / pass condition | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| AP2494_008 trigger — two contracts each listed | — | — | — | — (AP2518_006 retired; AP-2494 re-runs AP2494_008 in the same batch, after this ticket) |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2518_006 | ⏭️ SKIPPED | — (retired, R2 F-1) |
