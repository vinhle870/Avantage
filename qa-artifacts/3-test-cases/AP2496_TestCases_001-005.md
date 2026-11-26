# Test Cases — AP2496 (File 1 of 2)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2496 — Download all finalized documents from a quote in one click
**Source:** requirements/AP-2496-download-all-finalized-documents-from-quote.md · qa-artifacts/1-requirements-analysis/AP-2496_requirements-analysis.md (revised 2026-11-15) · qa-artifacts/2-test-plan/AP-2496_test-plan.md (v1.1, 2026-11-19)
**Date:** 2026-11-01 · **Revised:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2496_001 to AP2496_005 (5 test cases)
**Coverage:** Functional · Negative · Edge-case · Regression

**Revisions:**

| Date | Change | Reason |
|---|---|---|
| 2026-11-01 | First design; reworked after R2 rounds 1–2 (002 branches, 003 record-only note, 004 page counts) | Gate B |
| 2026-11-02 | Executed on Dev (v2dev): 001, 004, 005 BLOCKED by AP-2518; 002, 003 PASS. Results kept in `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2496_2026-11-02.md` | s4 |
| 2026-11-19 | Refreshed for the Wave 2 re-run (batch decision D-1). **Execution Context:** environment Dev; Dev client form (FORM-L25 consent box, Save lands on the quote page); the warranty, warranty-contract and roadside values Dev needs; the check-out page as the fallback route for generating contracts; old quote ids dropped. **001:** one generated *warranty* contract instead of a roadside one (the warranty flow does not depend on AP-2518); the position and French label are now asserted against the values observed for Q-005 (Accepted). **002:** step 3 asserts the AP-2493 cancel action and its message (Q-010 Answered); step 2 expects no Esthetic protection contract after Save (Dev fact, 2026-11-02). **003:** data refreshed only; Q-001 stays record-only. **004, 005:** the two contracts are an extended warranty and a roadside contract instead of roadside and Chubb (Chubb PDFs return HTTP 500 on Dev, AP-2539); 004 records-and-accepts the full file name and inline/attachment (Q-003 Accepted); 005 records-and-accepts the extra documents and the order (Q-002, Q-004 Accepted) and may reuse 004's quote. All statuses reset to Not Run. No credential was found in clear text in this file | Batch 2026-11-19, D-1; re-analysis 2026-11-15 |
| 2026-11-19T07:50Z | Executed on Dev (Wave 2 slot 5): 001, 002, 003 PASS (quotes 6906–6908); 004, 005 FAIL (quote 6909 — merged download HTTP 500, AP-2519; roadside row download `/quote/{id}/road-side-protection-contract-download` HTTP 500, suspected new bug). Results in `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2496_2026-11-19.md`. No design change | s4 |
| 2026-11-19T08:02Z | **004, 005 Test Data only (R3 round 1 F-3):** "Page count method" now allows only a PDF reader's page count; the raw `/Type /Page` count is removed because it over-counts. No step changed; 004 and 005 keep their 2026-11-19 FAIL results and are not re-run | R3 round 1 (2026-11-19) F-3 Minor |

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Once this section is
complete the executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` |
| **Entry route** | `/vehicle/915/details` → **Create quote** → `/quote/new/client?fromVehicleId=915` (never a bare `/quote/new/client`, which creates a quote that returns HTTP 500); then `/quote/{id}/details` — the quote page, whose products sit in the right-hand card "Summary of products" | `navigation` → `domain` (quote-creation.md) |
| **Viewport** | 1280 × 800 | `navigation` |
| **Environment** | **Dev (v2dev)** — the registry's `execution_env`; dealer portal URL from the "Dev Environment" section of the `env` source | `env` |
| **Login** | The shared dealer account of dealer 1380 ("Test QA staging") named in the `env` source; the password is read from there at run time and never written into the log | `env` |
| **Test data** | Vehicle 915 (`1FAHP35NX8W239204`, Ford Focus 2008, read only — never save its Edit vehicle form). Every quote and contract is created by the case itself; quote ids left by earlier runs (6040, 6484–6489) are **not** used | `test-data` |
| **Language** | EN for every judgement. `?_locale=fr` on any dealer URL switches the session to French; switch back with `?_locale=en` before the case ends | `domain` (quote-creation.md) |
| **Leaves behind** | One new quote per case (005 may reuse 004's). Extended-warranty contracts with their invoices on 001, 004 (and 005 when it builds its own quote); roadside (AutoShield) contracts on 004 (and 005); a cancelled Esthetic protection product on 002; nothing beyond the quote on 003. The `cleanup` source is missing — nothing is removed | `cleanup` (missing) |

**Shared client values** — the client form at `/quote/new/client?fromVehicleId=915`:
First name `Docs`, Last name as given in the case, Email `client.stage.2496NNN@yopmail.com`
(NNN = the case number, e.g. `2496001`; if that address was already used, add `.MMDD` of the
run date before `@`), Address `100 Rue Test`, City `Montréal`, Province `Québec`, Postal code
`H2X 1Y4`, Home phone `5145550101`, Work phone `5145550102`, tick the consent box "I confirm
that I have provided a copy of FORM-L25 …" → **Save** (Dev lands on `/quote/{id}/details`).
Then the vehicle row's pencil → `/quote/{id}/vehicle`: Delivered at = the run date
(`yyyy-mm-dd`), Price `20000` → **Save**.

**Shared warranty values** — Extended warranty row's red **+** (opens a modal): program
"Automation Test Program", term radio "20m/20000km", Sale price `1500` → **Save**. The row then
shows Cost, Commission and the amount.

**Shared warranty-contract values** — Extended warranty row's **⋯** → **Generate Contract**
(`/quote/{id}/warranty/generate-contract`, heading "Extended Warranty Contract"): keep the
pre-filled VIN, owner fields and Start Date; Financing company "Avantage Plus Testing" →
**Generate Contract**. Expected: back on `/quote/{id}/details` with "Invoice #N ($…) is
created"; the row shows the contract number (link `/warranty/{contractId}`) and a PDF icon
(`/warranty/{contractId}/pdf`). A red alert about the delivery date does not stop the submit.

**Shared roadside values** — Roadside Protection row's red **+** (opens a modal): keep the
pre-filled VIN, Make "Ford", Model "Focus", Year `2008` → **Continue**; first tier radio,
"Policy Sale price" `250` → **Save**. Expected: "The Roadside protection coverage has been saved
successfully"; the row shows CA$250.00 and a ⋯ menu. If the modal says "No road side protection
products are available for this vehicle.", record BLOCKED "test data not on Dev: no roadside
tier for vehicle 915".

**Shared roadside-contract values** — Roadside Protection row's **⋯** → **Generate Contract**
(`/quote/{id}/road-side-protection-create-contract`, heading "Road Side protection program"):
Stock number `STK2496NNN` (NNN = case number), In service date `2008-06-01` (the page requires
a date in the vehicle's year — vehicle 915 is 2008), Home phone `514-555-0101` (the page refuses
a phone without dashes), every other field as pre-filled → **Generate Contract** (allow 30 s).
Expected: back on `/quote/{id}/details` with "The Roadside protection coverage has been saved
successfully"; the row shows "Contract #N" (link `/quote/{id}/auto-shield-contract/{N}`) and a
download icon (`/quote/{id}/road-side-protection-contract-download`). An error page or HTTP
5xx on this page → BLOCKED "AP-2518"; a validation message → record it and BLOCKED "roadside
contract refused on Dev: <message>".

**Fallback route for generating a contract** — the check-out redesign (AP-2551/2567, in QC)
added a header button **Generate Contract** → `/quote/{id}/checkout`. If a product row offers
no ⋯ → Generate Contract, use that header button instead, enter the same values on the
check-out steps, submit **Generate Contract**, and record which route was used. The expected
end state (contract number and download link on the row) is the same.

**Known blockers** — a fact these test cases need that nobody has supplied yet:

| # | Missing fact | Affects | Status |
|---|---|---|---|
| 1 | Whether the roadside contract can be generated for vehicle 915 on the current Dev build — AP-2518 is fixed but only in QC, and Ford Focus 2008 has not been offered roadside tiers on Dev before | AP2496_004, AP2496_005 | Not blocking at design — the AP-2518 re-test runs first (batch D-2); refusal at run time is BLOCKED by the rule in *Shared roadside-contract values* |
| 2 | Whether the per-product ⋯ → Generate Contract still exists after the check-out redesign | AP2496_001, 004, 005 | Not blocking — the fallback route above |
| 3 | The merged download returned HTTP 500 on every quote on 2026-11-02 (AP-2519, High, Backlog) | AP2496_004, 005 | Not a blocker — it is the step under test. An HTTP 5xx there is a FAIL that matches AP-2519 (link it, do not file again) |

> No case ships BLOCKED. All five are Not Run for the Wave 2 re-run of batch 2026-11-19.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2496_001 | A quote with one generated warranty contract shows exactly one "Download all documents" action under Subtotal | Functional | High | PASS |
| AP2496_002 | A quote whose only optional product was cancelled before any contract shows no download action | Negative | High | PASS |
| AP2496_003 | A new quote with no product at all — the page loads without error and the download action state is recorded | Edge-case | Medium | PASS |
| AP2496_004 | "Download all documents" on a quote with two contracts returns one PDF named with the quote id | Functional | High | FAIL |
| AP2496_005 | The merged PDF holds every page of each individual contract, and each individual download still works | Regression | High | FAIL |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2496_001 — A quote with one generated warranty contract shows exactly one "Download all documents" action under Subtotal

| Field | Value |
|---|---|
| **TC ID** | AP2496_001 |
| **Title** | A quote with one generated warranty contract shows exactly one "Download all documents" action under Subtotal |
| **Requirement** | AP2496 — REQ-001, AC 1 "Action shown for a quote with documents to download"; position and French label from Q-005 (Accepted — observed 2026-11-02, execution log S-1: "in the last row of the 'Summary of products' table directly under Subtotal"; "Télécharger tous les documents") |
| **Route** | `/quote/{id}/details` — quote page |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |

**Why this matters:** This is the entry point of the feature. One generated contract is the
smallest case the criterion covers ("at least one generated contract"). An extended warranty
is used because its contract is generated on Dev without the roadside page that AP-2518 broke.
The position and the French label were left open by the ticket and are now accepted as the
values the build showed on 2026-11-02, so the case checks they have not changed. Whether the
quote counts as "finalized" (Q-001) is still open and is only recorded.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name | `Download2496-001` |
| Client email | `client.stage.2496001@yopmail.com` |
| Action label (EN / FR) | `Download all documents` / `Télécharger tous les documents` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal, open `/vehicle/915/details`, click **Create quote**, fill the shared client values (last name `Download2496-001`, email `client.stage.2496001@yopmail.com`) → **Save**; then set the shared vehicle values on `/quote/{id}/vehicle` → **Save** | `/quote/{id}/details` loads with a heading that starts `#{id} - Docs Download2496-001`; the quote id is recorded |
| 2 | [Pre-Condition] Add the extended warranty with the shared warranty values, then generate its contract with the shared warranty-contract values | The page shows "Invoice #N ($…) is created" and the Extended warranty row shows a contract number and a PDF icon (both recorded). If the contract page shows an error page or HTTP 5xx, record BLOCKED "warranty contract cannot be generated on Dev" |
| 3 | Reload `/quote/{id}/details` and note where the "Download all documents" action sits. Open `/quote/{id}/details?_locale=fr`, read the action's label, then open `/quote/{id}/details?_locale=en` | Each load returns the quote page with no error page and no HTTP 5xx. The action is in the last row of the "Summary of products" card, directly under Subtotal, and its French label is "Télécharger tous les documents" (Q-005, accepted values). Record any quote status the page shows (for example "finalized") for Q-001 — not judged |
| 4 | [Verification] On the English quote page, count the links and buttons whose visible text is "Download all documents", and record the `href` of the one found | Exactly one control labelled "Download all documents" is shown on the quote page — not one per product. Its `href` is recorded (it was `/quote/{id}/documents/download` on 2026-11-02) |

