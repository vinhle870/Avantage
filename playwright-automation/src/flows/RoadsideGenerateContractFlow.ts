import { expect, Page, Response, test } from '@playwright/test';
import { QuoteProductSummaryPage } from '../pages/dealerPortal/QuoteProductSummaryPage';
import { RoadSideProtectionPage } from '../pages/dealerPortal/RoadSideProtectionPage';
import { RoadsideContractPage } from '../pages/dealerPortal/RoadsideContractPage';
import { RoadSideProtectionFlow } from './RoadSideProtectionFlow';

/** The roadside product the AP-2518 cases put on a quote. */
export interface RoadsideProduct {
    make: string;
    model: string;
    year: string;
    tier: string;
    salePrice: string;
}

/** The three values the roadside contract form needs typed on Dev. */
export interface RoadsideContractValues {
    stockNumber: string;
    inServiceDate: string;
    homePhone: string;
}

const CREATE_CONTRACT = 'road-side-protection-create-contract';
const CONTRACT_ON_ROW = /Contract #\s*(\d+)/;

/**
 * Roadside Generate Contract page (AP-2518 bug re-test): the page opens from the Roadside Protection row's
 * ⋯ menu and by its address with no HTTP 500, and a dealer can generate the contract.
 * Added in its own file; the login stays in DealerFlow.loginToDealerPortal(), the quote is built with
 * QuoteCancelProductFlow.createQuoteFromVehicle() and the modal's vehicle step uses RoadSideProtectionFlow.
 *
 * Page-open rule (AP2518 test cases, scope note): the page passes only when it is the roadside contract form
 * of this quote — the form posts to this quote's address, shows the quote's Road Side Protection Option and a
 * Generate Contract submit — with no 5xx, no technical-error page and no dialog left on "Loading...". The
 * heading text is recorded, never judged; layout is not judged (the check-out Stories own it).
 *
 * Writes to Dev: addRoadsideProduct() saves a roadside product on the quote; generateContract() creates an
 * AutoShield contract, which cannot be deleted. blockContractPosts() aborts every POST to the contract page
 * for the read-only cases.
 */
export class RoadsideGenerateContractFlow {
    private readonly summary: QuoteProductSummaryPage;
    private readonly modal: RoadSideProtectionPage;
    private readonly contract: RoadsideContractPage;
    private readonly roadSide: RoadSideProtectionFlow;
    private readonly serverErrors: string[] = [];

    constructor(private readonly page: Page) {
        this.summary = new QuoteProductSummaryPage(page);
        this.modal = new RoadSideProtectionPage(page);
        this.contract = new RoadsideContractPage(page);
        this.roadSide = new RoadSideProtectionFlow(page);
        page.on('response', (r) => {
            if (r.url().includes(CREATE_CONTRACT) && r.status() >= 500) {
                this.serverErrors.push(`${r.request().method()} ${new URL(r.url()).pathname} => ${r.status()}`);
            }
        });
    }

    /** Safety net for the read-only cases: any POST to the contract page is aborted, so no contract can be made. */
    async blockContractPosts(): Promise<void> {
        await this.page.route(`**/${CREATE_CONTRACT}**`, (route) =>
            route.request().method() === 'POST' ? route.abort() : route.continue());
    }

    // ── Quote and its roadside product ───────────────────────────────────────

    async openQuoteDetails(quoteId: string): Promise<void> {
        await test.step(`Dealer opens quote ${quoteId}`, async () => {
            const response = await this.page.goto(`/quote/${quoteId}/details?_locale=en`);
            expect(response?.status() ?? 0, `GET /quote/${quoteId}/details status`).toBeLessThan(400);
            await expect(this.summary.lblHeading, 'Quote heading').toContainText(`#${quoteId}`);
            await expect(this.summary.lblErrorText, 'No error page').toHaveCount(0);
        });
    }

