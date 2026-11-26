# Test Cases — AP2543 (File 2 of 2)

**Project:** Avantage Plus v2
**Requirement:** AP2543 — Voiding a quote's Roadside protection (AutoShield) contract
**Source:** qa-artifacts/1-requirements-analysis/AP-2543_requirements-analysis.md · qa-artifacts/2-test-plan/AP-2543_test-plan.md · requirements/AP-2543-voiding-a-quotes-roadside-protection.md
**Date:** 2026-11-19
**Designed by:** QA Agent — Test Case Designer Skill
**TC Range:** AP2543_006 to AP2543_009 (4 test cases — 3 BLOCKED by Q-001 at design time)
**Coverage:** Functional, Negative, Edge-case, UI, Regression — REQ-005 (the void), REQ-006 (the quote page after a void), REQ-003 item 2 ("Cancel" unavailable after a void) and REQ-004 (leaving the modal without "Submit")

**Safety rule — read before running anything in this file.** AP2543_006, 007 and 008 press **"Submit"**, which asks
AutoShield to void the contract in AutoShield's own system. They stay **BLOCKED** until Q-001 is answered in a comment on
AP-2543 stating that Dev (v2dev) calls the AutoShield **test** server. While they are BLOCKED, **do not run their
`[Pre-Condition]` rows either** — that would generate AutoShield contracts nobody uses. When they are unblocked, each one
voids **only the contract it generated itself**, and **never** contracts **2697, 2698, 2782, 2793 or 2794**. AP2543_009
never presses "Submit" and runs now.

**Shared set-up wording.** As in file 1: a set-up step is met by the **saved state**, never by a flash text; any flash
is recorded word for word, its wording never judged. No "Contract #N" after one corrected resubmit → the case is
**BLOCKED** "no roadside contract could be generated on Dev".

---

## Execution Context

| Fact | Value | Source |
|---|---|---|
| **Portal** | Dealer | `navigation` §1 |
| **Entry route** | `/vehicle/915/details` (Create quote) → `/quote/{id}/details` (Roadside Protection row: red **+**, then ⋯ → Generate Contract, then "Contract #N") → `/quote/{id}/auto-shield-contract/{N}` (the contract page, "Cancel" → modal → "Submit"). Address fallbacks when the red **+** or the ⋯ menu is not usable: `/quote/{id}/road-side-protection?_locale=en` (add-roadside form) and `/quote/{id}/road-side-protection-create-contract?_locale=en` (Generate Contract form). Dealer contract list: `/road-side-protection-contracts` | `navigation` §2–3 → `domain` quote-creation.md (routes list; Dev sections 2026-11-02, 11-07, 11-19) |
| **Generation safety (R2 ruling, 2026-11-19)** | Generating AutoShield contracts may proceed while Q-001 is open — only 5 are created, one each by AP2543_001, 002, 003, 005 and 009 (006, 007 and 008 generate none while BLOCKED). **Stop and report every generated contract id** if any page shows that Dev talks to the AutoShield **production** server, or if Q-001 is answered "production" before or during execution. The execution log must list every generated contract id (nothing is cleaned up) | qa-reviewer R2 round 1 (`7-reviews/AP-2543_review.md`); plan §6, §8.1 |
| **Status display** | AC 2 and AC 4 say a status **request** is made to AutoShield; they do not say the status is **displayed**. Image A2 (layout open under Q-002) shows no status field. Wherever a step reads the status and the page shows none, record "status not shown" — **not a FAIL** — and judge by what the AC states: open contract → "Cancel" offered, no cancellation info or badge; after a void → cancellation info, the red badge and no "Cancel". A status that **is** shown and contradicts the state stays a FAIL (`OPEN_…` after a void, or a change of status without "Submit") | R2 F-2; AC 2, AC 4; Q-002 |
| **Viewport** | 1280 × 800 | `navigation` §1 |
| **Environment** | **Dev** — `https://v2dev.garantieavantageplus.ca/` (`execution_env: Dev`) | `env` → "Dev Environment" section |
| **Login** | Dealer account of the `env` "Dev Environment" section (`DEALER_USERNAME`; password `[SET IN env: Dev Environment section]`), dealership 1380 shown as "Test QA staging" | `env` |
| **Test data** | Static: vehicle **915** (Ford Focus 2008, VIN `1FAHP35NX8W239204`). **Forbidden for "Cancel" or "Submit": contracts 2697, 2698, 2782, 2793, 2794.** Every client, quote, Roadside product and contract is dynamic and is created in each case's `[Pre-Condition]` rows. Client inboxes `client.stage.2543NNN.{HHMMSS}@yopmail.com` are reserved for AP-2543 | `test-data`, `domain` |
| **Language** | English — add `?_locale=en` to addresses. The technical-error page is French ("Erreur — Désolé, l'application éprouve des difficultés techniques") whatever the setting | `navigation`, `domain` |
| **Leaves behind** | AP2543_009: one client, one quote on vehicle 915 and one **open** AutoShield contract. Once unblocked, AP2543_006, 007, 008: one client, one quote and one **voided** AutoShield contract each. Record every id in the execution log | `cleanup` (missing — nothing is cleaned up) |

