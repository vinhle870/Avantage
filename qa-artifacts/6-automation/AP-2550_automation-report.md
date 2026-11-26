# Automation Report — AP-2550
Date: 2026-11-24 · Source log: qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2550_2026-11-23.md
Spec: playwright-automation/src/tests/dealer/checkoutUx_AP2550.spec.ts · Tag: @AP-2550
Result: 13 of 13 PASSED cases automated — 13 passing, 0 fixme

## Summary
The checkout UX of the five products' Generate Contract pages (Extended warranty, Esthetic protection, GAP, creditor and roadside) now runs automatically on Dev. Seven tests run on every run and create nothing. AP2550_001 – _005 and _014 open the quotes that the manual run left without a contract (6989 – 6993, 7001). Each one empties the VIN, or the owner first name and the co-owner last name, and submits a form that the server refuses. The tests then check the error message, the hidden VIN opening by itself (REQ-004), each card's error count against the errors inside it (REQ-003), the contract fields in the right-hand summary card (REQ-005), and that the quote row still has no contract. AP2550_013 is read-only on the five contracts of the manual run (quotes 6994 – 6998) and aborts every contract POST. The six contract-creating cases (AP2550_006 – _010 and _012) build their own vehicle, client and quote, and run only when you opt in: `ALLOW_CONTRACT_CREATION=true`, and `ALLOW_AUTOSHIELD_CONTRACTS=true` for the roadside case. Each one creates a contract that cannot be deleted. AP2550_011 failed manually (new Medium bug draft: a collapsed Financing information card shows an error count with no error), so it is not automated.

Record-only points stay annotations and are never asserted. These are: every card heading and the summary heading (Q-008 / Q-013 and the AP-2504 heading question), where the warranty "Delivery date" sits (Q-015), and what an error-free card shows (Q-006). They also include the VIN shown on the quote page, because the ruling judges the VIN on the vehicle details page only. The last ones are the co-applicant name after a GAP or creditor contract (Q-009, which must be one of the two names typed), and where each contract address lands once its contract exists, including whether the warranty page stays live (Q-010).

## Cases
| TC ID | Title | Status | Reason |
|---|---|---|---|
| AP2550_001 | Extended warranty contract page: contract fields in the summary; an empty VIN is refused, shown and counted | automated — passing | Read-only on quote 6989 (refused submit); skips itself if the quote gets a contract |
| AP2550_002 | Esthetic protection contract page: contract fields in the summary; an empty VIN is refused, shown and counted | automated — passing | Read-only on quote 6990 |
| AP2550_003 | GAP insurance contract page: a summary section exists; an empty VIN is refused, shown and counted | automated — passing | Read-only on quote 6991 |
| AP2550_004 | Creditor insurance contract page: a summary section exists; an empty VIN is refused, shown and counted | automated — passing | Read-only on quote 6992 |
| AP2550_005 | Roadside contract page: purchase and delivery dates in the summary; an empty VIN is refused, shown and counted | automated — passing | Read-only on quote 6993; Stock number, phone and In service date are typed but not saved |
| AP2550_006 | Extended warranty contract with a corrected VIN and owner saves both on the vehicle and the client | automated — passing | Opt-in `ALLOW_CONTRACT_CREATION`; one warranty contract + invoice per run |
| AP2550_007 | Esthetic protection contract with a corrected VIN and owner saves both on the vehicle and the client | automated — passing | Opt-in `ALLOW_CONTRACT_CREATION`; one Esthetic contract + invoice per run |
| AP2550_008 | GAP contract with a corrected VIN, owner and co-owner saves the VIN and owner; co-owner editable | automated — passing | Opt-in `ALLOW_CONTRACT_CREATION`; one Chubb GAP contract (test service) per run |
| AP2550_009 | Creditor contract with a corrected VIN, owner and co-owner saves the VIN and owner; co-owner editable | automated — passing | Opt-in `ALLOW_CONTRACT_CREATION`; one Chubb creditor contract (test service) per run |
| AP2550_010 | Roadside contract with a corrected VIN and owner saves both on the vehicle and the client | automated — passing | Opt-in `ALLOW_AUTOSHIELD_CONTRACTS`; one AutoShield contract per run |
| AP2550_011 | Warranty contract page with errors in three cards shows each card's own error count and opens the hidden VIN | not selected | FAILED manually — the collapsed Financing information card shows "1" with no error (new Medium bug, draft) |
| AP2550_012 | Warranty contract page keeps a corrected VIN through a refused submit and saves it with the next submit | automated — passing | Opt-in `ALLOW_CONTRACT_CREATION`; one warranty contract + invoice per run |
| AP2550_013 | After each product's contract exists, its contract page address opens without an error (owner editing recorded) | automated — passing | Read-only on quotes 6994 – 6998; every contract POST is aborted; a quote that lost its contract is recorded as "not run" |
| AP2550_014 | GAP contract page with an owner and a co-owner field emptied counts one error on each of the two cards | automated — passing | Read-only on quote 7001 (refused submit) |

