import { test } from '../../core/fixtures/test-fixtures';
import { config } from '../../data/config';
import { ContractCheckoutFlow, RoadsideSubmitValues } from '../../flows/ContractCheckoutFlow';
import { PermaplateFinancingFlow } from '../../flows/PermaplateFinancingFlow';
import { QuoteCancelProductFlow } from '../../flows/QuoteCancelProductFlow';
import { WarrantyVehicleFormFlow } from '../../flows/WarrantyVehicleFormFlow';
import { CheckoutProduct } from '../../pages/dealerPortal/ContractCheckoutPage';

/**
 * Checkout UX of the five products' Generate Contract pages (AP-2550) — automated from the AP-2550 manual test
 * cases that PASSED on Dev (v2dev) on 2026-11-23.
 * Source: qa-artifacts/3-test-cases/AP2550_TestCases_001-005.md, _006-010.md, _011-014.md
 * Execution: qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2550_2026-11-23.md
 * Not automated: AP2550_011 (FAILED manually — a collapsed financing card shows an error count with no error).
 *
 * Rulings applied: the changed VIN is judged on the vehicle details page only (the quote page's VIN is recorded);
 * headings, the warranty Delivery date placement (Q-015), error-free cards (Q-006), the co-applicant name after a
 * contract (Q-009) and where a contract address lands once its contract exists (Q-010) are recorded as annotations,
 * never asserted.
 *
 * Test data — what each run leaves on Dev:
 *  - AP2550_001 – _005 and _014: nothing. They use the quotes the manual run left with no contract (6989 – 6993,
 *    7001) and post a form the server refuses (empty VIN / owner first name + co-owner last name). Each skips itself
 *    if its quote no longer has the product without a contract.
 *  - AP2550_013: nothing. Read-only on quotes 6994 – 6998 (contracts of the manual run); every POST to a contract
 *    address is aborted.
 *  - AP2550_006 – _009 and _012 (opt-in, ALLOW_CONTRACT_CREATION=true): per test one inventory vehicle (Toyota
 *    Corolla, VIN "2T1BURHE?NC" + 6 digits, then changed to a second such VIN), one client "Check Ux2550-0NN-<stamp>"
 *    (last name then "…-Edit", City "Laval"), one quote and one contract — warranty + invoice (006, 012), Esthetic +
 *    invoice (007), Chubb GAP (008) or creditor (009) at Chubb's test service; 008/009 also a financing and a
 *    co-applicant "Coowner Coapp2550-0NN-<stamp>". The ids are written to the test annotations.
 *  - AP2550_010 (opt-in, ALLOW_AUTOSHIELD_CONTRACTS=true): the same plus one AutoShield roadside contract.
 * None of these records can be deleted by a dealer. Runs on Dev (v2dev) only; the suite skips itself elsewhere.
 */

const allowContracts = (): boolean => process.env.ALLOW_CONTRACT_CREATION === 'true';
const CONTRACT_SKIP = 'Creates a contract (and for warranty / Esthetic an invoice) that cannot be deleted — set ALLOW_CONTRACT_CREATION=true to run';
const AUTOSHIELD_SKIP = 'Creates an AutoShield roadside contract that cannot be deleted — set ALLOW_AUTOSHIELD_CONTRACTS=true to run';

const PERMAPLATE = { term: '10 ans', option: 'Antirouille – Rust+Sound (combo)', cost: 'CA$80.00' };
const ROADSIDE_IN_SERVICE = '2022-06-01';

/** Quotes the manual run left on Dev with the product and no contract (AP2550_001 – _005, _014). */
const REFUSED_QUOTES: Record<string, { quoteId: string; product: CheckoutProduct; terms: string[]; inputs: string[] }> = {
    '001': { quoteId: '6989', product: 'warranty', terms: ['Start Date', 'Sale Price'], inputs: ['dateStart'] },
    '002': { quoteId: '6990', product: 'permaplate', terms: ['Program Term', 'Start Date', 'End date', 'Selected protection products', 'Total'], inputs: [] },
    '003': { quoteId: '6991', product: 'gap', terms: [], inputs: [] },
    '004': { quoteId: '6992', product: 'creditors', terms: [], inputs: [] },
    '005': { quoteId: '6993', product: 'roadside', terms: ['Delivery date', 'Purchase date'], inputs: ['vehicleDeliveredAt', 'purchaseDate'] },
};
const QUOTE_014 = '7001';