**Timing and evidence notes for the executor:** the roadside Generate Contract submit takes about 20–30 s on Dev; wait
up to 30 s before judging, and up to 30 s after "Submit" too (it calls AutoShield). In the add-roadside modal on vehicle
915 choose the Make on the native select `quote_auto_shield_make_model[vehicleMake]`, then the Model, then **Continue**.
The contract page needs a dashed Home phone (`###-###-####`). Save request lines (method, address, status only — never
cookies, tokens or credentials) to `{TC_ID}-step{N}-network.txt` wherever a step says so.

**Known blockers** — a fact these test cases need that nobody has supplied yet:

| # | Missing fact | Affects | Status |
|---|---|---|---|
| 1 | Which AutoShield server Dev (v2dev) calls — test (`autoshield-test.azurewebsites.net`) or production (`autoshieldweb.azurewebsites.net`) — and whether QA may void a contract it generated on Dev without cancelling real coverage | AP2543_006, AP2543_007, AP2543_008 | Open — Q-001 (Blocking), posted on AP-2543 on 2026-11-19 (comment 19595, @Minh Lưu) |

> AP2543_006, 007 and 008 ship with **Status: BLOCKED**. Their steps and expected results are complete: Q-001 does
> not dispute what a void should show (AC 4 and AC 5 say that), only whether it is safe to press "Submit" on Dev. They
> run as soon as Q-001 is answered, after a `AP-2543 --from analyze` re-run records the answer.

---

## Summary Table

| TC ID | Title | Type | Priority | Status |
|---|---|---|:---:|:---:|
| AP2543_006 | "Submit" voids the open contract: success message, cancellation info, red "voided" badge and no more "Cancel" | Functional | High | BLOCKED |
| AP2543_007 | After a void the quote page marks the Roadside contract as cancelled, like a cancelled extended warranty | Functional | High | BLOCKED |
| AP2543_008 | "Submit" from a second tab opened before the void gives no error page and no second void | Edge-case | Medium | BLOCKED |
| AP2543_009 | Leaving the void modal with the Escape key or a click beside it keeps the contract open | Negative | Medium | PASS |

> Status values: `Not Run` · `PASS` · `FAIL` · `BLOCKED` · `SKIPPED`

---

## Test Cases

---

### AP2543_006 — "Submit" voids the open contract: success message, cancellation info, red "voided" badge and no more "Cancel"

