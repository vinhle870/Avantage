import { test } from '../../core/fixtures/test-fixtures';
import { config } from '../../data/config';
import { QuoteClient } from '../../data/dealer-portal';
import { QuoteCancelProductFlow } from '../../flows/QuoteCancelProductFlow';
import { RoadsideGenerateContractFlow, RoadsideProduct } from '../../flows/RoadsideGenerateContractFlow';
import { WarrantyVehicleFormFlow } from '../../flows/WarrantyVehicleFormFlow';

/**
 * Roadside Generate Contract page (bug AP-2518: HTTP 500 / "Loading..." on opening it) — automated from the
 * AP-2518 manual test cases that PASSED on Dev (v2dev) on 2026-11-19.
 * Source: qa-artifacts/3-test-cases/AP2518_TestCases_001-005.md
 * Execution: qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2518_2026-11-19.md
 * Not automated: AP2518_005 and AP2518_006 (retired, SKIPPED — never run manually).
 *
 * What each run leaves on Dev (dealers cannot delete quotes or AutoShield contracts):
 *  - AP2518_001: one client and one quote on vehicle 915 with a roadside product, no contract.
 *  - AP2518_002: one client and one quote on vehicle 915 and one AutoShield contract on VIN 1FAHP35NX8W239204
 *    (the case exists to test generating a contract on a VIN that already has contracts).
 *  - AP2518_003: one inventory vehicle (Toyota Corolla 2022, new VIN 2T1BURHE0NC + 6 digits), one client, one quote and
 *    one AutoShield contract.
 *  - AP2518_004: nothing — read-only on the first usable earlier-failing quote (6479 on 2026-11-19); every POST to
 *    the contract page is aborted. AP2518_001 aborts them too.
 * Runs on Dev (v2dev) only, where the cases were executed; the suite skips itself elsewhere.
 * AP2518_002 and AP2518_003 also skip unless ALLOW_AUTOSHIELD_CONTRACTS=true, because each creates an AutoShield contract that cannot be deleted.
 */

const VEHICLE_915 = { id: '915', vin: '1FAHP35NX8W239204' };
const TIER = 'Protection Hasards PNEU + ROUE | Standard | 12 months | 200$';
const FORD_FOCUS: RoadsideProduct = { make: 'Ford', model: 'Focus', year: '2008', tier: TIER, salePrice: '25000' };
const TOYOTA_COROLLA: RoadsideProduct = { make: 'Toyota', model: 'Corolla', year: '2022', tier: TIER, salePrice: '250' };
/** Earlier-failing quotes, in the order AP2518_004 step 1 tries them. Never 6597 (it holds contract 2782). */
const EARLIER_FAILING_QUOTES = ['6479', '6480', '6568', '6569', '6570', '6571', '6572', '6573'];

const today = (): string => new Date().toISOString().slice(0, 10);

/** A valid 17-character VIN for a 2022 Toyota Corolla ("2T1BURHE?NC" + 6 random digits) with its check digit. */
const newCorollaVin = (): string => {
    const serial = String(Date.now()).slice(-6);
    const vin = `2T1BURHE0NC${serial}`.split('');
    const value = (c: string): number => /\d/.test(c) ? Number(c)
        : 'ABCDEFGHJKLMNPRSTUVWXYZ'.indexOf(c) >= 0 ? [1, 2, 3, 4, 5, 6, 7, 8, 1, 2, 3, 4, 5, 7, 9, 2, 3, 4, 5, 6, 7, 8, 9][
            'ABCDEFGHJKLMNPRSTUVWXYZ'.indexOf(c)] : 0;
    const weights = [8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2];
    const sum = vin.reduce((acc, c, i) => acc + value(c) * weights[i], 0) % 11;
    vin[8] = sum === 10 ? 'X' : String(sum);
    return vin.join('');
};

const newClient = (tc: string, telHome: string, telWork: string): QuoteClient => {
    const stamp = Date.now();
    return {
        email: `qa.ap2518.${tc}.${stamp}@yopmail.com`,
        firstName: 'Retest',
        lastName: `Roadside2518-${tc}-${stamp}`,
        secondaryOwnerOrCompany: '',
        distributorName: '',
        address: '300 Rue Test',
        address2: '',
        city: 'Montréal',
        province: 'Québec',
        postalCode: 'H2X 1Y4',
        telHome,
        telWork,
        indianStatusCertificate: '',
        driversLicense: '',
    };
};

