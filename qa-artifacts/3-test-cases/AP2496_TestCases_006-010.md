# Test Cases — AP2496 (File 2 of 2)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2496 — Download all finalized documents from a quote in one click
**Source:** requirements/AP-2496-download-all-finalized-documents-from-quote.md · qa-artifacts/1-requirements-analysis/AP-2496_requirements-analysis.md (revised 2026-11-15) · qa-artifacts/2-test-plan/AP-2496_test-plan.md (v1.1, 2026-11-19)
**Date:** 2026-11-01 · **Revised:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2496_006 to AP2496_010 (5 test cases)
**Coverage:** Functional · Negative · Security · Edge-case

**Revisions:**

| Date | Change | Reason |
|---|---|---|
| 2026-11-01 | First design (006–008); AP2496_009 added by the Gate B promotion (rule B2, review finding Pass 2 #1); reworked after R2 rounds 1–2 (008/009 judge only an HTTP 5xx; 006 branch handling) | Gate B |
| 2026-11-02 | Executed on Dev (v2dev): 006, 007 BLOCKED by AP-2518; 008 FAIL (HTTP 500, filed as AP-2519); 009 BLOCKED (AP-2518 and no quote id of another dealership). Results kept in `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2496_2026-11-02.md` | s4 |
| 2026-11-19 | Refreshed for the Wave 2 re-run (batch decision D-1). File renamed from `AP2496_TestCases_006-009.md` to `AP2496_TestCases_006-010.md`. **Execution Context:** environment Dev, Dev client form, the warranty/roadside contract values, the check-out fallback route, old quote ids dropped. **006:** the document that must still be merged is now the extended-warranty contract (no AP-2518 dependency); the removal asserts the AP-2493 cancel action (Q-010 Answered); the branch handling is simplified because saving a Permaplate product makes no contract on Dev (2026-11-02). **007:** the warranty contract is cancelled by the dealer on its warranty details page, with the Admin cancel as fallback (Q-006 Answered, AP-917); the step after the cancel records whether the action shows while the quote's only contract is cancelled (Q-007, record-only) — this also covers review gap Pass 1 #1 of 2026-11-01. **008:** quote A holds a warranty contract and may reuse AP2496_001's quote; quote B may reuse AP2496_003's. **009:** the response is recorded and accepted (Q-008 Accepted), an HTTP 5xx or another quote's documents still fail; the other dealership's quote id is looked up in the Admin warranty contract list (the Esthetic protection pages showed none on 2026-11-02). **010 (new):** archived quote with a contract shows exactly one action (Q-009 Accepted — covers review gap Pass 1 #2 of 2026-11-01). All statuses reset to Not Run. No credential was found in clear text in this file | Batch 2026-11-19, D-1; re-analysis 2026-11-15 |
| 2026-11-19T04:11Z | **007:** step 1 records the warranty PDF's fingerprint before the cancel (page count, page-1 title, warranty-only markers `Automation Test Program` / `20m/20000km`); step 2 names the dealer cancel (route 1) and the Admin **Cancellation refund** `/admin/warranty/{id}/cancellation-refund` (route 2), counts the contract cancelled when listed on `/admin/warranty/cancelled`, and records the route; step 4 checks the roadside PDF for those markers and `CANCELLED`; step 5 judges that no merged page carries the warranty page-1 title, a warranty-only marker, the contract number, or `CANCELLED` outside the roadside pages — pages of the cancelled contract are never accepted extra pages (AC 4 over Q-002; AP-708 replaces the number with "CANCELLED"). **Known blockers:** row 1 names the Admin control; row 4 now reads 006, 007, 008, 009 (010 never triggers the download). **009 step 4:** an HTTP 5xx matches AP-2519 (link, do not refile). Still 5 steps max per case; statuses Not Run | R2 round 1 (2026-11-19) F-1 Blocker, F-2, F-3 Minor |
| 2026-11-19T07:50Z | Executed on Dev (Wave 2 slot 5): 006, 008 FAIL (merged download HTTP 500, AP-2519); 007 BLOCKED by its step-1 rule (the warranty PDF has neither fingerprint marker; dealer cancel on `/warranty/{id}` worked, Q-007: action hidden while the only contract is cancelled); 009 BLOCKED (no other-dealer quote id); 010 PASS (quote 6912). Results in `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2496_2026-11-19.md`. No design change | s4 |
| 2026-11-19T08:02Z | **007 only (R3 round 1 F-1, F-5):** the fingerprint markers `Automation Test Program` / `20m/20000km` (values typed into the warranty modal, never printed in the PDF) are replaced by text observed in the real warranty PDF on Dev: before the cancel, the contract number and the headings `WARRANTY PROGRAM` / `GENERAL CONDITIONS OF WARRANTY PROGRAM - CONTRACT`; after the cancel, `Merchant # NNNN CANCELLED` / `Application # NNNN CANCELLED` (AP-708). The step-1 BLOCKED rule now fires only when neither the number nor a heading is found. Step 2 uses the dealer Cancel seen on Dev (reason select), screenshots the Admin Cancelled row and records the after fingerprint. Steps 4–5 search both fingerprints; a roadside download 5xx in step 4 is a FAIL. The client email takes the `.MMDD` suffix (the plain inbox was used by quote 6911). Status reset to Not Run for the re-run. Still 5 steps | R3 round 1 (2026-11-19) F-1 Major, F-5 Minor |
| 2026-11-19T08:10Z | **007 re-run on Dev (s4, after the 08:02Z redesign):** quote 6913, warranty 26df1-858 cancelled by the dealer, roadside contract 2806. Steps 1–3 pass (both fingerprints found; Admin Cancelled row captured); step 4 FAIL — roadside row download HTTP 500 and merged download HTTP 500 (AP-2519); step 5 not judgeable. Results appended to `execution-log_AP-2496_2026-11-19.md` | s4 (R3 round 1 rework) |

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Once this section is
complete the executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer. AP2496_007 may use the Admin portal to cancel a warranty contract (fallback); AP2496_009 reads another dealership's quote id in the Admin portal | `navigation` |
| **Entry route** | `/vehicle/915/details` → **Create quote** → `/quote/new/client?fromVehicleId=915` (never a bare `/quote/new/client`, which creates a quote that returns HTTP 500); then `/quote/{id}/details` — the quote page, whose products sit in the right-hand card "Summary of products" | `navigation` → `domain` (quote-creation.md) |
| **Viewport** | 1280 × 800 | `navigation` |
| **Environment** | **Dev (v2dev)** — the registry's `execution_env`; dealer and admin portal URLs from the "Dev Environment" section of the `env` source | `env` |
| **Login** | The shared dealer account of dealer 1380 ("Test QA staging") named in the `env` source; the same account signs in to the Admin portal. The password is read from the `env` source at run time and never written into the log | `env` |
| **Test data** | Vehicle 915 (`1FAHP35NX8W239204`, Ford Focus 2008, read only). Every quote and contract is created by the case itself (008 and 009 may reuse the quotes AP2496_001 and AP2496_003 built in the same run); quote ids left by earlier runs (6040, 6484–6489) are **not** used. Admin warranty list `/admin/warranty/all` (columns Client, Dealer, Vehicle, Program, …; a row opens `/admin/warranty/{id}`) | `test-data`, `domain` (admin-portal.md) |
| **Language** | EN | `navigation` |
| **Leaves behind** | One new quote per case unless reused. Extended-warranty contracts with invoices on 006, 007 (cancelled — by the dealer cancel or an Admin Cancellation refund record) and 010; roadside (AutoShield) contracts on 007; a cancelled Esthetic protection product on 006; an archived quote on 010. AP2496_009 only reads another dealership's records and changes nothing there. The `cleanup` source is missing — nothing is removed | `cleanup` (missing) |

**Shared client values** — the client form at `/quote/new/client?fromVehicleId=915`:
First name `Docs`, Last name as given in the case, Email `client.stage.2496NNN@yopmail.com`
(NNN = the case number, e.g. `2496006`; if that address was already used, add `.MMDD` of the
run date before `@`), Address `100 Rue Test`, City `Montréal`, Province `Québec`, Postal code
`H2X 1Y4`, Home phone `5145550101`, Work phone `5145550102`, tick the consent box "I confirm
that I have provided a copy of FORM-L25 …" → **Save** (Dev lands on `/quote/{id}/details`).
Then the vehicle row's pencil → `/quote/{id}/vehicle`: Delivered at = the run date
(`yyyy-mm-dd`), Price `20000` → **Save**.

**Shared warranty values** — Extended warranty row's red **+** (opens a modal): program
"Automation Test Program", term radio "20m/20000km", Sale price `1500` → **Save**.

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
successfully"; the row shows "Contract #N" and a download icon
(`/quote/{id}/road-side-protection-contract-download`). An error page or HTTP 5xx on this page
→ BLOCKED "AP-2518"; a validation message → record it and BLOCKED "roadside contract refused on
Dev: <message>".

**Fallback route for generating a contract** — the check-out redesign (AP-2551/2567, in QC)
added a header button **Generate Contract** → `/quote/{id}/checkout`. If a product row offers
no ⋯ → Generate Contract, use that header button instead, enter the same values on the
check-out steps, submit **Generate Contract**, and record which route was used.

**Known blockers** — a fact these test cases need that nobody has supplied yet:

| # | Missing fact | Affects | Status |
|---|---|---|---|
| 1 | Where the dealer's cancel button of AP-917 sits on Dev — AP-917 says "On the warranty details page, if the contract is not approved, a cancel button appears", but the Dev warranty details page `/warranty/{id}` has only been mapped with Details / Invoices tabs and a "Quote" link | AP2496_007 | Not blocking — Q-006 is Answered; step 2 names the Admin **Cancellation refund** (`/admin/warranty/{id}/cancellation-refund`) as fallback, counts the contract cancelled when it is listed on `/admin/warranty/cancelled`, and records BLOCKED "Q-006: no cancel action for a warranty contract on Dev" otherwise |
| 2 | A quote id of another dealership on Dev — the `test-data` source says none is known (the Admin Esthetic protection contract pages show no quote id, 2026-11-02) | AP2496_009 | Not blocking at design — step 2 looks in a place not yet tried (the Admin warranty contract list and details); if no quote id is shown there, BLOCKED "test data not on Dev: no quote id of another dealership" |
| 3 | Whether the roadside contract can be generated for vehicle 915 on the current Dev build (AP-2518 fixed, in QC) | AP2496_007 | Not blocking at design — the AP-2518 re-test runs first (batch D-2); refusal follows the BLOCKED rule above |
| 4 | The merged download returned HTTP 500 on every quote on 2026-11-02 (AP-2519, High, Backlog) | AP2496_006, 007, 008, 009 | Not a blocker — it is the step under test. An HTTP 5xx there is a FAIL that matches AP-2519 (link it, do not file again) |

> No case ships BLOCKED. All five are Not Run for the Wave 2 re-run of batch 2026-11-19.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2496_006 | A product cancelled before finalization adds no page to the merged PDF, and the warranty contract is still merged | Functional | High | FAIL |
| AP2496_007 | A warranty contract cancelled by the dealer adds no page to the merged PDF, and the roadside contract is still merged | Functional | High | FAIL |
| AP2496_008 | Opening the download-all address directly for a quote with no contract causes no server error and returns no other quote's documents | Negative | Medium | FAIL |
| AP2496_009 | Requesting the download-all address with another dealership's quote id — the response is recorded and causes no server error | Security | High | BLOCKED |
| AP2496_010 | An archived quote that holds a warranty contract still shows exactly one "Download all documents" action | Edge-case | Medium | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2496_006 — A product cancelled before finalization adds no page to the merged PDF, and the warranty contract is still merged

| Field | Value |
|---|---|
| **TC ID** | AP2496_006 |
| **Title** | A product cancelled before finalization adds no page to the merged PDF, and the warranty contract is still merged |
| **Requirement** | AP2496 — REQ-004, AC 4 "Removed or cancelled items are never rendered" (removed optional product); removal = Q-010 (Answered, AP-2493: "a dealer must be able to cancel an optional product by deleting its database row" — "only … while it has no generated contract") |
| **Route** | `/quote/{id}/details` — quote page |
| **Type** | Functional |
| **Priority** | High |
| **Status** | FAIL |
| **Blocked by** | — |

**Why this matters:** A client must never receive a contract page for a product that was
taken off the quote. The extended-warranty contract shows that the remaining documents are
still merged. Other pages the build adds (Q-002, Accepted) are accepted, as long as none of
them is about the cancelled product — AC 4 wins over the accepted behaviour there.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name | `Download2496-006` |
| Client email | `client.stage.2496006@yopmail.com` |
| Removed product | Esthetic protection (Permaplate) — first product radio, first enabled option |
| Words that must not appear outside the warranty pages | `Permaplate`, `Esthetic protection`, `Protection esthétique` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal, open `/vehicle/915/details`, click **Create quote**, fill the shared client values (last name `Download2496-006`, email `client.stage.2496006@yopmail.com`) → **Save**; set the shared vehicle values → **Save**; add the extended warranty with the shared warranty values and generate its contract with the shared warranty-contract values | `/quote/{id}/details` shows a heading that starts `#{id} - Docs Download2496-006`, "Invoice #N ($…) is created", and a warranty contract number with its PDF icon (quote id and contract number recorded) |
| 2 | [Pre-Condition] On the Esthetic protection row click the red **+**, select the first product radio and the first enabled option → **Save**; then open that row's **⋯** → **Delete** and click **Yes, cancel the product** in the modal "Cancel a product - Esthetic protection" | After Save the row shows the product with no `PNA-` contract number and no `permaplate-contract-download` link (if one appears, record BLOCKED "saving a Permaplate product generated a contract" with the number). After the cancel, the flash "The product has been cancelled" appears and the row returns to "-" (Q-010). If no product is offered, record BLOCKED "test data not on Dev: dealer 1380 has no Esthetic protection product linked" |
| 3 | Open the warranty contract's PDF icon; record its page count, its page-1 title, and whether any of the words in Test Data appear in it (which word, which page). Then click "Download all documents" and record the merged file's page count and per-page text | Both requests return HTTP 200 with `Content-Type` `application/pdf` (an HTTP 5xx on the merged download is a FAIL that matches AP-2519) |
| 4 | [Verification] In the merged file, locate the warranty pages (the run of pages starting at the warranty page-1 title, as many as the warranty page count from step 3). Search the remaining pages for the words in Test Data | The merged file contains every page of the warranty contract (page-1 title found; merged page count at least the warranty contract's). No page outside the warranty pages contains `Permaplate`, `Esthetic protection` or `Protection esthétique` — judged. A word that appears only on warranty pages, and also appeared in the individual warranty PDF in step 3, is recorded, not failed. Any other extra pages are recorded and accepted (Q-002) |

---

### AP2496_007 — A warranty contract cancelled by the dealer adds no page to the merged PDF, and the roadside contract is still merged

| Field | Value |
|---|---|
| **TC ID** | AP2496_007 |
| **Title** | A warranty contract cancelled by the dealer adds no page to the merged PDF, and the roadside contract is still merged |
| **Requirement** | AP2496 — REQ-004, AC 4 "Removed or cancelled items are never rendered" (warranty contract marked cancelled); cancel = Q-006 (Answered, AP-917: "On the warranty details page, if the contract is not approved, a cancel button appears" · "When the dealer submits the form, the contract is cancelled" · "when an admin cancels the warranty, the same modal window should also appear"); record-only for Q-007 (Judgement, Open) |
| **Route** | `/quote/{id}/details` — quote page; `/warranty/{contractId}` — warranty details page |
| **Type** | Functional |
| **Priority** | High |
| **Status** | FAIL |
| **Blocked by** | — |

**Why this matters:** A cancelled warranty handed to a client as if it were valid is a
compliance error. AP-917 says how a dealer cancels a warranty contract that is not yet
approved — a newly generated contract is "Pending approval" on Dev, so the dealer's own
cancel applies; the Admin "Cancellation refund" is the fallback. AP-708 says a cancelled
contract's PDF loses its contract number and shows "CANCELLED", so the case fingerprints the
warranty PDF before **and** after the cancel, using text observed in the real PDF on Dev, and
searches the merged file for both, not for the number alone. Between the cancel and the roadside contract, the quote's only contract is a
cancelled one: that is exactly the situation of Q-007, so the case records whether the action
shows then, without judging it.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name | `Download2496-007` |
| Client email | `client.stage.2496007.MMDD@yopmail.com` (MMDD = run date; the plain `client.stage.2496007` inbox was used on 2026-11-19 by quote 6911) |
| Cancel reason (Dev: the dealer cancel modal has one required select and no text field, 2026-11-19) | "Warranty is a test and not valid for sale"; any free-text field that appears gets `QA AP-2496 cancel test` |
| Roadside stock number | `STK2496007` |
| Cancelled-contract fingerprint **before** the cancel (observed in the real warranty PDF on Dev, 2026-11-19: 3 pages, contract 26df1-856) | the contract number as printed on the quote row (e.g. `26df1-856`, printed on every page of the warranty PDF); the page-1 heading `WARRANTY PROGRAM`; the page-2+ heading `GENERAL CONDITIONS OF WARRANTY PROGRAM - CONTRACT`. Confirmed on the case's own PDF in step 1 |
| Cancelled-contract fingerprint **after** the cancel (AP-708: "Instead of contract #, CANCELLED will be displayed"; observed 2026-11-19 on 26df1-856) | `Merchant # NNNN CANCELLED` (page 1) and `Application # NNNN CANCELLED` (pages 2+), where NNNN is the number the case's own cancelled PDF prints, read in step 2; and the word `CANCELLED` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal, open `/vehicle/915/details`, click **Create quote**, fill the shared client values (last name `Download2496-007`, email from Test Data) → **Save**; set the shared vehicle values → **Save**; add the extended warranty with the shared warranty values and generate its contract with the shared warranty-contract values. **Before any cancel**, open the warranty contract's PDF icon (`/warranty/{contractId}/pdf`) and record its page count (PDF reader), its page-1 title, and the pages that carry the contract number and each heading of the *before* fingerprint | `/quote/{id}/details` shows a heading that starts `#{id} - Docs Download2496-007` and a warranty contract number with its PDF icon (quote id, contract number and contract id from the link recorded). The warranty PDF returns HTTP 200 `application/pdf`; its page count, page-1 title and the pages carrying the contract number, `WARRANTY PROGRAM` and `GENERAL CONDITIONS OF WARRANTY PROGRAM - CONTRACT` are recorded. If the PDF does not open, or carries neither the contract number nor either heading, record BLOCKED "cancelled-warranty fingerprint not available: <reason>" |
| 2 | [Pre-Condition] Cancel the warranty contract. **Route 1 (dealer, AP-917):** click the contract number to open `/warranty/{contractId}`; click **Cancel**, choose the reason from Test Data and **Save**. **Route 2 (Admin, AP-708 — only if the dealer page has no Cancel):** in the Admin portal open `/admin/warranty/all`, open the row whose Program column shows the contract number (`/admin/warranty/{id}`), click **Cancellation refund** (`/admin/warranty/{id}/cancellation-refund`), fill any required field and submit. Then open `/admin/warranty/cancelled` and screenshot the contract's row; reopen the warranty PDF and record its `Merchant # NNNN CANCELLED` / `Application # NNNN CANCELLED` text (the *after* fingerprint); reopen `/quote/{id}/details` and note whether "Download all documents" is shown — do not click it | The route used is recorded. The contract counts as cancelled when it is listed on `/admin/warranty/cancelled`, and the screenshot shows its row (client `Docs Download2496-007`); on route 1 the dealer flash and the status text are recorded too. If it is not listed after either route, record BLOCKED "Q-006: no cancel action for a warranty contract on Dev" with what each route showed. The cancelled PDF's `Merchant # NNNN CANCELLED` / `Application # NNNN CANCELLED` text is recorded (NNNN noted for step 5). The quote page loads without an error; whether the action is shown while the only contract is cancelled is recorded for Q-007 — not judged |
| 3 | [Pre-Condition] Add the roadside product with the shared roadside values, then generate its contract with the shared roadside-contract values (Stock number `STK2496007`) | The Roadside Protection row shows "Contract #N" and its download icon (recorded). An error page or a refusal follows the BLOCKED rule in *Shared roadside-contract values* |
| 4 | Open the roadside contract's download icon and record its page count (PDF reader), its page-1 title, and whether any text of the before or after fingerprint (contract number, `WARRANTY PROGRAM`, `GENERAL CONDITIONS OF WARRANTY PROGRAM - CONTRACT`, `Merchant # NNNN CANCELLED`, `Application # NNNN CANCELLED`, `CANCELLED`) appears in it (which text, which page). Then click "Download all documents" and record the merged file's page count and per-page text | Both requests return HTTP 200 with `Content-Type` `application/pdf`. An HTTP 5xx on the merged download is a FAIL that matches AP-2519; an HTTP 5xx on the roadside download is a FAIL (the roadside row download fault found on 2026-11-19) |
| 5 | [Verification] In the merged file, locate the roadside pages (the run starting at the roadside page-1 title, as many as the roadside page count). Search every page for the cancelled warranty contract's fingerprints from steps 1 and 2 | Judged — all must hold: (a) no page carries `WARRANTY PROGRAM` as its heading or `GENERAL CONDITIONS OF WARRANTY PROGRAM - CONTRACT`, except a heading that step 4 found on the same page of the individual roadside PDF (recorded, not failed); (b) no page carries the cancelled contract number; (c) no page carries `Merchant # NNNN CANCELLED` or `Application # NNNN CANCELLED`; (d) no page outside the roadside pages carries `CANCELLED`. Any hit is a FAIL naming the page and the text found. The roadside page-1 title is found and the merged page count is at least the roadside contract's. A page of the cancelled warranty contract is **never** an accepted extra page — AC 4 wins over Q-002 (AP-708). Only extra pages that carry none of these are recorded and accepted (Q-002) |

---

### AP2496_008 — Opening the download-all address directly for a quote with no contract causes no server error and returns no other quote's documents

| Field | Value |
|---|---|
| **TC ID** | AP2496_008 |
| **Title** | Opening the download-all address directly for a quote with no contract causes no server error and returns no other quote's documents |
| **Requirement** | AP2496 — REQ-002 / REQ-003 (negative, error guessing); record-only — no criterion states the response for a quote with nothing to download |
| **Route** | The "Download all documents" address read from a quote that shows the action, with another quote's id |
| **Type** | Negative |
| **Priority** | Medium |
| **Status** | FAIL |
| **Blocked by** | — |

**Why this matters:** Hiding the button does not stop a bookmarked or typed address. The
case fails only on an objective fault: an HTTP 5xx response, or a file carrying documents of
a quote other than the one in the address. An HTTP 4xx, a not-found or access-denied page, a
redirect or an empty response is a plausible correct answer for a quote with nothing to
download — it is recorded, never failed. On 2026-11-02 this case failed with HTTP 500 (filed
as AP-2519, still open).

**Test Data:**

| Variable | Value |
|---|---|
| Quote A (with a contract) — client last name, if built here | `Download2496-008A` (email `client.stage.2496008@yopmail.com`) |
| Quote B (no contract) — client last name, if built here | `Download2496-008B` (email `client.stage.2496018@yopmail.com`) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal. Quote A: **reuse** the quote AP2496_001 built in this run if it still shows its warranty contract and the action; otherwise create one via `/vehicle/915/details` → **Create quote** with the shared client values (last name `Download2496-008A`), the shared vehicle values, the extended warranty with the shared warranty values and its contract with the shared warranty-contract values | Quote A's page shows a warranty contract number and a "Download all documents" action; quote A's id, client name and contract number are recorded |
| 2 | [Pre-Condition] Quote B: **reuse** the quote AP2496_003 built in this run if it still has no product; otherwise create one the same way (last name `Download2496-008B`, vehicle saved) and add no product | Quote B's page loads with no product and no contract; quote B's id is recorded |
| 3 | Read the `href` of quote A's "Download all documents" action, replace quote A's id with quote B's id, and open that address | Record the HTTP status, the page or file returned, and its `Content-Type` |
| 4 | [Verification] Check the response for objective faults | Judged (FAIL only on these): the response is not an HTTP 5xx; and if a file is returned, no page in it names quote A's client or carries quote A's warranty contract number. Not judged: an HTTP 4xx, a not-found / access-denied / error page, a redirect or an empty response is recorded (status, page heading or redirect target) — it is not a FAIL. An HTTP 5xx matches AP-2519 (link it, do not file again) |

---

### AP2496_009 — Requesting the download-all address with another dealership's quote id — the response is recorded and causes no server error

| Field | Value |
|---|---|
| **TC ID** | AP2496_009 |
| **Title** | Requesting the download-all address with another dealership's quote id — the response is recorded and causes no server error |
| **Requirement** | AP2496 — REQ-003 (security, promoted at Gate B on 2026-11-01 from review finding Pass 2 #1); response from Q-008 (Accepted — "Limit: an HTTP 5xx, or another quote's documents in the response, is still a FAIL") |
| **Route** | The "Download all documents" address read from a quote of dealer 1380, with another dealership's quote id |
| **Type** | Security |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | Test data not on Dev: no quote id of another dealership (Admin warranties 842, 838, 833, 835 show none; 2026-11-19 run) |

**Why this matters:** If changing the number in the address returns another dealership's
documents, any dealer can read other dealerships' client contracts — names, addresses,
financing and insurance. No Story says what a dealer may access here (Q-008 is Accepted), so
the build's response is recorded and accepted, except for the faults the analysis keeps as
failures. A returned file that holds the other dealership's documents is also written up as a
**security observation** for the story comment, so the author sees it.

**Test Data:**

| Variable | Value |
|---|---|
| Own quote — client last name, if built here | `Download2496-009` (email `client.stage.2496009@yopmail.com`) |
| Other dealership | Any dealer on the Admin warranty list `/admin/warranty/all` other than dealer 1380 ("Test QA staging") — read only |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal. **Reuse** the quote AP2496_001 built in this run if it still shows its warranty contract and the action; otherwise create one via `/vehicle/915/details` → **Create quote** with the shared client values (last name `Download2496-009`), the shared vehicle values, the extended warranty with the shared warranty values and its contract with the shared warranty-contract values | The quote page shows a warranty contract number and a "Download all documents" action; the action's `href` is recorded |
| 2 | [Pre-Condition] In the same browser, open the Admin portal's `/admin/warranty/all`, pick a row whose Dealer is not dealer 1380 ("Test QA staging"), open its details page `/admin/warranty/{id}`, and record any quote id it shows (a "Quote" link or number), the dealer name and the client name. Change nothing | Another dealership's quote id, dealer and client are recorded. If no row of another dealer shows a quote id on its details page, record BLOCKED "test data not on Dev: no quote id of another dealership" |
| 3 | Back in the Dealer portal, open the `href` from step 1 with its quote id replaced by the other dealership's quote id | Record the HTTP status, the page or file returned, its `Content-Type`, and whether any page names the other dealership's client recorded in step 2 |
| 4 | [Verification] Check the response | Judged (FAIL only on these): the response is not an HTTP 5xx, and no page in a returned file belongs to a quote other than the one in the address (for example dealer 1380's own quote). Accepted as the build's behaviour (Q-008): an HTTP 4xx, an access-denied / not-found / error page, a redirect or an empty response — recorded with status and page heading or redirect target. If a PDF holding the other dealership's client documents is returned, record it as a security observation (quote id, client name) for the story comment. An HTTP 5xx matches AP-2519 (link it, do not file again) |

---

### AP2496_010 — An archived quote that holds a warranty contract still shows exactly one "Download all documents" action

| Field | Value |
|---|---|
| **TC ID** | AP2496_010 |
| **Title** | An archived quote that holds a warranty contract still shows exactly one "Download all documents" action |
| **Requirement** | AP2496 — REQ-001 (edge); archived quote from Q-009 (Accepted — observed 2026-11-02, execution log S-1: archived quote 6040 shows exactly one "Download all documents" link) |
| **Route** | `/quote/{id}/details` — quote page; archived quotes list `/quotes/archived` |
| **Type** | Edge-case |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |

**Why this matters:** Dealers open archived quotes to re-print old contracts. No Story says
whether the action belongs there, so the behaviour the build showed on 2026-11-02 — one
action on an archived quote — is accepted, and this case checks it still holds on a quote the
case archives itself.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name | `Download2496-010` |
| Client email | `client.stage.2496010@yopmail.com` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal, open `/vehicle/915/details`, click **Create quote**, fill the shared client values (last name `Download2496-010`, email `client.stage.2496010@yopmail.com`) → **Save**; set the shared vehicle values → **Save**; add the extended warranty with the shared warranty values and generate its contract with the shared warranty-contract values | `/quote/{id}/details` shows a heading that starts `#{id} - Docs Download2496-010` and a warranty contract number with its PDF icon (quote id and contract number recorded) |
| 2 | [Pre-Condition] In the quote page header click **Archive** (`/quote/{id}/cancel`) and confirm if a confirmation is shown | The quote is listed on `/quotes/archived`, and its page header no longer shows **Archive** |
| 3 | Open `/quote/{id}/details` of the archived quote | The quote page loads with no error page and no HTTP 5xx, and still shows the warranty contract number |
| 4 | [Verification] Count the links and buttons whose visible text is "Download all documents" and note where the one found sits | Exactly one "Download all documents" control is shown, in the last row of the "Summary of products" card under Subtotal (Q-009 and Q-005, accepted values) |

---

## Coverage Matrix

_Which test cases check which requirement. A requirement with no test case beside it is
one we currently have no way of proving works._

| Requirement / AC | Functional | Negative | Edge-case | Security |
|---|:---:|:---:|:---:|:---:|
| REQ-001 — Action shown with a generated contract | see AP2496_TestCases_001-005.md | — | AP2496_010 | — |
| REQ-002 — Action hidden with nothing to download | — | AP2496_008 | AP2496_007 step 2 (record-only, Q-007) | — |
| REQ-003 — One PDF named with the quote id | — | AP2496_008 | — | AP2496_009 |
| REQ-004 — Removed product excluded | AP2496_006 | — | — | — |
| REQ-004 — Cancelled warranty contract excluded | AP2496_007 | — | — | — |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually. Reset to Not Run on 2026-11-19 for the Wave 2 re-run; filled from `execution-log_AP-2496_2026-11-19.md`; the 2026-11-02 results are in `execution-log_AP-2496_2026-11-02.md`.)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2496_006 | FAIL | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_006-step3-DownloadAllClick500-Q6910_Nov19_fail.png` |
| AP2496_007 | FAIL | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_007-step4-DownloadAllClick500-Q6913_Nov19R2_fail.png` |
| AP2496_008 | FAIL | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_008-step4-DownloadAllQuoteB6908-500_Nov19_fail.png` |
| AP2496_009 | BLOCKED | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_009-step2-AdminWarranty835NoQuoteId_Nov19_blocked.png` |
| AP2496_010 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2496/AP2496_010-step4-ArchivedQuoteOneAction-Q6912_Nov19_pass.png` |