| Field | Value |
|---|---|
| **TC ID** | AP2543_006 |
| **Title** | "Submit" voids the open contract: success message, cancellation info, red "voided" badge and no more "Cancel" |
| **Requirement** | AP2543 — REQ-005 (AC 4: request to AutoShield to void; `cancelled_at` and `cancelled_by_id` saved; "it shows a successful flash message and show the cancellation info … The cancel button is unavailable and a danger badge shows that the contract is voided"; Tech approach `PUT …/Status/CANCELED_VOID`), REQ-003 item 2 (R1 finding F-2); Q-006, Q-007 (Accepted), Q-008 (record-only), Q-011 (Info) |
| **Route** | `/quote/{id}/auto-shield-contract/{N}` → "Cancel" → modal → "Submit" |
| **Type** | Functional |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | Q-001 (Blocking — unanswered): which AutoShield server Dev calls; no "Submit" on Dev until it is the test server |
| **Executed on** | 2026-11-23, Dev |
| **Result** | BLOCKED — Q-001 (Blocking, Open); set-up rows not run (execution-log_AP-2543_2026-11-23.md) |

**Why this matters:** This is the purpose of the story. A void that shows locally but never reaches AutoShield, or the
reverse, leaves the two systems disagreeing about whether the customer is covered. The void call itself is invisible to
the browser, so it is judged by what the page shows after a reload: the cancellation info, the red badge and no
"Cancel" (AC 4), plus the status AutoShield reports when the page shows one (`CANCELED_VOID`, "Contract has been
cancelled and voided" in the API guide; a page with no status field is recorded, not failed — Q-002). QA has no database access (Q-008), so `cancelled_at` and
`cancelled_by_id` are judged through the cancellation info on the page. **The badge is judged by AC 4's wording**
(R1 finding F-3): it must be red and show that the contract is **voided**; its exact label is recorded, and a label such
as "Cancelled" is accepted only as the recorded actual result under Q-007, not as AC wording.

**Test Data:**

| Variable | Value |
|---|---|
| Client | First name `Void`, Last name `Roadside2543-006`, Email `client.stage.2543006.{HHMMSS}@yopmail.com`, Address `300 Rue Test`, City `Montréal`, Province "Québec", Postal code `H2X 1Y4`, Home phone `514-555-0543`, Work phone `514-555-0544`, "I agree" ticked |
| Quote vehicle step | Delivered at = today (UTC date), Price `20000` |
| Roadside product | Make "Ford", Model "Focus", Year `2008`; tier "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$"; Policy Sale price `250` |
| Contract form | Stock number `STK2543-006`; In service date `2008-06-01`; Home phone `514-555-0543` |
| Dealer user | The display name of the logged-in dealer user, as shown in the portal header (read at run time) |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] **Only after Q-001 confirms the AutoShield test server.** Log in to the Dealer portal on Dev (account from `env`) and record the user name shown in the header. `/vehicle/915/details?_locale=en` → **Create quote**, client from the Test Data → **Save**; `/quote/{id}/vehicle?_locale=en`, Delivered at = today, Price `20000` → **Save** | `/quote/{id}/details` loads with no error page; the vehicle step saves with no "This value should not be blank." message. Record the quote id and email |
| 2 | [Pre-Condition] On `/quote/{id}/details?_locale=en`: Roadside Protection red **+** (or open `/quote/{id}/road-side-protection?_locale=en`) → Ford / Focus / `2008` → **Continue** → tier, Policy Sale price `250` → **Save**; row **⋯** → **Generate Contract** (or open `/quote/{id}/road-side-protection-create-contract?_locale=en`), Stock number, In service date, Home phone from the Test Data → **Generate Contract** once, wait up to 30 s (one corrected resubmit allowed). Open `/quote/{id}/auto-shield-contract/{N}?_locale=en` | The Roadside row shows "Contract #N" (record N in the execution log's list of generated contract ids; it must **not** be 2697, 2698, 2782, 2793 or 2794 — if it is, stop). The contract page shows a "Cancel" button. Record the status shown (starting `OPEN_`), or "status not shown" (Q-002 — not a FAIL) |
| 3 | Click **"Cancel"**, then in the modal click **"Submit"** once, and record the UTC time of the click. Wait up to 30 s | The page answers with no HTTP 5xx, no French technical-error page and no blank page, and a **success flash message** is shown (record its text word for word — Q-006, recorded and accepted). Save the request lines to `AP2543_006-step3-network.txt` |
| 4 | [Verification] Without reloading, read the contract page | (a) **Cancellation info** is shown: a cancellation date and time on today's date within a few minutes of the step-3 click (record it), and who cancelled it — the dealer user recorded in step 1 (record the text; a field not shown anywhere is recorded "not observable", Q-008). Any "Reason" line is recorded (image A3 shows one; a void asks for none — Q-006). (b) **"Cancel" is unavailable** — absent or disabled (record which, Q-003). (c) A **red (danger) badge** shows that the contract is **voided** — record its exact label (Q-007). A missing flash, missing cancellation info, a "Cancel" still enabled, or no red badge is a FAIL. Screenshot the page |
| 5 | [Verification] Reload the contract page (F5) and read it | The cancellation info of step 4 is still shown with the **same** date, time and user; "Cancel" is still unavailable; the red badge is still shown (AC 4). If a status is shown it is **`CANCELED_VOID`** (Tech approach: `…/Status/CANCELED_VOID`); record it. If the page shows no status (layout per image A2, Q-002), record "status not shown" — **not a FAIL**. A shown status still starting `OPEN_` means the void did not reach AutoShield — FAIL. Missing cancellation info, a "Cancel" offered again, or no red badge after the reload is a FAIL. Screenshot the page |

---

### AP2543_007 — After a void the quote page marks the Roadside contract as cancelled, like a cancelled extended warranty

| Field | Value |
|---|---|
| **TC ID** | AP2543_007 |
| **Title** | After a void the quote page marks the Roadside contract as cancelled, like a cancelled extended warranty |
| **Requirement** | AP2543 — REQ-006 (AC 5: "GIVEN an Roadside protection contract is cancelled WHEN the dealer is on the quote's detail page THEN it shows that the contract is cancelled (apply the same as the Extended Warranty)", image A4); Q-010 (record-only), Q-012 (Accepted) |
| **Route** | `/quote/{id}/auto-shield-contract/{N}` → void → `/quote/{id}/details`; `/road-side-protection-contracts` |
| **Type** | Functional |
| **Priority** | High |
| **Status** | BLOCKED |
| **Blocked by** | Q-001 (Blocking — unanswered): the case needs a voided contract, and no "Submit" may be pressed on Dev until the AutoShield test server is confirmed |
| **Executed on** | 2026-11-23, Dev |
| **Result** | BLOCKED — Q-001 (Blocking, Open); set-up rows not run (execution-log_AP-2543_2026-11-23.md) |

**Why this matters:** The quote page is the dealer's main screen. If it still shows a voided Roadside contract as an
ordinary contract, the dealer may treat the customer as covered. Image A4 shows the extended-warranty model: a grey
circled-minus icon with the word "Cancelled" under the product. Its note on the Roadside row says "Add contract status",
which reads wider than the AC text (Q-010), so the marker is asserted and anything more is recorded. Whether the dealer
contract list and the download links still offer a voided contract is not stated (Q-012) and is recorded and accepted.
This is also the Regression check that the quote page still loads with a voided product on it.

**Test Data:**

| Variable | Value |
|---|---|
| Client | First name `Void`, Last name `Roadside2543-007`, Email `client.stage.2543007.{HHMMSS}@yopmail.com`, Address `300 Rue Test`, City `Montréal`, Province "Québec", Postal code `H2X 1Y4`, Home phone `514-555-0543`, Work phone `514-555-0544`, "I agree" ticked |
| Quote vehicle step | Delivered at = today (UTC date), Price `20000` |
| Roadside product | Make "Ford", Model "Focus", Year `2008`; tier "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$"; Policy Sale price `250` |
| Contract form | Stock number `STK2543-007`; In service date `2008-06-01`; Home phone `514-555-0543` |
| Expected marker (image A4) | The extended-warranty cancelled marker: a grey circled-minus icon (⊖) with "Cancelled" under the product |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] **Only after Q-001 confirms the AutoShield test server.** Log in to the Dealer portal on Dev (account from `env`). `/vehicle/915/details?_locale=en` → **Create quote**, client from the Test Data → **Save**; `/quote/{id}/vehicle?_locale=en`, Delivered at = today, Price `20000` → **Save** | `/quote/{id}/details` loads with no error page; the vehicle step saves with no "This value should not be blank." message. Record the quote id and email |
| 2 | [Pre-Condition] On `/quote/{id}/details?_locale=en`: Roadside Protection red **+** → Ford / Focus / `2008` → **Continue** → tier, Policy Sale price `250` → **Save**; row **⋯** → **Generate Contract**, Stock number, In service date, Home phone from the Test Data → **Generate Contract** once, wait up to 30 s (one corrected resubmit allowed). Record what the Roadside row shows for the **open** contract (Q-010) | The Roadside row shows "Contract #N" (record N; not 2697, 2698, 2782, 2793 or 2794). Record the row's full text and icons before the void |
| 3 | [Pre-Condition] Open `/quote/{id}/auto-shield-contract/{N}?_locale=en`, click **"Cancel"**, then **"Submit"** once; wait up to 30 s | The contract page shows a success flash (text recorded) and no error page; "Cancel" is no longer offered. If the void is refused or errors, the case is **BLOCKED** naming the AP2543_006 result (the void is judged there), not FAIL |
| 4 | Open `/road-side-protection-contracts?_locale=en` and find contract N; then open `/quote/{id}/details?_locale=en` | Both pages load with no HTTP 5xx and no technical-error page. On the list, record whether contract N is still listed and with what status or label (Q-012 — recorded and accepted). On the quote page, record whether the Roadside row still offers the download icon and whether "Download all documents" is shown (Q-012). Save the request lines to `AP2543_007-step4-network.txt` |
| 5 | [Verification] Read the Roadside Protection row of the quote page | The row **shows that the contract is cancelled, in the same form as the extended warranty's cancelled marker** in image A4 — a grey circled-minus icon with "Cancelled" (record the exact text and icon). The quote page loads normally. Record anything else the row shows, such as a status (Q-010 — record only; a status that is not this contract's is a FAIL). No cancelled marker on the row is a FAIL. Screenshot the row next to image A4's layout |

