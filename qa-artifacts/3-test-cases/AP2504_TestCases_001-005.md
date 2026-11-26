# Test Cases — AP2504 (File 1 of 3)

**Project:** Avantage Plus v2 — Dealer portal
**Requirement:** AP2504 — Generate contract for a quote's GAP/Creditor Insurance product
**Source:** requirements/AP-2504-generate-contract-for-a-quotes-gap.md · qa-artifacts/1-requirements-analysis/AP-2504_requirements-analysis.md (re-checked 2026-11-19) · qa-artifacts/2-test-plan/AP-2504_test-plan.md (v2.0)
**Date:** 2026-11-03 · **Re-designed:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2504_001 to AP2504_005 (5 test cases)
**Coverage:** Functional · UI · Regression · Edge-case · Negative

**Revisions (file):**

| Date | Change | Reason |
|---|---|---|
| 2026-11-19 | Execution Context re-written (expected page layout after the check-out Stories, withdrawn-route rule, record-and-accept rule, new client consent box, fresh inboxes, known defects); every case re-designed on the superseded points and reset to `Not Run` (AP2504_002 stays BLOCKED). Per-case rows below | Requirements analysis 2026-11-19 (batch decision D-3: delivered check-out Stories AP-2544, AP-2545, AP-2546, AP-2550, AP-2559, AP-2560, AP-2562 supersede AC 2 – AC 4 on the points they redesign; AC 1 and the creditor note are not superseded) — reviewer R1 round 2 |
| 2026-11-19 | Withdrawn-route rule split: (a) row-action cases AP2504_001 / _010 keep BLOCKED on a withdrawn row action; (b) every other case types the page address and continues, BLOCKED only if the address does not open the page. "One-line summary" in the expected layout → "a summary of the financing (recorded word for word) with its detailed fields hidden". AP2504_003 – _005 reworked (rows below) | Reviewer R2 round 1 (2026-11-19T04:43:27Z) F-1, F-2, F-3 |

---

## Execution Context

