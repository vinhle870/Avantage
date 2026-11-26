import { expect, Page, test } from '@playwright/test';
import { QuoteClient } from '../data/dealer-portal';
import { DealerNewQuoteClientPage } from '../pages/dealerPortal/DealerNewQuoteClientPage';
import { QuoteProductSummaryPage } from '../pages/dealerPortal/QuoteProductSummaryPage';
import { RoadsideContractSectionsPage } from '../pages/dealerPortal/RoadsideContractSectionsPage';
import { FINANCING_60M } from './QuoteCancelProductFlow';
import { RoadsideGenerateContractFlow } from './RoadsideGenerateContractFlow';

const CREATE_CONTRACT = 'road-side-protection-create-contract';
const NONE_SELECTED = '- None Selected -';
const CONTRACT_ON_ROW = /Contract\s*#/;

/**
 * Section names of the roadside Generate Contract page — AP-2553 bug re-test, dealer portal, Dev (v2dev).
 * Asserts only the bug's Expected line as the AP2553 cases judge it: "Owner information" (and no "Owner
 * identification"), "Program Summary" with the Generate Contract button, "Financing information" on a quote with a
 * financing and a GAP insurance quote, and HTTP 200 on the contract page.
 * Record-only (never asserted): the financing section on a roadside-only quote (AP-2546 vs AP-2559), the bare
 * "Financing information" legend, section columns and the vehicle section's name (AP-2505 Q-001), financing values
 * (AP-2554). "Product Summary" is never asserted (AP-2550 Q-013).
 * Opening the page reuses RoadsideGenerateContractFlow.openFromRowMenu() (AP-2518) and its page-open rule. Nothing
 * here submits the contract page; the spec also aborts every POST to it with blockContractPosts().
 */
export class RoadsideContractSectionsFlow {
    private readonly sections: RoadsideContractSectionsPage;
    private readonly summary: QuoteProductSummaryPage;
    private readonly client: DealerNewQuoteClientPage;

    constructor(private readonly page: Page, private readonly roadside: RoadsideGenerateContractFlow) {
        this.sections = new RoadsideContractSectionsPage(page);
        this.summary = new QuoteProductSummaryPage(page);
        this.client = new DealerNewQuoteClientPage(page);
    }

    // ── Preconditions on the quote page ──────────────────────────────────────

    /**
     * Client → quote → vehicle step (Delivered at, Price) from an inventory vehicle. Returns the new quote id.
     * Same steps and page objects as QuoteCancelProductFlow.createQuoteFromVehicle(), plus one wait: the quote page
     * must finish loading before its vehicle link is clicked. Clicked earlier (run 2 of AP2553_002, 2026-11-19), the
     * link opened /quote/{id}/vehicle as a full page instead of the modal, and the modal-scoped fields were never found.
     */
    async createQuoteFromVehicle(vehicleId: string, client: QuoteClient, deliveredAt: string, price: string): Promise<string> {
        return test.step(`Dealer creates a quote from vehicle ${vehicleId} for ${client.lastName}`, async () => {
            await this.page.goto(`/quote/new/client?fromVehicleId=${vehicleId}`);
            await this.client.fillNewClientForm(client, true);
            await expect(this.page, 'Saving the client opens the quote details').toHaveURL(/\/quote\/\d+\/details/);
            await expect(this.summary.alertWithText('Client saved'), 'Flash "Client saved"').toHaveCount(1);
            const quoteId = this.summary.currentQuoteId();
            test.info().annotations.push({ type: 'Quote created on Dev', description: `${quoteId} (${client.email})` });
            await expect(this.summary.lblHeading, 'Quote heading')
                .toContainText(`#${quoteId} - ${client.firstName} ${client.lastName}`);

            await this.page.waitForLoadState('networkidle');
            await this.page.locator(`a.btn[href="/quote/${quoteId}/vehicle"]`).click();
            await expect(this.summary.mdlOpen, 'Vehicle step opens in the modal').toHaveCount(1, { timeout: 30000 });
            await this.summary.fillVehicleStep(deliveredAt, price);
            await this.roadside.openQuoteDetails(quoteId);
            await expect(this.summary.cardSummary.locator('tr').first(), 'Vehicle price on the quote')
                .toContainText(`CA$${Number(price).toLocaleString('en-US')}.00`);
            return quoteId;
        });
    }

    /**
     * The cases' shared financing (AutoCapital Canada, 25,000, 60 months, 6.99 %) through the Financing card's
     * "Add a financing" link, which opens the financing form in the quote page's modal. Same values and form as
     * QuoteCancelProductFlow.addFinancing(); only the link locator differs (its href gained "?redirectUrl=…").
     */
    async addFinancing(quoteId: string): Promise<void> {
        await test.step('Dealer adds the financing (AutoCapital Canada, 25,000, 60 months, 6.99 %)', async () => {
            await this.roadside.openQuoteDetails(quoteId);
            await expect(this.sections.lnkAddFinancing, '"Add a financing" on the Financing card').toHaveCount(1);
            await this.page.waitForLoadState('networkidle');
            await this.sections.clickAddFinancing();
            await expect(this.summary.btnFinancingSave, 'Financing form').toBeVisible();
            await this.summary.fillFinancing(FINANCING_60M);
            await expect(this.summary.alertWithText('Financing saved'), 'Flash "Financing saved"').toHaveCount(1, { timeout: 30000 });
            await this.roadside.openQuoteDetails(quoteId);
            await expect(this.sections.txtNoFinancing, 'The quote now has a financing').toHaveCount(0);
        });
    }

