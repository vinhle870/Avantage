# AP-2553 — [BUG-002][AP2505_001, AP2505_002, AP2505_003] — The roadside contract page shows "Product Summary" and "Owner identification" and has no "Financing information" section in the left column

**Spec ID:** AP-2553
**Source:** Jira [AP-2553](https://garantieavantageplus.atlassian.net/browse/AP-2553) — Project *AP*, type Bug, priority Medium, status **QC**
**Reporter:** Vinh Le - QC · **Assignee:** Vinh Le - QC
**Created:** 2026-11-07 · **Last updated:** 2026-11-18 (21:06 −05:00)
**Captured on:** 2026-11-19 by stlc-ticket-pipeline from the description, acceptance criteria, 0 comments and 3 attachments.
**Parent:** None. Linked (Relates): AP-2505 — Generate contract for a quote's Roadside protection product (Story, QC); AP-2555 — [BUG-001][AP2506_003] Esthetic protection contract page (Bug, Backlog).
**Labels:** qa-agent, stlc-automated

> Faithful transcription of AP-2553 for the STLC pipeline. Do not edit the transcribed
> sections; add scope clarifications as dated blockquotes below them.

---

## User story

Not stated in the ticket. This is a bug ticket (bug re-test flow, routing.md §4): its steps to reproduce are the requirement.

## Original requirement text

> The roadside contract page shows "Product Summary" instead of "Program Summary" and "Owner identification" instead of "Owner information", and has no "Financing information" section in the left column.
>
> **Environment:** Dev (v2dev), dealer portal · Always (3 of 3 quotes: 6593, 6595, 6596) · Found by AP2505_001, AP2505_002, AP2505_003 ([AP-2505](https://garantieavantageplus.atlassian.net/browse/AP-2505))
>
> **Steps**
>
> 1. Sign in at https://v2dev.garantieavantageplus.ca/login with a dealer account.
> 2. Open /vehicle/new/edit/PASSENGER?_locale=en and save a vehicle: VIN 2T1BURHE0NC505001 (any unused VIN), Brand Toyota, Model Corolla, Year 2022, Vehicle Price 20000, Kilometers 15000, Condition used, Fuel type GASOLINE, Transmission Automatic, Cylinders 4, Engine size 1.8 Litre, Designation Particular.
> 3. On the vehicle page click **Create quote**. Fill First name Roadside, Last name Owner2505-001, an unused email, Address 300 Rue Test, City Montréal, Province Québec, Postal code H2X 1Y4, Home phone 5145550501, Work phone 5145550502, tick "I agree to the policy", **Save**. On /quote/<quote id>/vehicle set Delivered at = today, Price 20000, **Save**.
> 4. Open /quote/<quote id>/financing: Date of birth 1985-06-15, Province Québec, Type Financing, Net amount financed 25000, Residual 0, Payment frequency Monthly, Term months 60, Interest rate 6.99, Financing company AutoCapital Canada, **Save**.
> 5. On the quote page, Roadside Protection row: choose "Protection Hasards PNEU + ROUE | Standard | 12 months | 200$", Policy Sale price 250, **Save**.
> 6. Open the Roadside Protection row's ⋯ menu → **Generate Contract** and look at the section headings and their columns.
>
> **Expected:** [AP-2505](https://garantieavantageplus.atlassian.net/browse/AP-2505) AC 2: left column "Owner information" and "Financing information"; right column "Vehicle identification" and "Program Summary" with the **Generate Contract** button.
> **Actual:** Left column "Vehicle identification" + "Owner identification"; right column "Product Summary" + **Generate Contract**. The financing values (Purchase type, Financed amount, Interest rate, Financing company) are rows of "Product Summary". The page opens fine (HTTP 200, same tab).
>
> **Note:** Which column "Vehicle identification" belongs in is open on [AP-2505](https://garantieavantageplus.atlassian.net/browse/AP-2505) (Q-001); this bug is about the missing and renamed sections.
>
> Quote 6593: left "Vehicle identification" + "Owner identification", right "Product Summary" holding the financing rows and the button.
>
> [embedded image — attachment]
>
> Request lines and headings found:
>
> [embedded file — attachment]

## Acceptance criteria (verbatim)

None in the ticket (the Acceptance Criteria field is empty; type Bug). The **Expected** line of the description is the re-test oracle.

## Attachments

| File | Read? |
|---|---|
| AP2505_001-step3-Nov07-network_fail.txt | No — listed only (QA evidence from the AP-2505 run of 2026-11-07, also on disk under `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2505/`) |
| AP2505_002-step5-Nov07PageOpensProductSummary_fail.png | No — listed only (same) |
| AP2505_003-step3-Nov07ColumnsNoFinancingSection_fail.png | No — listed only (same) |

## Comments

| Date | Author | Summary (one line) |
|---|---|---|
| — | — | No comments on the ticket (read 2026-11-19). |

> **Scope clarification — 2026-11-19 (QA batch 2026-11-19, intake for the re-test).**
>
> *Workflow (from the orchestrator's hand-off, not from a ticket comment):* Minh Lưu opened the PR on 2026-11-16; Ken Nguyen moved the ticket Deploy to staging → QC and assigned it to Vinh Le - QC on 2026-11-18. No comment describes the fix.
>
> *Batch decision:* the redesigned check-out Stories AP-2544, AP-2545, AP-2546, AP-2550, AP-2559, AP-2560, AP-2562 and AP-2567 are now on Dev and in QC; where they redesign the roadside contract page they supersede the older AP-2505 AC that this bug's **Expected** line quotes. The newer stories, read 2026-11-19, say (verbatim):
>
> - AP-2544 (QC): "THEN the “Vehicle information” card is shown above the “Owner information”" and, for Roadside protection, "The Purchase date and Delivery date inputs are move to the “Product Summary”."
> - AP-2550 (QC, description): "For each program, all specific field for the contract are shown in the “Product summary”".
> - AP-2546 (QC): "THEN the “Financing information” show a resume of the financing contract and the detailed content is collapsed." and, for Roadside protection, "The roadside protection, use the current financing form and prefill the fields. All fields are required and read-only except the “Financing company”."
> - AP-2559 (QC): "Given the dealer is checking-out a quote without a GAP/Creditor insurance / When the checkout page is shown / Then the “Financing information” card is not visible."
>
> What this means for each of the bug's three points (for test design and the R2 review; not resolved here):
>
> 1. **"Product Summary" vs "Program Summary"** — AP-2544 and AP-2550 name the section "Product Summary"/"Product summary". Under the batch decision the old "Program Summary" heading is superseded, so "Product Summary" is no longer a defect.
> 2. **"Owner identification" vs "Owner information"** — AP-2544 still names the card "Owner information"; this point is still expected.
> 3. **"Financing information" section** — AP-2546's roadside exception keeps a pre-filled financing form, but AP-2559 hides the "Financing information" card on a quote without GAP/Creditor insurance, and the bug's steps build a roadside-only quote (no GAP, no Creditor insurance). The two newer stories disagree for this quote, so whether the card must be visible is **not known** from the tickets.
> 4. **Column layout** — AP-2544 says the vehicle card is "above" the owner card (a stacked order), not the two-column split of AP-2505 AC 2; AP-2505 Q-001 (the vehicle section's column) is still open.
>
> Related: AP-2554 (High, In Progress) — Ken Nguyen, 2026-11-17: "for the roadside contract, we cannot map the lender with financing company. for now, it is acceptable to let the dealer enter the information twice and different." This concerns the financing values (AP-2554), not the section headings of this bug.

> **Scope clarification — 2026-11-19, from qa-reviewer (Gate C rule C1, R3 round 1, `qa-artifacts/7-reviews/AP-2553_review.md`):**
> point 1 of the clarification above is corrected for this re-test — the product section is judged against the bug's own
> Expected line: _"right column "Vehicle identification" and "Program Summary" with the Generate Contract button"_ (AP-2505
> AC 2). "Program Summary" is the expected heading here; the Product/Program naming conflict is AP-2550 Q-013 (Open),
> judged on AP-2544 / AP-2550, not on this bug.
