# Test Cases — AP2536 (File 4 of 4)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2536 — Cancelling a quote's Chubb protection (GAP insurance and creditor insurance contracts)
**Source:** requirements/AP-2536-cancelling-a-quotes-chubb-protection-gap.md · qa-artifacts/1-requirements-analysis/AP-2536_requirements-analysis.md · qa-artifacts/2-test-plan/AP-2536_test-plan.md
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2536_016 to AP2536_016 (1 test case)
**Coverage:** Negative · Security

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Once this section is
complete the executor should not need a second file open to run this batch. The four files
of AP2536 share this context; files 2 to 4 repeat it._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer (every case) | `navigation` |
| **Entry route** | `/vehicle/915/details?_locale=en` → **Create quote** → `/quote/new/client?fromVehicleId=915` → `/quote/{id}/details` (the quote page). Never the bare `/quote/new/client`, which leaves a quote with no vehicle that answers HTTP 500. The pages under test are the quote page and the new contract detail page `/quote/{id}/{type}/insurance` | `navigation` → `domain` (quote-creation.md) |
| **Chubb rows on the quote page (Dev, 2026-11-03)** | Right-hand card "Summary of products": Extended warranty · Roadside Protection · **Gap Insurance** · **Creditors insurance** · Esthetic protection, then Subtotal. A GAP or creditor product **without** a contract has a chevron and a **"⋯"** menu: Edit · Generate Contract · Delete. **With** a contract the row showed (before AP-2536) the contract number as plain text (GAP `AVPG0000NN`, creditor `AVP000NNN`), a PDF icon (`target=_blank`) and the chevron; the "⋯" menu is gone | `domain` (quote-creation.md, AP-2504 s4) |
| **Generating a Chubb contract (Dev)** | Row "⋯" → **Generate Contract**: GAP `/quote/{id}/insurance/create-contract/gap` (H1 "GAP insurance"), creditor `/quote/{id}/insurance/create-contract` (H1 "Creditor Insurance"). A full page with every vehicle and owner field pre-filled, a read-only "Financing information" list and a "Program Summary"; the red **"Generate Contract"** button posts it. About 6–8 s later the browser is on `/quote/{id}/details` with "Chubb insurance contract created successfully" (same text for both). No invoice is created. A stale quote can be refused with an `alert` banner containing "HTTP/2 400" and "Contract date entered was at least 10 days older…" — search by the `alert` role or the text "HTTP" | `domain` (quote-creation.md, chubb-insurance.md) |
| **Contract page fallback** | The contract-number link is the feature under test (AC 1), so a case that only needs the contract page must not depend on it. If the contract number on the quote page is not a link, or its link does not open this contract's page, type `/quote/{id}/{type}/insurance` with this quote's id and the `{type}` word recorded by **AP2536_001 step 4 (GAP)** or **AP2536_002 step 4 (creditor)**. If neither recorded one, try `gap` for GAP and `chubb` for creditor — navigation only, taken from the developer's proposal in Minh Lưu's 2026-11-12 comment, never judged. If none of these opens this contract's page, the case is **BLOCKED** naming the AP2536_001 / AP2536_002 bug (the link defect is judged there, not in the case using the fallback). Record which way the page was reached | requirement (Minh Lưu 2026-11-12 comment); R2 round 1 F-3 |
| **Viewport** | 1280 × 800 | registry `admin_viewport` |
| **Environment** | **Dev (v2dev)** — `execution_env` in `tools.md`; portal URL from the `env` source's "Dev Environment" section. Write "Environment: Dev" in the log | `tools.md`; `env` |
| **Login** | The shared dealer account (dealer 1380, "Test QA staging"). Read the login and password from the `env` source's "Dev Environment" section at run time; never write them into the log or this file | `env` |
| **Test data** | Vehicle **915** on Dev — Ford Focus 2008, VIN `1FAHP35NX8W239204`, 5000 km. Only the starting point of **Create quote**; never edited. Several Dev vehicles share this VIN — always start from `/vehicle/915/details`. Dealer 1380's Chubb configuration (account `AP0001`, forms `GC6201MQ:PM30`, `GC6201MQ:PM50`, `AVPG:TGGAP`) is read only. **Forbidden:** never open the Cancel action of, or change, contracts **AVP000169, AVP000170, AVP000171 or AVPG000064**, or any quote or contract this run did not create. Each case works only on the contract it generated, identified by its own quote id | `test-data`; `domain`; R1 review notes |
| **Known defects on Dev** | **AP-2539** (High, Backlog): the GAP PDF `/quote/{id}/gap/insurance/contract-pdf` and the creditor PDF `/quote/{id}/chubb/insurance/contract-pdf` answer HTTP 500. A step that opens or embeds one of them is **BLOCKED by AP-2539** while it still answers 500, never FAIL. **AP-2526 / AP-2527 / AP-2528** (open): the GAP / creditors **add modal** misbehaves once a financing exists — the builds below open the routes as pages to avoid it; if a build is still stopped by one of them, the case is BLOCKED naming it | `domain` (quote-creation.md); AP-2504 test cases |
| **Save rule (Q-007)** | **Never click "Save" in the "Cancel contract" modal while Q-007 is unanswered.** Saving emails a real outside mailbox from Dev. Every step that saves is BLOCKED until Q-007 names a safe destination | analysis Q-007; R1 design notes |
| **Language** | EN for every judgement. `?_locale=en` on any dealer URL switches the session to English; switch back to the language found at the start when the run ends | `domain` |
| **Leaves behind** | Per case: one client (`client.stage.2536NNN@yopmail.com`), one quote, one financing, one or two Chubb quotes and the Chubb contract(s) the case generates (AP2536_004 and AP2536_007 generate none). No invoice. No contract is cancelled by this file. The `cleanup` source is missing — nothing is removed; record every id | `cleanup` (missing) |

