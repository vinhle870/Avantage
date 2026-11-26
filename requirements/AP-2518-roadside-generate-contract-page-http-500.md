# AP-2518 — [BUG-002][AP2494_005, AP2494_008] — Opening the roadside "Generate Contract" page of a quote returns an HTTP 500 error page

**Spec ID:** AP-2518
**Source:** Jira [AP-2518](https://garantieavantageplus.atlassian.net/browse/AP-2518) — Project *Avantage Plus (AP)*, type Bug, priority High, status **QC**
**Reporter:** Vinh Le - QC · **Assignee:** Vinh Le - QC
**Created:** 2026-11-01 · **Last updated:** 2026-11-18
**Captured on:** 2026-11-19 by stlc-ticket-pipeline from the description, acceptance criteria, 2 comments and 9 attachments.
**Parent:** None
**Sprint / fix version:** None / None — run folder `no-sprint`
**Labels:** qa-agent, stlc-automated
**Linked issues (relates to):** AP-2494 (Story, QC — Quotes list: replace "Produits" with "Contracts" and add quote search), AP-2505 (Story, QC — Generate contract for a quote's Roadside protection product), AP-2508 (Bug, High, Backlog — [BUG-001][AP2225_002-014] Road side protection page has no vehicle, …)
**Fix history (tracker changelog):** Minh Lưu moved it Backlog → In Progress → PR opened on 2026-11-16 and assigned it to Ken Nguyen; Ken Nguyen moved it PR opened → Deploy to staging on 2026-11-17, then Deploy to staging → QC and assigned it to Vinh Le - QC on 2026-11-18. The ticket carries no developer comment describing the fix.

> Faithful transcription of AP-2518 for the STLC pipeline. Do not edit the transcribed
> sections; add scope clarifications as dated blockquotes below them. This is a **Bug**:
> the pipeline runs the bug re-test flow (`stlc-ticket-pipeline/routing.md` §4) — the steps
> to reproduce and the expected result below are the requirement.

---

## User story

Not stated in the ticket.

## Original requirement text

> Once a roadside protection product is saved on a quote, opening its roadside contract page ( /quote/❬quote id❭/road-side-protection-create-contract ) returns HTTP 500, so no roadside contract can be generated.
>
> **Environment:** Dev (v2dev), dealer portal · Always (4 of 4 tries on quotes 6479 and 6480) · Found by AP2494_005, AP2494_008 ( AP-2494 )
>
> **Steps**
>
> 1. Open https://v2dev.garantieavantageplus.ca/login and sign in with a dealer account.
> 2. Open https://v2dev.garantieavantageplus.ca/vehicle/915/details (Ford Focus 2008, VIN 1FAHP35NX8W239204 ), click **Create quote** , fill the client form with an unused email, Province "Québec", tick "I agree" and click **Save** . "Client saved" appears. (Or use quote 6479 or 6480, which already have a saved roadside product.)
> 3. Open /quote/❬quote id❭/road-side-protection (it warns "There's already a contract created for the same VIN. Contract #2697, 2698"). Choose **Protection Hasards PNEU + ROUE | Standard | 12 months | 200$** , Policy Sale price 25000 , click **Save** . "The Roadside protection coverage has been saved successfully" appears.
> 4. Open https://v2dev.garantieavantageplus.ca/quote/❬quote id❭/road-side-protection-create-contract (e.g. /quote/6479/road-side-protection-create-contract ).
> 5. Back on /quote/❬quote id❭/details , open the **⋯** menu of the Roadside Protection row and click **Generate Contract** .
>
> **Expected:** The roadside contract page opens and the dealer can generate the contract; if none can be created for this VIN, a message says so instead of an error page.
>
> **Actual:** Step 4: HTTP 500 and the page "Erreur — Désolé, l'application éprouve des difficultés techniques". Step 5: the dialog stays on "Loading..." and the console logs a 500 from the same URL. Same with Policy Sale price 200 .
>
> **Note:** Only VIN 1FAHP35NX8W239204 (which already has roadside contracts #2697, 2698) was tried; a VIN with no roadside contract was not.
>
> Quote 6479: the HTTP 500 error page (step 4), then the Generate Contract dialog stuck on "Loading..." (step 5).

## Acceptance criteria (verbatim)

None in the ticket (the Acceptance Criteria field is empty). For a bug, the **Expected** line of the description is the pass condition: _"The roadside contract page opens and the dealer can generate the contract; if none can be created for this VIN, a message says so instead of an error page."_

## Attachments

| File | Read? |
|---|---|
| AP2494_005-step2-RoadsideGenerateContractHttp500_fail.png | No — listed only (QA evidence, 2026-11-01) |
| AP2494_005-step2-RoadsideModalStuckLoading_fail.png | No — listed only (QA evidence, 2026-11-01) |
| AP2494_008-step2-RoadsideGenerateContractHttp500_fail.png | No — listed only (QA evidence, 2026-11-01) |
| AP2505_001-step3-ModalStuckLoading_fail.png | No — listed only (QA evidence, 2026-11-03) |
| AP2505_001-step3-network_fail.txt | No — listed only (QA evidence, 2026-11-03) |
| AP2505_001-step3-Nov07-network_fail.txt | No — listed only (QA evidence, 2026-11-07) |
| AP2505_001-step4-DirectAddressHttp500_fail.png | No — listed only (QA evidence, 2026-11-03) |
| AP2505_002-step4-DirectAddressHttp500_fail.png | No — listed only (QA evidence, 2026-11-03) |
| AP2505_002-step4-ModalStuckLoading_fail.png | No — listed only (QA evidence, 2026-11-03) |

## Comments

| Date | Author | Summary (one line) |
|---|---|---|
| 2026-11-03 | Vinh Le - QC | Seen again while testing AP-2505 on Dev (dealer 1380): 500 on GET /quote/{id}/road-side-protection-create-contract also on six fresh VINs with no roadside contract (quotes 6568–6573, vehicles 1130–1135), with/without GAP and financing, so "existing contracts on the same VIN" is ruled out; the Roadside "Generate Contract" link was still `data-toggle="modal"` while the GAP link was a plain link. Test data left: vehicles 1130–1135, quotes 6568–6573. |
| 2026-11-07 | Vinh Le - QC | QA re-test on Dev during the AP-2505 run: not reproduced — the ⋯ → Generate Contract item is now a plain link to /quote/{id}/road-side-protection-create-contract; GET returned 200 on quotes 6593, 6595–6599 and on 6568 / 6570 (500 on 2026-11-03); a contract was generated from quote 6597 (AutoShield contract 2782). Candidate for closure by the triager; QA made no status change. |

> **Scope clarification — 2026-11-19 (stlc-ticket-pipeline, intake).** Context from the QA
> batch of 2026-11-19, not ticket text: the redesigned check-out Stories AP-2544, AP-2545,
> AP-2546, AP-2550, AP-2559, AP-2560, AP-2562 and AP-2567 are now on Dev and in QC. Where
> they redesign the roadside contract page, they supersede the older layout described in
> AP-2505 (batch decision). The re-test therefore judges only this bug's pass condition —
> the contract page opens (no HTTP 500, no stuck "Loading..." dialog) and a contract can be
> generated, or a message replaces the error page — not the page layout. Execution
> environment: Dev (`execution_env`). Quotes 6479 / 6480 and 6568–6573 were created by
> earlier runs (AP-2494, AP-2505); a re-test must check each still exists on Dev and has no
> contract before using it, and must not reuse a quote whose roadside contract was already
> generated (e.g. 6597 → contract 2782).
