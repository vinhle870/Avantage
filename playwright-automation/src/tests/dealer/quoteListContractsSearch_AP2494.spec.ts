import { test } from '../../core/fixtures/test-fixtures';
import { config } from '../../data/config';
import { QuoteListFlow } from '../../flows/QuoteListFlow';

/**
 * Quote list "Contracts" column and quote search — automated from AP-2494 manual test cases.
 * Source: qa-artifacts/3-test-cases/AP2494_TestCases_*.md
 * Execution: qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2494_2026-11-19.md (Dev, v2dev)
 *
 * Only cases that PASSED manually on 2026-11-19: AP2494_001–009 and AP2494_011–019.
 * Not automated: AP2494_010 FAILED (known bug AP-2517 — a saved sale number is missing from the cell).
 *
 * Read-only. The manual run's [Pre-Condition] steps that create quotes, products and contracts (warranty,
 * AutoShield roadside, Chubb creditor and GAP, Permaplate, sale) are NOT repeated: contracts cannot be deleted
 * and the roadside ones are real AutoShield submissions. Instead each test finds the quote the 2026-11-19 manual
 * run left on Dev by searching its unique client email (or quote name) — no fixed quote id, no list paging —
 * and reads its row. Nothing is saved and no contract is generated, so no ALLOW_AUTOSHIELD_CONTRACTS guard is
 * needed. AP2494_003 reads the shared account's interface language, switches it to French through ?_locale=fr
 * and always restores the language it read. The French header labels are record-only (Q-006 open): they are
 * written to the test's annotations, and only the absence of "Produits" is asserted.
 * Runs on Dev (v2dev) only, where the cases passed; the suite skips itself elsewhere.
 */
const VIN_915 = '1FAHP35NX8W239204';

/** Quotes the 2026-11-19 manual run left on Dev (quotes 6898–6905), keyed by what identifies them uniquely. */
const LEFT_ON_DEV = {
    warranty: { email: 'client.stage.2494001@yopmail.com', contract: '26df1-852' },      // AP2494_004, _012
    roadside: { email: 'client.stage.2494002@yopmail.com', contract: '2803' },           // AP2494_005
    creditor: { email: 'client.stage.2494003@yopmail.com', contract: 'AVP000188', roadside: '2804' }, // _006, _008
    gap: { email: 'client.stage.2494004@yopmail.com', contract: 'AVPG000080' },          // AP2494_007
    permaplate: { email: 'client.stage.2494005@yopmail.com', contract: 'PNA-0000000030' }, // AP2494_009
    noContract: { email: 'client.stage.2494006@yopmail.com', client: 'Vide Contrat-2494006' },                      // AP2494_011
    named: { name: 'Zephyrine AP2494 2494007' },                                         // AP2494_013 (no client)
    client: { first: 'Ysolde', last: 'Brakwater-2494008', email: 'client.stage.2494008@yopmail.com' }, // _014–_016
    archivedTerm: 'lastName',                                                            // AP2494_018 (quote 6040)
    otherDealer: { contract: 'PNA-0000000016', client: 'Nguyen', vin: '3KPFL4A76HE021135' }, // Test Dealer 2
};

const EN_HEADERS = ['Vehicle', 'Client', 'Contracts', 'Date Created'];

