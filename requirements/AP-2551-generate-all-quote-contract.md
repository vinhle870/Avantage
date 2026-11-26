# AP-2551 — Generate all quote contract

**Spec ID:** AP-2551
**Source:** Jira Story [AP-2551](https://garantieavantageplus.atlassian.net/browse/AP-2551) — Project *AP*, type Story, priority Medium, status **QC**
**Reporter:** Nicolas-Eric Tain · **Assignee:** Vinh Le - QC
**Created:** 2026-11-06 (13:08 -0500) · **Last updated:** 2026-11-18 (21:06 -0500 — moved Deploy to staging → QC and assigned to Vinh Le - QC by Ken Nguyen)
**Captured on:** 2026-11-19 by stlc-ticket-pipeline from the description, acceptance criteria (field `customfield_10150`, read with `--raw`), 0 comments and 3 attachments.
**Parent:** None · **Links:** None · **Sprint / fix version:** None

> Faithful transcription of AP-2551 for the STLC pipeline. Do not edit the transcribed
> sections; add scope clarifications as dated blockquotes below them.

---

## User story

Not stated in the ticket.

## Original requirement text

> A dealer can generate all the quotes contract in one submit.

## Acceptance criteria (verbatim)

Transcribed word for word from `customfield_10150`, including the ticket's own spelling
("avaible", "delear") and the missing verb in the second line. The three images are
embedded in the field at the places shown.

> **GIVEN** a quote has at least 1 unfinalized quote
> **WHEN** the dealer the quote’s detail page
> **THEN** the “Generate Contract” button is avaible
>
> [image: image-20261109-170654.png]
>
> **WHEN** the dealer clicks on the button
> **THEN** the dealer will be redirected to the checkout page
>
> [image: image-20261109-171403.png]
>
> **GIVEN** the dealer reviews the contract and does not fill the required fields
> **WHEN** the delear submits the contract
> **THEN** the error messages will be shown.
>
> [image: image-20261109-171816.png]
>
> **WHEN** the dealer fills all the required fields
> **THEN** all the contract will be generated and the dealer will be redirected to the quote’s details page. The “Checkout” button will not be visible

## Attachments

| File | Read? |
|---|---|
| image-20261109-170654.png | Yes — embedded after the first THEN. The quote details page of quote "#217740 - Nick Tain 5YJ3E1EA0LF734293" (Test Dealer 2, English). Header buttons: Back, **Generate Contract** (red), Send compliance documents, Archive; a red arrow points to Generate Contract. Below: the Vehicle card (TESLA Model 3 2020, VIN, Mileage 50000km, Designation PARTICULAR), the Financing card, and "Summary of products" (TESLA Model 3 2020 CA$40,000.00; Extended warranty CA$2,975.00; Esthetic protection CA$200.00; Roadside Protection CA$1,200.00, cut off). Copy: `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP-2551_attachment_image-20261109-170654.png` |
| image-20261109-171403.png | Yes — embedded after the second THEN. A French page titled **"Finaliser la cotation #217740"** with "Retour" top right. Left column: cards **Véhicule** (Éditer), **Client** (Edit; name, address, email, phone) and **Financement** (Éditer, DYR Rates; 36 months, AC Auto Capital). Right column: one card per product — **Garantie prolongée** (Program Term, Programme, Terme, Date de début input, Date de fin, Compagnie de financement select, Sale Price, Coûtant, Commission) and **Protection esthétique** (Program Term, Date de début, Date de fin, Compagnie de financement select, Produits de protection sélectionnés, Total). No submit button is visible in the crop. Copy: `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP-2551_attachment_image-20261109-171403.png` |
| image-20261109-171816.png | Yes — embedded after the third THEN. A French **"Protection routière"** card with a red badge **"10"** top right and a red box listing ten errors ("NIV: Cette valeur ne doit pas être vide.", No de stock, In service date, Prénom, Nom, Addresse, Ville, Code postal, Courriel, Téléphone à la maison). Fields: Road Side Protection Option (text), Date de livraison, Purchase date, Policy Sale price, Purchase type (FINANCE), Montant financé, Taux d'intérêt, Compagnie de financement ("Choisir"), **No de stock** and **In service date** each with "ERREUR Cette valeur ne doit pas être vide." in red, and the note "The date must be the same year as the vehicle's year." Copy: `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2551/AP-2551_attachment_image-20261109-171816.png` |

## Comments

| Date | Author | Summary (one line) |
|---|---|---|
| — | — | No comments on the ticket. |

## Ticket history (from the changelog, for context)

| Date (-0500) | Author | Change |
|---|---|---|
| 2026-11-06 13:08 | Nicolas-Eric Tain | Created; Backlog → Selected for Development |
| 2026-11-08 23:22 | Nicolas-Eric Tain | Selected for Development → In Progress; assigned to Nicolas-Eric Tain |
| 2026-11-09 11:57 | Nicolas-Eric Tain | Description set to the text above |
| 2026-11-09 12:20 | Nicolas-Eric Tain | Acceptance criteria and the three images added |
| 2026-11-09 13:53 | Ken Nguyen | In Progress → Deploy to staging |
| 2026-11-18 21:05 | Ken Nguyen | Deploy to staging → QC |
| 2026-11-18 21:06 | Ken Nguyen | Assigned to Vinh Le - QC |

Development panel: one Bitbucket pull request MERGED (2026-11-09 13:53 -0500), deployed to the `develop` environment (2026-11-09 18:56 UTC).