/** Contracts the manual run created (AP2550_006 – _010), read by AP2550_013. */
const CONTRACTS_013: { tc: string; quoteId: string; product: CheckoutProduct; contract: string }[] = [
    { tc: '006', quoteId: '6994', product: 'warranty', contract: 'APOP01-863' },
    { tc: '007', quoteId: '6995', product: 'permaplate', contract: 'PNA-0000000049' },
    { tc: '008', quoteId: '6996', product: 'gap', contract: 'AVPG000093' },
    { tc: '009', quoteId: '6997', product: 'creditors', contract: 'AVP000200' },
    { tc: '010', quoteId: '6998', product: 'roadside', contract: 'Contract #2836' },
];

const today = (): string => new Date().toISOString().slice(0, 10);

/** Serial blocks other tickets reserve in test-data (AP-2544 544NNN, AP-2546 546NNN, AP-2550 manual 550NNN). */
const RESERVED_SERIAL_BLOCKS = [544, 546, 550];

/** A 17-character VIN "2T1BURHE?NC" + 6 digits with its check digit (position 9); reserved serial blocks are skipped. */
const corollaVin = (seed: number): string => {
    let serial = seed % 1000000;
    while (RESERVED_SERIAL_BLOCKS.includes(Math.floor(serial / 1000))) serial = (serial + 10000) % 1000000;
    const vin = `2T1BURHE0NC${String(serial).padStart(6, '0')}`.split('');
    const letters = 'ABCDEFGHJKLMNPRSTUVWXYZ';
    const letterValues = [1, 2, 3, 4, 5, 6, 7, 8, 1, 2, 3, 4, 5, 7, 9, 2, 3, 4, 5, 6, 7, 8, 9];
    const value = (c: string): number => /\d/.test(c) ? Number(c) : letterValues[letters.indexOf(c)] ?? 0;
    const weights = [8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2];
    const sum = vin.reduce((acc, c, i) => acc + value(c) * weights[i], 0) % 11;
    vin[8] = sum === 10 ? 'X' : String(sum);
    return vin.join('');
};

/** Fresh records of one contract-creating case: vehicle, client and quote (Build V + Build Q). */
async function buildVehicleAndQuote(page: import('@playwright/test').Page, tc: string, year: string, kilometers: string) {
    const stamp = String(Date.now()).slice(-7);
    const serial = Number(String(Date.now()).slice(-6));
    const vin = corollaVin(serial);
    const newVin = corollaVin(serial + 500000);
    const client = ContractCheckoutFlow.client(tc, stamp);
    const vehicles = new WarrantyVehicleFormFlow(page);
    const quotes = new QuoteCancelProductFlow(page);
    const vehicleId = await vehicles.createVehicle({ vin, make: 'Toyota', model: 'Corolla', year, kilometers, price: '18000' });
    const quoteId = await quotes.createQuoteFromVehicle(vehicleId, client, today(), '22000');
    test.info().annotations.push({ type: 'Records created on Dev', description: `vehicle ${vehicleId} (${vin} → ${newVin}), quote ${quoteId}, client ${client.lastName} (${client.email})` });
    return { stamp, vin, newVin, client, vehicleId, quoteId, quotes };
}