---

### AP2543_008 — "Submit" from a second tab opened before the void gives no error page and no second void

| Field | Value |
|---|---|
| **TC ID** | AP2543_008 |
| **Title** | "Submit" from a second tab opened before the void gives no error page and no second void |
| **Requirement** | AP2543 — REQ-003 item 2 (AC 4: "The cancel button is unavailable" after a void), REQ-005 (AC 3 GIVEN "the contract is not cancelled"); Q-009 (Accepted — an error page or HTTP 5xx is still a FAIL) |
| **Route** | `/quote/{id}/auto-shield-contract/{N}` in two tabs |
| **Type** | Edge-case |
| **Priority** | Medium |
| **Status** | BLOCKED |
| **Blocked by** | Q-001 (Blocking — unanswered): the case presses "Submit" twice, and no "Submit" may be pressed on Dev until the AutoShield test server is confirmed |
| **Executed on** | 2026-11-23, Dev |
| **Result** | BLOCKED — Q-001 (Blocking, Open); set-up rows not run (execution-log_AP-2543_2026-11-23.md) |

**Why this matters:** "Cancel is unavailable" after a void only holds on a page loaded after the void. A page that was
already open — a second tab, a second dealer user — still shows "Cancel". AC 3 offers the modal only when "the contract
is not cancelled", so a second "Submit" must not crash, and the record of the first void should not be lost. The ticket
states no message for this case, so the outcome is recorded; only objective faults fail it.