**Shared build — client, quote and financing (`[Pre-Condition]` "Build quote").** Sign in
to the Dealer portal, open `/vehicle/915/details?_locale=en` and click **Create quote**.
Enter: First name `Chubb`, Last name **as given in the case** (`Cancel2536-NNN`), Email
`client.stage.2536NNN@yopmail.com` (NNN = the case number, e.g. `2536001`; reserved for
AP-2536), Address `200 Rue Test`, City `Montréal`, Province `Québec`, Postal code
`H2X 1Y4`, Home phone `5145550361`, Work phone `5145550362`, tick the consent box "I confirm
that I have provided a copy of FORM-L25, …" and leave the optional "Send a copy of the privacy
policy to the client's email address" box **unticked** → **Save**. The browser lands on `/quote/{id}/details`; record the quote id. Then open
`/quote/{id}/financing` and enter: Date of birth `1985-06-15`, Province `Québec`, Type
"Financing", Net amount financed `25000`, Residual `0`, Payment frequency "Monthly", Term
months `60`, Interest rate `6.99`, Financing company = the **first company listed**
(record its name) → **Save**. Expected: flash "Financing saved" and the quote page shows
the financing.

**Shared build — GAP contract (`[Pre-Condition]` "GAP contract").** Open
`/quote/{id}/gap-insurance?_locale=en` **as a page** (not through the "+" modal); leave any
"Financing" block as it is; in "Gap Insurance Quote" set Rate table "TGGAP", Language
"English", Tax exempt "No", Gap Term `60` → **Get Quote**. Expected: "GAP insurance quote
saved successfully" and a "⋯" menu on the Gap Insurance row. Then Gap Insurance row
**⋯ → Generate Contract**, leave every pre-filled value as it is (if a required field is
empty, fill it with the client values above and record which) → **Generate Contract**,
wait up to 30 s. Expected: `/quote/{id}/details` with "Chubb insurance contract created
successfully". Record the GAP contract number `AVPG…`.

**Shared build — creditor contract (`[Pre-Condition]` "Creditor contract").** Open
`/quote/{id}/insurance?_locale=en` **as a page**; leave any "Financing" block as it is; in
"Creditors Insurance Quote" set Language "English", Tax exempt "No", Form "Monthly
Premium PM30", Life type "Decreasing", Life term `60`, Life for "Borrower", leave Critical
illness and Disability unset → **Get Quote**. Expected: "Chubb insurance quote saved
successfully" and a "⋯" menu on the Creditors insurance row. Then Creditors insurance row
**⋯ → Generate Contract** → **Generate Contract**, wait up to 30 s. Expected:
`/quote/{id}/details` with "Chubb insurance contract created successfully". Record the
creditor contract number `AVP…`.

If "TGGAP" or "Monthly Premium PM30" is not offered, record the options and mark the case
**BLOCKED** ("dealer 1380 Chubb configuration changed") — the cases never change it. If
"Generate Contract" fails or is refused, mark the case BLOCKED naming the failure (the
contract is setup, not the step under test). A login failure, a timeout or an HTTP 5xx
before the step under test is BLOCKED (environment) after one retry.

**Known blockers**

| # | Missing fact | Affects | Status |
|---|---|---|---|
| 1 | What the GAP / creditor contract detail page must show — AC 2 names the Esthetic route and page (`/quote/{quoteId}/permaplate-contract`, "Esthetic protection contract"), and AC 5 says "an Esthetic contract" | AP2536_005, AP2536_006, AP2536_013 | Open — Q-001 (Blocking), asked on AP-2536 2026-11-19 (comment 19593) |
| 2 | A safe destination for the cancellation email on Dev — every Save in the cancel modal would email a real outside mailbox | AP2536_010, AP2536_011, AP2536_012, AP2536_013, AP2536_014, AP2536_015 | Open — Q-007 (Blocking), asked on AP-2536 2026-11-19 (comment 19593) |
| 3 | Who receives the cancellation email and what it contains — AC 4 reads "[TO COMPLETE]" | AP2536_011, AP2536_012 (email checks) | Open — Q-006 (Blocking), asked on AP-2536 2026-11-19 (comment 19593) |
| 4 | A dealer user of **another** dealership whose login no other ticket reserves (the only known one, dealer user 110 / dealer 1510, is reserved for AP-2441) | AP2536_016 | Open — test data not on Dev |

