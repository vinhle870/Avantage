# Test Cases — AP2543 (File 1 of 2)

**Project:** Avantage Plus v2
**Requirement:** AP2543 — Voiding a quote's Roadside protection (AutoShield) contract
**Source:** qa-artifacts/1-requirements-analysis/AP-2543_requirements-analysis.md · qa-artifacts/2-test-plan/AP-2543_test-plan.md · requirements/AP-2543-voiding-a-quotes-roadside-protection.md
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2543_001 to AP2543_005 (5 test cases)
**Coverage:** Functional, Negative, UI, Regression — REQ-001 to REQ-004 (the link, the contract page, the "Cancel" rule and the confirmation modal). The void itself is in file 2.

**Safety rule for every case in this file:** none of these cases presses **"Submit"** in the void modal. Q-001
(Blocking, Open) asks whether Dev calls the AutoShield test server or production; until it is answered in a comment on
AP-2543, a void could cancel real coverage at AutoShield. Every case acts only on the contract it generated itself and
**never** opens "Cancel" on contracts **2697, 2698, 2782, 2793 or 2794** (made by AP-2225, AP-2505 and AP-2518).

**Shared set-up wording.** Each case builds its own quote and contract with two `[Pre-Condition]` rows written in full
in the case. The rule for judging them is the same everywhere: a set-up step is met by the **saved state**, never by a
flash text. Any flash is recorded word for word, its wording is never judged. If the contract cannot be generated (no
"Contract #N" after one corrected resubmit), the case is **BLOCKED** "no roadside contract could be generated on Dev"
with the page text recorded — the generation is set-up here, not the step under test.

---

## Execution Context

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` §1 |
| **Entry route** | `/vehicle/915/details` (Create quote) → `/quote/{id}/details` (Roadside Protection row: red **+**, then ⋯ → Generate Contract, then "Contract #N") → `/quote/{id}/auto-shield-contract/{N}` (the contract page). Address fallbacks when the red **+** or the ⋯ menu is not usable: `/quote/{id}/road-side-protection?_locale=en` (add-roadside form) and `/quote/{id}/road-side-protection-create-contract?_locale=en` (Generate Contract form). Dealer contract list: `/road-side-protection-contracts` | `navigation` §2–3 → `domain` quote-creation.md (routes list; Dev sections 2026-11-02, 11-07, 11-19) |
| **Generation safety (R2 ruling, 2026-11-19)** | Generating AutoShield contracts may proceed while Q-001 is open — only 5 are created, one each by AP2543_001, 002, 003, 005 and 009. **Stop and report every generated contract id** if any page shows that Dev talks to the AutoShield **production** server, or if Q-001 is answered "production" before or during execution. The execution log must list every generated contract id (nothing is cleaned up) | qa-reviewer R2 round 1 (`7-reviews/AP-2543_review.md`); plan §6, §8.1 |
| **Status display** | AC 2 and AC 4 say a status **request** is made to AutoShield; they do not say the status is **displayed**. Image A2 (layout open under Q-002) shows no status field. Wherever a step reads the status and the page shows none, record "status not shown" — **not a FAIL** — and judge by what the AC states ("Cancel" offered or not, cancellation info, badge). A status that **is** shown and contradicts the contract's state stays a FAIL | R2 F-2; AC 2, AC 4; Q-002 |
| **Viewport** | 1280 × 800 | `navigation` §1 |
| **Environment** | **Dev** — `https://v2dev.garantieavantageplus.ca/` (`execution_env: Dev`) | `env` → "Dev Environment" section |
| **Login** | Dealer account of the `env` "Dev Environment" section (`DEALER_USERNAME`; password `[SET IN env: Dev Environment section]`), dealership 1380 shown as "Test QA staging" | `env` |
| **Test data** | Static: vehicle **915** (Ford Focus 2008, VIN `1FAHP35NX8W239204`; its VIN already holds roadside contracts 2697, 2698 and 2793, and Dev still allows a new one — AP-2518, 2026-11-19). **Forbidden for "Cancel" or "Submit": contracts 2697, 2698, 2782, 2793, 2794.** Every client, quote, Roadside product and contract is dynamic and is created in each case's `[Pre-Condition]` rows. Client inboxes `client.stage.2543NNN.{HHMMSS}@yopmail.com` are reserved for AP-2543 | `test-data`, `domain` |
| **Language** | English — add `?_locale=en` to addresses. The technical-error page is French ("Erreur — Désolé, l'application éprouve des difficultés techniques") whatever the setting | `navigation`, `domain` |
| **Leaves behind** | AP2543_001, 002, 005: one client, one quote on vehicle 915 and one **open** AutoShield roadside contract each. AP2543_003: two quotes (one with a contract, one with a Roadside product and no contract). AP2543_004: nothing (read-only). No invoice is raised for a Roadside contract (AP-2505, 2026-11-07). Record every id in the execution log | `cleanup` (missing — nothing is cleaned up) |

