# AP-2546 — Standardize the Financing section when generating a contract

**Spec ID:** AP-2546
**Source:** Jira Story [AP-2546](https://garantieavantageplus.atlassian.net/browse/AP-2546) — Project *AP*, type Story, priority Medium, status **QC**
**Reporter:** Nicolas-Eric Tain · **Assignee:** Vinh Le - QC
**Created:** 2026-11-04 · **Last updated:** 2026-11-18 (21:05 -0500 — moved Deploy to staging → QC and assigned to Vinh Le - QC by Ken Nguyen, per the 2026-11-19 batch selection)
**Captured on:** 2026-11-19 by stlc-ticket-pipeline from the description, acceptance criteria (field `customfield_10150`, read with `--raw`), 0 comments and 2 attachments.
**Parent:** None · **Links:** None · **Sprint / fix version:** None

> Faithful transcription of AP-2546 for the STLC pipeline. Do not edit the transcribed
> sections; add scope clarifications as dated blockquotes below them.

---

## User story

Not stated in the ticket.

## Original requirement text

> Update the “Financing information” section when the dealer view when generating contract in order the standardize the “check out” process. The change affects all quote products:
>
> - Extended Warranty
> - Esthetic Protection
> - GAP
> - Creditor Insurance
> - Roadside Protection

## Acceptance criteria (verbatim)

**GIVEN** a dealer is generating contract
**WHEN** a dealer see the “check out” page
**THEN** the “Financing information” show a resume of the financing contract and the detailed content is collapsed.

*[image A1 — `image-20261104-214701.png`]* *[image A2 — `image-20261104-214421.png`]*

**WHEN** the dealer click on “More”
**THEN** the content is revealed

### Exceptions for Roadside protection product

The roadside protection, use the current financing form and prefill the fields. All fields are required and read-only except the “Financing company”. Only save the financing company in road_side_protection_program

## Attachments

| File | Read? |
|---|---|
| `image-20261104-214701.png` (A1) | Yes — a single summary line "60 months · 30,000.00$ · AC Auto Capital · 121.27$ Weekly" with a red "More" link at the right. Copied to `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2546/` |
| `image-20261104-214421.png` (A2) | Yes — the "Financing information" card with a black box captioned "Content is collapsed" around the rows Financing company (AC Auto Capital), Creditor address (CP 980 Station A, Toronto, Ontario M5W 1G5), Net amount financed including RDPRM (30,000.00$), Payment frequency (FREQUENCY_WEEKLY), Due type (No), Financing type (TYPE_FINANCING), Loan term (60 months), Residual value (0.00$), Interest rate (2.0000%). Copied to the same folder |

## Comments

| Date | Author | Summary (one line) |
|---|---|---|
| — | — | No comments on the ticket (2026-11-19). |
