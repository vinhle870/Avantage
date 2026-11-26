# Automation Report — AP-2553
Date: 2026-11-19 · Source log: qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2553_2026-11-19.md
Spec: playwright-automation/src/tests/dealer/roadsideContractSections_AP2553.spec.ts · Tag: @AP-2553
Result: 3 of 3 PASSED cases automated — 3 passing, 0 fixme

## Summary
The AP-2553 bug re-test now runs automatically on Dev. Each test builds its own vehicle, client and quote, opens the roadside contract page from the Roadside Protection row's ⋯ menu, and checks the bug's Expected line. The page must answer HTTP 200, show "Owner information" and no "Owner identification", and show "Program Summary" with the Generate Contract button in its column. On the quote with a financing and a GAP insurance quote (AP2553_002), it must also show a "Financing information" section. The financing section on the roadside-only quotes, the empty "Financing information" label, the column layout, the vehicle section's name and the financing values are only recorded as annotations, never asserted, as the cases require. "Product Summary" is never asserted. The contract page is never submitted: every POST to it is aborted, so no AutoShield contract is created.

## Cases
| TC ID | Title | Status | Reason |
|---|---|---|---|
| AP2553_001 | The roadside contract page for a financed roadside-only quote shows "Owner information" and "Program Summary" with its button | automated — passing | New vehicle, client and quote each run (fresh VIN); financing + roadside product; "Financing information" recorded only |
| AP2553_002 | On a quote with a financing and a GAP insurance quote, the roadside contract page shows a "Financing information" section | automated — passing | New vehicle, client and quote each run; financing + GAP insurance quote (no GAP contract) + roadside product |
| AP2553_003 | On a roadside-only quote with no financing, the roadside contract page shows "Owner information" and "Program Summary" | automated — passing | New vehicle, client and quote each run; roadside product only; the financing section and the empty legend are recorded only |

## Step map
| TC ID | Step | Mapped to | Kind |
|---|---|---|---|
| all | login | DealerFlow.loginToDealerPortal() (fixture `dealerUser`) | reused |
| all | 1 (vehicle) | WarrantyVehicleFormFlow.createVehicle() — Toyota Corolla 2022, 15000 km, price 20000, new VIN `2T1BURHE?NC` + 6 digits with a valid check digit | reused |
| all | 1 (client, quote, vehicle step) | RoadsideContractSectionsFlow.createQuoteFromVehicle() — same steps as QuoteCancelProductFlow.createQuoteFromVehicle(), plus a wait for the quote page to finish loading before the vehicle link is clicked | new |
| AP2553_001, 002 | 2 (financing) | RoadsideContractSectionsFlow.addFinancing() — new "Add a financing" link locator, then the reused QuoteProductSummaryPage.fillFinancing(FINANCING_60M) (AutoCapital Canada, 25000, 60 months, 6.99) | new (uses reused members) |
| AP2553_002 | 2 (GAP quote) | QuoteCancelProductFlow.addGap(quoteId, '60') — TGGAP, English and Tax exempt No are the form's pre-selected values | reused |
| all | 2 (roadside product) | RoadsideGenerateContractFlow.addRoadsideProduct() (AP-2518) — Toyota / Corolla / 2022, tier "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$", price 250; ends with verifyRowHasNoContract() | reused |
| AP2553_001, 003 | 2 (no insurance) | RoadsideContractSectionsFlow.verifyNoInsurance() — Gap and Creditors rows "- None Selected -"; for 003 also "You have not added financing details yet" | new |
| AP2553_002 | 2 (GAP row) | RoadsideContractSectionsFlow.verifyGapQuoteWithoutContract() — premium shown, no "Contract #" | new |
| all | 3 | RoadsideContractSectionsFlow.openContractPage() → RoadsideGenerateContractFlow.openFromRowMenu() (AP-2518 page-open rule) + GET status exactly 200 + verifyNoServerError() | new (uses reused methods) |
| all | 4 (owner) | RoadsideContractSectionsFlow.verifyOwnerInformation() | new |
| all | 4 (summary) | RoadsideContractSectionsFlow.verifyProgramSummaryWithButton() — heading, button in the same column, button below the heading | new |
| AP2553_002 | 4 (financing) | RoadsideContractSectionsFlow.verifyFinancingInformation() | new |
| all | 5 | RoadsideContractSectionsFlow.recordSections() — headings and financing heading/legend counts as annotations, not asserted | new |
| all | safety | RoadsideGenerateContractFlow.blockContractPosts() in beforeEach — aborts every POST to the contract page | reused |

## New locators
Contract-page locators verified on v2dev on 2026-11-19, read-only, on the manual run's quotes 6874, 6875 and 6876 (each POST to the contract page aborted). Quote-page locators verified on quote 6879 (created by this automation's first run), without saving.

| Name | Expression | Page | Count |
|---|---|---|---|
| lblOwnerInformation | `xpath=//*[self::h1 or … or self::h6][normalize-space()="Owner information"]` | /quote/6874, 6875, 6876/road-side-protection-create-contract | 1 on each |
| lblFinancingInformation | same pattern, "Financing information" (headings only, never the legend) | same | 1 on 6874 and 6875; 0 on 6876 |
| lblFinancingLegend | `xpath=//legend[normalize-space()="Financing information"]` (record only) | same | 0 on 6874 and 6875; 1 on 6876 |
| lblProgramSummary | same pattern, "Program Summary" (an H3 today) | same | 1 on each |
| btnGenerateContractInSummaryColumn | Program Summary heading → `ancestor::div[class has "col-md-5"][1]//*[@id="quote_auto_shield_create_contract_generateContract"]` | same | 1 on each |
| txtOwnerIdentification | `getByText(/Owner identification/i)` (asserted absent) | same | 0 on each |
| lnkAddFinancing | `main a[href*="/financing"]` with text "Add a financing" | /quote/6879/details | 1 |
| txtNoFinancing | `getByText('You have not added financing details yet')` | /quote/6879/details | 1 |

