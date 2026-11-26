# Automation Report — AP-2494
Date: 2026-11-19 · Source log: qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md
Spec: playwright-automation/src/tests/dealer/quoteListContractsSearch_AP2494.spec.ts · Tag: @AP-2494
Result: 18 of 18 PASSED cases automated — 18 passing, 0 fixme

## Summary
Every case that passed manually on 2026-11-19 is now automated in the one AP-2494 spec: the "Contracts" column on both tabs and in French, the contract numbers shown for warranty, roadside, creditor, GAP and Permaplate contracts, two contracts on two lines, a blank cell, a product without a contract, and all seven search cases. The spec merged from the 2026-11-02 run failed in 6 of its 14 tests because it read fixed quote ids (6454, 6480–6483, archived 6245) that it found by paging through the list; those quotes have moved too deep or no longer match. It now finds each quote by searching its unique client email or quote name, reads the quote id from the result row, and checks that row — no fixed quote id and no paging. It stays read-only: it creates no quote and generates no contract, so no `ALLOW_AUTOSHIELD_CONTRACTS` guard is needed. AP2494_010 failed manually (known bug AP-2517) and is not automated.

## Cases
| TC ID | Title | Status | Reason |
|---|---|---|---|
| AP2494_001 | Active tab shows "Contracts", no "Produits" | automated — passing | — |
| AP2494_002 | Archived tab shows "Contracts", no "Produits" | automated — passing | — |
| AP2494_003 | French list has no "Produits"; French label recorded | automated — passing | Test `AP2494_003_FrenchQuoteListHasNoProduitsAndLabelsAreRecorded`. Reads the account's language first and restores it (try/finally). On both French tabs it asserts only a header row and no "Produits"; the French labels are record-only (Q-006 open) and go to the test annotations. English headers are asserted after switching back |
| AP2494_004 | Warranty contract number in the Contracts cell | automated — passing | Finds quote 6898 by `client.stage.2494001@yopmail.com`; expects exactly `26df1-852`. Set-up steps not repeated |
| AP2494_005 | Roadside contract id in the Contracts cell | automated — passing | Finds quote 6899 by `client.stage.2494002@yopmail.com`; expects exactly `2803`. No AutoShield contract is created |
| AP2494_006 | Creditor contract number in the Contracts cell | automated — passing | Finds quote 6900 by `client.stage.2494003@yopmail.com`; checks the cell contains `AVP000188` (the cell also holds 2804, and the sale once AP-2517 is fixed) |
| AP2494_007 | GAP contract number in the Contracts cell | automated — passing | Finds quote 6901 by `client.stage.2494004@yopmail.com`; expects exactly `AVPG000080` |
| AP2494_008 | Two contracts, one per line, no blank line | automated — passing | Quote 6900: `2804` and `AVP000188` are each their own list item, none blank, no link. "Contains", not "exactly", for the AP-2517 reason above |
| AP2494_009 | Permaplate contract number in the Contracts cell | automated — passing | Finds quote 6902 by `client.stage.2494005@yopmail.com`; expects exactly `PNA-0000000030`. The admin cross-check (step 4) is replaced by the number it recorded |
| AP2494_010 | Sales contract number in the Contracts cell | not selected | FAILED manually — known bug AP-2517 |
| AP2494_011 | No contract → blank cell | automated — passing | Finds quote 6903 by `client.stage.2494006@yopmail.com`; the row shows client Vide Contrat-2494006 and VIN 1FAHP35NX8W239204; no list item and empty text |
| AP2494_012 | Product without contract adds no entry | automated — passing | Quote 6898 still lists only `26df1-852` although it holds an Esthetic protection product without a contract |
| AP2494_013 | Partial, upper-case quote-name search | automated — passing | Finds quote 6904 by its name "Zephyrine AP2494 2494007", then searches `PHYRINE` |
| AP2494_014 | First, last, email and full-name searches | automated — passing | Quote 6905 (Ysolde Brakwater-2494008) found by all four terms |
| AP2494_015 | Lower-case, partial and reversed-name searches | automated — passing | `ysolde`, `brakw`, `stage.2494008@yopmail`: quote 6905 listed and every row holds the term. Reversed full name: 6905 listed and every row holds both `Ysolde` and `Brakwater-2494008` |
| AP2494_016 | Partial VIN search, any letter case | automated — passing | Follows the rendered page links through every result page for each term and checks each link keeps the keyword (Q-011); every row shows the VIN, ids newest first, quote 6905 listed, and the three terms list the same quotes in the same order (quotes newer than the first search's top id are ignored, so another run adding a quote on vehicle 915 in between does not fail it). "6905 is first" was dropped: other runs keep adding quotes on vehicle 915 |
| AP2494_017 | No-match search shows no list and no error | automated — passing | Also checks page 1 returns with the same ids in the same order after the empty search |
| AP2494_018 | Archived-tab search scope; empty search restores | automated — passing | Searches `lastName` (archived quote 6040's client) without a fixed id: at least one row, every row holds the term; the active client `Brakwater-2494008` is not found from Archived; after the empty search, "Active" opens with no keyword in the URL, newest first, page 2 differs from page 1 |
| AP2494_019 | Other dealership's client is not found | automated — passing | PNA-0000000016 (Test Dealer 2, Nguyen, VIN 3KPFL4A76HE021135) as recorded; the admin lookup (step 1) is not repeated |

## Step map
| TC ID | Step | Mapped to | Kind |
|---|---|---|---|
| all | login | DealerFlow.loginToDealerPortal() (fixture `dealerUser`, `beforeEach`) | reused |
| AP2494_001–002 | all | QuoteListFlow.openQuoteList · clickTab · verifyTabSelected · verifyHeaders | reused |
| AP2494_003 | 1–5 | QuoteListFlow.readInterfaceLanguage · switchLanguage · verifyTabSelected · verifyHeadersHaveNoProduits (FR, record-only) · verifyHeaders(EN) | new · reused |
| AP2494_004, _005, _007, _009, _012 | pre-conditions + find row | QuoteListFlow.findQuoteIdBySearch(client email) | new |
| AP2494_004, _005, _007, _009, _012 | verification | QuoteListFlow.verifyContractsCell(id, [contract]) | reused |
| AP2494_006, _008 | verification | QuoteListFlow.findQuoteIdBySearch · verifyContractsCellContains | new · reused |
| AP2494_011 | 2–3 | QuoteListFlow.findQuoteIdBySearch · verifyEveryRowContains(client, VIN) · verifyContractsCellBlank | new · reused |
| AP2494_013 | 1–3 | QuoteListFlow.findQuoteIdBySearch(quote name) · search('PHYRINE') · verifyQuoteListed · verifyEveryRowContains | new · reused |
| AP2494_014–015 | 1–5 | QuoteListFlow.findQuoteIdBySearch(email) · search(term) · verifyQuoteListed · verifyEveryRowContains | new · reused |
| AP2494_016 | 2–4 | QuoteListFlow.search · verifyNewestFirst · verifyFewerPagesThan · readIdsOnEveryPageContaining('VIN: 1FAHP35NX8W239204') · verifyIdsInclude · verifySameIdsInSameOrder | new · reused |
| AP2494_017 | 1–4 | QuoteListFlow.readRowQuoteIds · search · verifyNoEntities · verifyKeywordBoxHolds · verifyTermNotRenderedAsHtml · verifyFullListBack · verifyPage1Ids | reused · new |
| AP2494_018 | 1–4 | QuoteListFlow.search(term, 'archived') · verifyTabSelected · verifyEveryRowContains · verifyNoEntities · verifyFullListBack · clickTab · verifyNoKeywordInUrl · verifyNewestFirst · verifyPage2DiffersFromPage1 | reused · new |
| AP2494_019 | 3–5 | QuoteListFlow.search · verifyNoRowMentions · verifyNoEntities | reused |

## New locators
| Name | Expression | Page | Count |
|---|---|---|---|
| — | No new locator. Every element used is in QuoteListPage, verified on v2dev 2026-11-02 and still matching on 2026-11-19 (two clean runs). | — | — |

## Files changed
| File | Change |
|---|---|
| src/flows/QuoteListFlow.ts | added findQuoteIdBySearch(), verifyNewestFirst(), readIdsOnEveryPageContaining() (+ private readPageLinkHref()), verifyIdsInclude(), verifySameIdsInSameOrder(), verifyPage1Ids(), verifyNoKeywordInUrl(), verifyHeadersHaveNoProduits(), readInterfaceLanguage(); existing methods unchanged |
| src/tests/dealer/quoteListContractsSearch_AP2494.spec.ts | rewritten: data found by client email / quote name search instead of fixed ids; added AP2494_005, _007, _008, _012; 18 tests |

## Run
Command: `npx playwright test --project=chromium --grep @AP-2494` (Dev, v2dev, one worker)
Lint: pass · After R5 round-1 rework: Run 1: 18 passed, 0 fixme, 4.4 min · Run 2: 18 passed, 0 fixme, 4.2 min — no flaky test (two separate runs). Before the rework: 18 passed twice (4.2 and 4.1 min)

Before the rewrite the merged spec ran 8 passed, 6 failed on 2026-11-19 (the fixed-id quotes).

## Reviewer R5
Round 1: REWORK (0 blocker, 3 major, 5 minor) — qa-artifacts/7-reviews/AP-2494_review.md. Round-1 rework:
- F-1 (major) fixed — AP2494_003 asserts only "no Produits" on the French tabs, records the French labels as annotations, keeps the English check, renamed.
- F-2 (major) fixed — AP2494_015 asserts every row holds each term; the reversed name needs both `Ysolde` and `Brakwater-2494008`.
- F-3 (major) fixed — the three `test.expect` calls moved into QuoteListFlow (verifyIdsInclude, verifySameIdsInSameOrder, verifyPage1Ids), each in a `test.step`; the spec calls flows only.
- F-4 (minor) fixed — AP2494_011 checks the row shows the client name and the VIN.
- F-5 (minor) fixed — verifyNoKeywordInUrl() after clicking "Active"; clickTab unchanged.
- F-6 (minor) fixed — readIdsOnEveryPageContaining now follows the rendered page links and checks each keeps the keyword; the cross-search comparison ignores quotes newer than the first search's top id.
- F-7 (minor) partly fixed — verifyNewestFirst is wrapped in a `test.step`. The loop is not shared with the existing verifyEveryRowOnEveryPageContains, because sharing it means editing that existing method, which the rework constraints forbid. It is no longer a copy: the new loop walks the rendered page links, while the old one builds the URLs itself.
- F-8 (minor) fixed — AP2494_003 reads the account's language from the list heading first and restores that language.

## Pull request
PR skipped: `--no-pr` — the registry's vcs base_branch `dev` does not have the automation framework (merged to main only). Reviewer R5 runs next (`--review external`).

## Not passing
None.

## Left on Dev
Nothing. The spec only opens list pages and submits searches (GET); AP2494_003 switches the shared dealer account's language to French and restores English in `finally`. It reads the quotes 6898–6905 that the 2026-11-19 manual run left behind; if one of them is ever archived or deleted, `findQuoteIdBySearch` fails with a message naming that run.