    /** Step 2 of AP2553_001 / 003: no GAP and no Creditors insurance on the quote (and, with noFinancing, no financing). */
    async verifyNoInsurance(quoteId: string, noFinancing: boolean): Promise<void> {
        await test.step(`Quote ${quoteId}: no GAP and no Creditors insurance${noFinancing ? ', no financing' : ''}`, async () => {
            await this.roadside.openQuoteDetails(quoteId);
            await expect(this.summary.rowAmount('gap'), 'Gap Insurance row has no product').toContainText(NONE_SELECTED);
            await expect(this.summary.rowAmount('creditors'), 'Creditors insurance row has no product').toContainText(NONE_SELECTED);
            if (noFinancing) {
                await expect(this.sections.txtNoFinancing, 'Financing card: "You have not added financing details yet"').toBeVisible();
            }
        });
    }

    /** Step 2 of AP2553_002: the Gap Insurance row shows a premium and no contract number. */
    async verifyGapQuoteWithoutContract(quoteId: string): Promise<void> {
        await test.step(`Quote ${quoteId}: the Gap Insurance row shows a premium and no contract`, async () => {
            await this.roadside.openQuoteDetails(quoteId);
            await expect(this.summary.rowAmount('gap'), 'Gap Insurance premium').toContainText(/CA\$[\d,]+\.\d{2}/);
            await expect(this.summary.row('gap'), 'No GAP contract').not.toContainText(CONTRACT_ON_ROW);
        });
    }

    // ── The contract page ────────────────────────────────────────────────────

    /** Step 3: ⋯ → Generate Contract opens the roadside contract page of this quote, HTTP 200 (the bug's Actual line). */
    async openContractPage(quoteId: string, tier: string): Promise<void> {
        await test.step(`Dealer opens the roadside contract page of quote ${quoteId} from the ⋯ menu (HTTP 200)`, async () => {
            const loaded = this.page.waitForResponse(r =>
                r.url().includes(`/quote/${quoteId}/${CREATE_CONTRACT}`) && r.request().method() === 'GET', { timeout: 30000 });
            await this.roadside.openFromRowMenu(quoteId, tier);
            const response = await loaded;
            expect(response.status(), `GET /quote/${quoteId}/${CREATE_CONTRACT} status`).toBe(200);
            await this.roadside.verifyNoServerError();
        });
    }

    /** Step 4 (a)/(b): a section headed "Owner information"; nothing reads "Owner identification". */
    async verifyOwnerInformation(): Promise<void> {
        await test.step('VERIFICATION POINT: "Owner information" is shown and "Owner identification" is not', async () => {
            await expect(this.sections.lblOwnerInformation, '"Owner information" heading').toHaveCount(1);
            await expect(this.sections.lblOwnerInformation, '"Owner information" heading visible').toBeVisible();
            await expect(this.sections.txtOwnerIdentification, 'No "Owner identification" on the page').toHaveCount(0);
        });
    }

    /** Step 4 (c): the summary section headed "Program Summary", with the Generate Contract button in its column, below it. */
    async verifyProgramSummaryWithButton(): Promise<void> {
        await test.step('VERIFICATION POINT: "Program Summary" is shown with the "Generate Contract" button', async () => {
            await expect(this.sections.lblProgramSummary, '"Program Summary" heading').toHaveCount(1);
            await expect(this.sections.lblProgramSummary, '"Program Summary" heading visible').toBeVisible();
            await expect(this.sections.btnGenerateContractInSummaryColumn, 'Generate Contract button in the Program Summary column')
                .toBeVisible();
            await expect(this.sections.btnGenerateContractInSummaryColumn, 'Button label').toHaveText(/Generate Contract/);
            const heading = await this.sections.lblProgramSummary.boundingBox();
            const button = await this.sections.btnGenerateContractInSummaryColumn.boundingBox();
            expect(button?.y ?? 0, 'The button sits under the "Program Summary" heading').toBeGreaterThan(heading?.y ?? Number.MAX_VALUE);
        });
    }

    /** AP2553_002 step 4 (a): a section headed "Financing information" (a heading or card title, collapsed or not). */
    async verifyFinancingInformation(): Promise<void> {
        await test.step('VERIFICATION POINT: a "Financing information" section is shown', async () => {
            await expect(this.sections.lblFinancingInformation, '"Financing information" heading').toHaveCount(1);
            await expect(this.sections.lblFinancingInformation, '"Financing information" heading visible').toBeVisible();
        });
    }

    /** Step 5: records the headings and whether a financing section shows — never asserted (AP-2546 vs AP-2559, AP-2505 Q-001). */
    async recordSections(): Promise<void> {
        await test.step('Record (not judged): the page headings and the financing section', async () => {
            const headings = await this.sections.readHeadings();
            test.info().annotations.push({ type: 'Headings (record only)', description: headings.join(' | ') });
            test.info().annotations.push({
                type: '"Financing information" (record only)',
                description: `heading: ${await this.sections.lblFinancingInformation.count()}, `
                    + `legend: ${await this.sections.lblFinancingLegend.count()}`,
            });
        });
    }
}
