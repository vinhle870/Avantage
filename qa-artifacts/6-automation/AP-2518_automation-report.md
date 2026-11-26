# Automation Report — AP-2518
Date: 2026-11-19 · Source log: qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2518_2026-11-19.md
Spec: playwright-automation/src/tests/dealer/roadsideGenerateContract_AP2518.spec.ts · Tag: @AP-2518
Result: 4 of 4 PASSED cases automated — 4 passing, 0 fixme

## Summary
The AP-2518 bug re-test now runs automatically on Dev. The tests check that the roadside "Generate Contract" page opens from the Roadside Protection row's ⋯ menu and by its typed address. They check this on a new quote for vehicle 915 (AP2518_001) and, without changing anything, on the earlier failing quote 6479 (AP2518_004). They also check that a dealer can generate a roadside contract on a VIN that already has contracts (AP2518_002) and on a new VIN, where the contract must also appear on the contract list (AP2518_003). Each page-open check uses the test cases' page-open rule: the form must post to this quote, show the quote's Road Side Protection Option and a Generate Contract button, and no request may return 5xx. The heading is recorded but not checked. AP2518_005 and AP2518_006 are retired and were never run manually, so they are not automated.

## Cases
| TC ID | Title | Status | Reason |
|---|---|---|---|
| AP2518_001 | Roadside contract page opens from the ⋯ menu and by its address on a new quote for vehicle 915, with no HTTP 500 | automated — passing | Creates a fresh quote on vehicle 915 each run; every POST to the contract page is aborted |
| AP2518_002 | Generating a roadside contract for vehicle 915, whose VIN already has contracts, gives a contract or a clear message | automated — passing | Creates its own quote (it does not depend on 001) and one contract per run; asserts outcome (a) "Contract #N", the one the manual run saw. Step 3 (resubmit after a validation refusal) is not automated, because the manual run did not need it |
| AP2518_003 | A dealer generates a roadside contract for a new vehicle with no earlier roadside contract | automated — passing | New VIN each run (`2T1BURHE?NC` + 6 digits, valid check digit) instead of the fixed 2T1BURHE0NC518003 |
| AP2518_004 | The roadside contract page opens without an error on a quote that returned HTTP 500 earlier in November | automated — passing | Read-only: uses the first usable candidate quote (6479 today). If no candidate is usable, the test is skipped with the list of candidates, as the case says. Every POST is aborted |
| AP2518_005 | The quote list's Contracts cell shows the roadside contract just generated | not selected | Retired (SKIPPED, R2 F-1), never run manually |
| AP2518_006 | (retired, file 2) | not selected | Retired (SKIPPED, R2 F-1), never run manually |

## Step map
| TC ID | Step | Mapped to | Kind |
|---|---|---|---|
| all | login | DealerFlow.loginToDealerPortal() (fixture `dealerUser`) | reused |
| AP2518_001 | 1 | QuoteCancelProductFlow.createQuoteFromVehicle('915', client, today, '20000') | reused |
| AP2518_001 | 2 | RoadsideGenerateContractFlow.addRoadsideProduct() → RoadSideProtectionFlow.openRoadSideModal() (+ chooseMakeAndReadModels() / chooseModel() when the modal opens on the vehicle step), then tier, price and Save, then verifyRowHasNoContract() | new (uses reused methods) |
| AP2518_001 | 3 | RoadsideGenerateContractFlow.openFromRowMenu() → page-open rule | new |
| AP2518_001 | 4 | RoadsideGenerateContractFlow.openByAddress() → page-open rule, request chain recorded | new |
| AP2518_001 | 5 | RoadsideGenerateContractFlow.verifyNoServerError() (every create-contract response < 500) | new |
| AP2518_002 | 1 | createQuoteFromVehicle('915', …) + addRoadsideProduct() (own quote) | reused + new |
| AP2518_002 | 2 | openFromRowMenu() + generateContract() (Stock number, In service date 2008-06-01, Home phone 514-555-0518; one click; POST < 500; lands on /quote/{id}/details) | new |
| AP2518_002 | 3 | not automated: conditional resubmit that the manual run did not need | — |
| AP2518_002 | 4 | verifyContractOnRow() ("Contract #N" + link /quote/{id}/auto-shield-contract/N) | new |
| AP2518_003 | 1 | WarrantyVehicleFormFlow.createVehicle() (Toyota Corolla 2022, 15000 km, price 20000) | reused |
| AP2518_003 | 2 | createQuoteFromVehicle(vehicleId, …, today, '20000') | reused |
| AP2518_003 | 3 | addRoadsideProduct() (Toyota / Corolla / 2022, tier, 250) | new |
| AP2518_003 | 4 | openFromRowMenu() + generateContract() (STK2518-003, 2022-06-01, 514-555-0538) | new |
| AP2518_003 | 5 | verifyContractOnRow() + verifyContractListed() (row with contract N and the step-1 VIN on /road-side-protection-contracts) | new |
| AP2518_004 | 1 | isUsableForReadOnlyCheck() over 6479, 6480, 6568–6573 + verifyRowHasNoContract() | new |
| AP2518_004 | 2 | openFromRowMenu() | new |
| AP2518_004 | 3 | openByAddress() | new |
| AP2518_004 | 4 | verifyNoServerError() + verifyRowHasNoContract() (row unchanged) | new |