    /** "+" on the Roadside Protection row → Make / Model (Year from the vehicle) → Continue → tier, price → Save. */
    async addRoadsideProduct(quoteId: string, product: RoadsideProduct): Promise<void> {
        await test.step(`Dealer adds the roadside product ${product.make} ${product.model} ${product.year}, `
            + `"${product.tier}" at ${product.salePrice}`, async () => {
            await this.roadSide.openRoadSideModal(quoteId);
            await expect(this.modal.txtRsYear, 'Year pre-filled from the vehicle').toHaveValue(product.year);
            // A VIN the roadside provider already knows (vehicle 915) opens straight on "Product info" with the vehicle
            // form folded; a new VIN needs Make / Model and Continue first.
            if (await this.contract.lblModalTiers.count() === 0) {
                await this.roadSide.chooseMakeAndReadModels(quoteId, product.make);
                await this.roadSide.chooseModel(product.model);
                await this.modal.btnRsContinue.click();
            } else {
                test.info().annotations.push({ type: 'Roadside modal', description: 'Opened on "Product info" — vehicle step folded, not re-submitted' });
            }
            await expect(this.contract.lblModalTier(product.tier), `Tier "${product.tier}" offered`).toHaveCount(1, { timeout: 30000 });
            await this.contract.chooseModalTier(product.tier);
            await this.contract.saveModalProduct(product.salePrice);
            await expect(this.page, 'Save returns to the quote page').toHaveURL(new RegExp(`/quote/${quoteId}/details`), { timeout: 30000 });
            await expect(this.contract.mdlOpen, 'Modal closed').toHaveCount(0, { timeout: 30000 });
            const flashes = (await this.summary.lblAlerts.allInnerTexts()).map(t => t.replace(/\s+/g, ' ').trim());
            test.info().annotations.push({ type: 'Flash after the roadside Save (record only)', description: flashes.join(' || ') || '—' });
            await this.verifyRowHasNoContract(quoteId);
        });
    }

    /** Saved state the cases rest on: the Roadside Protection row has a price, a ⋯ menu with Generate Contract and no contract. */
    async verifyRowHasNoContract(quoteId: string): Promise<void> {
        await test.step(`Quote ${quoteId}: the Roadside Protection row has a price, a ⋯ menu and no "Contract #"`, async () => {
            await this.openQuoteDetails(quoteId);
            await expect(this.summary.row('roadside'), 'Roadside Protection row').toHaveCount(1);
            await expect(this.summary.rowAmount('roadside'), 'Roadside row shows a price').toContainText(/CA\$[\d,]+\.\d{2}/);
            await expect(this.summary.btnRowMenu('roadside'), 'Roadside row ⋯ menu').toHaveCount(1);
            await expect(this.contract.lnkGenerateContract(quoteId), 'Generate Contract in the ⋯ menu').toHaveCount(1);
            await expect(this.summary.row('roadside'), 'No contract on the row').not.toContainText(CONTRACT_ON_ROW);
        });
    }

    /** True when the quote can serve the read-only check: its page opens and its Roadside row has ⋯ and no contract. */
    async isUsableForReadOnlyCheck(quoteId: string): Promise<boolean> {
        const response = await this.page.goto(`/quote/${quoteId}/details?_locale=en`);
        if ((response?.status() ?? 0) >= 400 || await this.summary.lblErrorText.count() > 0) return false;
        if (await this.summary.row('roadside').count() !== 1) return false;
        if (CONTRACT_ON_ROW.test(await this.summary.row('roadside').innerText())) return false;
        return await this.contract.lnkGenerateContract(quoteId).count() === 1;
    }

    // ── Opening the contract page ────────────────────────────────────────────

    /** ⋯ → Generate Contract on the Roadside Protection row; the page must meet the page-open rule. */
    async openFromRowMenu(quoteId: string, tier: string): Promise<void> {
        await test.step(`Dealer opens ⋯ → Generate Contract on the Roadside Protection row of quote ${quoteId}`, async () => {
            const loaded = this.page.waitForResponse(r =>
                r.url().includes(`/quote/${quoteId}/${CREATE_CONTRACT}`) && r.request().method() === 'GET', { timeout: 30000 });
            await this.summary.openRowMenu('roadside');
            await this.contract.clickGenerateContractLink(quoteId);
            await this.verifyPageOpenRule(quoteId, tier, await loaded, 'menu');
        });
    }

    /** Opens the quote, then types /quote/{id}/road-side-protection-create-contract; the page must meet the page-open rule. */
    async openByAddress(quoteId: string, tier: string): Promise<void> {
        await test.step(`Dealer types /quote/${quoteId}/${CREATE_CONTRACT} in the address bar`, async () => {
            await this.openQuoteDetails(quoteId);
            const response = await this.page.goto(`/quote/${quoteId}/${CREATE_CONTRACT}?_locale=en`);
            expect(response, 'The address answered').not.toBeNull();
            await this.verifyPageOpenRule(quoteId, tier, response as Response, 'address');
        });
    }