---

### AP2496_002 — A quote whose only optional product was cancelled before any contract shows no download action

| Field | Value |
|---|---|
| **TC ID** | AP2496_002 |
| **Title** | A quote whose only optional product was cancelled before any contract shows no download action |
| **Requirement** | AP2496 — REQ-002, AC 2 "Action hidden when there is nothing to download" (the AC's own example: "a quote whose products were removed before finalization"); removal = Q-010 (Answered, AP-2493: "On the quote details page, a dealer must be able to cancel an optional product by deleting its database row.") |
| **Route** | `/quote/{id}/details` — quote page |
| **Type** | Negative |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |

**Why this matters:** An action that returns an empty file is worse than no action. This
case uses the exact example the criterion gives, and removes the product the way AP-2493
defines it, so both the removal and the hidden action are judged.

**Why this case judges while AP2496_003 only records:** the criterion names this quote
shape word for word as one that must not show the action, so hiding the action here is a
stated requirement, not a guess about Q-001. A quote that never had a product (AP2496_003) is
not named by any criterion, so its outcome depends on Q-001 and is only recorded.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name | `Download2496-002` |
| Client email | `client.stage.2496002@yopmail.com` |
| Optional product | Esthetic protection (Permaplate) — first product radio, first enabled option (dealer 1380 has "10 ans" linked on Dev) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal, open `/vehicle/915/details`, click **Create quote**, fill the shared client values (last name `Download2496-002`, email `client.stage.2496002@yopmail.com`) → **Save**; then set the shared vehicle values on `/quote/{id}/vehicle` → **Save** | `/quote/{id}/details` loads with a heading that starts `#{id} - Docs Download2496-002`; the quote id is recorded |
| 2 | [Pre-Condition] On the Esthetic protection row click the red **+**, select the first product radio and the first enabled option → **Save** | The quote page shows the Esthetic protection row with the product, a ⋯ menu, no `PNA-` contract number and no `permaplate-contract-download` link. If a contract number or download link does appear, record BLOCKED "saving a Permaplate product generated a contract" with the number. If no product is offered, record BLOCKED "test data not on Dev: dealer 1380 has no Esthetic protection product linked" |
| 3 | On the Esthetic protection row open **⋯** → **Delete**; in the modal "Cancel a product - Esthetic protection" click **Yes, cancel the product** | The flash "The product has been cancelled" appears and the Esthetic protection row returns to "-" with its red **+** (AP-2493 behaviour, Q-010) |
| 4 | [Verification] Reload `/quote/{id}/details`. Check that no row shows a contract number or a contract download link, then count the controls labelled "Download all documents". Record any quote state the page shows (for example a status badge or "finalized") for Q-001 | The page loads without an error page or HTTP 5xx; no row shows a contract or contract download link; **no** "Download all documents" control is shown. The quote state is recorded for Q-001 — not judged |

---

### AP2496_003 — A new quote with no product at all — the page loads without error and the download action state is recorded

| Field | Value |
|---|---|
| **TC ID** | AP2496_003 |
| **Title** | A new quote with no product at all — the page loads without error and the download action state is recorded |
| **Requirement** | AP2496 — REQ-002 (edge); record-only for Q-001 (Judgement, Open) |
| **Route** | `/quote/{id}/details` — quote page |
| **Type** | Edge-case |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |

**Why this matters:** The criteria speak of a "finalized quote". Whether a quote with no
product at all counts as finalized is still open (Q-001: other tickets use the word both for a
product with a contract and for a quote-level "Finalize sale" state), so this case does not
judge whether the action should be shown. It fails only on an objective fault.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name | `Download2496-003` |
| Client email | `client.stage.2496003@yopmail.com` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal, open `/vehicle/915/details`, click **Create quote**, fill the shared client values (last name `Download2496-003`, email `client.stage.2496003@yopmail.com`) → **Save**; then set the shared vehicle values on `/quote/{id}/vehicle` → **Save** | `/quote/{id}/details` loads with a heading that starts `#{id} - Docs Download2496-003`; the quote id is recorded |
| 2 | Look at every card of the quote page (Client, Vehicle, Financing, "Summary of products") and note whether a "Download all documents" control is present | Every product row in "Summary of products" shows "- None Selected -" or "-"; no row shows a contract number |
| 3 | If a "Download all documents" control is present, click it and record the HTTP status, the content type and the file's page count | No error page and no HTTP 5xx. Record the outcome for Q-001 |
| 4 | [Verification] Check the page and any download for objective faults | No error page or HTTP 5xx, and no file that contains another quote's documents (a page naming a client other than `Docs Download2496-003`). Record the outcome for Q-001: action shown or hidden on a quote with no product — not judged |

---

### AP2496_004 — "Download all documents" on a quote with two contracts returns one PDF named with the quote id

| Field | Value |
|---|---|
| **TC ID** | AP2496_004 |
| **Title** | "Download all documents" on a quote with two contracts returns one PDF named with the quote id |
| **Requirement** | AP2496 — REQ-003, AC 3 "One concatenated PDF is returned"; full file name and inline/attachment from Q-003 (Accepted — AC 3 still judged: name contains the quote id, content type `application/pdf`) |
| **Route** | `/quote/{id}/details` — quote page |
| **Type** | Functional |
| **Priority** | High |
| **Status** | FAIL |
| **Blocked by** | — |

**Why this matters:** This is the purpose of the ticket. "Several contracts" is met with an
extended-warranty contract and a roadside contract — the two contract types whose individual
PDFs download on Dev (the Chubb and Esthetic protection PDFs return HTTP 500 there, AP-2539 and
AP-2512). The ticket does not give the full file name or say whether the PDF opens in the
browser or is saved; whatever the build does is recorded and accepted, while the parts AC 3
does state are judged.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name | `Download2496-004` |
| Client email | `client.stage.2496004@yopmail.com` |
| Roadside stock number | `STK2496004` |
| Expected content type | `application/pdf` |
| Page count method | A PDF reader's page count (the PDF viewer, or a PDF library such as pypdf), used the same way for every file. Do not count raw `/Type /Page` objects in the bytes: that over-counts (5 for the 3-page warranty PDF on 2026-11-19) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal, open `/vehicle/915/details`, click **Create quote**, fill the shared client values (last name `Download2496-004`, email `client.stage.2496004@yopmail.com`) → **Save**; set the shared vehicle values → **Save**; add the extended warranty with the shared warranty values and generate its contract with the shared warranty-contract values | `/quote/{id}/details` shows a heading that starts `#{id} - Docs Download2496-004`, "Invoice #N ($…) is created", and a warranty contract number with its PDF icon (quote id and contract number recorded) |
| 2 | [Pre-Condition] Add the roadside product with the shared roadside values, then generate its contract with the shared roadside-contract values (Stock number `STK2496004`) | The Roadside Protection row shows "Contract #N" and its download icon (recorded). An error page or a refusal follows the BLOCKED rule in *Shared roadside-contract values* |
| 3 | Open the warranty contract's PDF icon, then the roadside contract's download icon; record each file's HTTP status, `Content-Type` and page count (method in Test Data). Then click "Download all documents" and capture the response in the browser's network log | Each individual link returns a PDF; both page counts are recorded. For the action, record the URL, HTTP status, `Content-Type` and `Content-Disposition` of the request whose response is the PDF or an error (a redirect or preflight is not counted) |
| 4 | [Verification] Check the response and the file, and count its pages with the same method | HTTP 200; `Content-Type` is `application/pdf`; the file name (from `Content-Disposition`, or the saved file's name) contains the quote id; the body is a single PDF that opens (starts with `%PDF`) and its page count is greater than each of the two page counts from step 3. The full file name and inline / attachment are recorded and accepted as the build's behaviour (Q-003). An HTTP 5xx here is a FAIL that matches AP-2519 |

---

### AP2496_005 — The merged PDF holds every page of each individual contract, and each individual download still works

| Field | Value |
|---|---|
| **TC ID** | AP2496_005 |
| **Title** | The merged PDF holds every page of each individual contract, and each individual download still works |
| **Requirement** | AP2496 — REQ-003, description "download every finalized contract/document that belongs to a quote with a single action, instead of opening each product's individual download link"; extra documents and order from Q-002 and Q-004 (Accepted) |
| **Route** | `/quote/{id}/details` — quote page |
| **Type** | Regression |
| **Priority** | High |
| **Status** | FAIL |
| **Blocked by** | — |

**Why this matters:** The description makes each product's own download link the
reference: the single action replaces opening those links one by one. So the merged file
must contain every page those links return, and the links themselves must keep working.
Which other documents the build adds (Q-002) and the order (Q-004) are not defined by any
Story, so they are recorded and accepted as the build's behaviour.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name (if the case builds its own quote) | `Download2496-005` |
| Client email (if the case builds its own quote) | `client.stage.2496005@yopmail.com` |
| Roadside stock number (if the case builds its own quote) | `STK2496005` |
| Page count method | A PDF reader's page count (the PDF viewer, or a PDF library such as pypdf), used the same way for every file. Do not count raw `/Type /Page` objects in the bytes: that over-counts (5 for the 3-page warranty PDF on 2026-11-19) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal. **Reuse** the quote AP2496_004 built in this run if its page still shows both the warranty and the roadside contract. Otherwise open `/vehicle/915/details` → **Create quote**, fill the shared client values (last name `Download2496-005`, email `client.stage.2496005@yopmail.com`) → **Save**, set the shared vehicle values → **Save**, add the extended warranty with the shared warranty values and generate its contract with the shared warranty-contract values | `/quote/{id}/details` shows a warranty contract number with its PDF icon (quote id, contract number and whether the quote was reused recorded) |
| 2 | [Pre-Condition] If the quote has no roadside contract yet, add the roadside product with the shared roadside values and generate its contract with the shared roadside-contract values (Stock number `STK2496005`) | The Roadside Protection row shows "Contract #N" and its download icon (recorded). An error page or a refusal follows the BLOCKED rule in *Shared roadside-contract values* |
| 3 | Open the warranty contract's PDF icon, then the roadside contract's download icon. For each, record HTTP status, `Content-Type`, page count and the title text of page 1 | Each link returns HTTP 200 with `Content-Type` `application/pdf` and a PDF of at least one page |
| 4 | Click "Download all documents"; record the page count and the title text of the first page of each document in the merged file, in order | The merged file is returned as one PDF (an HTTP 5xx is a FAIL that matches AP-2519) |
| 5 | [Verification] Compare the merged file with the two individual files | The merged file contains the warranty contract's pages and the roadside contract's pages (each page-1 title found, and the merged page count is at least the sum of the two); no page names a client other than the quote's client. Any extra pages (what they are) and the document order are recorded and accepted as the build's behaviour (Q-002, Q-004) |

---

## Coverage Matrix

_Which test cases check which requirement. A requirement with no test case beside it is
one we currently have no way of proving works._

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| REQ-001 — Action shown with a generated contract | AP2496_001 | — | AP2496_010 (file 2) | — |
| REQ-002 — Action hidden with nothing to download | — | AP2496_002 | AP2496_003 | — |
| REQ-003 — One PDF named with the quote id | AP2496_004 | AP2496_008, AP2496_009 (file 2) | — | AP2496_005 |
| REQ-004 — Removed / cancelled items excluded | AP2496_006, AP2496_007 (file 2) | | | |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually. Reset to Not Run on 2026-11-19 for the Wave 2 re-run; filled from `execution-log_AP-2496_2026-11-19.md`; the 2026-11-02 results are in `execution-log_AP-2496_2026-11-02.md`.)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2496_001 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_001-step4-OneDownloadAllUnderSubtotal-Q6906_Nov19_pass.png` |
| AP2496_002 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_002-step4-NoDownloadAllAfterCancel-Q6907_Nov19_pass.png` |
| AP2496_003 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_003-step4-NoProductActionHidden-Q6908_Nov19_pass.png` |
| AP2496_004 | FAIL | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_004-step4-DownloadAll500-Q6909_Nov19_fail.png` |
| AP2496_005 | FAIL | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_005-step3-RoadsideIndividualDownload500-Q6909_Nov19_fail.png` |