## New locators
All verified on v2dev on 2026-11-19 on quote 6479, which was only read and not changed. Each matched exactly once.

| Name | Expression | Page | Count |
|---|---|---|---|
| lnkGenerateContract(id) | `a.dropdown-item[href^="/quote/{id}/road-side-protection-create-contract"]` | /quote/6479/details | 1 |
| frmCreateContractFor(id) | `form[name="quote_auto_shield_create_contract"][action*="/quote/{id}/road-side-protection-create-contract"]` | /quote/6479/road-side-protection-create-contract | 1 |
| lnkBackToQuote(id) | `main a.btn-link[href="/quote/{id}/details"]` | same | 1 |
| lblRoadsideOption | `//dt[normalize-space()="Road Side Protection Option"]/following-sibling::dd[1]` | same | 1 |
| txtStockNumber | `#quote_auto_shield_create_contract_stockNumber` | same | 1 |
| txtInServiceDate | `#quote_auto_shield_create_contract_inServiceDate` | same | 1 |
| txtOwnerTelHome | `#quote_auto_shield_create_contract_ownerTelHome` | same | 1 |
| btnGenerateContract | `#quote_auto_shield_create_contract_generateContract` | same | 1 |
| lblModalTier(tier) | `#myModal.show label[for^="quote_auto_shield_selectedTier_"]` filtered on the full label text | /quote/6479/details, ⋯ → Edit modal (not saved) | 1 per tier (5 tiers) |
| txtModalSalePrice | `#myModal.show #quote_auto_shield_salePrice` | same modal | 1 |
| btnModalSave | `#myModal.show #quote_auto_shield_save` | same modal | 1 |
| contractRow(id) | `tbody tr` filtered on a `td` whose whole text is the contract id | /road-side-protection-contracts | 1 |
| lnkContract(id, n) | `a[href="/quote/{id}/auto-shield-contract/{n}"]` | /quote/{id}/details after the submit (confirmed by the runs) | 1 |

## Files changed
| File | Change |
|---|---|
| playwright-automation/src/pages/dealerPortal/RoadsideContractPage.ts | new page object: modal Product info step (tier, Policy Sale price, Save), roadside contract page (form, Back, option, Stock number, In service date, Home phone, Generate Contract), contract list rows |
| playwright-automation/src/flows/RoadsideGenerateContractFlow.ts | new flow: addRoadsideProduct, verifyRowHasNoContract, isUsableForReadOnlyCheck, openFromRowMenu, openByAddress (page-open rule), verifyNoServerError, blockContractPosts, generateContract, verifyContractOnRow, verifyContractListed |
| playwright-automation/src/tests/dealer/roadsideGenerateContract_AP2518.spec.ts | new spec, 4 tests, skips itself unless BASE_URL is v2dev; AP2518_002 and AP2518_003 also skip unless ALLOW_AUTOSHIELD_CONTRACTS=true |

No existing file was changed. The spec does not use QuoteDetailPage, DealerQuoteRecordPage or the parts of QuoteProductSummaryPage that open PR #28 changes. It uses `createQuoteFromVehicle()` and the roadside row members, and these worked on Dev in every run.