## Step map
| TC ID | Step | Mapped to | Kind |
|---|---|---|---|
| all | login | DealerFlow.loginToDealerPortal() (fixture `dealerUser`) | reused |
| 001 – 005, 014 | 1–2 (build V / Q / product) | Met by the manual run's quotes 6989 – 6993, 7001; guard ContractCheckoutFlow.isUsableWithoutContract() → test.skip | new |
| 001 – 005 | 3 | ContractCheckoutFlow.openFromRowMenu() (⋯ → Generate Contract, GET < 400, URL, VIN hidden recorded) + verifySummaryHolds() (REQ-005) + recordDeliveryDatePlacement() (001, Q-015) | new |
| 001 – 005 | 4 | ContractCheckoutFlow.submitWithEmptyVin() (open, empty VIN, financing company 58 / 39 if "Choose", close, submit) → submitRefused() + verifyFieldError('vehicleVIN') + verifyFieldValue() | new |
| 001 – 005 | 5 | verifyHiddenVinShown() (REQ-004) + verifyCardCounts(vehicle card 1) (REQ-003) + verifyRowHasNoContract() + verifyNoServerError() | new |
| 006 – 010, 012 | 1 | WarrantyVehicleFormFlow.createVehicle() (Toyota Corolla; 2022 / 15000 km for 010) | reused |
| 006 – 010, 012 | 2 | QuoteCancelProductFlow.createQuoteFromVehicle(…, today, '22000'); product: ContractCheckoutFlow.addFirstWarranty() (006, 012) · PermaplateFinancingFlow.selectPermaplate() (007) · ContractCheckoutFlow.addFinancing() + addCoApplicant() + QuoteCancelProductFlow.addGap() / addCreditorInsurance() (008, 009) · ContractCheckoutFlow.addRoadsideProduct() (010, via RoadSideProtectionFlow.openRoadSideModal / chooseMakeAndReadModels / chooseModel) | reused + new |
| 006 – 010 | 3 | openFromRowMenu() + verifyCoOwnerPrefilled() (008, 009) + typeEdits() (VIN, owner Last name, City, co-owner Last name) | new |
| 006 – 010 | 4 | submitAccepted() (lands on details, no ⋯, contract number recorded) | new |
| 006 – 010 | 5 | verifyVehicleVin() + verifyQuoteClient() (VIN on quote recorded) + verifyCoApplicantName() (008, 009, Q-009) + verifyClientForm() | new |
| 012 | 3 | typeEdits(VIN, empty Last name) + submitWithEmptyFields() + verifyFieldError() + verifyCardCounts(owner 1) + recordCardOf(vehicle) + verifyVinKept() | new |
| 012 | 4–5 | typeIntoField(Last name) + submitAccepted() + verifyVehicleVin() + verifyClientForm() | new |
| 013 | 1 | blockContractPosts() + isContractOnRow() for 6994 – 6998 | new |
| 013 | 2–4 | openContractAddressAfterContract() (status < 500, no error page; redirect chain, flash and owner typing recorded, Q-010) | new |
| 013 | 5 | verifyOneContract() + verifyNoServerError() | new |
| 014 | 3 | openFromRowMenu() + submitWithEmptyFields(ownerFirstName, coOwnerLastName) + verifyFieldError() ×2 + verifyFieldValue() | new |
| 014 | 4 | verifyCardCounts(owner 1, co-owner 1) + recordCardHeadings() + verifyRowHasNoContract() | new |

## New locators
All are in `ContractCheckoutPage`. They were checked on v2dev on 2026-11-24 by a temporary read-only exploration spec (deleted afterwards) and then by the runs. Each one resolves to exactly 1 element (cards and badges are scoped to one card).

