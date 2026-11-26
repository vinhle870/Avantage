# AP-2504 — Generate contract for a quote's GAP/Creditor Insurance product

**Spec ID:** AP-2504
**Source:** Jira [AP-2504](https://garantieavantageplus.atlassian.net/browse/AP-2504) — Project *Avantage Plus (AP)*, type Story, priority Medium, status **QC**
**Reporter:** Nicolas-Eric Tain · **Assignee:** Ken Nguyen
**Created:** 2026-10-29 · **Last updated:** 2026-11-02 (moved to QC by Ken Nguyen, from Deploy to staging)
**Captured on:** 2026-11-03 by stlc-ticket-pipeline from the description, acceptance criteria, 0 comments and 0 attachments.
**Parent:** None
**Sprint / fix version:** None / None — run folder `no-sprint`

> Faithful transcription of AP-2504 for the STLC pipeline. Do not edit the transcribed
> sections; add scope clarifications as dated blockquotes below them. Related tickets in
> the same batch: AP-2503 (Generate contract for a quote's extended warranty — same layout
> change for the warranty product), AP-2506 (same change for Esthetic protection), AP-2499
> (GAP/creditors add modal with the embedded financing form; its open bugs AP-2526,
> AP-2527 and AP-2528 sit on the setup path of this ticket).

---

## User story

Not stated in the ticket.

## Original requirement text

> The “Generate Contract” action for GAP product on the dealer quote should match Esthetic Protection: open a dedicated page (no modal) with a two-column card — vehicle and owner information on the left, Program Summary and the “Generate Contract” button on the right. Contract creation, invoice, financing, and PDF behaviour stay unchanged. The route `/quote/{quoteId}/insurance/create-contract/{type}` (`quote-insurance-create-contract`) stays the same.

## Acceptance criteria (verbatim)

Transcribed from the ticket's Acceptance Criteria field (customfield_10150), as it reads
on 2026-11-03 (edited by Nicolas-Eric Tain on 2026-10-29 and 2026-10-30, per the
orchestrator's plan note — this capture uses the current text).

> **Given** a quote with a GAP insurance quote and no contract,
> **when** the dealer chooses “Generate Contract” from the Extended Warranty row actions,
> **then** `/quote/{quoteId}/insurance/create-contract/gap` opens in the same tab with no modal.
>
> **Given** the page has loaded,
> **when** the dealer inspects it,
> **then** it shows the “Vehicle identification”, “Owner information”, “Co-owner information” (if has co-applicant), “Financing information” in a left column, and “Program Summary” with a “Generate Contract” button in a right column.
>
> **Given** the quote has a vehicle, a client, a co-applicant or a financing,
> **when** the page renders,
> **then** vehicle and owner, co-owner and financing values are pre-filled and financing is read-only
>
> **Given** valid form values,
> **when** the dealer submits,
> **then** contract is created following the current process.
>
> **Note**
>
> For Creditor Insurance, the process is similar to GAP except the dealer will be redirected to `/quote/{quoteId}/insurance/create-contract` when clicking on “Generate contract”.

## Attachments

| File | Read? |
|---|---|
| — | No attachments on the ticket |

## Comments

| Date | Author | Summary (one line) |
|---|---|---|
| — | — | No comments on the ticket |

## Development links

The development panel (customfield_10000) shows one **merged** pull request and a
successful deployment to the `develop` environment on 2026-10-30. No branch name or PR
link is given in the field.

> **Note from capture (2026-11-03):** recorded as written; no reading is chosen here.
> (1) The first acceptance criterion names "the Extended Warranty row actions" as the
> place of the GAP "Generate Contract" action, while the route it expects is the GAP one,
> `/quote/{quoteId}/insurance/create-contract/gap`. (2) The description says the action
> "should match Esthetic Protection" and that the route `/quote/{quoteId}/insurance/create-contract/{type}`
> "stays the same"; the Note extends the change to Creditor Insurance with the route
> `/quote/{quoteId}/insurance/create-contract` (no `{type}`). (3) The ticket gives no list
> of Program Summary lines for GAP or creditor insurance (AP-2506 lists five for Esthetic
> protection; this ticket lists none). (4) "financing is read-only" is stated in AC 3 only.

---

## Ticket changes since capture — 2026-11-15

**Ticket last updated:** 2026-11-08T04:48:25-05:00 · **Previous capture:** 2026-11-03 · **Re-read:** 2026-11-15T09:28Z

No Jira change to the description, the acceptance criteria, the attachments, the status
(QC) or the assignee (Ken Nguyen). The two comments added since capture are the QA's own
and hold no answer; no one outside QA has commented:

| Date | Author | Summary (one line) |
|---|---|---|
| 2026-11-02 | Vinh Le - QC (QA account) | QA result comment 19462: FAIL 9/11 on Dev; AP-2538 – AP-2541 filed; 13 open questions listed |
| 2026-11-08 | Vinh Le - QC (QA account) | QA questions comment 19533 with screenshots for Q-001 – Q-012; asks the reporter to answer. No answer has been posted |

> **2026-11-15 — knowledge lookup (no Jira change, nothing posted).** On the QA's instruction
> of 2026-11-15 ("double check all tickets' question and continue testing for the
> blocked/untest test cases"), every open question was re-checked with the analyst's
> Step 3c knowledge lookup: Jira Story and Task tickets were searched for a sentence that
> defines each answer. **Q-006, Q-009 and Q-011** are now `Answered` by quoted sentences
> from AP-2544, AP-2545, AP-2550 (the standardised contract "check out" page, which names
> GAP and Creditor Insurance) and AP-2431 (the GAP contract list's PDF download).
> **Q-002 – Q-005, Q-007, Q-008, Q-010, Q-012 and Q-013** found no defining Story/Task and
> are `Accepted`: the build's current actual result, recorded in the execution log of
> 2026-11-03, is the expected result. **Q-001 stays `Blocking` + `Open`:** it is not a gap in
> product knowledge but a contradiction in this ticket's own text — AC 1 starts from "a
> quote with a GAP insurance quote" and expects the GAP address, yet names "the Extended
> Warranty row actions", while the description names "the “Generate Contract” action for
> GAP product". The lookup found nothing that settles it, and the actual result is never
> used to choose between the two readings. AP2504_002 stays BLOCKED. The acceptance
> criteria text above still wins over any actual result, and the filed bugs (AP-2538,
> AP-2539, AP-2540, AP-2541 and the setup-path bugs) are unchanged. Details and every
> query tried: `qa-artifacts/1-requirements-analysis/AP-2504_requirements-analysis.md` →
> *Knowledge lookup — 2026-11-15*.

---

## Ticket changes since capture — 2026-11-19

**Ticket last updated:** 2026-11-18T21:06:41-05:00 · **Previous capture:** 2026-11-03 (re-read 2026-11-15) · **Re-read:** 2026-11-19T04:14Z (description and comments with `issue view --plain --comments`; the Acceptance Criteria field `customfield_10150` with `issue view --raw`; the change history through REST)

**One change only: the assignee.** The change history shows a single entry since the
2026-11-15 re-read: on 2026-11-18T21:06:41-05:00 Ken Nguyen changed the assignee from
Ken Nguyen to **Vinh Le - QC** (the QA account). The status is still **QC**.

The description and the acceptance criteria are **unchanged** — the `customfield_10150`
text read on 2026-11-19 is word for word the text transcribed above (four Given/When/Then
blocks and the Creditor Insurance note). No sprint and no fix version (`no-sprint`). The
12 attachments are the QA's own `AP-2504_Q-001_highlighted.png` – `AP-2504_Q-012_highlighted.png`
uploaded on 2026-11-08. The linked issues are the four QA bugs AP-2538, AP-2539, AP-2540,
AP-2541 (all Backlog). The ticket still has only the three QA comments (19460, 19462,
19533) — **no one has answered Q-001**, and there is no new comment.

| Date | Author | Summary (one line) |
|---|---|---|
| — | — | No new comment since 2026-11-08 |

> **2026-11-19 — later check-out Stories now delivered (batch decision D-3).** The Stories
> that redesign the contract "check out" page for every quote product, GAP and Creditor
> Insurance included, are now in **QC** (assigned to Vinh Le - QC, updated 2026-11-18):
> AP-2544 (vehicle card), AP-2545 (owner card), AP-2546 (financing card), AP-2550 (check-out
> UX), AP-2551 (quote-level "Generate Contract" → check-out), AP-2559 (vehicle card errors),
> AP-2560 (client card errors), AP-2562 (check-out process) and AP-2567 (check-out step
> wizard). Under the QA batch decision of 2026-11-19
> (D-3, continuing the orchestrator decision of 2026-11-15): *"Delivered later Stories
> supersede older AC on the points they redesign"*. Their sentences that touch AP-2504's
> criteria, quoted from each Story's Acceptance Criteria field or description:
>
> - **AP-2567** (entry point and flow): "**Given** the dealer has a product selected in a
>   quote **When** the dealer clicks on “Generate Contract” on the details page **Then** the
>   dealer will be redirected to the checkout summary page **(Step 4)**"; Steps 1 – 3
>   (Vehicle, Client, Products) each "saves the validated information and redirect to the
>   summary page **(Step 4)**"; on the summary page an invalid vehicle, client or product
>   value redirects to Step 1, 2 or 3; "**When** no error is found **Then** dealer sees the
>   summary page and can “Generate Contract”".
> - **AP-2551** "Generate all quote contract" (QC; description: "A dealer can generate all
>   the quotes contract in one submit."): "**GIVEN** a quote has at least 1 unfinalized
>   quote **WHEN** the dealer the quote’s detail page **THEN** the “Generate Contract”
>   button is avaible" and "**WHEN** the dealer clicks on the button **THEN** the dealer
>   will be redirected to the checkout page". *(Added 2026-11-19 on review R1 F-3; it is a
>   quote-level button, and neither it nor AP-2567 names the product rows' actions.)*
> - **AP-2562**: "**Given** the dealer validates all the fields **When** the dealer clicks on
>   “Generate contract” **Then** it will create the contracts and redirects to the quote
>   detail".
> - **AP-2544** (names GAP and Creditor Insurance): "the “Vehicle information” card is
>   shown above the “Owner information”"; "All inputs are read-only except for the VIN
>   input."; "the form is prefilled with the quote’s vehicle information."; "a dealer
>   provide the VIN (required) and In service date (optional) … it generates the contract
>   as usual and saves the vin and service date in `vehicle`."
> - **AP-2545** (names GAP and Creditor Insurance): "the “Owner information” card show the
>   same input from `/quote/{quoteId}/client`. The `Indian status certificate`, `Drivers
>   license`, and the 2 checkboxes are not shown."; "**WHEN** a dealer generates a contract
>   and is succesfull. **THEN** it update the quote’s client information".
> - **AP-2546** (names GAP and Creditor Insurance): "the “Financing information” show a
>   resume of the financing contract and the detailed content is collapsed." and "**WHEN**
>   the dealer click on “More” **THEN** the content is revealed".
> - **AP-2550** (description, no AC): "The VIN is always required and can be updated when
>   changed"; "Add an error count on each card when form is invalid."; "For each program,
>   all specific field for the contract are shown in the “Product summary”"; "The Owner and
>   Co-owner information can always be updated."
> - **AP-2559**: vehicle errors are "shown in the Vehicle card in the checkout page"; and
>   "**Given** the dealer is checking-out a quote without a GAP/Creditor insurance **When**
>   the checkout page is shown **Then** the “Financing information” card is not visible."
> - **AP-2560**: client errors are "shown in the client card" and "only shown in the
>   "Client" card".
>
> Recorded as written; which AP-2504 criteria they supersede is set out in the requirements
> analysis of 2026-11-19, not here. AP-2504's own text above is not edited.