test.describe('Checkout UX of the Generate Contract pages @dealer @AP-2550', () => {
    test.skip(!/v2dev\./.test(config.baseUrl), 'AP-2550 automation runs on Dev (v2dev) only — the environment the cases passed on');

    // ── AP2550_001 – _005: an empty VIN is refused, shown and counted; contract fields in the summary ──

    const refusedCases: [string, string][] = [
        ['001', 'ExtendedWarrantyContractPageSummaryFieldsAndEmptyVinRefusedShownAndCounted'],
        ['002', 'EstheticProtectionContractPageSummaryFieldsAndEmptyVinRefusedShownAndCounted'],
        ['003', 'GapInsuranceContractPageSummaryExistsAndEmptyVinRefusedShownAndCounted'],
        ['004', 'CreditorInsuranceContractPageSummaryExistsAndEmptyVinRefusedShownAndCounted'],
        ['005', 'RoadsideContractPagePurchaseAndDeliveryDatesInSummaryAndEmptyVinRefusedShownAndCounted'],
    ];

    for (const [tc, title] of refusedCases) {
        test(`AP2550_${tc}_${title}`, async ({ dealerUser, page }) => {
            const { quoteId, product, terms, inputs } = REFUSED_QUOTES[tc];
            const checkout = new ContractCheckoutFlow(page);
            const roadside: RoadsideSubmitValues | undefined = product === 'roadside'
                ? { stockNumber: `STK2550${tc}`, homePhone: '514-555-0550', inServiceDate: ROADSIDE_IN_SERVICE } : undefined;

            await dealerUser.loginToDealerPortal();
            test.skip(!(await checkout.isUsableWithoutContract(quoteId, product)),
                `Quote ${quoteId} (AP-2550 manual run) no longer has its product without a contract — pick another AP-2550 quote`);

            const opened = await checkout.openFromRowMenu(quoteId, product);
            await checkout.verifySummaryHolds(product, terms, inputs);
            if (product === 'warranty') await checkout.recordDeliveryDatePlacement(product);
            const lastName = await checkout.fieldLocator(product, 'ownerLastName').inputValue();
            const startDate = product === 'warranty' ? await checkout.fieldLocator(product, 'dateStart').inputValue() : '';

            await checkout.submitWithEmptyVin(opened, roadside);
            await checkout.verifyFieldError(product, 'vehicleVIN');
            await checkout.verifyFieldValue(product, 'ownerLastName', lastName);
            if (product === 'warranty') await checkout.verifyFieldValue(product, 'dateStart', startDate);
            await checkout.verifyFinancingCompanyKept(product);
            if (roadside) {
                await checkout.verifyFieldValue(product, 'stockNumber', roadside.stockNumber);
                await checkout.verifyFieldValue(product, 'ownerTelHome', roadside.homePhone);
                await checkout.verifyFieldValue(product, 'inServiceDate', roadside.inServiceDate);
            }
            await checkout.verifyHiddenVinShown(opened);
            await checkout.verifyCardCounts(product, [{ field: 'vehicleVIN', count: 1 }]);
            await checkout.verifyRowHasNoContract(quoteId, product);
            await checkout.verifyNoServerError();
        });
    }

    // ── AP2550_006 – _010: a corrected VIN and owner (and co-owner) are saved with the contract ──

    test('AP2550_006_ExtendedWarrantyContractWithCorrectedVinAndOwnerSavesBothOnVehicleAndClient', async ({ dealerUser, page }) => {
        test.skip(!allowContracts(), CONTRACT_SKIP);
        test.setTimeout(360000);
        const checkout = new ContractCheckoutFlow(page);

        await dealerUser.loginToDealerPortal();
        const r = await buildVehicleAndQuote(page, '006', '2023', '12000');
        await checkout.addFirstWarranty(r.quoteId, '1500');
        const opened = await checkout.openFromRowMenu(r.quoteId, 'warranty');
        const edited = `${r.client.lastName}-Edit`;
        await checkout.typeEdits(opened, { vin: r.newVin, ownerLastName: edited, ownerCity: 'Laval' });
        await checkout.submitAccepted(opened);
        await checkout.verifyVehicleVin(r.vehicleId, r.newVin);
        await checkout.verifyQuoteClient(r.quoteId, `Check ${edited}`, r.vin, r.newVin);
        await checkout.verifyClientForm(r.quoteId, edited, 'Laval');
        await checkout.verifyNoServerError();
    });

    test('AP2550_007_EstheticProtectionContractWithCorrectedVinAndOwnerSavesBothOnVehicleAndClient', async ({ dealerUser, page }) => {
        test.skip(!allowContracts(), CONTRACT_SKIP);
        test.setTimeout(360000);
        const checkout = new ContractCheckoutFlow(page);
        const permaplate = new PermaplateFinancingFlow(page);

        await dealerUser.loginToDealerPortal();
        const r = await buildVehicleAndQuote(page, '007', '2023', '12000');
        await permaplate.selectPermaplate(r.quoteId, PERMAPLATE.term, PERMAPLATE.option, PERMAPLATE.cost);
        const opened = await checkout.openFromRowMenu(r.quoteId, 'permaplate');
        const edited = `${r.client.lastName}-Edit`;
        await checkout.typeEdits(opened, { vin: r.newVin, ownerLastName: edited, ownerCity: 'Laval' });
        await checkout.submitAccepted(opened);
        await checkout.verifyVehicleVin(r.vehicleId, r.newVin);
        await checkout.verifyQuoteClient(r.quoteId, `Check ${edited}`, r.vin, r.newVin);
        await checkout.verifyClientForm(r.quoteId, edited, 'Laval');
        await checkout.verifyNoServerError();
    });

    for (const [tc, product, title] of [
        ['008', 'gap', 'GapContractWithCorrectedVinOwnerAndCoOwnerSavesVinAndOwnerCoOwnerEditable'],
        ['009', 'creditors', 'CreditorContractWithCorrectedVinOwnerAndCoOwnerSavesVinAndOwnerCoOwnerEditable'],
    ] as [string, CheckoutProduct, string][]) {
        test(`AP2550_${tc}_${title}`, async ({ dealerUser, page }) => {
            test.skip(!allowContracts(), CONTRACT_SKIP);
            test.setTimeout(420000);
            const checkout = new ContractCheckoutFlow(page);

            await dealerUser.loginToDealerPortal();
            const r = await buildVehicleAndQuote(page, tc, '2023', '12000');
            const coApp = `Coapp2550-${tc}-${r.stamp}`;
            await checkout.addFinancing(r.quoteId);
            await checkout.addCoApplicant(r.quoteId, 'Coowner', coApp);
            if (product === 'gap') await r.quotes.addGap(r.quoteId, '60');
            else await r.quotes.addCreditorInsurance(r.quoteId);
            const opened = await checkout.openFromRowMenu(r.quoteId, product);
            await checkout.verifyCoOwnerPrefilled(product, 'Coowner', coApp);
            const edited = `${r.client.lastName}-Edit`;
            await checkout.typeEdits(opened, { vin: r.newVin, ownerLastName: edited, ownerCity: 'Laval', coOwnerLastName: `${coApp}-Edit` });
            await checkout.submitAccepted(opened);
            await checkout.verifyVehicleVin(r.vehicleId, r.newVin);
            await checkout.verifyQuoteClient(r.quoteId, `Check ${edited}`, r.vin, r.newVin);
            await checkout.verifyCoApplicantName(r.quoteId, coApp, `${coApp}-Edit`);
            await checkout.verifyClientForm(r.quoteId, edited, 'Laval');
            await checkout.verifyNoServerError();
        });
    }

    test('AP2550_010_RoadsideContractWithCorrectedVinAndOwnerSavesBothOnVehicleAndClient', async ({ dealerUser, page }) => {
        test.skip(process.env.ALLOW_AUTOSHIELD_CONTRACTS !== 'true', AUTOSHIELD_SKIP);
        test.setTimeout(420000);
        const checkout = new ContractCheckoutFlow(page);

        await dealerUser.loginToDealerPortal();
        const r = await buildVehicleAndQuote(page, '010', '2022', '15000');
        await checkout.addRoadsideProduct(r.quoteId, 'Toyota', 'Corolla', '250');
        const opened = await checkout.openFromRowMenu(r.quoteId, 'roadside');
        const edited = `${r.client.lastName}-Edit`;
        await checkout.typeEdits(opened, { vin: r.newVin, ownerLastName: edited, ownerCity: 'Laval' });
        const contract = await checkout.submitAccepted(opened, { stockNumber: `STK2550${r.stamp}`, homePhone: '514-555-0550', inServiceDate: ROADSIDE_IN_SERVICE });
        await checkout.recordAutoShieldContract(r.quoteId, contract, r.newVin);
        await checkout.verifyVehicleVin(r.vehicleId, r.newVin);
        await checkout.verifyQuoteClient(r.quoteId, `Check ${edited}`, r.vin, r.newVin);
        await checkout.verifyClientForm(r.quoteId, edited, 'Laval');
        await checkout.verifyNoServerError();
    });

    // ── AP2550_012: a corrected VIN survives a refused submit and is saved with the next one ──

    test('AP2550_012_WarrantyContractPageKeepsCorrectedVinThroughRefusedSubmitAndSavesItOnNextSubmit', async ({ dealerUser, page }) => {
        test.skip(!allowContracts(), CONTRACT_SKIP);
        test.setTimeout(360000);
        const checkout = new ContractCheckoutFlow(page);

        await dealerUser.loginToDealerPortal();
        const r = await buildVehicleAndQuote(page, '012', '2023', '12000');
        await checkout.addFirstWarranty(r.quoteId, '1500');
        const opened = await checkout.openFromRowMenu(r.quoteId, 'warranty');
        await checkout.typeEdits(opened, { vin: r.newVin, ownerLastName: '' });
        await checkout.submitWithEmptyFields(opened, []);
        await checkout.verifyFieldError('warranty', 'ownerLastName');
        await checkout.verifyCardCounts('warranty', [{ field: 'ownerLastName', count: 1 }]);
        await checkout.recordCardOf('warranty', 'vehicleVIN', 'Vehicle card once its VIN is valid');
        await checkout.verifyVinKept('warranty', r.newVin);
        const edited = `${r.client.lastName}-Edit`;
        await checkout.typeIntoField('warranty', 'ownerLastName', edited);
        await checkout.submitAccepted(opened);
        await checkout.verifyVehicleVin(r.vehicleId, r.newVin);
        await checkout.verifyClientForm(r.quoteId, edited);
        await checkout.verifyNoServerError();
    });

    // ── AP2550_013: each contract address after its contract exists (read only) ──

    test('AP2550_013_AfterEachProductsContractExistsItsContractPageAddressOpensWithoutAnError', async ({ dealerUser, page }) => {
        test.setTimeout(240000);
        const checkout = new ContractCheckoutFlow(page);
        await checkout.blockContractPosts();

        await dealerUser.loginToDealerPortal();
        const present: typeof CONTRACTS_013 = [];
        for (const c of CONTRACTS_013) {
            if (await checkout.isContractOnRow(c.quoteId, c.product, c.contract)) present.push(c);
            else test.info().annotations.push({ type: `AP2550_${c.tc} part`, description: `not run — quote ${c.quoteId} no longer shows ${c.contract}` });
        }
        test.skip(present.length === 0, 'No contract from AP2550_006 – _010 is left on Dev');

        for (const c of present) await checkout.openContractAddressAfterContract(c.quoteId, c.product);
        for (const c of present) await checkout.verifyOneContract(c.quoteId, c.product, c.contract);
        await checkout.verifyNoServerError();
    });

    // ── AP2550_014: owner and co-owner fields emptied — one count on each of the two cards ──

    test('AP2550_014_GapContractPageWithOwnerAndCoOwnerFieldEmptiedCountsOneErrorOnEachCard', async ({ dealerUser, page }) => {
        const checkout = new ContractCheckoutFlow(page);

        await dealerUser.loginToDealerPortal();
        test.skip(!(await checkout.isUsableWithoutContract(QUOTE_014, 'gap')),
            `Quote ${QUOTE_014} (AP-2550 manual run) no longer has its GAP product without a contract — pick another AP-2550 quote`);

        const opened = await checkout.openFromRowMenu(QUOTE_014, 'gap');
        const ownerLastName = await checkout.fieldLocator('gap', 'ownerLastName').inputValue();
        const coOwnerFirstName = await checkout.fieldLocator('gap', 'coOwnerFirstName').inputValue();
        await checkout.submitWithEmptyFields(opened, ['ownerFirstName', 'coOwnerLastName']);
        await checkout.verifyFieldError('gap', 'ownerFirstName');
        await checkout.verifyFieldError('gap', 'coOwnerLastName');
        await checkout.verifyFieldValue('gap', 'ownerLastName', ownerLastName);
        await checkout.verifyFieldValue('gap', 'coOwnerFirstName', coOwnerFirstName);
        await checkout.verifyCardCounts('gap', [{ field: 'ownerFirstName', count: 1 }, { field: 'coOwnerLastName', count: 1 }]);
        await checkout.recordCardHeadings('gap');
        await checkout.verifyRowHasNoContract(QUOTE_014, 'gap');
        await checkout.verifyNoServerError();
    });
});