**Timing and evidence notes for the executor:** the roadside Generate Contract submit takes about 20–30 s on Dev
(2026-11-19); wait up to 30 s before judging. In the add-roadside modal on vehicle 915, Make and Model start on "Choose"
even though products are listed — choose the Make on the native select `quote_auto_shield_make_model[vehicleMake]`, then
the Model, then **Continue** (`domain`, 2026-11-19). The contract page needs a **dashed** Home phone (`###-###-####`). An
HTTP status is not visible in a screenshot: wherever a step says so, save the request lines (method, address, status
only — never cookies, tokens or credentials) to `{TC_ID}-step{N}-network.txt` next to the screenshots.

**Known blockers:** None for this file. Q-001 blocks only AP2543_006, AP2543_007 and AP2543_008 in file 2
(listed in that file's Known blockers table). AP2543_004 depends on finding a contract whose status does not start with `OPEN_`
(Q-004, Judgement, Open); if none exists on Dev it ends BLOCKED "test data not on Dev", and if the contract page shows
no status at all it ends BLOCKED "status not shown on the contract page (Q-002)" — both decided at run time.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2543_001 | The Roadside contract number on the quote page is a red link that opens that contract's page | Functional | High | PASS |
| AP2543_002 | An open Roadside contract's page is titled "Roadside protection contract" and offers "Cancel" | Functional | High | PASS |
| AP2543_003 | A contract address with the wrong quote or an unknown contract id answers without an error page | Negative | Medium | PASS |
| AP2543_004 | What a Roadside contract whose status does not start with OPEN_ offers instead of "Cancel" | Negative | High | BLOCKED |
| AP2543_005 | "Cancel" opens a confirmation modal with "Submit", and closing it leaves the contract open | Functional | High | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2543_001 — The Roadside contract number on the quote page is a red link that opens that contract's page

| Field | Value |
|---|---|
| **TC ID** | AP2543_001 |
| **Title** | The Roadside contract number on the quote page is a red link that opens that contract's page |
| **Requirement** | AP2543 — REQ-001 (AC 1, image A1: "Add link to contract details"); Q-010 (record-only), Q-013 (Info) |
| **Route** | `/vehicle/915/details` → `/quote/{id}/details` → "Contract #N" → `/quote/{id}/auto-shield-contract/{N}` |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev |
| **Result** | PASS — contract 2822 on quote 6942 (execution-log_AP-2543_2026-11-23.md) |

**Why this matters:** The contract number is the dealer's only way into the contract page, where the void lives. AC 1
asks for the style of the extended-warranty contract number in image A1 (the AC text says `CVE-180189`, the image shows
`CVE-180188` — Q-013, Info; the image decides). Dev already showed "Contract #2782" as a link on 2026-11-07, so a PASS
proves the behaviour exists, not that this ticket added it. This is also the Regression check of that link.

**Test Data:**

| Variable | Value |
|---|---|
| Client | First name `Void`, Last name `Roadside2543-001`, Email `client.stage.2543001.{HHMMSS}@yopmail.com` ({HHMMSS} = UTC time of the run), Address `300 Rue Test`, City `Montréal`, Province "Québec", Postal code `H2X 1Y4`, Home phone `514-555-0543`, Work phone `514-555-0544`, "I agree" ticked |
| Quote vehicle step | Delivered at = today (UTC date), Price `20000` |
| Roadside product | Make "Ford", Model "Focus", Year `2008` (VIN pre-filled `1FAHP35NX8W239204`); tier "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$"; Policy Sale price `250` |
| Contract form | Stock number `STK2543-001`; In service date `2008-06-01` (typed `yyyy-mm-dd`; the page asks for the vehicle's year); Home phone `514-555-0543` |
| Expected style (image A1) | Red text with an external-link icon, like the Extended warranty number "CVE-180188" in image A1 |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal on Dev (account from the `env` Dev section). Open `/vehicle/915/details?_locale=en` → **Create quote**; fill the client from the Test Data → **Save**. Open `/quote/{id}/vehicle?_locale=en`, set Delivered at = today and Price `20000` → **Save** | `/quote/{id}/details` loads with no error page and the vehicle step saves with no "This value should not be blank." message. Record the quote id and the email used. Record any flash word for word (wording not judged) |
| 2 | [Pre-Condition] On `/quote/{id}/details?_locale=en` click the red **+** of the "Roadside Protection" row → Make "Ford", Model "Focus", Year `2008` → **Continue** → the tier and Policy Sale price `250` from the Test Data → **Save**. Then open the row's **⋯** → **Generate Contract**, fill Stock number, In service date and Home phone from the Test Data (leave every other pre-filled value) → click **Generate Contract** once and wait up to 30 s. If the submit is refused for a field, record the text, correct that value once and resubmit once | The browser is back on `/quote/{id}/details` and the Roadside Protection row shows "Contract #N". Record N; N must not be 2697, 2698, 2782, 2793 or 2794. Record any flash and any "already a contract … for the same VIN" warning word for word. No "Contract #N" after the one corrected resubmit → case **BLOCKED** "no roadside contract could be generated on Dev" |
| 3 | [Verification] Read the Roadside Protection row on `/quote/{id}/details?_locale=en` without clicking anything: the "Contract #N" text, its link target, its colour and any icon beside it | "Contract #N" is a link whose target is `/quote/{id}/auto-shield-contract/{N}` (this quote id and this contract N). It is shown as **red text with an external-link icon**, the style of the Extended warranty number in image A1. Record the link's address and whether it opens in a new tab (`target`). Record what else the row shows for this open contract, for example a status (Q-010 — record only; a value shown that is not this contract's is a FAIL). Screenshot the row |
| 4 | Click "Contract #N" in the Roadside Protection row. If it opens a new tab, switch to that tab | The contract page opens at `/quote/{id}/auto-shield-contract/{N}` within 15 s, not the French technical-error page, not a blank page, not HTTP 5xx, not `/login`. Record the final address, the tab it opened in (same or new) and the page request status; save them to `AP2543_001-step4-network.txt` |
| 5 | [Verification] Read the contract page reached in step 4 | The page shows contract **N** — the contract id on the page (for example "Contract ID") equals N — not another contract. Record the page heading word for word (judged in AP2543_002). Screenshot the page |

---

### AP2543_002 — An open Roadside contract's page is titled "Roadside protection contract" and offers "Cancel"

| Field | Value |
|---|---|
| **TC ID** | AP2543_002 |
| **Title** | An open Roadside contract's page is titled "Roadside protection contract" and offers "Cancel" |
| **Requirement** | AP2543 — REQ-002 (AC 2: title "Roadside protection contract"; status read from AutoShield), REQ-003 item 1 (AC 2: "WHEN the `statusCode` … starts with `OPEN_*` THEN the 'Cancel' button is available"); Q-002 (record-only) |
| **Route** | `/quote/{id}/auto-shield-contract/{N}` (typed address and reload) |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev |
| **Result** | PASS — contract 2823 on quote 6944 (execution-log_AP-2543_2026-11-23.md) |

**Why this matters:** The title and the "Cancel" rule are the two things AC 2 states in words. The status request to
AutoShield is server-to-server and invisible in the browser, and the AC does not say the status is displayed (image A2
shows no status field — Q-002). So the case judges what AC 2 states for a contract generated minutes ago, which is open
at creation (`OPEN_SUBMITTED` on Dev — contract 2782, `domain` 2026-11-07): "Cancel" is offered, and no cancellation
info or badge appears. The status is recorded, or recorded as "not shown". The rest of the page is not asserted: image
A2 is the **Esthetic** protection mock-up, so whether the AutoShield fields stay or the page changes to the image's
layout is Q-002 (record only).

**Test Data:**

| Variable | Value |
|---|---|
| Client | First name `Void`, Last name `Roadside2543-002`, Email `client.stage.2543002.{HHMMSS}@yopmail.com`, Address `300 Rue Test`, City `Montréal`, Province "Québec", Postal code `H2X 1Y4`, Home phone `514-555-0543`, Work phone `514-555-0544`, "I agree" ticked |
| Quote vehicle step | Delivered at = today (UTC date), Price `20000` |
| Roadside product | Make "Ford", Model "Focus", Year `2008`; tier "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$"; Policy Sale price `250` |
| Contract form | Stock number `STK2543-002`; In service date `2008-06-01`; Home phone `514-555-0543` |
| Expected title | `Roadside protection contract` (AC 2, word for word; letter case as written) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal on Dev (account from `env`). Open `/vehicle/915/details?_locale=en` → **Create quote**; client from the Test Data → **Save**. Open `/quote/{id}/vehicle?_locale=en`, Delivered at = today, Price `20000` → **Save** | `/quote/{id}/details` loads with no error page; the vehicle step saves with no "This value should not be blank." message. Record the quote id and email. Any flash recorded, wording not judged |
| 2 | [Pre-Condition] On `/quote/{id}/details?_locale=en`: Roadside Protection red **+** (or open `/quote/{id}/road-side-protection?_locale=en`) → Make "Ford", Model "Focus", Year `2008` → **Continue** → tier and Policy Sale price `250` → **Save**; then row **⋯** → **Generate Contract** (or open `/quote/{id}/road-side-protection-create-contract?_locale=en`), fill Stock number, In service date, Home phone from the Test Data → **Generate Contract** once, wait up to 30 s (one corrected resubmit allowed for a field refusal, text recorded) | The Roadside Protection row shows "Contract #N". Record N (not 2697, 2698, 2782, 2793 or 2794) and record it in the execution log's list of generated contract ids. No "Contract #N" → case **BLOCKED** "no roadside contract could be generated on Dev" |
| 3 | Type `/quote/{id}/auto-shield-contract/{N}?_locale=en` in the address bar and press Enter | The page answers within 15 s with no HTTP 5xx, no French technical-error page and no blank page. Record the final address and the page request status in `AP2543_002-step3-network.txt` |
| 4 | Reload the page (F5) and wait for it to finish loading. **Do not click "Cancel"** | The page loads again with no error page and no HTTP 5xx. Record the status shown after the reload, or "status not shown" (Q-002 — not a FAIL) |
| 5 | [Verification] Read the page after the reload: the title, any status field (for example "Status Code") and the buttons at the top | (a) The page title is **"Roadside protection contract"**, word for word. (b) Record the status shown (e.g. `OPEN_SUBMITTED`), or "status not shown". If the page shows no status (layout per image A2, Q-002), that is recorded — **not a FAIL**. (c) A **"Cancel"** button is shown and enabled — this contract was generated in step 2 and is open at creation (`OPEN_SUBMITTED` on Dev, `domain` 2026-11-07). (d) No cancellation info (cancelled at / by) and no red badge appear. Record the rest of the layout for Q-002 without judging it: which fields are shown (Contract ID, App Number, dates, client, vehicle, en/fr PDF links), and whether a "Details" tab, "Quote" and "Open PDF in new tab" buttons and an embedded PDF appear as in image A2. A FAIL in (a), (c) or (d) fails the case; (b) is recorded only (a shown status that does not start with `OPEN_` is carried into the run summary as an observation). Screenshot the page |

---

### AP2543_003 — A contract address with the wrong quote or an unknown contract id answers without an error page

| Field | Value |
|---|---|
| **TC ID** | AP2543_003 |
| **Title** | A contract address with the wrong quote or an unknown contract id answers without an error page |
| **Requirement** | AP2543 — REQ-002 (testability risk: no behaviour stated for a wrong address); Q-009 (Accepted: "An error page or HTTP 5xx is still a FAIL") |
| **Route** | `/quote/{quoteB}/auto-shield-contract/{N}` and `/quote/{quoteA}/auto-shield-contract/999999999` |
| **Type** | Negative |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev |
| **Result** | PASS — quotes 6946 (contract 2825) and 6947; both bad addresses answer 404 (execution-log_AP-2543_2026-11-23.md) |

**Why this matters:** The contract page takes two ids from the address. If the page trusts the contract id without
checking that it belongs to the quote, a dealer could open — and void — a contract through the wrong quote. The ticket
states no rule for this, so the case judges only objective faults (an error page or HTTP 5xx) and **records** what the
page answers for the product owner. It uses only this dealer's own quotes made in the case; it never presses "Cancel".

**Test Data:**

| Variable | Value |
|---|---|
| Client A | First name `Void`, Last name `Roadside2543-003A`, Email `client.stage.2543003.{HHMMSS}@yopmail.com`, Address `300 Rue Test`, City `Montréal`, Province "Québec", Postal code `H2X 1Y4`, Home phone `514-555-0543`, Work phone `514-555-0544`, "I agree" ticked |
| Client B | First name `Void`, Last name `Roadside2543-003B`, Email `client.stage.2543003b.{HHMMSS}@yopmail.com`, other fields as client A |
| Quote vehicle step (both) | Delivered at = today (UTC date), Price `20000` |
| Roadside product (both) | Make "Ford", Model "Focus", Year `2008`; tier "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$"; Policy Sale price `250` |
| Contract form (quote A only) | Stock number `STK2543-003`; In service date `2008-06-01`; Home phone `514-555-0543` |
| Unknown contract id | `999999999` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal on Dev (account from `env`). Create **quote A**: `/vehicle/915/details?_locale=en` → **Create quote**, client A → **Save**; `/quote/{id}/vehicle?_locale=en`, Delivered at = today, Price `20000` → **Save** | `/quote/{A}/details` loads with no error page; the vehicle step saves with no "This value should not be blank." message. Record quote id A |
| 2 | [Pre-Condition] On `/quote/{A}/details?_locale=en`: Roadside Protection red **+** (or open `/quote/{A}/road-side-protection?_locale=en`) → Ford / Focus / `2008` → **Continue** → tier, Policy Sale price `250` → **Save**; row **⋯** → **Generate Contract** (or open `/quote/{A}/road-side-protection-create-contract?_locale=en`), Stock number, In service date, Home phone from the Test Data → **Generate Contract** once, wait up to 30 s (one corrected resubmit allowed) | Quote A's Roadside row shows "Contract #N". Record N (not 2697, 2698, 2782, 2793 or 2794) and record it in the execution log's list of generated contract ids. No "Contract #N" → case **BLOCKED** "no roadside contract could be generated on Dev" |
| 3 | [Pre-Condition] Create **quote B** the same way with client B (Create quote → Save; vehicle step → Save), then on `/quote/{B}/details?_locale=en` add the Roadside product (red **+**, or open `/quote/{B}/road-side-protection?_locale=en` → Ford / Focus / `2008` → **Continue** → tier, Policy Sale price `250` → **Save**). **Do not generate a contract for quote B** | Quote B's Roadside row shows a price and a **⋯** menu and no "Contract #". Record quote id B |
| 4 | Type `/quote/{B}/auto-shield-contract/{N}?_locale=en` and press Enter; record the result. Then type `/quote/{A}/auto-shield-contract/999999999?_locale=en` and press Enter; record the result. **Do not click "Cancel" on either page** | Each address answers within 15 s. For each, record: the final address (redirects included), the page request status, the heading, whether contract N's details are shown, and whether a "Cancel" button is shown. Save both sets of request lines to `AP2543_003-step4-network.txt` |
| 5 | [Verification] Review the two results from step 4, then open `/quote/{A}/auto-shield-contract/{N}?_locale=en` | Neither address in step 4 gave HTTP 5xx, the French technical-error page or a blank page (each of these is a FAIL). Everything else they showed — a redirect, a "not found" page, a message, or contract N's details under quote B — is **recorded** for the product owner, not judged; a "Cancel" offered on contract N under quote B is recorded as an observation in the run summary. Quote A's own contract page still shows contract N as open, as AC 2 states it: **"Cancel" is offered**, and no cancellation info and no red badge appear (nothing changed). Record the status shown, or "status not shown" — if the page shows no status (layout per image A2, Q-002), that is **not a FAIL**. No "Cancel", or cancellation info or a red badge on quote A's page, is a FAIL (the contract changed without "Submit"); a shown status that does not start with `OPEN_` is recorded as an observation (this case reads no earlier status to compare with, so it is the same record-only check as AP2543_002 (b)). Screenshot each of the three pages |

---

### AP2543_004 — What a Roadside contract whose status does not start with OPEN_ offers instead of "Cancel"

| Field | Value |
|---|---|
| **TC ID** | AP2543_004 |
| **Title** | What a Roadside contract whose status does not start with OPEN_ offers instead of "Cancel" |
| **Requirement** | AP2543 — REQ-003 item 3 (AC 2 states only the positive rule: "Cancel" is available when the status starts with `OPEN_`; the AC is silent for any other status — approved analysis REQ-003 item 3), REQ-003 item 2 for `CANCELED_VOID` only (AC 4: "The cancel button is unavailable"); Q-003 (Accepted — what is offered is recorded); Q-004 (Judgement, Open — test data); Q-002 (status display) |
| **Route** | `/road-side-protection-contracts` → each contract's "Details" page |
| **Type** | Negative |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | — (decided at run time: BLOCKED "test data not on Dev" when step 2 finds no such contract) |
| **Executed on** | 2026-11-23, Dev |
| **Result** | BLOCKED — test data not on Dev: all 19 Roadside contracts are OPEN_SUBMITTED (Q-004) (execution-log_AP-2543_2026-11-23.md) |

**Why this matters:** AC 2 says when "Cancel" is offered (status starts with `OPEN_`) but not what a contract with any
other status offers. The sibling story AP-2537 (the cloned source, refund flow) puts a "Cancel" button on this same page
for paid contracts, leading to "Get refund estimate" — so an enabled "Cancel" on a `PAID_*` contract may be planned
behaviour, not a fault. Only `CANCELED_VOID` has stated text: AC 4 says "The cancel button is unavailable" after a void.
This case therefore fails only on that stated rule and records what any other status offers, for the product owner
(Q-003). The status is set by AutoShield, not by the dealer portal, and every contract
generated on Dev so far started as `OPEN_SUBMITTED`, so such a contract may not exist on Dev (Q-004). This case is
**read-only**: it opens existing contract pages and never presses "Cancel" or "Submit" on any of them. A contract that
this ticket itself voided later (after Q-001) does not count here — that check is AP2543_006 step 5.

**Test Data:**

| Variable | Value |
|---|---|
| Contract list | `/road-side-protection-contracts?_locale=en` (columns Autoshield contract ID · VIN · Client · Phone · Price · Actions "Details") — static, read only |
| Looked for | The first contract whose status on its page does **not** start with `OPEN_` (for example `PAID_ACTIVE`, `PAID_EXPIRED`, `CANCELED_VOID`, `CANCELED_REFUND`) |
| Forbidden actions | "Cancel" and "Submit" on any contract, including 2697, 2698, 2782, 2793, 2794 |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal on Dev (account from `env`). Open `/road-side-protection-contracts?_locale=en` and list every contract id on it (all pages, if paginated) | The list loads with no error page. Record the number of contracts and their ids |
| 2 | [Pre-Condition] For each contract in the list, in list order, click **Details** (or open its address), read the status field only, and go back. Stop at the first contract whose status does **not** start with `OPEN_`. **Never click "Cancel"** | A contract with a non-`OPEN_` status is found. Record, for every contract opened, its id, the address its Details opened and its status. If the contract page shows **no status** (layout per image A2, Q-002), stop and end the case **BLOCKED** "status not shown on the contract page (Q-002)" — not a FAIL — with the addresses opened. If **none** has a non-`OPEN_` status, stop and end the case **BLOCKED** "test data not on Dev: no Roadside contract with a status not starting with OPEN_ (Q-004)", with the per-contract list |
| 3 | Open the page of the contract found in step 2 again (`?_locale=en`) and reload it once (F5) | The page loads with no HTTP 5xx, no French technical-error page and no blank page. Save the request lines to `AP2543_004-step3-network.txt` |
| 4 | [Verification] Read the page: the status and the buttons at the top. **Never click "Cancel"** | The status still does not start with `OPEN_` (record it). An enabled "Cancel" is a FAIL **only** when the status found is `CANCELED_VOID` (AC 4: "The cancel button is unavailable"). For any other non-`OPEN_` status, record whether "Cancel" is absent, disabled or enabled, and any explanatory text, without clicking it. This is record-only under Q-003; an enabled "Cancel" is carried into the run summary as an observation for the product owner (AP-2537 offers "Cancel" for paid contracts). Screenshot the page |

---

### AP2543_005 — "Cancel" opens a confirmation modal with "Submit", and closing it leaves the contract open

| Field | Value |
|---|---|
| **TC ID** | AP2543_005 |
| **Title** | "Cancel" opens a confirmation modal with "Submit", and closing it leaves the contract open |
| **Requirement** | AP2543 — REQ-004 (AC 3: "GIVEN the contract is not cancelled and the 'Cancel' button is available WHEN the dealer click on 'Cancel' THEN a confirmation modal is shown"; AC 4 names "Submit"); Q-005 (Accepted — modal content recorded and accepted) |
| **Route** | `/quote/{id}/auto-shield-contract/{N}` → "Cancel" → modal |
| **Type** | Functional |
| **Priority** | High |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev |
| **Result** | PASS — contract 2824 on quote 6945 (execution-log_AP-2543_2026-11-23.md) |

**Why this matters:** The modal guards an action the dealer cannot undo from the portal. This case proves the modal
appears and carries "Submit", and that a dealer who changes their mind and closes it leaves the contract exactly as it
was. **"Submit" is never pressed here** (Q-001). The AC names no title, message or close control for the modal, so
those are recorded and accepted (Q-005); unlike AP-2535 and AP-2537 the AC asks for no reason or other input.

**Test Data:**

| Variable | Value |
|---|---|
| Client | First name `Void`, Last name `Roadside2543-005`, Email `client.stage.2543005.{HHMMSS}@yopmail.com`, Address `300 Rue Test`, City `Montréal`, Province "Québec", Postal code `H2X 1Y4`, Home phone `514-555-0543`, Work phone `514-555-0544`, "I agree" ticked |
| Quote vehicle step | Delivered at = today (UTC date), Price `20000` |
| Roadside product | Make "Ford", Model "Focus", Year `2008`; tier "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$"; Policy Sale price `250` |
| Contract form | Stock number `STK2543-005`; In service date `2008-06-01`; Home phone `514-555-0543` |
| Close control | The modal's own close control that is **not** "Submit" — the "×" icon, or a "Close" / "No" / "Cancel" button inside the modal (record which one was used) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal on Dev (account from `env`). `/vehicle/915/details?_locale=en` → **Create quote**, client from the Test Data → **Save**; `/quote/{id}/vehicle?_locale=en`, Delivered at = today, Price `20000` → **Save** | `/quote/{id}/details` loads with no error page; the vehicle step saves with no "This value should not be blank." message. Record the quote id and email |
| 2 | [Pre-Condition] On `/quote/{id}/details?_locale=en`: Roadside Protection red **+** (or open `/quote/{id}/road-side-protection?_locale=en`) → Ford / Focus / `2008` → **Continue** → tier, Policy Sale price `250` → **Save**; row **⋯** → **Generate Contract** (or open `/quote/{id}/road-side-protection-create-contract?_locale=en`), Stock number, In service date, Home phone from the Test Data → **Generate Contract** once, wait up to 30 s (one corrected resubmit allowed). Then open `/quote/{id}/auto-shield-contract/{N}?_locale=en` | The Roadside row shows "Contract #N" (record N; not 2697, 2698, 2782, 2793 or 2794; record it in the execution log's list of generated contract ids) and the contract page opens with a "Cancel" button. Record the status shown, or "status not shown" (Q-002 — not a FAIL). No "Contract #N" → case **BLOCKED** "no roadside contract could be generated on Dev". A status starting `OPEN_` (or no status shown) with no "Cancel" → **FAIL** (AC 2, same check as AP2543_002 step 5). Any other status shown → case **BLOCKED** "generated contract is not open", with the status recorded |
| 3 | Click **"Cancel"** on the contract page | A confirmation modal opens over the page within 5 s and has a **"Submit"** button. Record the modal's title, message, every button and every input field word for word (Q-005 — recorded and accepted). Screenshot the modal before closing it. **Do not click "Submit"** |
| 4 | Close the modal with its own close control from the Test Data (**never "Submit"**). Record which control was used | The modal closes and the contract page is shown again with no error page and no flash saying the contract was voided or cancelled |
| 5 | [Verification] Reload the contract page (F5) and read it; then open `/quote/{id}/details?_locale=en` and read the Roadside Protection row | **"Cancel" is still offered**, and no cancellation info (cancelled at / by) and no red badge appear. Record the status shown, or "status not shown" — if the page shows no status (layout per image A2, Q-002), that is **not a FAIL**. A status that is shown must be the **same** as in step 2. The quote page's Roadside row still shows "Contract #N" with no cancelled marker. No "Cancel", any cancellation info, a red badge, or a shown status that differs from step 2 is a FAIL (the contract changed without "Submit"). Screenshot both pages |

---

## Coverage Matrix

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| REQ-001 — "Contract #N" links to `/quote/{id}/auto-shield-contract/{N}` with the image A1 style (AC 1) | AP2543_001 | — | — | AP2543_001 |
| REQ-002 — title "Roadside protection contract"; status read from AutoShield (AC 2) | AP2543_002 | AP2543_003 | — | — |
| REQ-003 item 1 — "Cancel" available while the status starts with `OPEN_` (AC 2) | AP2543_002, AP2543_005 | — | — | — |
| REQ-003 item 3 — what another (non-`OPEN_`) status offers: recorded (Q-003, Q-004); an enabled "Cancel" is a FAIL only for `CANCELED_VOID` (AC 4) | — | AP2543_004 | — | — |
| REQ-003 item 2 — "Cancel" unavailable after a void (AC 4) | file 2: AP2543_006 (BLOCKED, Q-001) | — | file 2: AP2543_008 (BLOCKED, Q-001) | — |
| REQ-004 — "Cancel" opens a confirmation modal with "Submit" (AC 3, AC 4) | AP2543_005 | AP2543_005 (close without Submit) | — | — |
| REQ-005, REQ-006 | see file 2 | | | |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2543_001 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_001-step5-ContractPageId2822_Nov23_pass.png` |
| AP2543_002 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_002-step5-TitleStatusCancel_Nov23_pass.png` |
| AP2543_003 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_003-step5-QuoteAContractOpen_Nov23_pass.png` |
| AP2543_004 | BLOCKED | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_004-step2-LastContract2697Open_Nov23_blocked.png` |
| AP2543_005 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_005-step3-CancelModalWithSubmit_Nov23_pass.png` |

---

## Revisions

| Date | TC ID | Change | Reason |
|---|---|---|---|
| 2026-11-19 | AP2543_004 | Retitled "What a Roadside contract whose status does not start with OPEN_ offers instead of 'Cancel'". Requirement row and "Why this matters" now give the AP-2537 reading (paid contracts may offer "Cancel" for the refund flow). Step 4: an enabled "Cancel" is a FAIL only for `CANCELED_VOID` (AC 4); for any other non-`OPEN_` status, what is offered is recorded under Q-003 and an enabled "Cancel" goes to the run summary as an observation. BLOCKED "test data not on Dev" exit (Q-004) kept | R2 round 1 F-1 (Blocker): the FAIL for any non-`OPEN_` status rested on a guessed answer — AC 2 is silent (analysis REQ-003 item 3) |
| 2026-11-19 | Execution Context; AP2543_002 title and steps 4–5; AP2543_003 step 5; AP2543_004 step 2; AP2543_005 steps 2 and 5 | Status display: a page that shows no status is recorded "status not shown" (Q-002), not a FAIL. Open contracts are judged by AC 2 ("Cancel" offered, no cancellation info or badge). 002 (b) is record-only, (c) "Cancel" shown and enabled, (d) no cancellation info or badge; 002 retitled without "shows an OPEN_ status". 004 step 2: no status shown → BLOCKED "status not shown on the contract page (Q-002)". 005 step 5: a shown status that differs from step 2 stays a FAIL | R2 round 1 F-2 (Blocker): AC 2 and AC 4 state a status request, not a status display; image A2 shows no status field |
| 2026-11-19 | Execution Context; AP2543_002, 003, 005 set-up rows | Address fallbacks added: `/quote/{id}/road-side-protection?_locale=en` for the red **+**, `/quote/{id}/road-side-protection-create-contract?_locale=en` for ⋯ → Generate Contract. AP2543_001 is unchanged (out of the rework scope); it uses the fallbacks through the Execution Context | R2 round 1 F-3 (Minor) |
| 2026-11-19 | AP2543_005 step 2 | [Pre-Condition] tied to the status: `OPEN_` (or no status shown) with no "Cancel" → FAIL (AC 2); any other status → BLOCKED "generated contract is not open" | R2 round 1 F-4 (Minor) |
| 2026-11-19 | Execution Context | Generation safety ruling added: contracts may be generated while Q-001 is open (5 in total: 001, 002, 003, 005, 009); stop and report every generated id if Dev is found to call AutoShield production or Q-001 is answered "production"; the execution log lists every generated contract id | R2 round 1 reviewer decision |