## Files changed
| File | Change |
|---|---|
| playwright-automation/src/pages/dealerPortal/RoadsideContractSectionsPage.ts | new page object: contract-page section headings, the Generate Contract button in the Program Summary column, the "Owner identification" text, the financing legend; quote-page "Add a financing" link and "no financing" text |
| playwright-automation/src/flows/RoadsideContractSectionsFlow.ts | new flow: createQuoteFromVehicle, addFinancing, verifyNoInsurance, verifyGapQuoteWithoutContract, openContractPage, verifyOwnerInformation, verifyProgramSummaryWithButton, verifyFinancingInformation, recordSections |
| playwright-automation/src/tests/dealer/roadsideContractSections_AP2553.spec.ts | new spec, 3 tests, skips itself unless BASE_URL is v2dev; every POST to the contract page is aborted |

No existing file was changed, and none of the three AP-2518 files was changed (RoadsideGenerateContractFlow.ts, RoadsideContractPage.ts, roadsideGenerateContract_AP2518.spec.ts). The new flow imports RoadsideGenerateContractFlow, so **the AP-2553 code depends on the AP-2518 files**: they must be merged first or shipped in the same PR. The new page object is not exported from `src/pages/dealerPortal/index.ts` (imported directly, like RoadsideContractPage), so that tracked file stays untouched.

Two existing members no longer work on Dev and were not changed, because other specs use them: `QuoteProductSummaryPage.lnkAddFinancing` (`main a.btn[href$="/financing"]`) no longer matches — the link's href now ends in `?redirectUrl=…` — so `QuoteCancelProductFlow.addFinancing()` fails on Dev today (seen in run 1; it will affect AP-2493's spec too). `QuoteCancelProductFlow.createQuoteFromVehicle()` can click the quote page's vehicle link before the page's scripts are ready; the link then opens /quote/{id}/vehicle as a full page and the modal-scoped fields are never found (seen once, run 2). The new flow has its own versions of both steps; the shared ones are worth fixing in a separate change.

## Run
Command: `npx playwright test --project=chromium --grep @AP-2553`
Lint: pass · Run 1 (final): 3 passed, 0 fixme, 3.1 min · Run 2 (final): 3 passed, 0 fixme, 3.3 min. Two separate runs, not `--repeat-each`, because each run creates vehicles and quotes that cannot be deleted. No flaky tests in the final code.

Fix rounds: two, both before the two final runs.
- Round 1: all three tests failed — the reused "Add a financing" locator no longer matches on Dev (001, 002), and the same locator was used for the "no financing" check (003). Added the new link and text locators and `addFinancing()` in the new flow.
- Round 2: the next run passed 3 of 3; the run after it failed AP2553_002 once in the reused `createQuoteFromVehicle()` (the vehicle link opened a full page, not the modal). Added `createQuoteFromVehicle()` to the new flow with a wait for the quote page to finish loading, and the same wait before "Add a financing". The two runs after this change passed 3 of 3 each.

What each run leaves on Dev (dealers cannot delete vehicles or quotes): three inventory vehicles (Toyota Corolla 2022, new VIN each), three clients (`qa.ap2553.{NNN}.{ms}@yopmail.com`, last name `Owner2553-{NNN}-{ms}`) and three quotes, each with a roadside product (CA$250.00, no contract); a financing on the 001 and 002 quotes; a GAP insurance quote (no GAP contract) on the 002 quote. No roadside contract, GAP contract or invoice.

Records the automation runs of 2026-11-19 left on Dev (5 runs: run 1 failed 3 of 3, run 2 passed, run 3 failed 1 of 3, then the 2 final runs passed):
- Runs 1–2 (ids not captured by the line reporter, inferred from the sequence): quotes 6877–6882, vehicles about 1378–1383. In run 1 the 001 and 002 quotes stopped before the financing (no product), and the 003 quote has a roadside product.
- Run 3: vehicles 1384–1386 (VINs 2T1BURHE0NC291159, 2T1BURHE9NC355795, 2T1BURHEXNC408102); quotes 6883 (financing + roadside), 6884 (client only, stopped at the vehicle step), 6885 (roadside).
- Final run 1: vehicles 1387–1389 (2T1BURHE1NC530704, 2T1BURHE6NC593720, 2T1BURHE3NC667532); quotes 6886, 6887, 6888.
- Final run 2: vehicles 1390–1392 (2T1BURHE5NC727861, 2T1BURHE4NC795343, 2T1BURHE5NC871068); quotes 6889, 6890, 6891.
- No contract of any kind and no invoice.

## Pull request
PR skipped: --no-pr — the registry's vcs base_branch `dev` lacks the automation framework (the QA merged every automation PR into `main` on 2026-11-16); the PR target is the QA's decision. R5 (qa-reviewer, --review external) follows.

## Not passing
None.