| Name | Expression | Page | Count |
|---|---|---|---|
| form(product) | `form[name="warranty_finalize" \| "permaplate_contract" \| "insurance_chubb_contract" \| "quote_auto_shield_create_contract"]` | the five contract pages | 1 |
| field(product, name) | `#${form}_${name}` (vehicleVIN, ownerFirstName, ownerLastName, ownerCity, coOwnerFirstName, coOwnerLastName, dateStart, vehicleDeliveredAt, purchaseDate, stockNumber, ownerTelHome, inServiceDate) | contract pages | 1 |
| btnVehicleDetails | `button[data-target="#${form}_vehicle_details"]` | contract pages | 1 |
| pnlVehicleDetails | `#${form}_vehicle_details` | contract pages | 1 |
| selFinancingCompany | `#warranty_finalize_financingInformation_financingCompany` / `#permaplate_contract_financingInformation_financingCompany` | warranty / Esthetic | 1 |
| btnGenerateContract | `form[name=…] button[type="submit"]`; roadside `#quote_auto_shield_create_contract_generateContract` | contract pages | 1 |
| cardSummary | `form … div.card` that has an `h3` | contract pages | 1 |
| cardOf(field) | `xpath=ancestor::div[contains(concat(" ",normalize-space(@class)," ")," card ")][1]` | contract pages | 1 |
| cardCount(card) | `.badge.badge-danger:not(.form-error-icon)` in the card | refused page (quotes 6989, 7001) | 1 per card with errors |
| cardErrors(card) / fieldErrors(field) | `.form-error-message` in the card / in the field's `dd` or `.form-group` | refused page | 1 per error |
| lnkRowGenerateContract | `a.dropdown-item[href="/quote/{id}/{path}"]` | /quote/{id}/details | 1 |
| lnkAddFinancing | `main a.btn[href^="/quote/{id}/financing?"]` with text "Add a financing" | /quote/{id}/details (6989) | 1 |
| lnkCoApplicant | `main a[href^="/quote/{id}/financing/co-applicant"]` (first) | /quote/{id}/details | 1 |
| co-applicant modal fields | `#myModal.show #quote_financing_co_applicant_{firstName,lastName,dateOfBirth,address,city,province,postalCode,phone}`, save `form[name="quote_financing_co_applicant"] button[type="submit"]` | quote 6996 modal | 1 |
| lblRsTiers / txtRsSalePrice / btnRsSave | `#myModal.show label[for^="quote_auto_shield_selectedTier_"]` (first) / `#quote_auto_shield_salePrice` / `#quote_auto_shield_save` | roadside modal, product step | 1 |
| txtClientLastName / txtClientCity | `#quote_client_lastName` / `#quote_client_city` | /quote/{id}/client | 1 |
| cardQuoteFinancing | `main .card` with `h3` "Financing" | /quote/{id}/details | 1 |

## Files changed
| File | Change |
|---|---|
| src/pages/dealerPortal/ContractCheckoutPage.ts | new — the five Generate Contract pages read as cards, plus the quote-page / modal / client-form members the cases need |
| src/flows/ContractCheckoutFlow.ts | new — AP-2550 business steps and assertions; builders addFirstWarranty(), addFinancing(), addCoApplicant(), addRoadsideProduct() |
| src/tests/dealer/checkoutUx_AP2550.spec.ts | new — 13 tests tagged @AP-2550 |

No existing file was changed. The QA's uncommitted files (AP-2494 spec, QuoteListFlow.ts) and the untracked AP-2518 / AP-2553 files were not touched. The new code does not import the untracked AP-2518 roadside flow, so this ticket's PR will not depend on an unmerged PR.

## Run
Command: `npx playwright test --project=chromium --grep @AP-2550` (add `ALLOW_CONTRACT_CREATION=true ALLOW_AUTOSHIELD_CONTRACTS=true` to run the six contract cases)
Lint: pass · Run: two separate full runs with both flags on, so all 13 tests ran. Run 1 (2026-11-24T01:04:27Z – 01:12:14Z, 7 min 47 s): 13 passed, 0 fixme. Run 2 (01:12:37Z – 01:20:11Z, 7 min 34 s): 13 passed, 0 fixme. No flaky test. Without the flags, 7 pass and 6 skip (about 2.6 min). Before the full runs: AP2550_001 – _005 failed once at closing "Vehicle details" (a Bootstrap transition; the toggle now waits for it to end; nothing was submitted). AP2550_008 / _009 failed once at "Add a financing" (shared locator drift, see Notes); both passed after one fix round each.

## Pull request
PR skipped: --review external --no-pr — the registry vcs base_branch `dev` lacks the automation framework (it is on main only); qa-reviewer R5 runs next.