## Run
Routine command: `npx playwright test --project=chromium --grep @AP-2518` — runs AP2518_001 and AP2518_004 only. AP2518_002 and AP2518_003 skip themselves without the flag, because each creates an AutoShield roadside contract that cannot be deleted (AP-2543 Q-001, whether Dev calls AutoShield's production server, is still open).

Full command, only when new AutoShield contracts on Dev are acceptable (bash): `ALLOW_AUTOSHIELD_CONTRACTS=true npx playwright test --project=chromium --grep @AP-2518` (PowerShell: `$env:ALLOW_AUTOSHIELD_CONTRACTS='true'; npx playwright test --project=chromium --grep @AP-2518`).

Lint: pass · Run 1: 4 passed, 0 fixme, 2.9 min · Run 2: 4 passed, 0 fixme, 2.8 min (both before the flag existed; two separate runs, not `--repeat-each`, because each run creates contracts that cannot be deleted). No flaky tests.

R5 round 1 rework (2026-11-19): added the `ALLOW_AUTOSHIELD_CONTRACTS` guard to AP2518_002 and AP2518_003; the submit wait in `generateContract()` is now 30 s, the cases' limit; `verifyContractOnRow()` notes that outcome (b) "no contract can be created for this VIN" would also be a manual PASS. Lint: pass · Verification run without the flag: 2 passed (001, 004), 2 skipped (002, 003), 1.2 min. Not run with the flag: the reviewer had already run 002/003 once today, and a skip guard needs no new contract.

Fix rounds: one, on AP2518_001. On vehicle 915 the modal opens straight on "Product info", with the vehicle form folded, because that VIN is already known. So `addRoadsideProduct()` now chooses Make and Model and clicks Continue only when no tier is shown yet.

Observations (record only, not asserted):
- Saving a roadside product on vehicle 915 shows "Warning: There’s already a contract created for the same VIN. Contract #…" twice.
- After a submit, an extra "No entities found" alert appears next to the success flash "The Roadside protection coverage has been saved successfully".

**Left on Dev by a routine run (no flag):** 1 client and 1 quote on vehicle 915, no contract.

**Left on Dev by each full run (with the flag):** 3 clients and 3 quotes, of which 2 are on vehicle 915. It also leaves 1 inventory vehicle with a new Toyota VIN and 2 AutoShield contracts: one on VIN 1FAHP35NX8W239204 and one on the new VIN. AP2518_004 creates nothing.

**Left on Dev by this automation session (2026-11-19):**
- Run 1: quotes 6862, 6863, 6864; vehicle 1372 (VIN 2T1BURHE3NC906254); contracts 2797 (quote 6863, VIN 1FAHP35NX8W239204) and 2798 (quote 6864).
- Run 2: quotes 6865, 6866, 6867; vehicle 1373 (VIN 2T1BURHE2NC097927); contracts 2799 (quote 6866, VIN 1FAHP35NX8W239204) and 2800 (quote 6867).
- Debug runs before run 1: quotes 6858 (no roadside product: the run stopped at the Make step), 6859, 6860 and 6861; vehicle 1371 (VIN 2T1BURHE7NC740126, inferred from the vehicle ids before and after); contracts 2795 (quote 6860, VIN 1FAHP35NX8W239204) and 2796 (quote 6861, VIN 2T1BURHE7NC740126).
- R5 round 1 verification run (no flag): one client and one quote on vehicle 915 from AP2518_001, with a roadside product and no contract (quote id not printed by the list reporter). No contract, no vehicle.
- Clients use the emails `qa.ap2518.{001|002|003}.<timestamp>@yopmail.com`.
- Quote 6479 was only read: every run aborted all POSTs to its contract page, and its Roadside row still has ⋯ and no contract.

Every run adds one more contract to VIN 1FAHP35NX8W239204, so the existing-contract warning on vehicle 915 grows with each run. The warning is recorded but not asserted, so the tests do not depend on it.

## Pull request
PR skipped: the run used `--no-pr` and `--review external`. The registry's vcs `base_branch` is `dev`, which does not contain the automation framework. On 2026-11-16 the QA merged every automation PR into `main`, so the PR target is the QA's decision. qa-reviewer R5 comes next.

## Not passing
None.
