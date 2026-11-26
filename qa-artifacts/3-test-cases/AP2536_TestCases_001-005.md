# Test Cases — AP2536 (File 1 of 4)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2536 — Cancelling a quote's Chubb protection (GAP insurance and creditor insurance contracts)
**Source:** requirements/AP-2536-cancelling-a-quotes-chubb-protection-gap.md · qa-artifacts/1-requirements-analysis/AP-2536_requirements-analysis.md · qa-artifacts/2-test-plan/AP-2536_test-plan.md
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2536_001 to AP2536_005 (5 test cases)
**Coverage:** Functional · UI · Regression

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

> In this file AP2536_005 ships **BLOCKED** (Q-001). AP2536_001 to _004 are `Not Run`; a
> step that opens a contract PDF may become BLOCKED at run time by AP-2539, which the
> executor decides.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2536_001 | The GAP contract number on the quote page is a red link that opens the GAP contract's own page | Functional | High | PASS |
| AP2536_002 | The creditor insurance contract number on the quote page is a red link that opens that contract's own page | Functional | High | PASS |
| AP2536_003 | GAP and creditor rows with a contract keep their download icon next to the new contract-number link | Regression | Medium | BLOCKED |
| AP2536_004 | GAP and creditor rows without a contract keep their "⋯" menu and show no contract link | Regression | Medium | PASS |
| AP2536_005 | The GAP contract page shows the agreed contract view with a "Cancel" button | UI | High | BLOCKED |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Revisions

| Date | TC ID | Change | Why |
|---|---|---|---|
| 2026-11-19 | All | First design | s3, batch qa-agent 2026-11-19 |
| 2026-11-19 | All | Execution Context: contract-page fallback rule added; shared build names the current consent label and leaves the privacy-policy box unticked; Known blockers row 4 (AP2536_016) | R2 round 1 F-3, F-4; Gate B (B2) by reviewer |
| 2026-11-19 | AP2536_003 | Step 3: the "⋯" menu check is record-only | R2 round 1 F-6 |
| 2026-11-19 | AP2536_004 | Step 4: a Cancel action shown is record-only; judged only if it acts on a real contract | R2 round 1 F-2 |
| 2026-11-19 | — | Coverage Matrix: AP2536_016 added (REQ-002, negative) | Gate B (B2) by reviewer |
| 2026-11-19 | — | Coverage Matrix note: "all three files" → "all four files" | R2 round 2 F-2 |

| 2026-11-23 | All in this file | Status, Executed on, Result and Execution Log filled from the 2026-11-23 Dev run (execution-log_AP-2536_2026-11-23.md); no step text changed | s4, batch qa-agent 2026-11-23 |

---

## Test Cases

---

### AP2536_001 — The GAP contract number on the quote page is a red link that opens the GAP contract's own page

| Field | Value |
|---|---|
| **TC ID** | AP2536_001 |
| **Title** | The GAP contract number on the quote page is a red link that opens the GAP contract's own page |
| **Requirement** | AP2536 — REQ-001 (AC 1: "GIVEN a quote with an GAP or a creditor insurance protection WHEN a the dealer clicks on the contract number (apply the same style from `CVE-180189` in the screenshot) THEN it will redirect the user to the contract's detail page (`/quote/{quoteId}/{type}/insurance`)"); Q-002 Accepted (record `{type}`) |
| **Route** | `/quote/{id}/details` → Gap Insurance row → contract number → `/quote/{id}/{type}/insurance` |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev |
| **Result** | PASS — link `/quote/6935/gap/insurance` ({type} = `gap`), same tab, page HTTP 200 with "Cancel" |