**Test Data:**

| Variable | Value |
|---|---|
| Client | First name `Void`, Last name `Roadside2543-008`, Email `client.stage.2543008.{HHMMSS}@yopmail.com`, Address `300 Rue Test`, City `Montréal`, Province "Québec", Postal code `H2X 1Y4`, Home phone `514-555-0543`, Work phone `514-555-0544`, "I agree" ticked |
| Quote vehicle step | Delivered at = today (UTC date), Price `20000` |
| Roadside product | Make "Ford", Model "Focus", Year `2008`; tier "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$"; Policy Sale price `250` |
| Contract form | Stock number `STK2543-008`; In service date `2008-06-01`; Home phone `514-555-0543` |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] **Only after Q-001 confirms the AutoShield test server.** Log in to the Dealer portal on Dev (account from `env`). `/vehicle/915/details?_locale=en` → **Create quote**, client from the Test Data → **Save**; `/quote/{id}/vehicle?_locale=en`, Delivered at = today, Price `20000` → **Save**; Roadside Protection red **+** (or open `/quote/{id}/road-side-protection?_locale=en`) → Ford / Focus / `2008` → **Continue** → tier, Policy Sale price `250` → **Save** | `/quote/{id}/details` loads with no error page; the Roadside row shows a price and a ⋯ menu. Record the quote id and email |
| 2 | [Pre-Condition] Row **⋯** → **Generate Contract** (or open `/quote/{id}/road-side-protection-create-contract?_locale=en`), Stock number, In service date, Home phone from the Test Data → **Generate Contract** once, wait up to 30 s (one corrected resubmit allowed). Open `/quote/{id}/auto-shield-contract/{N}?_locale=en` in **tab 1**, then the same address in a new **tab 2** | The Roadside row shows "Contract #N" (record N in the execution log's list of generated contract ids; not 2697, 2698, 2782, 2793 or 2794). Both tabs show contract N with a "Cancel" button; record the status shown (starting `OPEN_`), or "status not shown" (Q-002 — not a FAIL) |
| 3 | In **tab 1**: click **"Cancel"** → **"Submit"** once; wait up to 30 s and record the UTC time | Tab 1 shows the success flash, the cancellation info and no "Cancel" (as in AP2543_006). Record the cancellation date and time shown |
| 4 | In **tab 2**, **without reloading**: click **"Cancel"**; if the modal opens, click **"Submit"** once; wait up to 30 s | Tab 2 answers with no HTTP 5xx, no French technical-error page and no blank page. Record what it shows — a message, a redirect, or a second success flash — word for word. Save the request lines to `AP2543_008-step4-network.txt` |
| 5 | [Verification] Reload both tabs and read the contract page | Both tabs show the contract as voided as AC 4 states it: cancellation info shown, the red badge shown and no "Cancel" offered. If a status is shown it is `CANCELED_VOID` (record it); if the page shows no status (layout per image A2, Q-002), record "status not shown" — **not a FAIL**. A shown status starting `OPEN_` after the void is a FAIL. Record the cancellation date, time and user now shown, and whether they are still those of step 3 or were overwritten by step 4 (recorded for the product owner — no AC states which). An error page in step 4 or 5 is a FAIL. Screenshot both tabs |

---

### AP2543_009 — Leaving the void modal with the Escape key or a click beside it keeps the contract open

| Field | Value |
|---|---|
| **TC ID** | AP2543_009 |
| **Title** | Leaving the void modal with the Escape key or a click beside it keeps the contract open |
| **Requirement** | AP2543 — REQ-004 (AC 3: a confirmation modal; AC 4: only "Submit" voids); Q-005 (Accepted — how the modal closes is recorded and accepted) |
| **Route** | `/quote/{id}/auto-shield-contract/{N}` → "Cancel" → modal |
| **Type** | Negative |
| **Priority** | Medium |
| **Status** | PASS |
| **Blocked by** | — |
| **Executed on** | 2026-11-23, Dev |
| **Result** | PASS — contract 2826 on quote 6948 (execution-log_AP-2543_2026-11-23.md) |

**Why this matters:** A dealer often leaves a dialog by pressing Escape or clicking outside it. If either of those
counted as a confirmation, a contract could be voided without "Submit". Whether the modal closes on Escape or on a click
beside it is not stated, so that is recorded and accepted (Q-005); the only fault is a contract that changed. **"Submit"
is never pressed here** (Q-001).

**Test Data:**

| Variable | Value |
|---|---|
| Client | First name `Void`, Last name `Roadside2543-009`, Email `client.stage.2543009.{HHMMSS}@yopmail.com`, Address `300 Rue Test`, City `Montréal`, Province "Québec", Postal code `H2X 1Y4`, Home phone `514-555-0543`, Work phone `514-555-0544`, "I agree" ticked |
| Quote vehicle step | Delivered at = today (UTC date), Price `20000` |
| Roadside product | Make "Ford", Model "Focus", Year `2008`; tier "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$"; Policy Sale price `250` |
| Contract form | Stock number `STK2543-009`; In service date `2008-06-01`; Home phone `514-555-0543` |
| Fallback close | If Escape or the outside click does not close the modal, close it with its own close control (the "×" icon, or a "Close" / "No" / "Cancel" button inside the modal) — **never "Submit"** |

**Steps:**

| # | Action | Expected Result |
|---|---|---|
| 1 | [Pre-Condition] Log in to the Dealer portal on Dev (account from `env`). `/vehicle/915/details?_locale=en` → **Create quote**, client from the Test Data → **Save**; `/quote/{id}/vehicle?_locale=en`, Delivered at = today, Price `20000` → **Save** | `/quote/{id}/details` loads with no error page; the vehicle step saves with no "This value should not be blank." message. Record the quote id and email |
| 2 | [Pre-Condition] On `/quote/{id}/details?_locale=en`: Roadside Protection red **+** (or open `/quote/{id}/road-side-protection?_locale=en`) → Ford / Focus / `2008` → **Continue** → tier, Policy Sale price `250` → **Save**; row **⋯** → **Generate Contract** (or open `/quote/{id}/road-side-protection-create-contract?_locale=en`), Stock number, In service date, Home phone from the Test Data → **Generate Contract** once, wait up to 30 s (one corrected resubmit allowed). Open `/quote/{id}/auto-shield-contract/{N}?_locale=en` | The Roadside row shows "Contract #N" (record N in the execution log's list of generated contract ids; not 2697, 2698, 2782, 2793 or 2794). The contract page shows a "Cancel" button and no cancellation info or badge. Record the status shown, or "status not shown" (Q-002 — not a FAIL). No "Contract #N" → case **BLOCKED** "no roadside contract could be generated on Dev". A status starting `OPEN_` (or no status shown) with no "Cancel" → **FAIL** (AC 2, same check as AP2543_002 step 5). Any other status shown → case **BLOCKED** "generated contract is not open", with the status recorded |
| 3 | Click **"Cancel"**; when the modal is open, press the **Escape** key. If the modal is still open after 2 s, close it with the fallback close control (never "Submit") | Record whether Escape closed the modal (Q-005 — recorded and accepted). No flash saying the contract was voided or cancelled appears, and no error page |
| 4 | Click **"Cancel"** again; when the modal is open, click on the darkened area **outside** the modal (not on any button). If the modal is still open after 2 s, close it with the fallback close control (never "Submit") | Record whether the outside click closed the modal (Q-005 — recorded and accepted). No flash saying the contract was voided or cancelled appears, and no error page |
| 5 | [Verification] Reload the contract page (F5) and read it; then open `/quote/{id}/details?_locale=en` and read the Roadside Protection row | **"Cancel" is still offered**, and no cancellation info and no red badge appear. Record the status shown, or "status not shown" — if the page shows no status (layout per image A2, Q-002), that is **not a FAIL**. A status that is shown must be the **same** as in step 2. The quote page's Roadside row still shows "Contract #N" with no cancelled marker. No "Cancel", any cancellation info, a red badge, or a shown status that differs from step 2 is a FAIL (the contract changed without "Submit"). Screenshot both pages |

---

## Coverage Matrix

| Requirement / AC | Functional | Negative | Edge-case | Regression |
|---|:---:|:---:|:---:|:---:|
| REQ-005 — "Submit" voids in AutoShield, saves who and when, success flash, cancellation info (AC 4) | AP2543_006 (BLOCKED, Q-001) | — | AP2543_008 (BLOCKED, Q-001) | — |
| REQ-005 — red badge shows the contract is voided (AC 4, judged by AC wording — R1 F-3) | AP2543_006 (BLOCKED, Q-001) | — | AP2543_008 (BLOCKED, Q-001) | — |
| REQ-003 item 2 — "Cancel" unavailable after a void (AC 4 — R1 F-2) | AP2543_006 (BLOCKED, Q-001) | — | AP2543_008 (BLOCKED, Q-001) | — |
| REQ-006 — quote page shows the Roadside contract as cancelled, like the extended warranty (AC 5) | AP2543_007 (BLOCKED, Q-001) | — | — | AP2543_007 (BLOCKED, Q-001) |
| REQ-004 — only "Submit" voids; Escape and an outside click do not (AC 3, AC 4) | — | AP2543_009 | — | — |
| REQ-001 to REQ-004 (link, page, "Cancel" rule, modal) | see file 1 | | | |

---

## Execution Log

> _(Filled in by **stlc-manual-executor** after execution — do not edit manually)_

| TC ID | Result | Screenshot |
|---|:---:|---|
| AP2543_006 | BLOCKED | — |
| AP2543_007 | BLOCKED | — |
| AP2543_008 | BLOCKED | — |
| AP2543_009 | PASS | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/AP2543_009-step5-ContractStillOpenAfterEscOutside_Nov23_pass.png` |

---

## Revisions

| Date | TC ID | Change | Reason |
|---|---|---|---|
| 2026-11-19 | Execution Context; AP2543_006 step 5 (and step 2 recording); AP2543_008 step 5 (and step 2 recording); AP2543_009 steps 2 and 5 | Status display: a page that shows no status is recorded "status not shown" (Q-002), not a FAIL. After a void, judged by AC 4 (cancellation info, red badge, no "Cancel"); a shown status must be `CANCELED_VOID`, and a shown `OPEN_…` after a void stays a FAIL. 009 judged by AC 2 for an open contract ("Cancel" offered, no cancellation info or badge); a shown status that differs from step 2 stays a FAIL | R2 round 1 F-2 (Blocker): AC 2 and AC 4 state a status request, not a status display; image A2 shows no status field |
| 2026-11-19 | Execution Context; AP2543_006 step 2, AP2543_008 steps 1–2, AP2543_009 step 2 | Address fallbacks added: `/quote/{id}/road-side-protection?_locale=en` for the red **+**, `/quote/{id}/road-side-protection-create-contract?_locale=en` for ⋯ → Generate Contract. AP2543_007 is unchanged (out of the rework scope); it uses the fallbacks through the Execution Context | R2 round 1 F-3 (Minor) |
| 2026-11-19 | AP2543_009 step 2 | [Pre-Condition] tied to the status, as AP2543_005 step 2: `OPEN_` (or no status shown) with no "Cancel" → FAIL (AC 2); any other status → BLOCKED "generated contract is not open" | R2 round 1 F-4 applied for consistency with AP2543_005 |
| 2026-11-19 | Execution Context | Generation safety ruling added (5 contracts in total: 001, 002, 003, 005, 009; stop and report every generated id if Dev is found to call AutoShield production or Q-001 is answered "production"; the execution log lists every generated contract id). AP2543_006, 007, 008 stay BLOCKED by Q-001 and their set-up rows stay unrun | R2 round 1 reviewer decision |