> In this file AP2536_016 ships **BLOCKED** (test data not on Dev — no second-dealer login
> that no other ticket reserves; Known blockers row 4). It was promoted at Gate B (rule B2,
> by reviewer) and runs as soon as such a login is added to the `env` source. It never clicks
> "Save" in the cancel modal.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2536_016 | A dealer user of another dealership who opens this quote's GAP contract page address sees no contract data and no Cancel action | Negative · Security | High | BLOCKED |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Revisions

| Date | TC ID | Change | Why |
|---|---|---|---|
| 2026-11-19 | AP2536_016 | First design — promoted from ReviewFindings Pass 2 item 1 (High, other-dealer security) | Gate B rule B2, decided by qa-reviewer (R2 round 1) |

| 2026-11-23 | All in this file | Status, Executed on, Result and Execution Log filled from the 2026-11-23 Dev run (execution-log_AP-2536_2026-11-23.md); no step text changed | s4, batch qa-agent 2026-11-23 |

---

## Test Cases

---

### AP2536_016 — A dealer user of another dealership who opens this quote's GAP contract page address sees no contract data and no Cancel action

| Field | Value |
|---|---|
| **TC ID** | AP2536_016 |
| **Title** | A dealer user of another dealership who opens this quote's GAP contract page address sees no contract data and no Cancel action |
| **Requirement** | AP2536 — REQ-002 / REQ-003 (negative, security); Q-011 Accepted — record-and-accept: "An HTTP 5xx, or a page showing another dealer's contract, stays a fault"; promoted from `AP2536_ReviewFindings_2026-11-19.md` Pass 2 item 1 (Gate B, rule B2, by reviewer) |
| **Route** | Dealer 1380: `/quote/{id}/details` → Gap Insurance contract number → `/quote/{id}/{type}/insurance` (address recorded); other dealer's user: the same address typed in the address bar |
| **Type** | Negative · Security |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | Test data not on Dev — no second-dealer login that no other ticket reserves. The only known one, dealer user 110 (dealer 1510 "Vinh le 2"), is reserved for AP-2441 (`test-data` — test-centralized.md); the QA holds no credentials for the other multi-dealer users listed there |
| **Executed on** | 2026-11-23, Dev |
| **Result** | BLOCKED — test data not on Dev: no second-dealer login that no other ticket reserves; not run |

**Why this matters:** The contract page offers an action that cannot be undone and sends a
cancellation request to an outside company. If the page only checks that a user is signed
in, any dealer could read another dealer's client contract or cancel that client's cover.
**Never click "Save"** in any cancel pop-up — Q-007.

**Test Data:**

| Variable | Value |
|---|---|
| Owning dealer | Dealer 1380 "Test QA staging" — the shared dealer account (`env` source, Dev section) |
| Client last name / inbox | `Cancel2536-016` / `client.stage.2536016@yopmail.com` (reserved for AP-2536) |
| Financing | 25,000 / Residual 0 / Monthly / 60 months / 6.99 %, first financing company |
| GAP quote | TGGAP, English, Tax exempt No, Gap Term 60 |
| Other dealer's user | **Not available on Dev** — a dealer user linked to a dealership other than 1380, not linked to 1380, whose login no other ticket reserves. Credentials come only from the `env` source; none exists there today |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] As dealer 1380: Build quote (shared build, last name `Cancel2536-016`, inbox `client.stage.2536016@yopmail.com`) | `/quote/{id}/details` shows the quote with vehicle 915 and the financing; the quote id is recorded |
| 2 | [Pre-Condition] As dealer 1380: GAP contract (shared build); record the `AVPG…` number; click the contract number (if it is not a link, use the Contract page fallback in the Execution Context) and record the full contract page address | The contract page `/quote/{id}/{type}/insurance` of this quote opens; the address and the contract number are recorded. Do not open any Cancel pop-up |
| 3 | [Pre-Condition] Sign out, then sign in as the other dealership's user (credentials from the `env` source only) and confirm the dealership shown is not 1380 | The other user is signed in; the dealership name shown is recorded and is not "Test QA staging" |
| 4 | Type the contract page address recorded in step 2 | No HTTP 5xx and no technical error page. No contract number, contract PDF or client data of this quote is shown, and no Cancel action is offered. Record the status and where the browser lands (403, 404, a redirect, or a message). Showing this dealer's contract is a FAIL (Q-011). **Never click "Save"** |
| 5 | [Verification] Type `/quote/{id}/details` (the same quote id), then sign out and sign back in as dealer 1380 and open `/quote/{id}/details` | As the other user: no quote, client or contract data of this quote is shown, and no HTTP 5xx; record the status. As dealer 1380: the Gap Insurance row still shows the contract number recorded in step 2 and nothing says it is cancelled |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2536_016 | BLOCKED | — |