**Why this matters:** The contract number is the only way into the cancel action. If it is
not a link, or links to another page, the dealer cannot cancel a GAP contract at all. The
style is judged against the AC 1 image (red text with an external-link icon, as on the
extended-warranty number `CVE-180188`), because the AC's `CVE-180189` does not match its own
image. The `{type}` value is not given anywhere (Q-002), so it is recorded, and AP2536_007
reuses it.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2536-001` / `client.stage.2536001@yopmail.com` |
| Financing | 25,000 / Residual 0 / Monthly / 60 months / 6.99 %, first financing company |
| GAP quote | TGGAP, English, Tax exempt No, Gap Term 60 |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2536-001`, inbox `client.stage.2536001@yopmail.com`) | `/quote/{id}/details` shows the quote with vehicle 915 and the financing; the quote id is recorded |
| 2 | [Pre-Condition] GAP contract (shared build: GAP quote TGGAP / English / No / 60 → **Get Quote**; row ⋯ → **Generate Contract** → **Generate Contract**); record the `AVPG…` number | The quote page shows "Chubb insurance contract created successfully"; the GAP contract number is recorded |
| 3 | [Verification] On `/quote/{id}/details`, inspect the **Gap Insurance** row of "Summary of products" | The row shows the contract number recorded in step 2 (the same `AVPG…` value). It is a link whose target is `/quote/{id}/{type}/insurance` with this quote's id, styled like the extended-warranty number in the AC 1 image: red text with an external-link icon. Record the exact target and any other control on the row |
| 4 | Click the contract number | No error page and no HTTP 5xx. The browser goes to `/quote/{id}/{type}/insurance` with this quote's id — not to `/quote/{id}/permaplate-contract` or another quote. **Record the `{type}` word** (Q-002) and whether it opened in the same tab or a new one |
| 5 | [Verification] Read the page reached in step 4 | The page answers HTTP 200 and is about this GAP contract: record its heading, whether the number recorded in step 2 is shown, and whether a "Cancel" button is present. Layout is not judged here (Q-001 — AP2536_005) |

---

### AP2536_002 — The creditor insurance contract number on the quote page is a red link that opens that contract's own page

| Field | Value |
|---|---|
| **TC ID** | AP2536_002 |
| **Title** | The creditor insurance contract number on the quote page is a red link that opens that contract's own page |
| **Requirement** | AP2536 — REQ-001 (AC 1, as quoted in AP2536_001; "a creditor insurance protection"); Q-002 Accepted (record `{type}`) |
| **Route** | `/quote/{id}/details` → Creditors insurance row → contract number → `/quote/{id}/{type}/insurance` |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev |
| **Result** | PASS — link `/quote/6936/chubb/insurance` ({type} = `chubb`), same tab, page HTTP 200 with "Cancel" |

**Why this matters:** Creditor insurance lives in a different table from GAP
(`quote_financing_insurance_chubb`, AC 4), so its link and page may be built separately and
break separately. The `{type}` word recorded here is the creditor value AP2536_007 needs.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2536-002` / `client.stage.2536002@yopmail.com` |
| Financing | 25,000 / Residual 0 / Monthly / 60 months / 6.99 %, first financing company |
| Creditor quote | English, Tax exempt No, Monthly Premium PM30, Life Decreasing / 60 / Borrower |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2536-002`, inbox `client.stage.2536002@yopmail.com`) | `/quote/{id}/details` shows the quote with vehicle 915 and the financing; the quote id is recorded |
| 2 | [Pre-Condition] Creditor contract (shared build: creditor quote English / No / PM30 / Decreasing 60 Borrower → **Get Quote**; row ⋯ → **Generate Contract** → **Generate Contract**); record the `AVP…` number | The quote page shows "Chubb insurance contract created successfully"; the creditor contract number is recorded |
| 3 | [Verification] On `/quote/{id}/details`, inspect the **Creditors insurance** row | The row shows the contract number recorded in step 2. It is a link whose target is `/quote/{id}/{type}/insurance` with this quote's id, styled like the extended-warranty number in the AC 1 image: red text with an external-link icon. Record the exact target |
| 4 | Click the contract number | No error page and no HTTP 5xx. The browser goes to `/quote/{id}/{type}/insurance` with this quote's id — not to the permaplate page or another quote. **Record the `{type}` word** (Q-002) and whether it differs from the GAP value recorded by AP2536_001 |
| 5 | [Verification] Read the page reached in step 4 | The page answers HTTP 200 and is about this creditor contract: record its heading, whether the number recorded in step 2 is shown, and whether a "Cancel" button is present. Layout is not judged here (Q-001 — AP2536_006) |

---

### AP2536_003 — GAP and creditor rows with a contract keep their download icon next to the new contract-number link