    private async verifyPageOpenRule(quoteId: string, tier: string, response: Response, via: string): Promise<void> {
        await test.step(`VERIFICATION POINT: the roadside contract form of quote ${quoteId} opened (${via})`, async () => {
            const hops: string[] = [];
            for (let req = response.request(); req; req = req.redirectedFrom() as typeof req) {
                const r = await req.response();
                hops.unshift(`${req.method()} ${new URL(req.url()).pathname}${new URL(req.url()).search} => ${r?.status() ?? '—'}`);
            }
            test.info().annotations.push({ type: `Page load (${via})`, description: hops.join(' → ') });
            expect(response.status(), `HTTP status of the contract page (${via})`).toBeLessThan(400);
            await expect(this.page, 'Final address is the contract page of this quote')
                .toHaveURL(new RegExp(`/quote/${quoteId}/${CREATE_CONTRACT}`));
            await expect(this.summary.lblErrorText, 'No technical-error page and no HTTP error text').toHaveCount(0);
            await expect(this.contract.mdlOpen, 'No dialog left open on "Loading..."').toHaveCount(0);
            await expect(this.contract.frmCreateContractFor(quoteId), 'Contract form posts to this quote').toHaveCount(1);
            await expect(this.contract.lnkBackToQuote(quoteId), 'Back link to this quote').toHaveCount(1);
            await expect(this.contract.lblRoadsideOption, 'Road Side Protection Option of the quote').toHaveText(tier);
            await expect(this.contract.btnGenerateContract, 'Generate Contract submit button').toBeVisible();
            test.info().annotations.push({ type: `H1 (${via}, record only)`, description: await this.contract.readHeading() });
        });
    }

    /** No response of the contract page answered 5xx during the test (the console check of the cases). */
    async verifyNoServerError(): Promise<void> {
        await test.step(`VERIFICATION POINT: no HTTP 5xx for ${CREATE_CONTRACT}`, async () => {
            expect(this.serverErrors, `5xx answers for ${CREATE_CONTRACT}`).toEqual([]);
        });
    }

    // ── Generating the contract (writes to Dev) ──────────────────────────────

    /** Fills Stock number, In service date and Home phone, clicks Generate Contract once, waits up to 30 s (the cases' limit). */
    async generateContract(quoteId: string, values: RoadsideContractValues): Promise<void> {
        await test.step(`Dealer generates the roadside contract of quote ${quoteId} (stock ${values.stockNumber}, `
            + `in service ${values.inServiceDate}, phone ${values.homePhone})`, async () => {
            await this.contract.fillContractForm(values);
            const posted = this.page.waitForResponse(r =>
                r.url().includes(`/quote/${quoteId}/${CREATE_CONTRACT}`) && r.request().method() === 'POST', { timeout: 30000 });
            await this.contract.clickGenerateContract();
            const post = await posted;
            test.info().annotations.push({ type: 'Submit', description: `POST ${CREATE_CONTRACT} => ${post.status()}` });
            expect(post.status(), 'Submit HTTP status').toBeLessThan(500);
            await expect(this.page, 'The submit lands on the quote page').toHaveURL(new RegExp(`/quote/${quoteId}/details`), { timeout: 30000 });
            await expect(this.summary.lblErrorText, 'No technical-error page').toHaveCount(0);
            const flashes = (await this.summary.lblAlerts.allInnerTexts()).map(t => t.replace(/\s+/g, ' ').trim());
            test.info().annotations.push({ type: 'Flash after the submit (record only)', description: flashes.join(' || ') || '—' });
        });
    }

    /**
     * The Roadside Protection row shows "Contract #N" with its contract link. Returns N.
     * This asserts outcome (a), the one the manual runs saw. Outcome (b), a clear "no contract can be created
     * for this VIN" message, would also be a manual PASS for AP2518_002; if Dev starts answering that way,
     * this check fails and the spec must be updated to accept (b) rather than treat it as a bug.
     */
    async verifyContractOnRow(quoteId: string): Promise<string> {
        return test.step(`VERIFICATION POINT: the Roadside Protection row of quote ${quoteId} shows "Contract #N"`, async () => {
            await this.openQuoteDetails(quoteId);
            await expect(this.summary.row('roadside'), 'Roadside row shows a contract').toContainText(CONTRACT_ON_ROW);
            const contractId = CONTRACT_ON_ROW.exec(await this.summary.row('roadside').innerText())?.[1] ?? '';
            await expect(this.contract.lnkContract(quoteId, contractId), `Link to contract ${contractId}`).toHaveCount(1);
            test.info().annotations.push({ type: 'Roadside contract created on Dev', description: `${contractId} (quote ${quoteId})` });
            return contractId;
        });
    }

    /** /road-side-protection-contracts has a row with contract N and the vehicle's VIN. */
    async verifyContractListed(contractId: string, vin: string): Promise<void> {
        await test.step(`VERIFICATION POINT: the roadside contract list shows contract ${contractId} with VIN ${vin}`, async () => {
            const response = await this.page.goto('/road-side-protection-contracts?_locale=en');
            expect(response?.status() ?? 0, 'Contract list status').toBeLessThan(400);
            await expect(this.contract.lblHeading.first(), 'Contract list heading').toHaveText('Road side protection contracts');
            await expect(this.contract.contractRow(contractId), `Row of contract ${contractId}`).toHaveCount(1);
            await expect(this.contract.contractRow(contractId), `VIN of contract ${contractId}`).toContainText(vin);
        });
    }
}
