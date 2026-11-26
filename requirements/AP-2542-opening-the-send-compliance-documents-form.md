# AP-2542 — [BUG-001][AP2502_001-005] — Opening the "Send compliance documents" form returns HTTP 500 on Dev for every creditor-form setup and both entry points

**Spec ID:** AP-2542
**Source:** Jira [AP-2542](https://garantieavantageplus.atlassian.net/browse/AP-2542) — Project *Avantage Plus (AP)*, type Bug, priority Highest, status **QC**
**Reporter:** Vinh Le - QC · **Assignee:** Vinh Le - QC
**Created:** 2026-11-03 · **Last updated:** 2026-11-18
**Captured on:** 2026-11-19 by stlc-ticket-pipeline from the description, acceptance criteria, 3 comments and 11 attachments.
**Parent:** None
**Sprint / fix version:** None / None — run folder `no-sprint`
**Labels:** qa-agent, stlc-automated
**Linked issues (relates to):** AP-2502 (Story, Medium, QC — separate compliance document PDF for GC960 and 6201; the story whose test run found this bug), AP-2452 (Bug, High, Backlog — [AP-2436][AP2436_008] A client name of 256 characters or more makes the compliance send return HTTP 500)
**Fix history (tracker changelog):** Ken Nguyen moved it Backlog → Selected for Development and assigned it to Minh Lưu on 2026-11-03; Minh Lưu moved it In Progress → PR opened on 2026-11-04 and assigned it to Ken Nguyen; Ken Nguyen moved it PR opened → Deploy to staging on 2026-11-05, then Deploy to staging → QC and assigned it to Vinh Le - QC on 2026-11-18 (21:05 −05:00). The ticket carries no developer comment describing a fix, and the last comments (2026-11-05, 2026-11-06) say the problem was still seen and could not be reproduced locally.

> Faithful transcription of AP-2542 for the STLC pipeline. Do not edit the transcribed
> sections; add scope clarifications as dated blockquotes below them. This is a **Bug**:
> the pipeline runs the bug re-test flow (`stlc-ticket-pipeline/routing.md` §4) — the steps
> to reproduce and the expected result below are the requirement.

---

## User story

Not stated in the ticket.

## Original requirement text

> "Send compliance documents" never opens on Dev: the form request returns HTTP 500, for every dealer setup — including the existing GC6201 send.
>
> **Environment:** Dev · Dealer portal · Always (11 of 11) · Found by AP2502_001–005 (AP-2502)
>
> **Steps**
> 1. Sign in to https://v2dev.garantieavantageplus.ca/login as a dealer that sells Chubb creditor insurance (QA used dealer 1380 with its usual GC6201 forms).
> 2. Open https://v2dev.garantieavantageplus.ca/quick-insurance-quote and click **Send compliance documents**.
> 3. Or open https://v2dev.garantieavantageplus.ca/quote/6567/details and click **Send compliance documents**.
>
> **Expected:** The form opens with Client name and Client email, and the documents can be sent.
> **Actual:** The modal stays on "Loading..."; `GET /compliance-documents/send?redirectUrl=...` returns HTTP 500 ("Erreur — Désolé, l'application éprouve des difficultés techniques…").
>
> **Note:** Same result with only GC960S:S30, GC6201 + GC960, or no creditor form assigned. Not a duplicate of AP-2452 (500 on Send with a 256-character name). AP-2502's GC960 document content is untested until this is fixed.
>
> Send form loaded directly, unchanged GC6201 setup — HTTP 500
> [image: AP2502_002-step2-SendFormHttp500_fail.png]
>
> Quote Details of quote 6567 — modal stuck on "Loading..."
> [image: AP2502_004-step3-QuoteSendModalStuckLoading_fail.png]

## Acceptance criteria (verbatim)

None in the ticket (the Acceptance Criteria field is empty). For a bug the **Expected** line above is the pass condition: "The form opens with Client name and Client email, and the documents can be sent."

## Attachments

| File | Read? |
|---|---|
| AP2502_001-step2-SendFormHttp500_fail.txt | No — listed only (QA evidence, 2026-11-03) |
| AP2502_001-step2-SendModalStuckLoading_fail.png | No — listed only (QA evidence, 2026-11-03) |
| AP2502_002-step2-SendFormHttp500_fail.png | No — listed only (QA evidence, 2026-11-03; embedded in the description) |
| AP2502_002-step2-SendFormHttp500_fail.txt | No — listed only (QA evidence, 2026-11-03) |
| AP2502_003-step2-SendFormHttp500_fail.txt | No — listed only (QA evidence, 2026-11-03) |
| AP2502_003-step2-SendModalStuckLoading_fail.png | No — listed only (QA evidence, 2026-11-03) |
| AP2502_004-step3-QuoteSendFormHttp500_fail.txt | No — listed only (QA evidence, 2026-11-03) |
| AP2502_004-step3-QuoteSendModalStuckLoading_fail.png | No — listed only (QA evidence, 2026-11-03; embedded in the description) |
| AP2502_005-step2-SendFormHttp500_fail.txt | No — listed only (QA evidence, 2026-11-03) |
| AP2502_005-step2-SendModalStuckLoading_fail.png | No — listed only (QA evidence, 2026-11-03) |
| Screenshot 2026-11-05 at 4.26.52 PM.png | No — listed only (Ken Nguyen, 2026-11-05, attached to his "still not working" comment) |

## Comments

| Date | Author | Summary (one line) |
|---|---|---|
| 2026-11-04 | Ken Nguyen | Asks Minh Lưu to work on the bug. |
| 2026-11-05 | Ken Nguyen | Tells Minh Lưu "looks like it's still not working", with a screenshot (16 minutes after moving the bug to Deploy to staging). |
| 2026-11-06 | Minh Lưu | Cannot reproduce the 500 locally; asks Ken Nguyen for the last CRITICAL lines of `src/app/var/log/prod.log` on Dev right after opening the form, and to check that `QPDF_PATH` is set in Dev's `.env` (`which qpdf` should return a path). |

> **Scope note — 2026-11-19 (QA, from the tracker and earlier runs, not from the ticket text):**
> No comment after 2026-11-06 reports a fix or an answer to Minh Lưu's questions; the only
> later change is the move to QC on 2026-11-18. The last QA probe of
> `GET /compliance-documents/send?redirectUrl=/quick-insurance-quote` on Dev, on
> 2026-11-15T11:27Z, still returned HTTP 500 (`qa-artifacts/.pipeline/AP-2502.md`). Quote
> 6567 (step 3) was created on Dev by the AP-2502 run of 2026-11-03; its existence on Dev
> must be re-checked at execution. The re-test environment is Dev (`execution_env`).
