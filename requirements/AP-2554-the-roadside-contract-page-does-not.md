# AP-2554 — [BUG-003][AP2505_005] — The roadside contract page does not pre-fill the quote's financing, lets the dealer change it, and saves the contract as "Cash" with no lender

**Spec ID:** AP-2554
**Source:** Jira [AP-2554](https://garantieavantageplus.atlassian.net/browse/AP-2554) — Project *AP*, type Bug, priority High, status **In Progress**
**Reporter:** Vinh Le - QC · **Assignee:** Vinh Le - QC
**Created:** 2026-11-07 · **Last updated:** 2026-11-17 (21:22 −05:00)
**Captured on:** 2026-11-19 by stlc-ticket-pipeline from the description, acceptance criteria, 2 comments and 4 attachments.
**Parent:** None. Linked (Relates): AP-2505 — Generate contract for a quote's Roadside protection product (Story, QC).
**Labels:** qa-agent, stlc-automated

> Faithful transcription of AP-2554 for the STLC pipeline. Do not edit the transcribed
> sections; add scope clarifications as dated blockquotes below them.

---

## User story

Not stated in the ticket. This is a bug ticket (bug re-test flow, routing.md §4): its steps to reproduce are the requirement.

## Original requirement text

> On the roadside contract page of a financed quote, the financing is not pre-filled (Purchase type CASH, Financing company "Choose"), every financing value can be changed, and the contract is saved as CASH with no lender.
>
> **Environment:** Dev (v2dev), dealer portal · Always (quotes 6593, 6597, 6598, 6599) · Found by AP2505_005, contract checked in AP2505_008 ([AP-2505](https://garantieavantageplus.atlassian.net/browse/AP-2505))
>
> **Steps**
>
> 1. Sign in at https://v2dev.garantieavantageplus.ca/login with a dealer account.
> 2. Open /vehicle/new/edit/PASSENGER?_locale=en and save a vehicle: VIN 2T1BURHE0NC505007 (any unused VIN), Brand Toyota, Model Corolla, Year 2022, Vehicle Price 20000, Kilometers 15000, Condition used, Fuel type GASOLINE, Transmission Automatic, Cylinders 4, Engine size 1.8 Litre, Designation Particular. Click **Create quote**; fill First name Roadside, Last name Owner2505-007, an unused email, Address 300 Rue Test, City Montréal, Province Québec, Postal code H2X 1Y4, Home phone 5145550501, Work phone 5145550502, tick "I agree to the policy", **Save**. On /quote/❬quote id❭/vehicle set Delivered at = today, Price 20000, **Save**.
> 3. Open /quote/❬quote id❭/financing: Date of birth 1985-06-15, Province Québec, Type Financing, Net amount financed 25000, Residual 0, Payment frequency Monthly, Term months 60, Interest rate 6.99, Financing company AutoCapital Canada, **Save**. On the quote page, Roadside Protection row: choose "Protection Hasards PNEU + ROUE | Standard | 12 months | 200$", Policy Sale price 250, **Save**.
> 4. Roadside Protection row ⋯ → **Generate Contract**. Read Purchase type and Financing company and open the Financing company list. Type "X" into Financed amount and Interest rate, and pick another Purchase type and Financing company.
> 5. Reload the page, keep every pre-filled value, fill Stock number STK2505007, In service date 2022-06-01, Home phone 514-555-0501 and click **Generate Contract** once.
> 6. On the quote page click "Contract #❬id❭" on the Roadside Protection row; read purchaseType and lender, and open the "en" PDF.
>
> **Expected:** [AP-2505](https://garantieavantageplus.atlassian.net/browse/AP-2505) AC 3: the quote's financing is pre-filled (AutoCapital Canada, a financed purchase type, 25000, 6.99) and read-only, and the contract carries it.
>
> **Actual:** Purchase type shows CASH and Financing company "Choose" (the list has no "AutoCapital Canada"); all four financing values accept a change. Contract 2782 (quote 6597) was saved with purchaseType CASH and an empty lender; its PDFs tick "Cash" / "Comptant" with an empty lienholder.
>
> **Note:** The page's Financing company list (Fédération des caisses Desjardins, BMO, Banque Scotia …) is not the quote financing page's lender list, so the quote's lender cannot be selected at all.
>
> The page as opened for quote 6593 (CASH, "Choose"), then contract 2782's details (purchaseType CASH, lender empty).
>
> [attachment] [attachment]

## Acceptance criteria (verbatim)

None in the ticket (the Acceptance Criteria field is empty; type Bug). The **Expected** line of the description is the original re-test oracle — but see the scope clarification below: it may have been changed by the later comments.

## Attachments

| File | Read? |
|---|---|
| AP2505_005-step3-Nov07PrefillCompanyEmptyCash_fail.png | No — listed only (QA evidence from the AP-2505 run of 2026-11-07, also on disk under `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2505/`) |
| AP2505_005-step5-Nov07FinancingEditable_fail.png | No — listed only (same) |
| AP2505_008-step3-Nov07r3ContractDetails2782_pass.png | No — listed only (same) |
| AP2505_008-step5-Nov07r3PdfEn_pass.png | No — listed only (same) |

## Comments

| Date | Author | Summary (one line) |
|---|---|---|
| 2026-11-16 | Minh Lưu (developer) | Asks Ken Nguyen for three decisions, with defaults in brackets: (1) Lender — the AutoShield lender list is not the app's financing company list (duplicates such as BMO twice, empty names), so name matching is unreliable; AutoCapital Canada has no AutoShield lender id on Dev; when a company has none, (A) create the lender in AutoShield and save its id, or (B) show a message asking an admin to set it? [A]; (2) remove Purchase type, Financed amount, Interest rate and Financing company from Program Summary and send the quote's values to AutoShield? [Yes]; (3) format a pre-filled phone such as 5145550501 as ###-###-#### when sending to AutoShield, inside AP-2554? [Yes] |
| 2026-11-17 | Ken Nguyen (in `not_developers`) | Word for word: "@Minh Lưu  @Vinh Le - QC for the roadside contract, we cannot map the lender with financing company. for now, it is acceptable to let the dealer enter the information twice and different." |

> **Scope clarification — 2026-11-19 (QA batch 2026-11-19, intake; bug re-test flow, design only).**
>
> *Status and workflow:* the ticket is **In Progress** (not canonical `ready_for_qa`), assigned to Vinh Le - QC by Ken Nguyen on 2026-11-17 (orchestrator hand-off). Under routing.md §1.2 and batch plan rule P14 this run is **design only** — the build on Dev may not contain any fix, and no comment says a fix was deployed. No browser was used at intake.
>
> *The Expected line may have changed.* The description's Expected line (AP-2505 AC 3: financing pre-filled **and read-only**, with the quote's lender AutoCapital Canada, and the contract carrying it) is from 2026-11-07. Two later texts bear on it:
>
> - Ken Nguyen, 2026-11-17 (comment 19591, quoted above): "for the roadside contract, we cannot map the lender with financing company. for now, it is acceptable to let the dealer enter the information twice and different." Ken Nguyen is in the registry's `not_developers` list, so under the analyst's Step 3b and Gate C rule C1 this comment is **context only — not an answer and not C1 evidence**. It records that the lender part of the Expected line (the page shows the quote's lender) may not be what the fix delivers.
> - AP-2546 (Story, QC — "Standardize the financing section when generating…"), captured in `requirements/AP-2546-standardize-the-financing-section-when-generating.md` line 42: "The roadside protection, use the current financing form and prefill the fields. All fields are required and read-only except the “Financing company”. Only save the financing company in road_side_protection_program". This newer story text makes the Financing company an exception to "read-only", which differs from the bug's Expected line ("pre-filled … and read-only" for all values including AutoCapital Canada).
>
> Minh Lưu's questions 1–3 have no answer from a developer or the ticket author yet; Ken's comment answers none of them in a way the pipeline may treat as a ruling.
>
> *For test design (s3) and the R2 review — not resolved here:* the re-test design must not assume the original Expected line unchanged. Before the cases are executed, check the Expected line against any later ticket text (a description edit, a developer comment stating the fixed behaviour, or the AP-2546 rule above). Where no ticket sentence settles a point — lender pre-fill, Financing company editability, the lender list's contents, phone formatting — the step should be record-only or carry a question, not a PASS/FAIL oracle. Purchase type, Financed amount and Interest rate being pre-filled from the quote and read-only are stated by both the bug's Expected line and AP-2546, so they remain candidate oracles.
>
> *Related findings from today's batch (2026-11-19):* AP-2553's re-test observed on financed quotes 6874 and 6875 (Dev) that the roadside contract page's Program Summary shows "Purchase type CASH" and "Financing company: Choose" — recorded against AP-2554, not AP-2553. AP-2546's R2 review ruled that CASH is the page's unfilled default, not a pre-fill.
>
> *Test data:* the bug's quotes 6593, 6597, 6598, 6599 and contract 2782 belong to AP-2505's run — never reuse or modify them; AP-2553's vehicles 1375–1377 / quotes 6874–6876 belong to AP-2553. Build new data at execution.