| Field | Value |
|---|---|
| **TC ID** | AP2536_003 |
| **Title** | GAP and creditor rows with a contract keep their download icon next to the new contract-number link |
| **Requirement** | AP2536 — REQ-001 AC 3 (regression; the AC 1 image shows a download icon on each product row); AP-2504 behaviour (PDF icon `target=_blank` on each row with a contract) |
| **Route** | `/quote/{id}/details` → Gap Insurance and Creditors insurance rows |
| **Type** | Regression |
| **Priority** | Medium |
| **Status** | BLOCKED |
| **Blocked by** | — (step 5 may become BLOCKED by AP-2539 at run time) |
| **Executed on** | 2026-11-23, Dev |
| **Result** | BLOCKED — steps 1–4 PASS (link + download icon on both rows); step 5 BLOCKED by AP-2539 (both PDFs HTTP 500) |

**Why this matters:** Turning the contract number into a link must not remove the way to
download the contract. A dealer who loses the download icon can no longer print the
contract for the client's signature.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2536-003` / `client.stage.2536003@yopmail.com` |
| Financing | 25,000 / Residual 0 / Monthly / 60 months / 6.99 %, first financing company |
| GAP quote / creditor quote | As in the shared builds (GAP first, then creditor) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2536-003`, inbox `client.stage.2536003@yopmail.com`) | The quote page shows the quote and the financing; the quote id is recorded |
| 2 | [Pre-Condition] GAP contract, then creditor contract (both shared builds, on this quote); record both numbers | Two "Chubb insurance contract created successfully" messages; both numbers recorded |
| 3 | [Verification] On `/quote/{id}/details`, inspect the Gap Insurance and Creditors insurance rows | Each row shows its own contract number as a link **and** a separate download (PDF) icon. Record each icon's target (baseline: GAP `/quote/{id}/gap/insurance/contract-pdf`, creditor `/quote/{id}/chubb/insurance/contract-pdf`) and whether it opens in a new tab. Record whether a "⋯" menu is shown on each row and what it lists (record only — AP-2536 does not restate the AP-2504 baseline) |
| 4 | Hover over or click the chevron of each row | Each row still expands to show its coverage details; no error. Record what is shown |
| 5 | [Verification] Click the GAP row's download icon, then the creditor row's | Each opens the contract PDF. While a PDF answers HTTP 500, that check is **BLOCKED by AP-2539** (save the network line: method, URL, status) — not a FAIL of this ticket |

---

### AP2536_004 — GAP and creditor rows without a contract keep their "⋯" menu and show no contract link

| Field | Value |
|---|---|
| **TC ID** | AP2536_004 |
| **Title** | GAP and creditor rows without a contract keep their "⋯" menu and show no contract link |
| **Requirement** | AP2536 — REQ-001 (AC 1's GIVEN is "a quote with an GAP or a creditor insurance protection" — the link belongs to a generated contract); regression of AP-2504 (row "⋯": Edit · Generate Contract · Delete) |
| **Route** | `/quote/{id}/details` → Gap Insurance and Creditors insurance rows |
| **Type** | Regression |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev |
| **Result** | PASS — both rows keep "⋯" (Edit · Generate Contract · Delete), no contract link, no Cancel |

**Why this matters:** If the change shows a contract link before a contract exists, the
dealer reaches a page (and a Cancel button) for a contract that was never issued, and may
lose the "Generate Contract" action.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2536-004` / `client.stage.2536004@yopmail.com` |
| GAP quote / creditor quote | As in the shared builds, **without** Generate Contract |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2536-004`, inbox `client.stage.2536004@yopmail.com`) | The quote page shows the quote and the financing; the quote id is recorded |
| 2 | [Pre-Condition] Save the GAP quote and the creditor quote only (shared builds up to **Get Quote**; do **not** click Generate Contract) | "GAP insurance quote saved successfully" and "Chubb insurance quote saved successfully"; each row shows a premium |
| 3 | Open the "⋯" menu of the Gap Insurance row, then of the Creditors insurance row (close each without choosing) | Each menu lists "Edit", "Generate Contract" and "Delete" |
| 4 | [Verification] Inspect both rows | Neither row shows a contract number or a link to `/quote/{id}/…/insurance`. Record whether any Cancel action is offered on the page (record only; it is judged only if it acts on a real contract — none exists on this quote) |
| 5 | [Verification] Reload `/quote/{id}/details` | The page loads without error and both rows still show their premium and "⋯" menu; no contract was created by the visit |

---

### AP2536_005 — The GAP contract page shows the agreed contract view with a "Cancel" button

| Field | Value |
|---|---|
| **TC ID** | AP2536_005 |
| **Title** | The GAP contract page shows the agreed contract view with a "Cancel" button |
| **Requirement** | AP2536 — REQ-002 (AC 2: "GIVEN the dealer visits `/quote/{quoteId}/permaplate-contract` WHEN the page render THEN the dealer see the following view" — image of the "Esthetic protection contract" page) |
| **Route** | `/quote/{id}/{type}/insurance` (reached from the Gap Insurance contract number) |
| **Type** | UI |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | Q-001 (Blocking — unanswered): AC 2 names the Esthetic route and page, so the view expected for a GAP contract is not known |
| **Executed on** | 2026-11-23, Dev |
| **Result** | BLOCKED — Q-001 still unanswered on 2026-11-23 (comment 19593); not run |

**Why this matters:** This page hosts the Cancel button. Its expected content can only be
written once the reporter says what a GAP contract page must show (Q-001). The steps are
written so the case runs as soon as the answer arrives.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name / inbox | `Cancel2536-005` / `client.stage.2536005@yopmail.com` |
| GAP quote | TGGAP, English, Tax exempt No, Gap Term 60 |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Build quote (shared build, last name `Cancel2536-005`, inbox `client.stage.2536005@yopmail.com`) | The quote page shows the quote and the financing; the quote id is recorded |
| 2 | [Pre-Condition] GAP contract (shared build); record the `AVPG…` number | "Chubb insurance contract created successfully"; number recorded |
| 3 | Click the Gap Insurance contract number | The browser is on `/quote/{id}/{type}/insurance` for this quote, HTTP 200 |
| 4 | [Verification] Compare the page with the view the answer to Q-001 defines (heading, "Cancel" button, tabs, buttons such as "Quote" and "Open PDF in new tab") | Not known — Q-001. Until answered: record the heading, buttons and tabs shown; an error page or HTTP 5xx stays a fault |
| 5 | [Verification] Check the embedded contract PDF and "Open PDF in new tab" if present | Not known — Q-001 (whether the page embeds the PDF). If it does, the PDF must display; while it answers HTTP 500 the check is **BLOCKED by AP-2539** |

---

## Coverage Matrix

_Which test cases check which requirement. A requirement with no test case beside it is
one we currently have no way of proving works. This matrix covers all four files._

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| REQ-001 AC 1 — contract number links to `/quote/{id}/{type}/insurance` (GAP, creditor) | AP2536_001, AP2536_002 | — | — | AP2536_004 |
| REQ-001 AC 2/3 — style and download icon kept | AP2536_001, AP2536_002 (style) | — | — | AP2536_003 |
| REQ-002 AC 2 — contract detail page view | AP2536_005, AP2536_006 (BLOCKED Q-001) | AP2536_007, AP2536_016 (BLOCKED test data) | — | — |
| REQ-003 AC 3 — Cancel opens the modal with the AP-1875 reasons | AP2536_008 | AP2536_009 | — | — |
| REQ-004 AC 4 — Save: email, stored data, success message | AP2536_011, AP2536_012 (BLOCKED Q-007, Q-006) | AP2536_010 (BLOCKED Q-007) | AP2536_014, AP2536_015 (BLOCKED Q-007) | — |
| REQ-005 AC 5 — cancelled status on the quote page | AP2536_013 (BLOCKED Q-001, Q-007) | — | AP2536_015 (BLOCKED Q-007) | — |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2536_001 | PASS | `AP2536_001-step5-Nov23-GapContractPageCancel_pass.png` |
| AP2536_002 | PASS | `AP2536_002-step5-Nov23-CreditorContractPageCancel_pass.png` |
| AP2536_003 | BLOCKED | `AP2536_003-step5b-Nov23-CreditorPdfHttp500AP2539_blocked.png` |
| AP2536_004 | PASS | `AP2536_004-step5-Nov23-AfterReloadMenuStillThere_pass.png` |
| AP2536_005 | BLOCKED | — |