## R5 round 1 rework (2026-11-24)
R5 round 1 returned REWORK (0 blocker, 1 major, 5 minor). All six findings are fixed. I touched no shared or tracked file.
- **F-1 (Major):** `ContractCheckoutFlow.verifyQuoteClient()` now fails if the quote page shows neither the original nor the changed VIN (`expect(heading.includes(newVin) || heading.includes(oldVin)).toBe(true)`). It still records which one it shows, the same way `verifyCoApplicantName()` handles Q-009.
- **F-2:** `submitAccepted()` records the seconds from the click to the quote page as an annotation, with no assertion. GAP and creditor measured 6.2 s and 7.0 s in the rework run.
- **F-3:** AP2550_010 opens the AutoShield contract read-only (`recordAutoShieldContract()`) and records its Contract ID, App Number and VIN. In the rework run these were 2848, RHTWQ-2848 and the changed VIN 2T1BURHE3NC185904.
- **F-4:** AP2550_001 – _005 step 4 now also checks two kept values after the refused submit: the warranty Start Date (`verifyFieldValue('dateStart')`), and the Financing company sent with the submit on warranty and Esthetic (`verifyFinancingCompanyKept()`).
- **F-5:** the automation's data patterns and ids are now reserved in qa-artifacts/base-test/test-centralized.md. `corollaVin()` also skips the serial blocks 544xxx, 546xxx and 550xxx.
- **F-6:** the reviewer's and the rework's records are added to the table below.

Rework runs: lint clean. Always-on set twice, as separate runs:
- 01:36:10Z – 01:38:41Z: 7 passed, 6 skipped.
- 01:38:41Z – 01:41:17Z: 7 passed, 6 skipped.

Opt-in AP2550_006 – _010 and _012 once (01:41:17Z – 01:46:23Z): 6 passed. No fixme and no flaky test.

## R5 round 2 (2026-11-24)
R5 round 2 returned APPROVE (0 blocker, 0 major, 2 minor). F-1 asked for the round-2 records to be added to this table and to the `test-data` source. Both are done, as add-only record edits.

F-2 is noted for the next time the spec is changed. No code was changed for it now. The serial blocks 551, 553, 559, 560 and 567 also belong to other tickets (AP-2551, AP-2553, AP-2559, AP-2560, AP-2567). The next change should add them to `RESERVED_SERIAL_BLOCKS` in `checkoutUx_AP2550.spec.ts`, which today holds 544, 546 and 550. A collision would also need a computed check digit of 0, so the risk is very small and no result depends on it.

## Not passing
None.