test.describe('Quote List Contracts and Search @dealer @AP-2494', () => {
    test.skip(!/v2dev\./.test(config.baseUrl), 'AP-2494 automation runs on Dev (v2dev) only — the environment the cases passed on');

    test.beforeEach(async ({ dealerUser }) => {
        await dealerUser.loginToDealerPortal();
    });

    // ── Contracts column (REQ-001, REQ-002) ─────────────────────────────────

    test('AP2494_001_ActiveTabShowsContractsColumnAndNoProduits', async ({ page }) => {
        const flow = new QuoteListFlow(page);
        await flow.openQuoteList('active');
        await flow.verifyTabSelected('Active');
        await flow.verifyHeaders(EN_HEADERS);
    });

    test('AP2494_002_ArchivedTabShowsContractsColumnAndNoProduits', async ({ page }) => {
        const flow = new QuoteListFlow(page);
        await flow.openQuoteList('active');
        await flow.clickTab('Archived', '/quotes/archived');
        await flow.verifyTabSelected('Archived');
        await flow.verifyHeaders(EN_HEADERS);
    });

    test('AP2494_003_FrenchQuoteListHasNoProduitsAndLabelsAreRecorded', async ({ page }) => {
        const flow = new QuoteListFlow(page);
        const original = await flow.readInterfaceLanguage('active');
        try {
            await flow.switchLanguage('fr', 'active');
            await flow.verifyTabSelected('Créé');
            await flow.verifyHeadersHaveNoProduits('French "Créé" tab');
            await flow.clickTab('Archivée', '/quotes/archived');
            await flow.verifyHeadersHaveNoProduits('French "Archivée" tab');
        } finally {
            await flow.switchLanguage(original, 'active');
        }
        // Every other test opens the list with ?_locale=en; the English labels are checked in English.
        await flow.switchLanguage('en', 'active');
        await flow.verifyTabSelected('Active');
        await flow.verifyHeaders(EN_HEADERS);
        if (original !== 'en') await flow.switchLanguage(original, 'active');
    });

    test('AP2494_004_WarrantyContractListedInContractsCell', async ({ page }) => {
        const flow = new QuoteListFlow(page);
        const q = LEFT_ON_DEV.warranty;
        await flow.openQuoteList('active');
        const id = await flow.findQuoteIdBySearch(q.email);
        await flow.verifyContractsCell(id, [q.contract]);
    });

    test('AP2494_005_RoadsideContractListedInContractsCell', async ({ page }) => {
        const flow = new QuoteListFlow(page);
        const q = LEFT_ON_DEV.roadside;
        await flow.openQuoteList('active');
        const id = await flow.findQuoteIdBySearch(q.email);
        await flow.verifyContractsCell(id, [q.contract]);
    });

    test('AP2494_006_CreditorInsuranceContractListedInContractsCell', async ({ page }) => {
        const flow = new QuoteListFlow(page);
        const q = LEFT_ON_DEV.creditor;
        await flow.openQuoteList('active');
        const id = await flow.findQuoteIdBySearch(q.email);
        // "Contains", not "exactly": the quote also holds roadside 2804 (AP2494_008) and sale AP2494-S-2494003,
        // which AP-2517 says should show too.
        await flow.verifyContractsCellContains(id, q.contract);
    });

    test('AP2494_007_GapContractListedInContractsCell', async ({ page }) => {
        const flow = new QuoteListFlow(page);
        const q = LEFT_ON_DEV.gap;
        await flow.openQuoteList('active');
        const id = await flow.findQuoteIdBySearch(q.email);
        await flow.verifyContractsCell(id, [q.contract]);
    });

    test('AP2494_008_TwoContractsListedOnePerLine', async ({ page }) => {
        const flow = new QuoteListFlow(page);
        const q = LEFT_ON_DEV.creditor;
        await flow.openQuoteList('active');
        const id = await flow.findQuoteIdBySearch(q.email);
        // Each contract is its own list item, none blank, no link. Not "exactly these two": once AP-2517 is
        // fixed the sale number joins them.
        await flow.verifyContractsCellContains(id, q.roadside);
        await flow.verifyContractsCellContains(id, q.contract);
    });

    test('AP2494_009_PermaplateContractNumberShownInContractsCell', async ({ page }) => {
        const flow = new QuoteListFlow(page);
        const q = LEFT_ON_DEV.permaplate;
        await flow.openQuoteList('active');
        const id = await flow.findQuoteIdBySearch(q.email);
        // PNA-0000000030 is the number the admin page /admin/permaplate-contract/30 showed (manual step 4).
        await flow.verifyContractsCell(id, [q.contract]);
    });

    test('AP2494_011_QuoteWithoutContractShowsBlankContractsCell', async ({ page }) => {
        const flow = new QuoteListFlow(page);
        const q = LEFT_ON_DEV.noContract;
        await flow.openQuoteList('active');
        const id = await flow.findQuoteIdBySearch(q.email);
        await flow.verifyEveryRowContains(q.client);
        await flow.verifyEveryRowContains(`VIN: ${VIN_915}`);
        await flow.verifyContractsCellBlank(id);
    });

    test('AP2494_012_ProductWithoutContractAddsNoEntry', async ({ page }) => {
        const flow = new QuoteListFlow(page);
        const q = LEFT_ON_DEV.warranty;
        await flow.openQuoteList('active');
        // This quote also holds an Esthetic protection product saved without a contract (manual step 2).
        const id = await flow.findQuoteIdBySearch(q.email);
        await flow.verifyContractsCell(id, [q.contract]);
    });

    // ── Search (REQ-003 – REQ-005) ─────────────────────────────────────────

    test('AP2494_013_PartialQuoteNameInOtherCaseFindsQuote', async ({ page }) => {
        const flow = new QuoteListFlow(page);
        await flow.openQuoteList('active');
        const id = await flow.findQuoteIdBySearch(LEFT_ON_DEV.named.name);
        await flow.search('PHYRINE');
        await flow.verifyQuoteListed(id);
        await flow.verifyEveryRowContains('phyrine');
    });

    test('AP2494_014_ClientFirstLastEmailAndFullNameFindQuote', async ({ page }) => {
        const flow = new QuoteListFlow(page);
        const c = LEFT_ON_DEV.client;
        await flow.openQuoteList('active');
        const id = await flow.findQuoteIdBySearch(c.email);
        await flow.verifyEveryRowContains(c.email);

        await flow.search(c.first);
        await flow.verifyQuoteListed(id);
        await flow.verifyEveryRowContains(c.first);

        for (const term of [c.last, `${c.first} ${c.last}`]) {
            await flow.search(term);
            await flow.verifyQuoteListed(id);
            await flow.verifyEveryRowContains(`${c.first} ${c.last}`);
        }
    });

    test('AP2494_015_PartialLowerCaseAndReversedClientSearchFindQuote', async ({ page }) => {
        const flow = new QuoteListFlow(page);
        const c = LEFT_ON_DEV.client;
        await flow.openQuoteList('active');
        const id = await flow.findQuoteIdBySearch(c.email);
        for (const term of ['ysolde', 'brakw', 'stage.2494008@yopmail']) {
            await flow.search(term);
            await flow.verifyQuoteListed(id);
            await flow.verifyEveryRowContains(term);
        }
        await flow.search(`${c.last} ${c.first}`);
        await flow.verifyQuoteListed(id);
        await flow.verifyEveryRowContains(c.first);
        await flow.verifyEveryRowContains(c.last);
    });

    test('AP2494_016_PartialAndLowerCaseVinFindQuotesOnThatVehicle', async ({ page }) => {
        test.setTimeout(10 * 60_000); // three searches, each paged through to the end (~18 pages on 2026-11-19)
        const flow = new QuoteListFlow(page);
        const c = LEFT_ON_DEV.client;
        await flow.openQuoteList('active');
        const unfilteredPages = await flow.readLastPageNumber();
        const id = await flow.findQuoteIdBySearch(c.email);

        let firstIds: string[] | undefined;
        for (const term of ['8W239204', VIN_915, VIN_915.toLowerCase()]) {
            await flow.search(term);
            await flow.verifyNewestFirst();
            const pages = await flow.readLastPageNumber();
            await flow.verifyFewerPagesThan(pages, unfilteredPages, term);
            const ids = await flow.readIdsOnEveryPageContaining(`VIN: ${VIN_915}`);
            await flow.verifyIdsInclude(ids, id, term);
            if (firstIds) await flow.verifySameIdsInSameOrder(ids, firstIds, term);
            else firstIds = ids;
            await flow.openQuoteList('active');
        }
    });

    test('AP2494_017_NoMatchShowsNoQuoteAndNoError', async ({ page }) => {
        const flow = new QuoteListFlow(page);
        await flow.openQuoteList('active');
        const unfilteredPages = await flow.readLastPageNumber();
        const page1Ids = await flow.readRowQuoteIds();

        await flow.search('qzxwv-AP2494-nomatch');
        await flow.verifyNoEntities();
        const boldOnEmptyPage = await flow.countBoldElements();

        const special = `%_'"<b>`;
        await flow.search(special);
        await flow.verifyNoEntities();
        await flow.verifyKeywordBoxHolds(special);
        await flow.verifyTermNotRenderedAsHtml(boldOnEmptyPage);

        await flow.search('');
        await flow.verifyFullListBack(unfilteredPages);
        await flow.verifyKeywordBoxHolds('');
        await flow.verifyPage1Ids(page1Ids);
    });

    test('AP2494_018_ArchivedSearchStaysOnTabAndClearRestoresPaging', async ({ page }) => {
        const flow = new QuoteListFlow(page);
        const activeClient = LEFT_ON_DEV.client;
        await flow.openQuoteList('active');
        await flow.findQuoteIdBySearch(activeClient.email); // the client's quote is on the Active tab

        await flow.openQuoteList('archived');
        await flow.search(LEFT_ON_DEV.archivedTerm, 'archived');
        await flow.verifyTabSelected('Archived');
        await flow.verifyEveryRowContains(LEFT_ON_DEV.archivedTerm);

        await flow.search(activeClient.last, 'archived');
        await flow.verifyNoEntities();

        await flow.search('', 'archived');
        await flow.verifyFullListBack();
        await flow.clickTab('Active', '/quotes');
        await flow.verifyNoKeywordInUrl();
        await flow.verifyTabSelected('Active');
        await flow.verifyNewestFirst();
        await flow.verifyPage2DiffersFromPage1();
    });

    test('AP2494_019_OtherDealershipClientAndVinNotListed', async ({ page }) => {
        const flow = new QuoteListFlow(page);
        const o = LEFT_ON_DEV.otherDealer;
        await flow.openQuoteList('active');
        for (const term of [o.client, o.vin]) {
            await flow.search(term);
            await flow.verifyNoRowMentions(o.contract);
        }
        // The VIN belongs only to Test Dealer 2's Permaplate contract on Dev: this dealer sees nothing.
        await flow.verifyNoEntities();
    });
});
