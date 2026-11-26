# Execution Log — AP-2536 Cancelling a quote's Chubb protection (GAP / creditor insurance)

---

## Execution Summary

**Executed by:** QA Agent — Manual Executor Skill (stlc-worker, batch 2026-11-23 Wave 2 slot 5, `AP-2536 --from execute --until correct-cases`, first execution)
**Environment:** Dev
**Date:** 2026-11-23
**Base URL:** the dealer portal URL of the `env` source's "Dev Environment" section (v2dev)
**Login:** the shared dealer account of dealer 1380 from that section, typed only into the login form. Signed in as "Test QA staging". Credentials are not reproduced here.
**Browser:** Chromium (Playwright MCP), viewport 1280 × 800, English (`?_locale=en`; the session was already in English at the start)
**Duration:** 2026-11-23T13:23:04Z → 2026-11-23T13:34:14Z
**Test cases:** `qa-artifacts/3-test-cases/AP2536_TestCases_001-005.md`, `_006-010.md`, `_011-015.md`, `_016-016.md` (design approved by qa-reviewer R2 round 3, 2026-11-19T04:51:06Z, APPROVE 0/0/1; Gate B rule B2 — AP2536_016 promoted)
**env-check source:** missing in the knowledge registry. The login and every page used here answered normally.
**Tracker read before running (read only):** AP-2536 is a Story in **QC**, 4 comments; the newest is the QA questions comment 19593 (2026-11-19, Q-001, Q-006, Q-007). No answer has been posted since, so every case blocked by those questions stays BLOCKED.
**R3 round 1 minors applied 2026-11-23:** m-1 build scripts moved out of the evidence folder (this header, "How the builds were run"); m-2 AP2536_004 step 5 values file states its capture window; m-3 AP2536_009 step 3 lists the creditor reasons.
**Executor note m-1 (R2 round 3):** applies only to AP2536_013 / 015, which stayed BLOCKED; recorded for their next run — the Cancel action is the header button of the contract page found by AP2536_008 / 009 step 2.

| Metric | Value |
|---|:---:|
| Total test cases | 16 |
| Passed | 6 |
| Failed | 0 |
| Blocked | 10 |
| Skipped | 0 |
| **Pass rate** | **37.5% (6 of 16)** |

**Headline.** Everything that could be run works. The GAP and creditor contract numbers on the quote page are now red links with an external-link icon, opening `/quote/{id}/gap/insurance` and `/quote/{id}/chubb/insurance` in the same tab; the download icon stays beside each link; rows without a contract keep their "⋯" menu and get no link. Each contract page has a "Cancel" button in its header that opens a "Cancel contract" pop-up with exactly the five extended-warranty reasons; closing the pop-up (Escape or a click outside) leaves the contract active. Typing the contract-page address for a quote with no contract, or for an unknown quote, gives a plain 404 page. **No case failed.** Ten cases are BLOCKED: nine by the unanswered questions Q-001, Q-006, Q-007 or missing test data (as designed), and AP2536_003 because both contract PDFs still answer HTTP 500 (known bug AP-2539).

**Question records (for the reporter):**
- **Q-001 (where Cancel is offered / page layout):** the Cancel action is a red "Cancel" button in the header of the contract detail page (`/quote/{id}/gap/insurance`, `/quote/{id}/chubb/insurance`). The quote-page rows offer no Cancel. The page shows the heading ("GAP insurance contract" / "Creditor insurance contract"), one "Details" tab, "Quote" and "Open PDF in new tab" buttons and the embedded contract PDF — the same frame as the Esthetic page. The contract number is not shown as text on the page. Existing highlight image `AP-2536_Q-001_highlighted.png` kept (one per question).
- **Q-002 (`{type}` word):** `gap` for GAP, `chubb` for creditor.
- **Q-004 (closing the pop-up):** there is no close (×) icon; Escape closes it, and a click on the dark area outside closes it. The reason list has no empty choice — "Vehicle not delivered" is pre-selected (relevant to AP2536_010 when it is unblocked).
- **Q-011 (typed address without a contract):** HTTP 404, "Page non trouvée — Désolé, la page recherchée est introuvable".