## Notes for the reviewer
- **Shared flow drift found on Dev (not fixed, by rule):** `QuoteCancelProductFlow.addFinancing()` no longer works on Dev. `QuoteProductSummaryPage.lnkAddFinancing` matches `href$="/financing"`, but the "Add a financing" link now reads `/quote/{id}/financing?redirectUrl=…`. AP-2550 uses its own `ContractCheckoutFlow.addFinancing()`. The AP-2493 specs that call the old method will fail at that step until the shared locator is fixed (PR #28 may already cover it).
- The existing `WarrantyGenerateContractPage` / `PermaplateContractPage` locators were not used (PR #28 is unmerged, and the field names changed on Dev: `warranty_finalize_ownerLastName`, not `…clientLastName`).
- Accepted-contract flashes also show "No entities found" on Dev after every contract (recorded in the annotations, not judged).

## Records created on Dev by these runs
Nothing can be deleted by a dealer, and the `cleanup` source is missing, so all of these stay on Dev. AP2550_001 – _005, _013 and _014 created nothing. Every refused submit was answered with POST 200 and an error, and quotes 6989 – 6993 and 7001 still have no contract.

| Run | Case | Vehicle (VIN → changed VIN) | Quote | Client last name (inbox qa.ap2550.0NN.<stamp>@yopmail.com) | Contract / invoice |
|---|---|---|---|---|---|
| debug | 006 | 1451 (2T1BURHE9NC772253 → 2T1BURHE7NC272253) | 7013 | Ux2550-006-1772253 → -Edit, Laval | APOP01-869, invoice #1001 |
| debug | 007 | 1452 (2T1BURHE4NC835033 → 2T1BURHE2NC335033) | 7014 | Ux2550-007-1835033 → -Edit | PNA-0000000054, invoice #1002 |
| debug (failed at financing) | 008 | 1453 (2T1BURHE5NC872012, unchanged) | 7015 | Ux2550-008-1872012 | none — no financing, no product |
| debug (failed at financing) | 009 | 1454 (2T1BURHE8NC927245, unchanged) | 7016 | Ux2550-009-1927245 | none — no financing, no product |
| debug | 010 | 1455 (2T1BURHE9NC984571 → 2T1BURHE7NC484571) | 7017 | Ux2550-010-1984571 → -Edit | AutoShield Contract #2844 |
| debug | 012 | 1456 (2T1BURHE7NC040557 → 2T1BURHE9NC540557) | 7018 | Ux2550-012-2040557 → -Edit | APOP01-870, invoice #1003 |
| debug (after fix) | 008 | 1457 (2T1BURHE7NC121994 → 2T1BURHE9NC621994) | 7019 | Ux2550-008-2121994 → -Edit; co-applicant Coowner Coapp2550-008-2121994 → -Edit | AVPG000098 (Chubb test) |
| debug (after fix) | 009 | 1458 (2T1BURHE9NC187852 → 2T1BURHE0NC687852) | 7020 | Ux2550-009-2187852 → -Edit; co-applicant Coapp2550-009-2187852 → -Edit | AVP000204 (Chubb test) |
| 1 | 006 | 1459 (2T1BURHE8NC359983 → 2T1BURHEXNC859983) | 7021 | Ux2550-006-2359983 → -Edit | APOP01-871, invoice #1004 |
| 1 | 007 | 1460 (2T1BURHE6NC400854 → 2T1BURHE8NC900854) | 7022 | Ux2550-007-2400854 → -Edit | PNA-0000000055, invoice #1005 |
| 1 | 008 | 1461 (2T1BURHE6NC438603 → 2T1BURHE8NC938603) | 7023 | Ux2550-008-2438603 → -Edit; co-applicant | AVPG000099 |
| 1 | 009 | 1462 (2T1BURHEXNC500679 → 2T1BURHE8NC000679) | 7024 | Ux2550-009-2500679 → -Edit; co-applicant | AVP000205 |
| 1 | 010 | 1463 (2T1BURHE1NC573648 → 2T1BURHEXNC073648) | 7025 | Ux2550-010-2573648 → -Edit | AutoShield Contract #2845 |
| 1 | 012 | 1464 (2T1BURHE8NC632002 → 2T1BURHE6NC132002) | 7026 | Ux2550-012-2632002 → -Edit | APOP01-872, invoice #1006 |
| 2 | 006 | 1465 (2T1BURHE1NC844868 → 2T1BURHEXNC344868) | 7027 | Ux2550-006-2844868 → -Edit | APOP01-873, invoice #1007 |
| 2 | 007 | 1466 (2T1BURHE3NC885132 → 2T1BURHE1NC385132) | 7028 | Ux2550-007-2885132 → -Edit | PNA-0000000056, invoice #1008 |
| 2 | 008 | 1467 (2T1BURHE0NC928969 → 2T1BURHE9NC428969) | 7029 | Ux2550-008-2928969 → -Edit; co-applicant | AVPG000100 |
| 2 | 009 | 1468 (2T1BURHE7NC991695 → 2T1BURHE5NC491695) | 7030 | Ux2550-009-2991695 → -Edit; co-applicant | AVP000206 |
| 2 | 010 | 1469 (2T1BURHEXNC052346 → 2T1BURHE1NC552346) | 7031 | Ux2550-010-3052346 → -Edit | AutoShield Contract #2846 |
| 2 | 012 | 1470 (2T1BURHE2NC103385 → 2T1BURHE4NC603385) | 7032 | Ux2550-012-3103385 → -Edit | APOP01-874, invoice #1009 |
| R5 round 1 (reviewer) | 006 | 1471 (2T1BURHE9NC664666 → 2T1BURHE7NC164666) | 7033 | Ux2550-006-3664666 → -Edit | APOP01-875, invoice #1010 |
| R5 round 1 (reviewer) | 007 | 1472 (2T1BURHE0NC706402 → 2T1BURHE9NC206402) | 7034 | Ux2550-007-3706402 → -Edit | PNA-0000000057, invoice #1011 |
| R5 round 1 (reviewer) | 008 | 1473 (2T1BURHE2NC742883 → 2T1BURHE0NC242883) | 7035 | Ux2550-008-3742883 → -Edit; co-applicant | AVPG000101 |
| R5 round 1 (reviewer) | 009 | 1474 (2T1BURHEXNC804076 → 2T1BURHE8NC304076) | 7036 | Ux2550-009-3804076 → -Edit; co-applicant | AVP000207 |
| R5 round 1 (reviewer) | 010 | 1475 (2T1BURHE8NC876555 → 2T1BURHE6NC376555) | 7037 | Ux2550-010-3876555 → -Edit | AutoShield Contract #2847 (App RHTWQ-2847) |
| R5 round 1 (reviewer) | 012 | 1476 (2T1BURHE5NC927218 → 2T1BURHE3NC427218) | 7038 | Ux2550-012-3927218 → -Edit | APOP01-876, invoice #1012 |
| rework (round 1 fixes) | 006 | 1477 (2T1BURHEXNC483432 → 2T1BURHE1NC983432) | 7039 | Ux2550-006-4483432 → -Edit | APOP01-877, invoice #1013 |
| rework (round 1 fixes) | 007 | 1478 (2T1BURHE3NC524726 → 2T1BURHE1NC024726) | 7040 | Ux2550-007-4524726 → -Edit | PNA-0000000058, invoice #1014 |
| rework (round 1 fixes) | 008 | 1479 (2T1BURHE5NC562474 → 2T1BURHE3NC062474) | 7041 | Ux2550-008-4562474 → -Edit; co-applicant Coapp2550-008-4562474 → -Edit | AVPG000102 |
| rework (round 1 fixes) | 009 | 1480 (2T1BURHE8NC623039 → 2T1BURHE6NC123039) | 7042 | Ux2550-009-4623039 → -Edit; co-applicant Coapp2550-009-4623039 → -Edit | AVP000208 |
| rework (round 1 fixes) | 010 | 1481 (2T1BURHE5NC685904 → 2T1BURHE3NC185904) | 7043 | Ux2550-010-4685904 → -Edit | AutoShield Contract #2848 (App RHTWQ-2848, VIN 2T1BURHE3NC185904) |
| rework (round 1 fixes) | 012 | 1482 (2T1BURHE2NC742611 → 2T1BURHE0NC242611) | 7044 | Ux2550-012-4742611 → -Edit | APOP01-878, invoice #1015 |
| R5 round 2 (reviewer) | 006 | 1483 (2T1BURHE9NC202950 → 2T1BURHE0NC702950) | 7045 | Ux2550-006-5202950 → -Edit | APOP01-879, invoice #1016 |
| R5 round 2 (reviewer) | 007 | 1484 (2T1BURHE0NC244553 → 2T1BURHE2NC744553) | 7046 | Ux2550-007-5244553 → -Edit | PNA-0000000059, invoice #1017 |
| R5 round 2 (reviewer) | 008 | 1485 (2T1BURHE6NC280778 → 2T1BURHE8NC780778) | 7047 | Ux2550-008-5280778 → -Edit; financing + co-applicant Coapp2550-008-5280778 → -Edit | AVPG000103 |
| R5 round 2 (reviewer) | 009 | 1486 (2T1BURHEXNC352016 → 2T1BURHE1NC852016) | 7048 | Ux2550-009-5352016 → -Edit; financing + co-applicant Coapp2550-009-5352016 → -Edit | AVP000209 |
| R5 round 2 (reviewer) | 010 | 1487 (2T1BURHE2NC414556 → 2T1BURHE4NC914556) | 7049 | Ux2550-010-5414556 → -Edit | AutoShield Contract #2849 (App RHTWQ-2849) |

Totals across the automator's runs, R5 round 1, the rework run and R5 round 2:
- 37 vehicles (1451 – 1487) and 37 clients and quotes (7013 – 7049). Quotes 7015 and 7016 hold no product.
- 12 financings and 12 co-applicants (from cases 008 and 009).
- 35 contracts:
  - 11 warranty contracts (APOP01-869 – 879) with 11 unpaid invoices (#1001, #1003, #1004, #1006, #1007, #1009, #1010, #1012, #1013, #1015, #1016);
  - 6 Esthetic contracts (PNA-0000000054 – 59) with invoices #1002, #1005, #1008, #1011, #1014 and #1017;
  - 6 Chubb GAP contracts (AVPG000098 – 103);
  - 6 Chubb creditor contracts (AVP000204 – 209);
  - 6 AutoShield contracts (#2844 – #2849, RHTWQ-2844 – 2849).

No page or contract detail named the AutoShield production server (AP-2543 Q-001). Each later run of the opt-in cases adds 6 vehicles, 6 quotes and 6 contracts, plus 3 invoices. The patterns and ids are reserved in the `test-data` source (qa-artifacts/base-test/test-centralized.md).