_Everything the executor needs that the steps themselves do not carry. Once this section is
complete the executor should not need a second file open to run this batch._

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` |
| **Entry route** | `/vehicle/915/details` → **Create quote** → `/quote/new/client?fromVehicleId=915` — never the bare `/quote` or `/quote/new/client`, which leaves a quote with no vehicle that returns HTTP 500 → `/quote/{id}/details`, the quote page. Pages under test: `/quote/{id}/insurance/create-contract/gap` (GAP) and `/quote/{id}/insurance/create-contract` (creditor) | `navigation` → `domain` (quote-creation.md) |
| **Generate Contract action (per row — the route under test)** | On `/quote/{id}/details` the right-hand card "Summary of products" lists Extended warranty · Roadside Protection · **Gap Insurance** · **Creditors insurance** · Esthetic protection. A saved product without a contract has a chevron and a **"⋯"** dropdown: **Edit · Generate Contract · Delete** (plain links, no modal). Routes on Dev (2026-11-03): GAP `/quote/{id}/insurance/create-contract/gap`, creditor `/quote/{id}/insurance/create-contract`. A product with a contract has no "⋯" — only the contract number and a PDF link | `domain` (quote-creation.md, Dev AP-2493 and AP-2504 sections) |
| **Quote-level "Generate Contract" (not under test)** | The quote page **header** also has a "Generate Contract" link → `/quote/{id}/checkout` (AP-2551 / AP-2567, a separate route). **Never use it to reach the GAP or creditor page.** AP2504_001 and AP2504_010 only record its address (Q-014) | `domain` (quote-creation.md lines 489–494, 949) |
| **Expected page layout (2026-11-19)** | Left column: card **"Vehicle information"** first, **"Owner information"** directly below it, **"Co-owner information"** only when the quote has a co-applicant, **"Financing information"** — a summary of the financing (recorded word for word) with its detailed fields hidden, revealed by **"More"**. Right column, beside the left one: **"Product summary"** and the **"Generate Contract"** button. Every vehicle value is read-only except the **VIN** input; owner and co-owner fields can be edited. Sources: AC 2 (two columns, co-owner rule), AP-2544 (vehicle card name, order, VIN-only edit), AP-2546 (collapsed financing, "More"), AP-2550 ("Product summary", owner/co-owner editable, error count) | Requirements analysis REQ-002 – REQ-003 |
| **Withdrawn-route rule (Q-014, D-3)** | **(a) AP2504_001 and AP2504_010 only** — the cases that judge the row action: if the Gap Insurance or Creditors insurance row no longer offers "Generate Contract", or a typed address no longer opens the contract page (for example it redirects to `/quote/{id}/checkout`), record it with the address and a screenshot, **file no bug**, and set the case **BLOCKED "per-row route withdrawn (D-3, Q-014)"** — never PASS. **(b) Every other case** (they judge the page — layout, pre-fill, read-only fields, submit, validation — not the row action): if the row menu has no "Generate Contract", record that (Q-014) with a screenshot, type `/quote/{id}/insurance/create-contract/gap` (GAP) or `/quote/{id}/insurance/create-contract` (creditor) into the address bar and **continue the case** on that page. Set the case **BLOCKED "per-row route withdrawn (D-3, Q-014)"** (no bug) only if the typed address does not open the contract page (for example it redirects to `/quote/{id}/checkout`). In (a) and (b), an error page or HTTP 5xx on either address is still a FAIL | Requirements analysis Q-014; reviewer R2 round 1 F-1 |
| **Record-and-accept rule** | A step marked *record-and-accept* (an `Accepted` question) records what the build shows and passes. It fails **only** on an objective fault — an error page, an HTTP 5xx, a value lost or different from the one entered, a value nobody entered — or where AP-2504's acceptance-criteria text states a different result. A value that merely differs from the one seen on 2026-11-03 is **not** a failure | Test plan §3.2; analyst Step 1c |
| **Viewport** | 1280 × 800 | `navigation` / registry `admin_viewport` |
| **Environment** | **Dev** (v2dev) — dealer portal URL from the `env` source's "Dev Environment" section. Write "Environment: Dev" in the execution log header | `env`, registry `execution_env` |
| **Login** | The shared dealer account (dealer 1380) named in the `env` source's Dev section; the password is read there at run time and never written into the log | `env` |
| **Test data** | Vehicle **915** on Dev — Ford Focus 2008, VIN `1FAHP35NX8W239204`, 5000 km — only as the source of each new quote. **Its VIN is never changed on a contract page** (AP-2544 saves a changed VIN to the vehicle, and 915 is shared). Every client, quote, financing, GAP / creditor quote and contract is created by the case itself. Quotes and contracts of other tickets (6276, 6533–6544, 6557–6561, 6703–6711, 6856–6857) and the AP-2504 quotes of 2026-11-03 (6562–6566) are never used | `test-data` |
| **Language** | EN for every judgement. `?_locale=en` on any dealer URL switches the session to English | `domain` (quote-creation.md) |
| **Leaves behind** | One client and one quote per built quote, each with a financing and a GAP quote (Chubb quote service call); AP2504_004 also a co-applicant. No case in this file submits the page, so no contract is created here. The `cleanup` source is missing — nothing is removed | `cleanup` (missing) |

**Shared build values — client and quote.** Open `/vehicle/915/details?_locale=en`, click
**Create quote**, then: First name `Contract`, Last name `Owner2504-NNN-{MMDD}`, Email
`client.stage.2504NNN.{MMDD}@yopmail.com` (`NNN` = the case number, `{MMDD}` = today's month
and day, e.g. `client.stage.2504001.1120@yopmail.com`), Address `200 Rue Test`, City
`Montréal`, Province `Québec`, Postal code `H2X 1Y4`, Home phone `5145550201`, Work phone
`5145550202`, tick the consent box "I confirm that I have provided a copy of FORM-L25, …"
(leave "Send a copy of the privacy policy…" unticked) → **Save**. The quote page
`/quote/{id}/details` opens with vehicle 915 attached; record the quote id.

**Shared build values — financing.** Open `/quote/{id}/financing` (the old financing page,
still working on Dev — it avoids the GAP / creditors add modal and its open bugs): Date of
birth `1985-06-15` (never leave it empty — an empty date of birth turns into today's date on
Dev), Province `Québec`, Type "Financing", Net amount financed `25000`, Residual `0`,
Payment frequency "Monthly", Term months `60`, Interest rate `6.99`, Financing company the
**first company listed** (record its name) → **Save**. Expected: flash "Financing saved" and
the quote page shows the financing.

**Shared build values — GAP quote.** Open `/quote/{id}/gap-insurance?_locale=en` **as a
page** (not through the "+" modal): leave any "Financing" block as it is; in "Gap Insurance
Quote" set Rate table "TGGAP", Language "English", Tax exempt "No", Gap Term `60` → **Get
Quote**. Expected: flash "GAP insurance quote saved successfully" and the quote page's "Gap
Insurance" row shows a premium and a "⋯" menu. Record the premium.

**Known defects** (all open, Backlog): setup path — **AP-2526** (add modal folds the
financing behind "Edit"), **AP-2527** (creditors Save draws the quote page inside the modal),
**AP-2528** ("Get Quote" in the add modal closes it); the setup above opens the routes as
pages to stay clear of them, and a setup still stopped by one of them is **BLOCKED** naming
the bug, never FAIL. On the pages under test — **AP-2538** (raw codes `FREQUENCY_MONTHLY` /
`TYPE_FINANCING` in "Financing information"), **AP-2539** (High — the Chubb GAP and creditor
contract PDFs return HTTP 500), **AP-2540** (the GAP address on a quote with a GAP contract
flashes "Creditor insurance already created"), **AP-2541** (the quote page shows the
co-applicant's date of birth one day early). A fault at the step under test that matches one
of these is still a FAIL; Gate C links it. A login failure, timeout or HTTP 5xx before the
step under test is BLOCKED (environment), after one retry.

**Known blockers**

| # | Missing fact | Affects | Status |
|---|---|---|---|
| 1 | Which row's "Generate Contract" acceptance criterion 1 means — it names "the Extended Warranty row actions" for the GAP page | AP2504_002 | Open — Q-001 (Blocking), asked on AP-2504 on 2026-11-02 (comment 19460) and 2026-11-08 (comment 19533); not settled by AP-2567 / AP-2551 (a quote-level button, not the row actions) |

> AP2504_002 ships with **Status: BLOCKED**. The other four are `Not Run`.
> **Write-back owed after s4:** the redesigned GAP contract page (cards, the "More" control,
> the vehicle detail control, post-submit screens) and what the header check-out link does
> go to the `domain` source (`quote-creation.md`) as a dated Dev entry.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2504_001 | Clicking "Generate Contract" on the GAP insurance row opens the GAP contract page in the same tab, not a pop-up | Functional | High | PASS |
| AP2504_002 | "Generate Contract" chosen from the Extended Warranty row opens the GAP contract page (criterion 1 as written) | Functional | High | BLOCKED |
| AP2504_003 | The GAP contract page shows vehicle, owner and financing cards on the left and Product summary with the button on the right | UI | Medium | FAIL |
| AP2504_004 | With a co-applicant on the quote, the GAP contract page adds an editable, pre-filled "Co-owner information" card on the left | Edge-case | High | PASS |
| AP2504_005 | The GAP contract page pre-fills the quote's vehicle and owner, locks every vehicle value except the VIN, and lets the owner be edited | Functional · Negative | High | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2504_001 — Clicking "Generate Contract" on the GAP insurance row opens the GAP contract page in the same tab, not a pop-up

| Field | Value |
|---|---|
| **TC ID** | AP2504_001 |
| **Title** | Clicking "Generate Contract" on the GAP insurance row opens the GAP contract page in the same tab, not a pop-up |
| **Requirement** | AP2504 — REQ-001 criteria 1 – 2 (not superseded, 2026-11-19): description "The “Generate Contract” action for GAP product on the dealer quote should match Esthetic Protection: open a dedicated page (no modal)" and "The route `/quote/{quoteId}/insurance/create-contract/{type}` … stays the same"; AC 1 *then* clause "`/quote/{quoteId}/insurance/create-contract/gap` opens in the same tab with no modal" (its *when* clause is AP2504_002); Q-014 (record-only) |
| **Route** | `/quote/{id}/details` → Gap Insurance "⋯" → "Generate Contract" → `/quote/{id}/insurance/create-contract/gap` |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev: PASS — execution-log_AP-2504_2026-11-23.md · — (previous run 2026-11-03, Dev: PASS — execution-log_AP-2504_2026-11-03.md) |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 3 now also records the header "Generate Contract" address and whether the row menu still offers the action (Q-014); steps 3 – 4 apply the withdrawn-route rule (BLOCKED, no bug, never PASS); new client values and consent box; status reset to Not Run | AC 1 and the description are not superseded; AP-2551 / AP-2567 add a separate quote-level route that is recorded, not judged | Requirements analysis 2026-11-19, reviewer R1 round 2 |

**Why this matters:** This is the whole point of the story: the GAP action must leave the
quote page for a full page of its own, at an address that "stays the same". The delivered
check-out Stories add a second, quote-level button that leads elsewhere; this case records
it but judges only the GAP row's action, which the description names. The quote built here
(quote A) is reused, unsubmitted, by AP2504_003, _005 and _006.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name | `Owner2504-001-{MMDD}` |
| Client email | `client.stage.2504001.{MMDD}@yopmail.com` |
| Financing | Shared financing values (DOB 1985-06-15 / 25000 / 0 / Monthly / 60 / 6.99 / first company) |
| GAP quote | TGGAP, English, Tax exempt No, Gap Term `60` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev (`?_locale=en`), build quote A from vehicle 915 with the shared client values (last name `Owner2504-001-{MMDD}`), then save the shared financing on `/quote/{id}/financing` | `/quote/{id}/details` shows the heading with `Contract Owner2504-001-{MMDD}` and the financing; the quote id (quote A) and the financing company are recorded |
| 2 | [Pre-Condition] Open `/quote/{id}/gap-insurance?_locale=en` as a page and save the shared GAP quote (TGGAP, English, No, Gap Term `60`) → **Get Quote** | Flash "GAP insurance quote saved successfully"; the "Gap Insurance" row shows a premium and a "⋯" menu, and no contract number. If the GAP quote cannot be saved because of AP-2526 / AP-2527 / AP-2528, the case is BLOCKED naming that bug |
| 3 | Record the address of the quote page header's "Generate Contract" link without clicking it (Q-014). Note the number of open browser tabs. Open the **Gap Insurance** row's "⋯" menu and click **"Generate Contract"** | The header link's address is recorded (expected `/quote/{id}/checkout`; not judged). The browser navigates in the **same tab** (tab count unchanged) to `/quote/{id}/insurance/create-contract/gap` and the page loads without an error page or HTTP 5xx. If the menu has no "Generate Contract", or the click lands on another address, apply the withdrawn-route rule: record it, still run step 4, case BLOCKED (D-3, Q-014) |
| 4 | Open `/quote/{id}/details` again, then type `/quote/{id}/insurance/create-contract/gap` (quote A's id) into the address bar and press Enter | The same GAP contract page loads directly from the address, without an error page or HTTP 5xx. A redirect to another address is recorded under the withdrawn-route rule (BLOCKED, no bug) |
| 5 | [Verification] Inspect the page reached in step 3 and step 4 | The address is exactly `/quote/{id}/insurance/create-contract/gap` with quote A's id; the page is a full page — no modal dialog is open and the quote page's "Summary of products" card is not visible behind it; a "Generate Contract" button is on the page. *Record-and-accept (Q-002):* record the page heading and any visible difference from the Esthetic protection contract page |

---

### AP2504_002 — "Generate Contract" chosen from the Extended Warranty row opens the GAP contract page (criterion 1 as written)

| Field | Value |
|---|---|
| **TC ID** | AP2504_002 |
| **Title** | "Generate Contract" chosen from the Extended Warranty row opens the GAP contract page (criterion 1 as written) |
| **Requirement** | AP2504 — REQ-001 criterion 3: AC 1 "Given a quote with a GAP insurance quote and no contract, when the dealer chooses “Generate Contract” from the Extended Warranty row actions, then `/quote/{quoteId}/insurance/create-contract/gap` opens in the same tab with no modal." |
| **Route** | `/quote/{id}/details` → Extended warranty "⋯" → "Generate Contract" |
| **Type** | Functional |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | Q-001 (Blocking — unanswered): acceptance criterion 1 names the Extended Warranty row for the GAP page, while the description names the GAP action; on Dev the Extended warranty row's "Generate Contract" leads to `/quote/{id}/warranty/generate-contract` (`domain`, AP-2503 section). AP-2567 / AP-2551 do not settle it — they add a quote-level button and name no row action |
| **Executed on** | Not run 2026-11-23 (BLOCKED on Q-001) · — (2026-11-03, Dev: BLOCKED on Q-001 — execution-log_AP-2504_2026-11-03.md) |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Kept and still BLOCKED on Q-001 (not retired); client values, consent box and inbox updated; Blocked-by note records that the check-out Stories do not settle Q-001 | Q-001 is still Blocking + Open (comments 19460, 19533 unanswered) | Requirements analysis 2026-11-19, reviewer R1 round 1 F-1 and round 2 |

**Why this matters:** The criterion as written cannot be judged: it starts from the Extended
Warranty row but expects the GAP page. The steps are written so the case runs as soon as
the author answers Q-001; until then it stays BLOCKED and the story cannot move to Ready
for release.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name | `Owner2504-002-{MMDD}` |
| Client email | `client.stage.2504002.{MMDD}@yopmail.com` |
| Extended warranty | Vehicle 915's only Dev program "Automation Test Program", term 20m/20000km, Sale price `1500` |
| Financing / GAP quote | Shared values |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev (`?_locale=en`), build a quote from vehicle 915 with the shared client values (last name `Owner2504-002-{MMDD}`) and the shared financing on `/quote/{id}/financing` | The quote page shows the financing; the quote id is recorded |
| 2 | [Pre-Condition] Add an extended warranty with the "+" on the "Extended warranty" row: program "Automation Test Program", term 20m/20000km, Sale price `1500` → **Save**; then save the shared GAP quote on `/quote/{id}/gap-insurance` (TGGAP, English, No, Gap Term `60`) → **Get Quote** | The "Extended warranty" and "Gap Insurance" rows each show an amount and a "⋯" menu; no contract number on either |
| 3 | Note the number of open tabs. Open the **Extended warranty** row's "⋯" menu and click **"Generate Contract"** | Not known — Q-001. Record the address reached, whether it opened in the same tab and whether a modal appeared |
| 4 | [Verification] Inspect the page reached | Not known — Q-001. Record whether the address is `/quote/{id}/insurance/create-contract/gap` or `/quote/{id}/warranty/generate-contract`; an error page or HTTP 5xx is a FAIL under any answer |

---

### AP2504_003 — The GAP contract page shows vehicle, owner and financing cards on the left and Product summary with the button on the right

| Field | Value |
|---|---|
| **TC ID** | AP2504_003 |
| **Title** | The GAP contract page shows vehicle, owner and financing cards on the left and Product summary with the button on the right |
| **Requirement** | AP2504 — REQ-002: AC 2 "… in a left column, and “Program Summary” with a “Generate Contract” button in a right column" (two columns, judged); card names and order as redesigned (D-3): "the “Vehicle information” card is shown above the “Owner information”" (AP-2544), "the “Financing information” show a resume of the financing contract and the detailed content is collapsed" (AP-2546), "For each program, all specific field for the contract are shown in the “Product summary”" (AP-2550); Q-002, Q-003, Q-004 (Accepted) |
| **Route** | `/quote/{id}/details` → Gap Insurance "⋯" → "Generate Contract" → `/quote/{id}/insurance/create-contract/gap` |
| **Type** | UI |
| **Priority** | Medium |
| **Status** | FAIL |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev: FAIL — execution-log_AP-2504_2026-11-23.md · — (previous run 2026-11-03, Dev: PASS against the old headings) |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 3: "Vehicle identification" → "Vehicle information" above "Owner information", "Financing information" judged as a collapsed card; step 4: "Program Summary" → "Product summary"; the two columns stay judged; co-owner absence, summary lines and Esthetic differences are record-and-accept; entry through the row action; status reset | AP-2544, AP-2546, AP-2550 redesign the card names and the financing display (D-3); AC 2's two columns are not redesigned by any Story (reviewer R1 round 2 F-4) | Requirements analysis 2026-11-19 |
| 2026-11-19 | Step 2: a row menu without "Generate Contract" is recorded (Q-014) and the GAP address is typed instead — BLOCKED only if the address does not open the page (rule b); step 3: "one-line summary" → "a summary of the financing (recorded word for word) with its detailed fields hidden"; quote A reused whenever it still has no GAP contract | AP-2546 says only "a resume of the financing contract and the detailed content is collapsed"; this case judges the layout, not the row action | Reviewer R2 round 1 F-1, F-2 |

**Why this matters:** The layout is what the dealer sees, and the visible point of the
story. This quote has no co-applicant, so the case judges the three left-hand cards and the
two right-hand elements. A Product summary that slid below the cards, or a financing card
on the wrong side, would break AC 2's two columns even if every card exists.

**Test Data:**

| Variable | Value |
|---|---|
| Quote | Quote A from AP2504_001, if its Gap Insurance row still shows no contract number (no GAP contract); otherwise build one (last name `Owner2504-003-{MMDD}`, email `client.stage.2504003.{MMDD}@yopmail.com`, shared financing and GAP quote) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev (`?_locale=en`). Use quote A from AP2504_001 if its Gap Insurance row still shows no contract number; otherwise build a quote from vehicle 915 with the shared client values (last name `Owner2504-003-{MMDD}`), the shared financing and the shared GAP quote | A quote with a financing and a GAP quote, no GAP contract and no co-applicant exists; its id is recorded |
| 2 | Open the Gap Insurance row's "⋯" menu → **"Generate Contract"**. If the menu has no "Generate Contract", record that (Q-014) with a screenshot, type `/quote/{id}/insurance/create-contract/gap` into the address bar and press Enter | `/quote/{id}/insurance/create-contract/gap` loads without an error page or HTTP 5xx. Reached by the typed address → continue the case. BLOCKED "per-row route withdrawn (D-3, Q-014)" (no bug) only if the typed address does not open the contract page (withdrawn-route rule b) |
| 3 | [Verification] Inspect the left-hand column at 1280 × 800 | From top to bottom it holds cards headed **"Vehicle information"**, then **"Owner information"** directly below it, then **"Financing information"**, showing a summary of the financing (recorded word for word) with its detailed fields hidden. *Record-and-accept (Q-004):* no "Co-owner information" card is expected; if one appears, record what it holds. Record every other card in the column |
| 4 | [Verification] Inspect the right-hand column | A card headed **"Product summary"** (any letter case) and a button labelled **"Generate Contract"** are in a right-hand column, beside the left column at the same height rather than below it. *Record-and-accept (Q-003, Q-002):* record every line of the Product summary with its value, and any visible difference from the Esthetic protection contract page. Leave the page without submitting |

---

### AP2504_004 — With a co-applicant on the quote, the GAP contract page adds an editable, pre-filled "Co-owner information" card on the left

| Field | Value |
|---|---|
| **TC ID** | AP2504_004 |
| **Title** | With a co-applicant on the quote, the GAP contract page adds an editable, pre-filled "Co-owner information" card on the left |
| **Requirement** | AP2504 — REQ-002: AC 2 "“Co-owner information” (if has co-applicant) … in a left column"; REQ-003: AC 3 "Given the quote has … a co-applicant … then … co-owner … values are pre-filled"; Q-006 (Answered): "The Owner and Co-owner information can always be updated." (AP-2550); Q-012 (Accepted): the "Add co-applicant" link of the Financing card |
| **Route** | `/quote/{id}/details` (Financing card → "Add co-applicant") → Gap Insurance "⋯" → "Generate Contract" → `/quote/{id}/insurance/create-contract/gap` |
| **Type** | Edge-case |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev: PASS — execution-log_AP-2504_2026-11-23.md · — (previous run 2026-11-03, Dev: PASS) |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Step 2 names the mapped control ("Add co-applicant" modal, Q-012 Accepted); step 5 now judges that the co-owner fields can be edited (Q-006 Answered by AP-2550) instead of recording it; the co-owner card's place is judged only as "left column"; entry through the row action; status reset | Q-006 and Q-012 answered / accepted since 2026-11-03; Q-012 re-classed Judgement (R1 F-4) | Requirements analysis 2026-11-19 |
| 2026-11-19 | Step 4: a row menu without "Generate Contract" is recorded (Q-014) and the GAP address is typed instead — BLOCKED only if the address does not open the page (rule b); steps 4 – 5 now judge that the co-owner values can be changed either as inline inputs or through a card control that opens an editable form (`Edited2504` typed into whichever is offered, which one recorded, nothing saved), instead of requiring each field to be an inline input | AP-2550 says only "The Owner and Co-owner information can always be updated."; on Dev the check-out cards are edited through an "Edit" control (`domain`, AP-2501 section); this case judges the card, not the row action | Reviewer R2 round 1 F-1, F-2 |

**Why this matters:** The co-owner card is the one part of the page that depends on the
quote's data, and a co-owner's name and date of birth go onto an insurance contract. A
co-owner pre-filled with a wrong date, or locked so the dealer cannot correct it, would put
the wrong person's details on the contract.

**Test Data:**

| Variable | Value |
|---|---|
| Client last name | `Owner2504-004-{MMDD}` |
| Client email | `client.stage.2504004.{MMDD}@yopmail.com` |
| Co-applicant | First name `Coowner`, Last name `Coapp2504`, Date of birth `1987-03-20`, Address `200 Rue Test`, City `Montréal`, Province `Québec`, Postal code `H2X 1Y4`, Phone `5145550203` |
| Value typed to test editing | `Edited2504` (typed, then the page is left without submitting) |
| Financing / GAP quote | Shared values |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev (`?_locale=en`), build quote B from vehicle 915 with the shared client values (last name `Owner2504-004-{MMDD}`) and the shared financing on `/quote/{id}/financing` | The quote page's Financing card shows a "Co-applicant" block reading "No applicant"; the quote id (quote B) is recorded |
| 2 | [Pre-Condition] In the Financing card click **"Add co-applicant"**; in the modal enter the co-applicant values above → **Save** | Flash "Co-applicant saved"; the block shows `Coowner Coapp2504` and the address. (The quote page showing the date of birth one day early is known bug AP-2541 and not judged here.) No "Add co-applicant" link anywhere → stop: BLOCKED "test data not on Dev: no co-applicant control" |
| 3 | [Pre-Condition] Save the shared GAP quote on `/quote/{id}/gap-insurance?_locale=en` (TGGAP, English, No, Gap Term `60`) → **Get Quote** | Flash "GAP insurance quote saved successfully"; the Gap Insurance row shows a "⋯" menu |
| 4 | Open the Gap Insurance row's "⋯" menu → **"Generate Contract"** (no such item → record it (Q-014) with a screenshot, type `/quote/{id}/insurance/create-contract/gap` and press Enter). In the "Co-owner information" card change the First name: if it is an input, click into it and type `Edited2504` after the existing text; if the card instead offers a control (for example "Edit"), click it and type `Edited2504` after the First name in the form it opens. Do not save | `/quote/{id}/insurance/create-contract/gap` loads without an error page or HTTP 5xx (typed address that does not open the page → BLOCKED "per-row route withdrawn (D-3, Q-014)", rule b). The co-owner values can be changed — either the fields are editable inputs, or a control on the card opens an editable form: the First name accepts the typing and shows `CoownerEdited2504`. Record which of the two the page offers (and the control's label). Neither offered, or the First name refuses the typing, is a FAIL (AP-2550 "can always be updated") |
| 5 | [Verification] Inspect the left column (and the form opened in step 4, if any) | A card headed **"Co-owner information"** is in the left column. Apart from the First name edited in step 4, its values are pre-filled with the co-applicant from step 2 — last name `Coapp2504`, date of birth 1987-03-20 (any date format; a different day is a FAIL), and every other co-owner value shown carries the value entered; none is empty or different where a value was entered. Record the list of co-owner fields and the card's position. Leave the page, and any form opened in step 4, without saving or submitting |

---

### AP2504_005 — The GAP contract page pre-fills the quote's vehicle and owner, locks every vehicle value except the VIN, and lets the owner be edited

| Field | Value |
|---|---|
| **TC ID** | AP2504_005 |
| **Title** | The GAP contract page pre-fills the quote's vehicle and owner, locks every vehicle value except the VIN, and lets the owner be edited |
| **Requirement** | AP2504 — REQ-003: AC 3 "Given the quote has a vehicle, a client … when the page renders, then vehicle and owner … values are pre-filled"; refined (D-3): "the form is prefilled with the quote’s vehicle information." and "All inputs are read-only except for the VIN input." (AP-2544); "The Owner and Co-owner information can always be updated." (AP-2550, Q-006 Answered); "the “Owner information” card show the same input from `/quote/{quoteId}/client`" (AP-2545 — the owner fields are inline inputs) |
| **Route** | `/quote/{id}/details` → Gap Insurance "⋯" → "Generate Contract" → `/quote/{id}/insurance/create-contract/gap` |
| **Type** | Functional · Negative |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev: PASS — execution-log_AP-2504_2026-11-23.md · — (previous run 2026-11-03, Dev: PASS — every vehicle field was then editable, before AP-2544) |

**Revisions:**

| Date | Change | Reason | Confirmed by |
|---|---|---|---|
| 2026-11-19 | Heading "Vehicle identification" → "Vehicle information"; new step 4 judges that every vehicle value except the VIN refuses a change and the VIN accepts typing (never saved); step 5 judges owner fields editable (enabled inputs) instead of recording it; entry through the row action; status reset | AP-2544 (VIN-only edit) and AP-2550 (owner can always be updated) are delivered (D-3); Q-006 Answered | Requirements analysis 2026-11-19 |
| 2026-11-19 | Step 2: a row menu without "Generate Contract" is recorded (Q-014) and the GAP address is typed instead — BLOCKED only if the address does not open the page (rule b); Requirement row and step 5 now cite AP-2545's "show the same input from `/quote/{quoteId}/client`" for the inline owner inputs; quote A reused whenever it still has no GAP contract | This case judges pre-fill and read-only fields, not the row action; the inline-input expectation rests on AP-2545, not AP-2550 | Reviewer R2 round 1 F-1, F-3 |

**Why this matters:** A wrong VIN or client name would put the insurance contract on the
wrong vehicle or person, and a vehicle value the dealer could overwrite would let the
contract disagree with the vehicle record. The VIN is the one vehicle input; it is typed
into only to prove it is editable and the page is never submitted, because vehicle 915 is
shared and a changed VIN would be saved to it.

**Test Data:**

| Variable | Value |
|---|---|
| Quote | Quote A from AP2504_001 (client `Owner2504-001-{MMDD}`, email `client.stage.2504001.{MMDD}@yopmail.com`), if its Gap Insurance row still shows no contract number (no GAP contract); otherwise build one (last name `Owner2504-005-{MMDD}`, email `client.stage.2504005.{MMDD}@yopmail.com`, shared financing and GAP quote) |
| Vehicle 915 | VIN `1FAHP35NX8W239204`, Ford Focus, 2008, 5000 km |
| Values typed to test read-only | `Edited2504` into text values, `99999` into number values, another option in a drop-down; `X` appended to the VIN (then removed again) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Sign in to the Dealer portal on Dev (`?_locale=en`). Use quote A from AP2504_001 if its Gap Insurance row still shows no contract number; otherwise build a quote from vehicle 915 with the shared client values (last name `Owner2504-005-{MMDD}`), the shared financing and the shared GAP quote | A quote with a GAP quote and no GAP contract exists; its id and client last name are recorded |
| 2 | Open the Gap Insurance row's "⋯" menu → **"Generate Contract"** (no such item → record it (Q-014) with a screenshot, type `/quote/{id}/insurance/create-contract/gap` and press Enter); in the "Vehicle information" card open its detail control if the card is collapsed (record the control's label) | `/quote/{id}/insurance/create-contract/gap` loads without an error page or HTTP 5xx (typed address that does not open the page → BLOCKED "per-row route withdrawn (D-3, Q-014)", rule b); every vehicle value of the card is visible |
| 3 | [Verification] Read the "Vehicle information" card | It shows VIN `1FAHP35NX8W239204`, and every other vehicle value shown matches vehicle 915: make Ford, model Focus, year `2008`, mileage `5000` (any number format). No value is empty or different where vehicle 915 holds one. Record the list of vehicle values and any value the quote added (delivery date, price) |
| 4 | For each vehicle value other than the VIN, click into it and try to type the test value (or pick another option); then click into the VIN, append `X`, check it shows, and delete the `X` again | No vehicle value other than the VIN accepts a change: each is plain text or a disabled / read-only control and still shows the value read in step 3 (a value that changes FAILs — record which). The VIN is an input that accepts the `X` and ends back at exactly `1FAHP35NX8W239204`. Record whether an "In service date" input is also shown (AP-2544 names it optional; not judged) |
| 5 | [Verification] Read the "Owner information" card | Owner values are pre-filled: first name `Contract`, the recorded last name, and every other owner value shown carries the value entered for the client (the recorded email, address `200 Rue Test`, city `Montréal`, province Québec / `QC`, postal code `H2X 1Y4` with or without the space, phones `5145550201` / `5145550202` in any phone format); none is empty or different where the client holds a value. Every owner field shown is an enabled input or select, as on `/quote/{quoteId}/client` (AP-2545 "show the same input from `/quote/{quoteId}/client`") — not plain text, not `disabled`, not `readonly` (read from the page snapshot). Record the list of owner fields. Leave the page without submitting |

---

## Coverage Matrix

_Which test cases check which requirement. A requirement with no test case beside it is
one we currently have no way of proving works._

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| REQ-001 — description: GAP row action opens a dedicated page; route unchanged (+ Q-014 record) | AP2504_001 | — | AP2504_009 | AP2504_001 |
| REQ-001 — AC 1 as written (Extended Warranty row) | AP2504_002 (BLOCKED, Q-001) | — | — | — |
| REQ-002 — AC 2 two columns, card names and order (AP-2544, AP-2546, AP-2550) | AP2504_003, AP2504_010 | — | AP2504_004 | — |
| REQ-003 — AC 3 pre-fill (vehicle, owner, co-owner); vehicle read-only except VIN; owner / co-owner editable | AP2504_005 | AP2504_005 | ✅ PASS (2026-11-23) | `AP2504_005-step3-VehicleDetailsReadOnlyVinInput-Nov23_pass.png` |
| REQ-003 — AC 3 financing pre-filled, collapsed with "More", read-only | AP2504_006 | AP2504_006 | ❌ FAIL (2026-11-23) | `AP2504_006-step3-FinancingToggleNotLabelledMore-Nov23_fail.png` |
| REQ-004 — AC 4 submit creates the contract, lands on the quote details, client updated (AP-2562, AP-2545) | AP2504_007 | AP2504_008 (error in the owner card) | — | AP2504_007 |
| REQ-005 — Note: creditor page at its own address, standard cards, contract | AP2504_010 | — | — | AP2504_011 |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually. Reset on
> 2026-11-19 by the re-design; the 2026-11-03 results stay in
> `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2504_2026-11-03.md`.)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2504_001 | ✅ PASS (2026-11-23) | `AP2504_001-step3-GapRowOpensPage-Nov23_pass.png` |
| AP2504_002 | 🚫 BLOCKED (Q-001) (2026-11-23) | — |
| AP2504_003 | ❌ FAIL (2026-11-23) | `AP2504_003-step3-FinancingCardInRightColumn-Nov23_fail.png` |
| AP2504_004 | ✅ PASS (2026-11-23) | `AP2504_004-step5-CoOwnerPrefilledEditable-Nov23_pass.png` |
| AP2504_005 | ✅ PASS (2026-11-23) | `AP2504_005-step3-VehicleDetailsReadOnlyVinInput-Nov23_pass.png` |