**Known bugs re-checked:**
- **AP-2539 (High, Backlog) — still reproduces.** `/quote/6937/gap/insurance/contract-pdf` and `/quote/6937/chubb/insurance/contract-pdf` answer HTTP 500 (also 6935, 6940, 6941 in the page's embedded frame). It blocks AP2536_003 step 5 and leaves the embedded PDF on every contract page showing the French error page.

**Production-endpoint check.** The browser only called Dev (`v2dev.garantieavantageplus.ca`), the freshchat chat widget, Cloudflare insights and the chat widget's CDNs. No insurer host was requested. The Chubb call at Generate Contract is server-side and cannot be seen from the browser; the contract numbers continue the Dev series (AVPG000087 → 088–090, AVP000194 → 195–197), so nothing suggests a production endpoint. No contract was cancelled (no "Save" in the cancel pop-up was ever clicked — Q-007).

**Test data created on Dev (left behind — the `cleanup` source is missing):**

| Case | Quote | Client inbox / last name | Financing | Chubb records |
|---|---|---|---|---|
| AP2536_001 | 6935 | `client.stage.2536001@yopmail.com` / Cancel2536-001 | AutoCapital Canada, 25,000 / 60 mo / 6.99 % | GAP quote + GAP contract **AVPG000088** |
| AP2536_002 | 6936 | `client.stage.2536002@yopmail.com` / Cancel2536-002 | same | creditor quote + creditor contract **AVP000195** |
| AP2536_003 | 6937 | `client.stage.2536003@yopmail.com` / Cancel2536-003 | same | GAP contract **AVPG000089**, creditor contract **AVP000196** |
| AP2536_004 | 6938 | `client.stage.2536004@yopmail.com` / Cancel2536-004 | same | GAP quote + creditor quote only (no contract) |
| AP2536_007 | 6939 | `client.stage.2536007@yopmail.com` / Cancel2536-007 | same | GAP quote only (no contract) |
| AP2536_008 | 6940 | `client.stage.2536008@yopmail.com` / Cancel2536-008 | same | GAP contract **AVPG000090** |
| AP2536_009 | 6941 | `client.stage.2536009@yopmail.com` / Cancel2536-009 | same | creditor contract **AVP000197** |

No invoice and no credit memo was created; no contract was cancelled. AP-2504's AVPG000087 (quote 6922) and AVP000194 (quote 6924) were not used — no AP-2536 case allows reusing another ticket's contract. Forbidden contracts AVP000169/170/171 and AVPG000064 were not opened. The privacy-policy box was left unticked on every client (read back `false` before Save).

**How the builds were run.** The shared builds (client, financing, GAP / creditor quote and Generate Contract) were driven by a Playwright script that fills the same fields the Execution Context names and clicks the row "⋯" → "Generate Contract" link (AP2536_002's creditor contract: the "⋯" link was present and its target route was opened directly). The script is not evidence and was moved out of the evidence folder after R3 round 1 (m-1) into the worker's session scratchpad; it holds no credential and is not part of the deliverables. One run of the AP2536_003 build stopped at the "⋯" menu (a locator fault in the script, not the app) after the GAP quote was saved on 6937; the build was finished on the same quote.

---

## Result Overview

| TC ID | Title | Priority | Result | Steps Passed | Steps Failed | Screenshot | Comment |
|---|---|:---:|:---:|:---:|:---:|---|---|
| AP2536_001 | GAP contract number is a red link to the GAP contract page | High | ✅ PASS | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_001-step5-Nov23-GapContractPageCancel_pass.png` | Link `/quote/6935/gap/insurance`, {type} = gap, same tab |
| AP2536_002 | Creditor contract number is a red link to its contract page | High | ✅ PASS | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_002-step5-Nov23-CreditorContractPageCancel_pass.png` | Link `/quote/6936/chubb/insurance`, {type} = chubb |
| AP2536_003 | Rows with a contract keep their download icon | Medium | 🚫 BLOCKED | 4 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_003-step5b-Nov23-CreditorPdfHttp500AP2539_blocked.png` | Icons kept; PDFs HTTP 500 — AP-2539 |
| AP2536_004 | Rows without a contract keep "⋯" and show no link | Medium | ✅ PASS | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_004-step5-Nov23-AfterReloadMenuStillThere_pass.png` | "⋯" = Edit · Generate Contract · Delete |
| AP2536_005 | GAP contract page shows the agreed view | High | 🚫 BLOCKED | 0 | 0 | — | Q-001 unanswered (comment 19593) |
| AP2536_006 | Creditor contract page shows the agreed view | High | 🚫 BLOCKED | 0 | 0 | — | Q-001 unanswered (comment 19593) |
| AP2536_007 | Typed contract address without a contract shows no error | Medium | ✅ PASS | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_007-step5-Nov23-GapRowNoContractAfterVisits_pass.png` | Both addresses HTTP 404, nothing created |
| AP2536_008 | Cancel on a GAP contract asks for one of five reasons | High | ✅ PASS | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_008-step5-Nov23-AfterEscapeReloadCancelStillOffered_pass.png` | Five AP-1875 reasons, no admin reason |
| AP2536_009 | Closing the creditor cancel pop-up leaves it active | High | ✅ PASS | 5 | 0 | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_009-step5-Nov23-CreditorRowStillActiveAfterClose_pass.png` | Outside click closes; no × icon |
| AP2536_010 | Save with no reason does not cancel | High | 🚫 BLOCKED | 0 | 0 | — | Q-007 unanswered — no Save allowed |
| AP2536_011 | Save cancels the GAP contract and emails | High | 🚫 BLOCKED | 0 | 0 | — | Q-007 and Q-006 unanswered |
| AP2536_012 | Save cancels the creditor contract and emails | High | 🚫 BLOCKED | 0 | 0 | — | Q-007 and Q-006 unanswered |
| AP2536_013 | Quote page shows a cancelled GAP contract | High | 🚫 BLOCKED | 0 | 0 | — | Q-001 and Q-007 unanswered |
| AP2536_014 | A cancelled contract cannot be cancelled twice | Medium | 🚫 BLOCKED | 0 | 0 | — | Q-007 unanswered |
| AP2536_015 | Cancelling GAP leaves the creditor contract active | Medium | 🚫 BLOCKED | 0 | 0 | — | Q-007 unanswered |
| AP2536_016 | Another dealer sees no contract and no Cancel | High | 🚫 BLOCKED | 0 | 0 | — | Test data not on Dev: no free 2nd-dealer login |

> Result icons: ✅ PASS · ❌ FAIL · 🚫 BLOCKED · ⏭️ SKIPPED

---

## Step-by-Step Results

### AP2536_001 — The GAP contract number on the quote page is a red link that opens the GAP contract's own page — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build quote (Cancel2536-001) | Quote page with vehicle 915 and the financing; id recorded | URL = `/quote/6935/details`; flash "Financing saved"; financing card "Financing 60 months · AutoCapital Canada · 25,000.00$ · 6.99 %" | ✅ | Quote 6935; privacy box unticked |
| 2 `[Pre-Condition]` | GAP quote TGGAP / English / No / 60 → Get Quote; ⋯ → Generate Contract → Generate Contract | "Chubb insurance contract created successfully"; number recorded | Flash "GAP insurance quote saved successfully" then, about 8 s after Generate Contract, flash "Chubb insurance contract created successfully" on `/quote/6935/details`; GAP number = **AVPG000088** | ✅ | No required field was empty on the contract page |
| 3 `[Verification]` | Inspect the Gap Insurance row | Row shows AVPG000088 as a link to `/quote/{id}/{type}/insurance`, red with an external-link icon | Row text = "Gap Insurance AVPG000088 CA$3,094.00"; link text = "AVPG000088", href = `/quote/6935/gap/insurance`, target = same tab, colour = rgb(219, 0, 29) (red), icon = `fal fa-external-link`; other controls: download icon → `/quote/6935/gap/insurance/contract-pdf` (`target=_blank`) and the expand chevron; no "⋯" menu | ✅ | Matches the AC 1 image style (green outline added for the screenshot) |
| 4 | Click the contract number | No error; browser on `/quote/6935/{type}/insurance`; record {type} and tab | URL = `/quote/6935/gap/insurance`, same tab (1 tab open); **{type} = `gap`** (Q-002) | ✅ | Not the permaplate page, not another quote |
| 5 `[Verification]` | Read the page reached | HTTP 200, about this GAP contract; record heading, number shown, Cancel present | Document status = 200; heading = "GAP insurance contract"; "Cancel" button present (→ `/quote/6935/gap/insurance/cancel`); tab "Details"; buttons "Quote", "Open PDF in new tab"; number AVPG000088 not shown as page text; embedded PDF frame shows the French error page (HTTP 500, AP-2539) | ✅ | Layout not judged (Q-001); PDF not judged here (AP2536_005) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_001-step3-Nov23-GapContractNumberLink_pass.png` — quote 6935 "Summary of products", the red AVPG000088 link with its external-link icon outlined in green
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_001-step5-Nov23-GapContractPageCancel_pass.png` — "GAP insurance contract" page with the Cancel button top right and the embedded PDF frame showing the error page
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_001-step5-Nov23-network.txt` — request lines for the two contract pages (200) and their embedded PDFs (500)

### AP2536_002 — The creditor insurance contract number on the quote page is a red link that opens that contract's own page — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build quote (Cancel2536-002) | Quote page with the financing; id recorded | URL = `/quote/6936/details`; flash "Financing saved" | ✅ | Quote 6936 |
| 2 `[Pre-Condition]` | Creditor quote English / No / PM30 / Decreasing 60 Borrower → Get Quote; Generate Contract | "Chubb insurance contract created successfully"; number recorded | Flash "Chubb insurance quote saved successfully"; create-contract page H1 = "Creditor Insurance"; flash "Chubb insurance contract created successfully" on `/quote/6936/details`; number = **AVP000195** | ✅ | The row's "⋯" → Generate Contract link was present; its route `/quote/6936/insurance/create-contract` was opened directly |
| 3 `[Verification]` | Inspect the Creditors insurance row | AVP000195 as a red link with an external-link icon to `/quote/{id}/{type}/insurance` | Row text = "Creditors insurance AVP000195 CA$18.58 /m"; link href = `/quote/6936/chubb/insurance`, same tab, colour = rgb(219, 0, 29), icon = `fal fa-external-link`; download icon → `/quote/6936/chubb/insurance/contract-pdf` (`target=_blank`) | ✅ | Same style as the GAP link |
| 4 | Click the contract number | No error; record {type}; differs from GAP? | URL = `/quote/6936/chubb/insurance`, same tab; **{type} = `chubb`** — differs from the GAP value `gap` | ✅ | Q-002 recorded |
| 5 `[Verification]` | Read the page reached | HTTP 200, about this creditor contract | Document status = 200; heading = "Creditor insurance contract"; "Cancel" → `/quote/6936/chubb/insurance/cancel`; "Details" tab; "Quote", "Open PDF in new tab" → `/quote/6936/chubb/insurance/contract-pdf`; number AVP000195 not shown as page text; embedded PDF frame shows the error page (AP-2539) | ✅ | Layout not judged (Q-001 — AP2536_006) |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_002-step3-Nov23-CreditorContractNumberLink_pass.png` — quote 6936, Creditors insurance row with the red AVP000195 link outlined in green (Gap Insurance row "None Selected")
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_002-step5-Nov23-CreditorContractPageCancel_pass.png` — "Creditor insurance contract" page with the Cancel button

### AP2536_003 — GAP and creditor rows with a contract keep their download icon next to the new contract-number link — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build quote (Cancel2536-003) | Quote with the financing; id recorded | URL = `/quote/6937/details`; financing saved | ✅ | Quote 6937 |
| 2 `[Pre-Condition]` | GAP contract, then creditor contract | Two "created successfully" messages; numbers recorded | Flash "Chubb insurance contract created successfully" twice; GAP = **AVPG000089**, creditor = **AVP000196** | ✅ | GAP quote was saved by the first script run, contracts by the second (script fault, see header) |
| 3 `[Verification]` | Inspect both rows | Each row: number link **and** a separate download icon; record targets, tab, "⋯" | Gap row: link AVPG000089 → `/quote/6937/gap/insurance` + download icon `fal fa-download` → `/quote/6937/gap/insurance/contract-pdf`, `target=_blank`. Creditor row: link AVP000196 → `/quote/6937/chubb/insurance` + download icon → `/quote/6937/chubb/insurance/contract-pdf`, `target=_blank`. "⋯" menu on either row = not shown (only the chevron) | ✅ | Icon targets match the baseline; "⋯" record-only |
| 4 | Click each row's chevron | Each row expands, no error | Gap chevron opens `#gapDetails`: "Form: AVPG · Rate table: TGGAP · Gap BORROWER 60 · 3,094.00$ + 463.33$ = 3,557.33$". Creditor chevron opens `#chubbDetails`: "Form: GC6201MQ · Rate table: PM30 · Life Decreasing BORROWER 60 · 20.88$ + 1.88$ = 22.76$ monthly · Equivalent Single Premium 1,001.65$ · Commission (30%) 300.49$" | ✅ | No error |
| 5 `[Verification]` | Click the GAP download icon, then the creditor one | Each opens the contract PDF; HTTP 500 → BLOCKED by AP-2539 | GAP icon → new tab `GET /quote/6937/gap/insurance/contract-pdf` → **500**, French page "Erreur — Désolé, l'application éprouve des difficultés techniques". Creditor icon → new tab `GET /quote/6937/chubb/insurance/contract-pdf` → **500**, same page | 🚫 | BLOCKED by AP-2539 (High, Backlog) — not a fault of this ticket; tabs closed |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_003-step3-Nov23-LinkAndDownloadIconsBothRows_pass.png` — quote 6937 with both contract links and both download icons outlined in green
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_003-step5a-Nov23-GapPdfHttp500AP2539_blocked.png` — the GAP PDF tab showing the error page
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_003-step5b-Nov23-CreditorPdfHttp500AP2539_blocked.png` — the creditor PDF tab showing the same error page
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_003-step5-Nov23-network.txt` — method, URL and status of both PDF requests (the two screenshots look alike; this file tells them apart)

### AP2536_004 — GAP and creditor rows without a contract keep their "⋯" menu and show no contract link — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build quote (Cancel2536-004) | Quote with the financing | URL = `/quote/6938/details`; flash "Financing saved" | ✅ | Quote 6938 |
| 2 `[Pre-Condition]` | Save the GAP quote and the creditor quote only | Both "saved successfully"; each row a premium | Flash "GAP insurance quote saved successfully" and "Chubb insurance quote saved successfully"; Gap row CA$3,094.00, Creditors row CA$20.88 /m | ✅ | No Generate Contract clicked |
| 3 | Open each "⋯" menu, close without choosing | Edit · Generate Contract · Delete | Gap menu = "Edit" (`/quote/6938/gap-insurance`), "Generate Contract" (`/quote/6938/insurance/create-contract/gap`), "Delete" (`/quote/6938/cancel-product/gap`). Creditors menu = "Edit" (`/quote/6938/insurance`), "Generate Contract" (`/quote/6938/insurance/create-contract`), "Delete" (`/quote/6938/cancel-product/creditors`). Each closed with Escape | ✅ | Nothing chosen |
| 4 `[Verification]` | Inspect both rows | No contract number, no `/…/insurance` link; record any Cancel | Gap row text = "Gap Insurance CA$3,094.00"; Creditors row text = "Creditors insurance CA$20.88 /m"; links to `/quote/6938/(gap|chubb)/insurance` on the page = 0; visible "Cancel" action anywhere = none | ✅ | Record-only Cancel check: none offered |
| 5 `[Verification]` | Reload the quote page | No error; premiums and "⋯" menus still there; no contract created | Status = 200; Gap row = "Gap Insurance CA$3,094.00" with "⋯"; Creditors row = "Creditors insurance CA$20.88 /m" with "⋯"; no AVP/AVPG number on either row | ✅ | Values file written |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_004-step4-Nov23-NoContractRowsNoLink_pass.png` — quote 6938, both rows outlined in solid green with premium and "⋯", no contract link
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_004-step5-Nov23-AfterReloadMenuStillThere_pass.png` — after reload, both rows outlined in dashed blue, the Gap "⋯" menu open showing Edit · Generate Contract · Delete
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_004-step5-Nov23-values.txt` — rows read after the reload

### AP2536_005 — The GAP contract page shows the agreed contract view with a "Cancel" button — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1–5 | Not run | View defined by the answer to Q-001 | Not run — AP-2536 has no answer to comment 19593 (read 2026-11-23, 4 comments, newest is the QA questions) | 🚫 | BLOCKED by Q-001 (Blocking, unanswered). What the page shows today is recorded under AP2536_001 step 5 |

### AP2536_006 — The creditor insurance contract page shows the agreed contract view with a "Cancel" button — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1–5 | Not run | View defined by the answer to Q-001 | Not run — Q-001 still unanswered on 2026-11-23 | 🚫 | BLOCKED by Q-001 (Blocking, unanswered). Today's page recorded under AP2536_002 step 5 |

### AP2536_007 — Opening the contract page address for a quote with no contract, or an unknown quote, shows no error and no contract — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build quote (Cancel2536-007), save the GAP quote only | "GAP insurance quote saved successfully"; premium and "⋯" | Quote **6939**; flash "GAP insurance quote saved successfully"; Gap row "CA$3,094.00" with "⋯" | ✅ | No contract |
| 2 | Type `/quote/6939/gap/insurance` | No 5xx, no technical error page, no foreign data; record status, message, any Cancel | Status = **404**; page "Page non trouvée — Désolé, la page recherchée est introuvable"; contract number shown = none; Cancel action = none | ✅ | {type} `gap` from AP2536_001 step 4; Q-011 record: 404 |
| 3 | Type `/quote/99999999/gap/insurance` | No 5xx, no contract; record status | Status = **404**; same "Page non trouvée" page; no contract, no Cancel | ✅ | Q-011 record: 404 |
| 4 | Open `/quote/6939/details` | Page loads; Gap row premium and "⋯" | Status = 200; Gap row "Gap Insurance CA$3,094.00" with "⋯" | ✅ | — |
| 5 `[Verification]` | Inspect the Gap Insurance row | No contract number; nothing created | Gap row text = "Gap Insurance CA$3,094.00"; row links = Edit / Generate Contract / Delete only; no AVPG number | ✅ | Values file written |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_007-step2-Nov23-NoContractQuote404_pass.png` — 404 page for quote 6939's GAP contract address
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_007-step3-Nov23-UnknownQuote404_pass.png` — 404 page for quote 99999999
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_007-step2-3-Nov23-network.txt` — the two request lines (the two 404 screenshots look alike)
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_007-step5-Nov23-GapRowNoContractAfterVisits_pass.png` — quote 6939, Gap row outlined in green, premium and "⋯", no contract number
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_007-step5-Nov23-values.txt` — row values after the visits

### AP2536_008 — Clicking "Cancel" on an active GAP contract asks for a reason from the five extended-warranty reasons — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build quote (Cancel2536-008) | Quote with the financing | Quote **6940**; flash "Financing saved" | ✅ | — |
| 2 `[Pre-Condition]` | GAP contract; click the number; record where Cancel is offered | On `/quote/6940/{type}/insurance`; Cancel recorded (Q-001) | GAP contract **AVPG000090**; clicked the link → URL = `/quote/6940/gap/insurance`; Cancel offered as the red header button "Cancel" on the contract page (`data-toggle=modal`, `data-href=/quote/6940/gap/insurance/cancel`); quote-page row offers none | ✅ | Q-001 record: contract-page header |
| 3 | Click "Cancel" | Modal "Cancel contract", label "Please provide a reason for cancellation" (*), reason list, "Save"; not cancelled | Modal shown; title = "Cancel contract"; label = "Please provide a reason for cancellation*"; select `form[cancelReason]`; button "Save"; URL unchanged; no message | ✅ | Save not clicked (Q-007) |
| 4 | Open the reason list, read every option | Exactly the five AP-1875 reasons; none of the four admin-only ones; record default / placeholder | Options = "Vehicle not delivered" · "Warranty refused by the vehicle owner" · "Warranty refused by the creditor or financial institution" · "Warranty created in error" · "Warranty is a test and not valid for sale" (5). Admin-only "Duplicate", "Maximum claims reached", "Vehicle resold", "Contract reimbursed" = absent. Default = "Vehicle not delivered"; placeholder / empty choice = none | ✅ | Wording matches AP-1875 exactly |
| 5 `[Verification]` | Press Escape (record which way closed it); reload | No message; after reload Cancel still offered where step 2 found it; nothing says cancelled | One Escape closed the open list and the modal together; messages = none. After reload: status 200, heading "GAP insurance contract", "Cancel" button present → `/quote/6940/gap/insurance/cancel`; "cancelled" text = none. Quote page row = "Gap Insurance AVPG000090 CA$3,094.00" | ✅ | Q-004 record: Escape closes; values file written |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_008-step4-Nov23-GapCancelModalFiveReasons_pass.png` — "Cancel contract" modal over the GAP contract page with the reason list open showing the five reasons
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_008-step5-Nov23-AfterEscapeReloadCancelStillOffered_pass.png` — GAP contract page after Escape and reload, Cancel button outlined in green, caption box with the capture time
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_008-step5-Nov23-values.txt` — values after the reload

### AP2536_009 — Closing the cancel pop-up of a creditor contract without saving leaves the contract active — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1 `[Pre-Condition]` | Build quote (Cancel2536-009) | Quote with the financing | Quote **6941**; flash "Financing saved" | ✅ | — |
| 2 `[Pre-Condition]` | Creditor contract; click the number; record where Cancel is offered | On `/quote/6941/{type}/insurance`; Cancel recorded | Creditor contract **AVP000197**; link → URL = `/quote/6941/chubb/insurance`; Cancel = header button → `/quote/6941/chubb/insurance/cancel` | ✅ | Same place as AP2536_008 |
| 3 | Click "Cancel"; check reasons; choose "Vehicle not delivered" | Modal with the five reasons, no admin reason; choice shown | Modal "Cancel contract", label "Please provide a reason for cancellation"; select options read from the creditor modal (5) = "Vehicle not delivered" · "Warranty refused by the vehicle owner" · "Warranty refused by the creditor or financial institution" · "Warranty created in error" · "Warranty is a test and not valid for sale"; admin-only "Duplicate", "Maximum claims reached", "Vehicle resold", "Contract reimbursed" = absent; selected = "Vehicle not delivered" | ✅ | List read during the execute run (13:33Z) from the creditor modal's own select by a browser script whose returned values were not saved to a file; no saved snapshot backs it — the R3 m-3 fix (a no-browser pass) only wrote it down (R4 m-4). Result unchanged |
| 4 | Close without Save: × if present, else click outside, else Escape | No message; modal gone (record how) | Close (×) icon = none in the modal; a click on the dark area outside the modal closed it; messages = none; URL unchanged | ✅ | Q-004 record: outside click closes |
| 5 `[Verification]` | Reload the contract page, then open the quote page | Cancel still offered where step 2 found it; row still shows the number as a link; nothing says cancelled | Contract page after reload: status 200, heading "Creditor insurance contract", "Cancel" → `/quote/6941/chubb/insurance/cancel`, "cancelled" text = none. Quote page: Creditors row = "Creditors insurance AVP000197 CA$18.58 /m", link AVP000197 → `/quote/6941/chubb/insurance`, "cancelled" text = none | ✅ | Values file written |

**Screenshots:**
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_009-step3-Nov23-CreditorCancelModalReasonChosen_pass.png` — "Cancel contract" modal over the creditor contract page with "Vehicle not delivered" chosen
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_009-step5-Nov23-CreditorRowStillActiveAfterClose_pass.png` — quote 6941, Creditors row outlined in green with the AVP000197 link, caption box naming the step
- `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2536/AP2536_009-step5-Nov23-values.txt` — contract page and quote page values after the reload

### AP2536_010 — Saving the cancel pop-up without choosing a reason does not cancel the GAP contract — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1–5 | Not run | Empty Save refused | Not run — Q-007 still unanswered on 2026-11-23; no Save may be clicked | 🚫 | BLOCKED by Q-007 (Blocking). Note for the next run: the reason list has no empty choice (AP2536_008 step 4) |

### AP2536_011 — Saving a reason cancels the GAP contract, shows a success message and emails the request — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1–5 | Not run | Cancellation saved, message, email | Not run — Q-007 and Q-006 still unanswered on 2026-11-23 | 🚫 | BLOCKED by Q-007 (Save emails a real outside mailbox) and Q-006 (recipient / content) |

### AP2536_012 — Saving a reason cancels the creditor contract, shows a success message and emails the request — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1–5 | Not run | Cancellation saved, message, email | Not run — Q-007 and Q-006 still unanswered on 2026-11-23 | 🚫 | BLOCKED by Q-007 and Q-006 |

### AP2536_013 — After a GAP contract is cancelled, the quote page shows that contract as cancelled — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1–5 | Not run | Cancelled display per Q-001 | Not run — Q-001 and Q-007 still unanswered on 2026-11-23 | 🚫 | BLOCKED by Q-001 and Q-007. m-1: reach Cancel via the contract-page header button |

### AP2536_014 — A cancelled GAP contract cannot be cancelled a second time — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1–5 | Not run | Second cancel refused | Not run — Q-007 still unanswered on 2026-11-23 | 🚫 | BLOCKED by Q-007 (needs a Save) |

### AP2536_015 — Cancelling the GAP contract leaves the same quote's creditor contract active — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1–5 | Not run | Creditor contract stays active | Not run — Q-007 still unanswered on 2026-11-23 | 🚫 | BLOCKED by Q-007. m-1: reach Cancel via the contract-page header button |

### AP2536_016 — A dealer user of another dealership sees no contract data and no Cancel action — Step Results

| Step | Action | Expected Result | Actual Result | Status | Comment |
|:---:|---|---|---|:---:|---|
| 1–5 | Not run | No data, no Cancel for another dealer | Not run — the `test-data` source still holds no second-dealer login that no other ticket reserves (dealer user 110 / dealer 1510 is AP-2441's) | 🚫 | BLOCKED: test data not on Dev |

---

## Environment Observations

- Dev answered every page normally; no login problem, no timeout.
- The "Summary of products" order on Dev is now Extended warranty · Esthetic protection · Roadside Protection · Gap Insurance · Creditors insurance (the Execution Context lists Roadside before Esthetic). Not judged by any case.
- The quote page still shows the header link "Generate Contract" → `/quote/{id}/checkout`; not used.
- Knowledge write-backs (labelled Dev, 2026-11-23): `domain` chubb-insurance.md §8 (contract pages, links, cancel modal), `navigation` index Chubb row, `test-data` test-centralized.md (records created by this run).
