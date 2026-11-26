import { test } from '../../core/fixtures/test-fixtures';
import { config } from '../../data/config';
import { QuoteClient } from '../../data/dealer-portal';
import { QuoteCancelProductFlow } from '../../flows/QuoteCancelProductFlow';
import { RoadsideContractSectionsFlow } from '../../flows/RoadsideContractSectionsFlow';
import { RoadsideGenerateContractFlow, RoadsideProduct } from '../../flows/RoadsideGenerateContractFlow';
import { WarrantyVehicleFormFlow } from '../../flows/WarrantyVehicleFormFlow';

/**
 * Roadside contract page section names (bug AP-2553: "Product Summary" and "Owner identification" shown, no
 * "Financing information") — automated from the AP-2553 manual test cases that PASSED on Dev (v2dev) on 2026-11-19.
 * Source: qa-artifacts/3-test-cases/AP2553_TestCases_001-003.md
 * Execution: qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2553_2026-11-19.md
 *
 * Asserted (the bug's Expected line): "Owner information" and no "Owner identification"; "Program Summary" with the
 * Generate Contract button; "Financing information" on the financing + GAP quote (AP2553_002); HTTP 200 on the page.
 * Record-only: the financing section on the roadside-only quotes, the empty "Financing information" legend, columns,
 * the vehicle section's name and the financing values. "Product Summary" is never asserted.
 *
 * Read-only on the contract page: every POST to road-side-protection-create-contract is aborted and nothing is
 * submitted, so no AutoShield contract is created.
 * What each run leaves on Dev (dealers cannot delete vehicles or quotes), per test: one inventory vehicle (Toyota
 * Corolla 2022, new VIN 2T1BURHE?NC + 6 digits), one client and one quote with a roadside product (CA$250.00, no
 * contract); AP2553_001 and AP2553_002 add a financing; AP2553_002 adds a GAP insurance quote (no GAP contract).
 * Runs on Dev (v2dev) only, where the cases were executed; the suite skips itself elsewhere.
 */

const TIER = 'Protection Hasards PNEU + ROUE | Standard | 12 months | 200$';
const TOYOTA_COROLLA: RoadsideProduct = { make: 'Toyota', model: 'Corolla', year: '2022', tier: TIER, salePrice: '250' };

const today = (): string => new Date().toISOString().slice(0, 10);

/** A valid 17-character VIN for a 2022 Toyota Corolla ("2T1BURHE?NC" + 6 digits from the clock) with its check digit. */
const newCorollaVin = (): string => {
    const vin = `2T1BURHE0NC${String(Date.now()).slice(-6)}`.split('');
    const letters = 'ABCDEFGHJKLMNPRSTUVWXYZ';
    const letterValues = [1, 2, 3, 4, 5, 6, 7, 8, 1, 2, 3, 4, 5, 7, 9, 2, 3, 4, 5, 6, 7, 8, 9];
    const value = (c: string): number => /\d/.test(c) ? Number(c) : letterValues[letters.indexOf(c)] ?? 0;
    const weights = [8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2];
    const sum = vin.reduce((acc, c, i) => acc + value(c) * weights[i], 0) % 11;
    vin[8] = sum === 10 ? 'X' : String(sum);
    return vin.join('');
};

/** The cases' client: Roadside Owner2553-{NNN}, unique per run. */
const newClient = (nnn: string): QuoteClient => {
    const stamp = Date.now();
    return {
        email: `qa.ap2553.${nnn}.${stamp}@yopmail.com`,
        firstName: 'Roadside',
        lastName: `Owner2553-${nnn}-${stamp}`,
        secondaryOwnerOrCompany: '',
        distributorName: '',
        address: '300 Rue Test',
        address2: '',
        city: 'Montréal',
        province: 'Québec',
        postalCode: 'H2X 1Y4',
        telHome: '5145550501',
        telWork: '5145550502',
        indianStatusCertificate: '',
        driversLicense: '',
    };
};

test.describe('Roadside contract page sections @dealer @AP-2553', () => {
    test.skip(!/v2dev\./.test(config.baseUrl), 'AP-2553 automation runs on Dev (v2dev) only — the environment the cases passed on');
    test.setTimeout(240000);

    let vehicles: WarrantyVehicleFormFlow;
    let quotes: QuoteCancelProductFlow;
    let roadside: RoadsideGenerateContractFlow;
    let sections: RoadsideContractSectionsFlow;

    test.beforeEach(async ({ page }) => {
        vehicles = new WarrantyVehicleFormFlow(page);
        quotes = new QuoteCancelProductFlow(page);
        roadside = new RoadsideGenerateContractFlow(page);
        sections = new RoadsideContractSectionsFlow(page, roadside);
        await roadside.blockContractPosts();
    });

    /** Step 1 of every case: a new inventory vehicle, then a client and a quote on it. Returns the quote id. */
    const buildQuote = async (nnn: string): Promise<string> => {
        const vehicleId = await vehicles.createVehicle({
            vin: newCorollaVin(), make: 'Toyota', model: 'Corolla', year: '2022', kilometers: '15000', price: '20000',
        });
        return sections.createQuoteFromVehicle(vehicleId, newClient(nnn), today(), '20000');
    };

    test('AP2553_001_RoadsideContractPageForAFinancedRoadsideOnlyQuoteShowsOwnerInformationAndProgramSummaryWithItsButton', async ({ dealerUser }) => {
        await dealerUser.loginToDealerPortal();
        const quoteId = await buildQuote('001');
        await sections.addFinancing(quoteId);
        await roadside.addRoadsideProduct(quoteId, TOYOTA_COROLLA);
        await sections.verifyNoInsurance(quoteId, false);

        await sections.openContractPage(quoteId, TIER);
        await sections.verifyOwnerInformation();
        await sections.verifyProgramSummaryWithButton();
        await sections.recordSections();
    });

    test('AP2553_002_OnAQuoteWithAFinancingAndAGapInsuranceQuoteTheRoadsideContractPageShowsAFinancingInformationSection', async ({ dealerUser }) => {
        await dealerUser.loginToDealerPortal();
        const quoteId = await buildQuote('002');
        await sections.addFinancing(quoteId);
        await quotes.addGap(quoteId, '60');
        await roadside.addRoadsideProduct(quoteId, TOYOTA_COROLLA);
        await sections.verifyGapQuoteWithoutContract(quoteId);

        await sections.openContractPage(quoteId, TIER);
        await sections.verifyFinancingInformation();
        await sections.verifyOwnerInformation();
        await sections.verifyProgramSummaryWithButton();
        await sections.recordSections();
    });

    test('AP2553_003_OnARoadsideOnlyQuoteWithNoFinancingTheRoadsideContractPageShowsOwnerInformationAndProgramSummary', async ({ dealerUser }) => {
        await dealerUser.loginToDealerPortal();
        const quoteId = await buildQuote('003');
        await roadside.addRoadsideProduct(quoteId, TOYOTA_COROLLA);
        await sections.verifyNoInsurance(quoteId, true);

        await sections.openContractPage(quoteId, TIER);
        await sections.verifyOwnerInformation();
        await sections.verifyProgramSummaryWithButton();
        await sections.recordSections();
    });
});