test.describe('Roadside Generate Contract @dealer @AP-2518', () => {
    test.skip(!/v2dev\./.test(config.baseUrl), 'AP-2518 automation runs on Dev (v2dev) only — the environment the cases passed on');

    test('AP2518_001_RoadsideContractPageOpensFromTheMenuAndByItsAddressOnANewQuoteForVehicle915', async ({ dealerUser, page }) => {
        const quotes = new QuoteCancelProductFlow(page);
        const roadside = new RoadsideGenerateContractFlow(page);
        await roadside.blockContractPosts();

        await dealerUser.loginToDealerPortal();
        const quoteId = await quotes.createQuoteFromVehicle(VEHICLE_915.id, newClient('001', '514-555-0518', '514-555-0519'), today(), '20000');
        await roadside.addRoadsideProduct(quoteId, FORD_FOCUS);
        await roadside.openFromRowMenu(quoteId, TIER);
        await roadside.openByAddress(quoteId, TIER);
        await roadside.verifyNoServerError();
    });

    test('AP2518_002_GeneratingARoadsideContractForVehicle915WhoseVinAlreadyHasContractsGivesAContract', async ({ dealerUser, page }) => {
        test.skip(process.env.ALLOW_AUTOSHIELD_CONTRACTS !== 'true', 'Creates an AutoShield roadside contract that cannot be deleted — set ALLOW_AUTOSHIELD_CONTRACTS=true to run');
        test.setTimeout(240000);
        const quotes = new QuoteCancelProductFlow(page);
        const roadside = new RoadsideGenerateContractFlow(page);

        await dealerUser.loginToDealerPortal();
        const quoteId = await quotes.createQuoteFromVehicle(VEHICLE_915.id, newClient('002', '514-555-0518', '514-555-0519'), today(), '20000');
        await roadside.addRoadsideProduct(quoteId, FORD_FOCUS);
        await roadside.openFromRowMenu(quoteId, TIER);
        await roadside.generateContract(quoteId, { stockNumber: 'STK2518-002', inServiceDate: '2008-06-01', homePhone: '514-555-0518' });
        await roadside.verifyContractOnRow(quoteId);
        await roadside.verifyNoServerError();
    });

    test('AP2518_003_ADealerGeneratesARoadsideContractForANewVehicleWithNoEarlierRoadsideContract', async ({ dealerUser, page }) => {
        test.skip(process.env.ALLOW_AUTOSHIELD_CONTRACTS !== 'true', 'Creates an AutoShield roadside contract that cannot be deleted — set ALLOW_AUTOSHIELD_CONTRACTS=true to run');
        test.setTimeout(240000);
        const vehicles = new WarrantyVehicleFormFlow(page);
        const quotes = new QuoteCancelProductFlow(page);
        const roadside = new RoadsideGenerateContractFlow(page);
        const vin = newCorollaVin();

        await dealerUser.loginToDealerPortal();
        const vehicleId = await vehicles.createVehicle({
            vin, make: 'Toyota', model: 'Corolla', year: '2022', kilometers: '15000', price: '20000',
        });
        const quoteId = await quotes.createQuoteFromVehicle(vehicleId, newClient('003', '514-555-0538', '514-555-0539'), today(), '20000');
        await roadside.addRoadsideProduct(quoteId, TOYOTA_COROLLA);
        await roadside.openFromRowMenu(quoteId, TIER);
        await roadside.generateContract(quoteId, { stockNumber: 'STK2518-003', inServiceDate: '2022-06-01', homePhone: '514-555-0538' });
        const contractId = await roadside.verifyContractOnRow(quoteId);
        await roadside.verifyContractListed(contractId, vin);
        await roadside.verifyNoServerError();
    });

    test('AP2518_004_RoadsideContractPageOpensWithoutAnErrorOnAQuoteThatReturnedHttp500EarlierInNovember', async ({ dealerUser, page }) => {
        const roadside = new RoadsideGenerateContractFlow(page);
        await roadside.blockContractPosts();

        await dealerUser.loginToDealerPortal();
        let quoteId = '';
        const checked: string[] = [];
        for (const candidate of EARLIER_FAILING_QUOTES) {
            const usable = await roadside.isUsableForReadOnlyCheck(candidate);
            checked.push(`${candidate}: ${usable ? 'usable' : 'not usable'}`);
            if (usable) { quoteId = candidate; break; }
        }
        test.info().annotations.push({ type: 'Candidates checked', description: checked.join(', ') });
        test.skip(quoteId === '', `No earlier-failing quote with a roadside product and no contract is left on Dev (${checked.join(', ')})`);

        await roadside.verifyRowHasNoContract(quoteId);
        await roadside.openFromRowMenu(quoteId, TIER);
        await roadside.openByAddress(quoteId, TIER);
        await roadside.verifyNoServerError();
        await roadside.verifyRowHasNoContract(quoteId);
    });
});
