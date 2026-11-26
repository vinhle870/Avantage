import { expect, Locator, Page, Response, test } from '@playwright/test';
import { QuoteClient } from '../data/dealer-portal';
import { CHECKOUT_PATH, CheckoutProduct, ContractCheckoutPage } from '../pages/dealerPortal/ContractCheckoutPage';
import { RoadSideProtectionPage } from '../pages/dealerPortal/RoadSideProtectionPage';
import { PRODUCT_ROW_NAME, QuoteProductSummaryPage } from '../pages/dealerPortal/QuoteProductSummaryPage';
import { FINANCING_60M } from './QuoteCancelProductFlow';
import { RoadSideProtectionFlow } from './RoadSideProtectionFlow';

/** How a product row shows its contract once one exists (warranty: a link to /warranty/{id}). */
const CONTRACT_ON_ROW: Record<CheckoutProduct, RegExp> = {
    warranty: /APOP\d+-\d+/,
    permaplate: /PNA-\d+/,
    gap: /AVPG\d+/,
    creditors: /AVP\d+/,
    roadside: /Contract #\s*\d+/,
};

const SUCCESS_FLASH: Record<CheckoutProduct, RegExp> = {
    warranty: /Invoice #\d+ .* is created/,
    permaplate: /contract generated successfully|Invoice #\d+ .* is created/,
    gap: /Chubb insurance contract created successfully/,
    creditors: /Chubb insurance contract created successfully/,
    roadside: /coverage has been saved successfully/,
};

/** Financing company the warranty / Esthetic cases pick when the select shows "Choose" (option values on Dev). */
const SUBMIT_FINANCING_COMPANY: Partial<Record<CheckoutProduct, { id: string; name: string }>> = {
    warranty: { id: '58', name: 'Avantage Plus Testing' },
    permaplate: { id: '39', name: 'AutoCapital Canada' },
};

/** Roadside values the form needs so the field under test is the only invalid one. */
export interface RoadsideSubmitValues {
    stockNumber: string;
    homePhone: string;
    inServiceDate: string;
}

/** Field changes typed on the contract page before submitting (AP2550_006 – _010, _012). */
export interface CheckoutEdits {
    vin?: string;
    ownerLastName?: string;
    ownerCity?: string;
    coOwnerLastName?: string;
}

/** What a page that came back from a refused submit was opened with. */
export interface OpenedPage {
    quoteId: string;
    product: CheckoutProduct;
    vinWasHidden: boolean;
}

/**
 * AP-2550 "Update the checkout ux" — the five products' Generate Contract pages on the dealer portal, Dev (v2dev):
 * VIN required and changeable (REQ-001/002), one error count per card (REQ-003), a hidden input opened to show its
 * error (REQ-004), contract fields in the right-hand summary card (REQ-005), owner / co-owner editable (REQ-006).
 * Added in its own file; the login stays in DealerFlow.loginToDealerPortal(), vehicles are added with
 * WarrantyVehicleFormFlow.createVehicle(), quotes / financing / GAP / creditor with QuoteCancelProductFlow and the
 * Esthetic product with PermaplateFinancingFlow.selectPermaplate().
 *
 * Record-only points (never asserted): every card heading and the summary heading (Q-008 / Q-013, AP-2504), the
 * warranty "Delivery date" placement (Q-015), what an error-free card shows (Q-006), the VIN on the quote page's
 * vehicle row (ruled: the VIN is judged on the vehicle details page only), where each contract address lands once
 * its contract exists and whether its owner inputs still take typing (Q-010), and the co-applicant name after a GAP
 * / creditor contract (Q-009, one of the two typed names).
 *
 * Writes to Dev: submitRefused() posts a form the server refuses (nothing saved); addFirstWarranty(),
 * addCoApplicant(), addRoadsideProduct() save products on a quote the test made; submitAccepted() creates a
 * contract (warranty / Esthetic also an invoice, roadside an AutoShield contract) that cannot be deleted.
 * blockContractPosts() aborts every POST to the five contract addresses for the read-only case.
 */
export class ContractCheckoutFlow {
    private readonly checkout: ContractCheckoutPage;
    private readonly summary: QuoteProductSummaryPage;
    private readonly roadSidePage: RoadSideProtectionPage;
    private readonly roadSide: RoadSideProtectionFlow;
    private readonly serverErrors: string[] = [];
    private submittedCompany = '';

    constructor(private readonly page: Page) {
        this.checkout = new ContractCheckoutPage(page);
        this.summary = new QuoteProductSummaryPage(page);
        this.roadSidePage = new RoadSideProtectionPage(page);
        this.roadSide = new RoadSideProtectionFlow(page);
        page.on('response', (r) => {
            if (r.status() >= 500 && /\/quote\/|\/vehicle\//.test(r.url())) {
                this.serverErrors.push(`${r.request().method()} ${new URL(r.url()).pathname} => ${r.status()}`);
            }
        });
    }

    private record(type: string, description: string): void {
        test.info().annotations.push({ type, description });
    }

    private contractPathRe(quoteId: string, product: CheckoutProduct): RegExp {
        return new RegExp(`/quote/${quoteId}/${CHECKOUT_PATH[product]}(\\?.*)?$`);
    }

    /** Safety net for the read-only case: any POST to a contract address is aborted, so no contract can be made. */
    async blockContractPosts(): Promise<void> {
        await this.page.route(/\/quote\/\d+\/(warranty\/generate-contract|permaplate-create-contract|insurance\/create-contract|road-side-protection-create-contract)/,
            route => route.request().method() === 'POST' ? route.abort() : route.continue());
    }

    async verifyNoServerError(): Promise<void> {
        await test.step('VERIFY: no HTTP 5xx answered on a quote or vehicle address during the case', async () => {
            expect(this.serverErrors, 'HTTP 5xx responses').toEqual([]);
        });
    }

    // ── Quote page ───────────────────────────────────────────────────────────

    async openQuoteDetails(quoteId: string): Promise<void> {
        await test.step(`Dealer opens quote ${quoteId}`, async () => {
            const response = await this.checkout.open(`/quote/${quoteId}/details?_locale=en`);
            expect(response?.status() ?? 0, `HTTP status of /quote/${quoteId}/details`).toBeLessThan(400);
            await expect(this.summary.lblHeading, 'Quote heading').toContainText(`#${quoteId}`);
            await expect(this.checkout.lblErrorText, 'No error page').toHaveCount(0);
        });
    }

    /** True when the quote's product row has its ⋯ menu, its Generate Contract item and no contract. */
    async isUsableWithoutContract(quoteId: string, product: CheckoutProduct): Promise<boolean> {
        const response = await this.checkout.open(`/quote/${quoteId}/details?_locale=en`);
        if ((response?.status() ?? 0) >= 400) return false;
        if (await this.summary.row(product).count() !== 1) return false;
        if (CONTRACT_ON_ROW[product].test(await this.summary.row(product).innerText())) return false;
        if (product === 'warranty' && await this.summary.row(product).locator('a[href^="/warranty/"]').count() > 0) return false;
        return await this.checkout.lnkRowGenerateContract(quoteId, product).count() === 1;
    }

    /** The product row still has its ⋯ menu and no contract (a refused submit created nothing). */
    async verifyRowHasNoContract(quoteId: string, product: CheckoutProduct): Promise<void> {
        await test.step(`VERIFY: quote ${quoteId} — the ${PRODUCT_ROW_NAME[product]} row still has its ⋯ menu and no contract`, async () => {
            await this.openQuoteDetails(quoteId);
            await expect(this.summary.btnRowMenu(product), '⋯ menu still on the row').toHaveCount(1);
            await expect(this.summary.row(product), 'No contract number on the row').not.toContainText(CONTRACT_ON_ROW[product]);
            if (product === 'warranty') {
                await expect(this.summary.row(product).locator('a[href^="/warranty/"]'), 'No warranty contract link').toHaveCount(0);
            }
            await expect(this.summary.lblAlerts.filter({ hasText: SUCCESS_FLASH[product] }), 'No contract / invoice flash').toHaveCount(0);
        });
    }

    // ── Building products on a fresh quote (writes to Dev) ───────────────────

    /** Build W: "+" on the Extended warranty row → the first term radio of the first program → Sale price → Save. */
    async addFirstWarranty(quoteId: string, salePrice: string): Promise<string> {
        return test.step(`Dealer adds the first warranty program and term at sale price ${salePrice}`, async () => {
            await this.summary.clickRowAdd('warranty');
            await expect(this.summary.btnWarrantySave, 'Warranty modal').toBeVisible({ timeout: 30000 });
            const radio = this.summary.mdlOpen.getByRole('radio').first();
            await expect(radio, 'At least one warranty term offered for the vehicle').toBeVisible({ timeout: 30000 });
            const term = await radio.evaluate(el => {
                const label = el.closest('label') ?? document.querySelector(`label[for="${el.id}"]`);
                return (label?.textContent ?? (el as HTMLInputElement).value).replace(/\s+/g, ' ').trim();
            });
            await radio.check();
            await this.summary.txtWarrantySalePrice.fill(salePrice);
            await this.summary.btnWarrantySave.click();
            await expect(this.summary.alertWithText('Warranty saved'), 'Flash "Warranty saved"').toHaveCount(1, { timeout: 30000 });
            await this.openQuoteDetails(quoteId);
            await expect(this.summary.btnRowMenu('warranty'), 'Extended warranty row has its ⋯ menu').toHaveCount(1);
            this.record('Warranty term chosen', term || '(first radio)');
            return term;
        });
    }

    /** Build F: "Add a financing" → DOB 1985-06-15, 25,000, 60 months, 6.99 %, AutoCapital Canada → Save. */
    async addFinancing(quoteId: string): Promise<void> {
        await test.step('Dealer adds a financing (25,000, 60 months, 6.99 %, AutoCapital Canada)', async () => {
            await this.checkout.lnkAddFinancing(quoteId).click();
            await expect(this.summary.btnFinancingSave, 'Financing modal').toBeVisible({ timeout: 30000 });
            await this.summary.fillFinancing(FINANCING_60M);
            await expect(this.summary.alertWithText('Financing saved'), 'Flash "Financing saved"').toHaveCount(1, { timeout: 30000 });
            await this.openQuoteDetails(quoteId);
            await expect(this.checkout.cardQuoteFinancing(), 'The quote shows the financing').toContainText('AutoCapital Canada');
        });
    }

    /** Build A: the Financing card's co-applicant modal. */
    async addCoApplicant(quoteId: string, firstName: string, lastName: string): Promise<void> {
        await test.step(`Dealer adds co-applicant ${firstName} ${lastName}`, async () => {
            await this.checkout.lnkCoApplicant(quoteId).click();
            await expect(this.checkout.txtCoAppLastName, 'Co-applicant modal').toBeVisible({ timeout: 30000 });
            await this.checkout.fillCoApplicant({
                firstName, lastName, dateOfBirth: '1987-03-20', address: '301 Rue Test', city: 'Montréal',
                provinceId: '1', postalCode: 'H2X 1Y4', phone: '514-555-0551',
            });
            await expect(this.checkout.mdlOpen, 'Modal closed').toHaveCount(0, { timeout: 30000 });
            await this.openQuoteDetails(quoteId);
            await expect(this.checkout.cardQuoteFinancing(), 'Financing card names the co-applicant')
                .toContainText(`${firstName} ${lastName}`);
        });
    }

    /** Build R: "+" on the Roadside Protection row → Make / Model → Continue → first tier → Policy Sale price → Save. */
    async addRoadsideProduct(quoteId: string, make: string, model: string, salePrice: string): Promise<string> {
        return test.step(`Dealer adds the first roadside tier for ${make} ${model} at ${salePrice}`, async () => {
            await this.roadSide.openRoadSideModal(quoteId);
            if (await this.checkout.lblRsTiers.count() === 0) {
                await this.roadSide.chooseMakeAndReadModels(quoteId, make);
                await this.roadSide.chooseModel(model);
                await this.roadSidePage.btnRsContinue.click();
            }
            await expect(this.checkout.lblRsTiers.first(), 'A roadside tier is offered').toBeVisible({ timeout: 60000 });
            const tier = await this.checkout.chooseFirstRoadsideTier();
            await this.checkout.saveRoadsideProduct(salePrice);
            await expect(this.page, 'Save returns to the quote page').toHaveURL(new RegExp(`/quote/${quoteId}/details`), { timeout: 60000 });
            await this.openQuoteDetails(quoteId);
            await expect(this.summary.btnRowMenu('roadside'), 'Roadside Protection row has its ⋯ menu').toHaveCount(1);
            this.record('Roadside tier chosen', tier);
            return tier;
        });
    }

    // ── Opening a Generate Contract page ─────────────────────────────────────

    /** ⋯ → Generate Contract on the product row: the page of this quote opens with no error. Returns whether the VIN was hidden. */
    async openFromRowMenu(quoteId: string, product: CheckoutProduct): Promise<OpenedPage> {
        return test.step(`Dealer opens ⋯ → Generate Contract on the ${PRODUCT_ROW_NAME[product]} row of quote ${quoteId}`, async () => {
            await this.openQuoteDetails(quoteId);
            await this.summary.openRowMenu(product);
            const loaded = this.page.waitForResponse(r => r.request().method() === 'GET'
                && this.contractPathRe(quoteId, product).test(new URL(r.url()).pathname), { timeout: 60000 });
            await this.checkout.clickRowGenerateContract(quoteId, product);
            const response = await loaded;
            expect(response.status(), 'HTTP status of the Generate Contract page').toBeLessThan(400);
            await expect(this.page, 'The page of this quote and product').toHaveURL(this.contractPathRe(quoteId, product));
            await expect(this.checkout.lblErrorText, 'No error page').toHaveCount(0);
            await expect(this.checkout.form(product), 'Contract form').toHaveCount(1);
            const vinWasHidden = !(await this.checkout.txtVin(product).isVisible());
            this.record('H1 (record only)', await this.checkout.readText(this.checkout.lblHeading));
            this.record('VIN on open (REQ-004)', vinWasHidden ? 'hidden behind the "Vehicle details" toggle' : 'visible');
            return { quoteId, product, vinWasHidden };
        });
    }

    /** Card titles and the summary heading, word for word (Q-008 / Q-013 — never judged). */
    async recordCardHeadings(product: CheckoutProduct): Promise<void> {
        const cards = this.checkout.cards(product);
        const titles: string[] = [];
        for (let i = 0; i < await cards.count(); i++) {
            const title = this.checkout.cardTitle(cards.nth(i));
            titles.push(await title.count() ? await this.checkout.readText(title) : '(no title)');
        }
        this.record('Card headings (record only, Q-008 / Q-013)', titles.join(' | '));
    }

    /** REQ-005: a right-hand summary card exists; each listed contract field is inside it and in no other card. */
    async verifySummaryHolds(product: CheckoutProduct, terms: string[], inputs: string[]): Promise<void> {
        await test.step(`VERIFY (REQ-005): the summary card holds ${[...terms, ...inputs].join(', ') || 'its fields'}`, async () => {
            const summaryCard = this.checkout.cardSummary(product);
            await expect(summaryCard, 'A right-hand summary card (h3) exists').toHaveCount(1);
            for (const term of terms) {
                await expect(this.checkout.summaryTerm(product, term), `"${term}" in the summary card`).toHaveCount(1);
                await expect(this.checkout.formTerm(product, term), `"${term}" in no other card`).toHaveCount(1);
            }
            for (const name of inputs) {
                const input = this.checkout.field(product, name);
                await expect(summaryCard.locator(`#${await input.getAttribute('id')}`), `Input ${name} inside the summary card`).toHaveCount(1);
                await expect(input, `Input ${name} is editable`).toBeEditable();
            }
            const fields = await summaryCard.locator('dt').allInnerTexts();
            const labels = fields.map(t => t.replace(/\s+/g, ' ').trim()).filter(Boolean);
            this.record('Summary card fields (record only)', labels.length ? labels.join(' | ')
                : `(no labels) ${(await this.checkout.readText(summaryCard)).slice(0, 300)}`);
            await this.recordCardHeadings(product);
        });
    }

    /** AP2550_001 / Q-015: where the warranty "Delivery date" sits — recorded, never judged. */
    async recordDeliveryDatePlacement(product: CheckoutProduct): Promise<void> {
        const term = this.checkout.formTerm(product, 'Delivery date');
        if (await term.count() === 0) {
            this.record('Delivery date placement (Q-015, record only)', 'not shown');
            return;
        }
        const title = this.checkout.cardTitle(this.checkout.cardOf(term.first()));
        this.record('Delivery date placement (Q-015, record only)', `in the card "${await this.checkout.readText(title)}"`);
    }

    // ── Editing and submitting ───────────────────────────────────────────────

    /** Opens "Vehicle details" and waits for Bootstrap's collapse transition to end (a toggle during it is ignored). */
    private async expandVehicleDetails(product: CheckoutProduct): Promise<void> {
        const panel = this.checkout.pnlVehicleDetails(product);
        if (!(await this.checkout.txtVin(product).isVisible())) {
            await expect(async () => {
                if (!/show/.test(await panel.getAttribute('class') ?? '')) await this.checkout.toggleVehicleDetails(product);
                await expect(panel, '"Vehicle details" open').toHaveClass(/(^|\s)collapse\s+show(\s|$)|(^|\s)show(\s|$)/, { timeout: 2000 });
                await expect(panel, 'Transition ended').not.toHaveClass(/collapsing/, { timeout: 2000 });
            }).toPass({ timeout: 15000 });
        }
        await expect(this.checkout.txtVin(product), 'VIN shown after opening "Vehicle details"').toBeVisible();
    }

    /** Closes "Vehicle details" again (as it was when the page opened) and waits for the transition to end. */
    private async collapseVehicleDetails(product: CheckoutProduct): Promise<void> {
        const panel = this.checkout.pnlVehicleDetails(product);
        await expect(async () => {
            if (await this.checkout.txtVin(product).isVisible() && !/collapsing/.test(await panel.getAttribute('class') ?? '')) {
                await this.checkout.toggleVehicleDetails(product);
            }
            await expect(this.checkout.txtVin(product), 'VIN hidden again after closing "Vehicle details"').toBeHidden({ timeout: 2000 });
        }).toPass({ timeout: 15000 });
    }

    /** Picks the submit financing company on the warranty / Esthetic summary when it shows "Choose". */
    private async chooseSubmitFinancingCompany(product: CheckoutProduct): Promise<void> {
        const company = SUBMIT_FINANCING_COMPANY[product];
        if (!company) return;
        const select = this.checkout.selFinancingCompany(product);
        if (await this.checkout.readSelectedValue(select) === '') {
            await this.checkout.chooseOption(select, company.id);
            this.record('Financing company chosen for the submit', company.name);
        }
        this.submittedCompany = await this.checkout.readSelectedValue(select);
    }

    /** AP2550_001 / _002 step 4: the Financing company sent with the refused submit is still selected. */
    async verifyFinancingCompanyKept(product: CheckoutProduct): Promise<void> {
        if (!SUBMIT_FINANCING_COMPANY[product]) return;
        await test.step('VERIFY: the Financing company chosen for the submit is still selected', async () => {
            expect(this.submittedCompany, 'A financing company was sent').not.toBe('');
            expect(await this.checkout.readSelectedValue(this.checkout.selFinancingCompany(product)), 'Financing company kept')
                .toBe(this.submittedCompany);
        });
    }

    private async fillRoadsideValues(values?: RoadsideSubmitValues): Promise<void> {
        if (!values) return;
        await this.checkout.field('roadside', 'stockNumber').fill(values.stockNumber);
        const phone = this.checkout.field('roadside', 'ownerTelHome');
        if (!/^\d{3}-\d{3}-\d{4}$/.test(await phone.inputValue())) await phone.fill(values.homePhone);
        await this.checkout.field('roadside', 'inServiceDate').fill(values.inServiceDate);
        await this.page.keyboard.press('Escape');
    }

    private async clickGenerateContract(opened: OpenedPage): Promise<Response | null> {
        const { quoteId, product } = opened;
        const [response] = await Promise.all([
            this.page.waitForResponse(r => r.request().method() === 'POST'
                && this.contractPathRe(quoteId, product).test(new URL(r.url()).pathname), { timeout: 90000 }).catch(() => null),
            this.checkout.btnGenerateContract(product).click(),
        ]);
        await this.page.waitForLoadState('load');
        return response;
    }

    /** Steps 3 and 4 of AP2550_006 – _010: type the changes and check each input shows what was typed. */
    async typeEdits(opened: OpenedPage, edits: CheckoutEdits): Promise<void> {
        const { product } = opened;
        await test.step(`Dealer changes ${Object.keys(edits).join(', ')} on the contract page`, async () => {
            if (edits.vin !== undefined) {
                await this.expandVehicleDetails(product);
                await this.checkout.txtVin(product).fill(edits.vin);
                await expect(this.checkout.txtVin(product), 'REQ-002: VIN accepts the change').toHaveValue(edits.vin);
            }
            const fields: [keyof CheckoutEdits, string][] = [
                ['ownerLastName', 'ownerLastName'], ['ownerCity', 'ownerCity'], ['coOwnerLastName', 'coOwnerLastName']];
            for (const [key, name] of fields) {
                const value = edits[key];
                if (value === undefined) continue;
                const input = this.checkout.field(product, name);
                await expect(input, `REQ-006: ${name} is an editable input`).toBeEditable();
                await input.fill(value);
                await expect(input, `REQ-006: ${name} accepts the change`).toHaveValue(value);
            }
            this.record('Owner editing (REQ-006)', 'inline inputs of the owner / co-owner cards');
        });
    }

    /** AP2550_008 / _009 step 3: the co-owner card is pre-filled with the quote's co-applicant. */
    async verifyCoOwnerPrefilled(product: CheckoutProduct, firstName: string, lastName: string): Promise<void> {
        await test.step(`VERIFY: the co-owner card is pre-filled with ${firstName} ${lastName}`, async () => {
            await expect(this.checkout.field(product, 'coOwnerFirstName'), 'Co-owner first name').toHaveValue(firstName);
            await expect(this.checkout.field(product, 'coOwnerLastName'), 'Co-owner last name').toHaveValue(lastName);
        });
    }

    /** AP2550_001 – _005 step 4: open "Vehicle details" if hidden, empty the VIN, close it again, submit. */
    async submitWithEmptyVin(opened: OpenedPage, roadside?: RoadsideSubmitValues): Promise<void> {
        const { product, vinWasHidden } = opened;
        await test.step('Dealer empties the VIN (vehicle part closed again if it was closed) and clicks Generate Contract', async () => {
            await this.fillRoadsideValues(roadside);
            await this.expandVehicleDetails(product);
            await this.checkout.txtVin(product).fill('');
            await this.chooseSubmitFinancingCompany(product);
            if (vinWasHidden) await this.collapseVehicleDetails(product);
            await this.submitRefused(opened);
        });
    }

    /** Empties named fields (AP2550_014) and submits. */
    async submitWithEmptyFields(opened: OpenedPage, fields: string[]): Promise<void> {
        await test.step(`Dealer empties ${fields.join(', ')} and clicks Generate Contract`, async () => {
            for (const name of fields) {
                const input = this.checkout.field(opened.product, name);
                await expect(input, `REQ-006: ${name} is an editable input`).toBeEditable();
                await input.fill('');
                await expect(input, `${name} accepts being emptied`).toHaveValue('');
            }
            await this.chooseSubmitFinancingCompany(opened.product);
            await this.submitRefused(opened);
        });
    }

    /** Submits a form the server must refuse: no 5xx, the same address, no success flash. */
    async submitRefused(opened: OpenedPage): Promise<void> {
        const { quoteId, product } = opened;
        await test.step('VERIFY: the submit is refused — same address, no error page, no contract flash', async () => {
            const response = await this.clickGenerateContract(opened);
            this.record('Submit POST', response ? `${response.status()} ${new URL(response.url()).pathname}` : 'not caught (page re-rendered)');
            if (response) expect(response.status(), 'POST status').toBeLessThan(500);
            await expect(this.page, 'The page comes back at the same address').toHaveURL(this.contractPathRe(quoteId, product));
            await expect(this.checkout.lblErrorText, 'No error page').toHaveCount(0);
            await expect(this.checkout.lblAlerts.filter({ hasText: SUCCESS_FLASH[product] }), 'No contract / invoice flash').toHaveCount(0);
            await expect(this.checkout.form(product), 'The contract form is shown again').toHaveCount(1);
        });
    }

    /** A field shows its error on the refused page (wording recorded, Q-005). */
    async verifyFieldError(product: CheckoutProduct, name: string): Promise<void> {
        await test.step(`VERIFY: ${name} shows an error message`, async () => {
            const errors = this.checkout.fieldErrors(this.checkout.field(product, name));
            await expect(errors, `Error message of ${name}`).toHaveCount(1);
            this.record(`Error wording of ${name} (Q-005, record only)`, await this.checkout.readText(errors.first()));
        });
    }

    async verifyFieldValue(product: CheckoutProduct, name: string, value: string): Promise<void> {
        await expect(this.checkout.field(product, name), `${name} still shows the value`).toHaveValue(value);
    }

    /** REQ-004 (AP2550_001 – _005 step 5): with no click, a VIN that was hidden is now visible with its error. */
    async verifyHiddenVinShown(opened: OpenedPage): Promise<void> {
        await test.step('VERIFY (REQ-004): without any click, the VIN and its error are visible', async () => {
            if (!opened.vinWasHidden) {
                this.record('REQ-004', 'not applicable on this page — the VIN was not hidden');
                return;
            }
            await expect(this.checkout.txtVin(opened.product), 'VIN input visible before any click').toBeVisible();
            await expect(this.checkout.fieldErrors(this.checkout.txtVin(opened.product)).first(), 'VIN error visible').toBeVisible();
        });
    }

    /**
     * REQ-003: the card holding each named field shows an error count equal to the error messages inside that
     * card (the case's expected number is checked too). Every other card with an error must also match its count.
     * Cards with no error are recorded only (Q-006 — AP2550_011, the failing case, is not automated).
     */
    async verifyCardCounts(product: CheckoutProduct, expected: { field: string; count: number }[]): Promise<void> {
        await test.step(`VERIFY (REQ-003): each card with errors shows its own count — ${expected.map(e => `${e.field} card ${e.count}`).join(', ')}`, async () => {
            for (const { field, count } of expected) {
                const card = this.checkout.cardOf(this.checkout.field(product, field));
                const title = await this.checkout.readText(this.checkout.cardTitle(card));
                await expect(this.checkout.cardErrors(card), `Error messages in the card "${title}"`).toHaveCount(count);
                await expect(this.checkout.cardCount(card), `Error count shown on the card "${title}"`).toHaveCount(1);
                await expect(this.checkout.cardCount(card), `The count on "${title}" equals its errors`).toHaveText(String(count));
            }
            const cards = this.checkout.cards(product);
            const seen: string[] = [];
            for (let i = 0; i < await cards.count(); i++) {
                const card = cards.nth(i);
                const title = (await this.checkout.cardTitle(card).count()) ? await this.checkout.readText(this.checkout.cardTitle(card)) : `card ${i + 1}`;
                const errors = await this.checkout.cardErrors(card).count();
                const badges = (await this.checkout.cardCount(card).allInnerTexts()).map(t => t.trim());
                seen.push(`${title}: ${errors} error(s), count ${badges.join('/') || 'none'}`);
                if (errors > 0) {
                    expect(badges, `The card "${title}" holds ${errors} error(s) and must show that count`).toEqual([String(errors)]);
                }
            }
            this.record('Cards after the refused submit (error-free cards recorded, Q-006)', seen.join(' | '));
        });
    }

    // ── Accepted submit (creates a contract — writes to Dev) ────────────────

    /** Clicks Generate Contract and expects the quote page with the contract on the row. Returns the contract number. */
    async submitAccepted(opened: OpenedPage, roadside?: RoadsideSubmitValues): Promise<string> {
        const { quoteId, product } = opened;
        return test.step(`Dealer clicks Generate Contract — the ${PRODUCT_ROW_NAME[product]} contract is created`, async () => {
            await this.fillRoadsideValues(roadside);
            await this.chooseSubmitFinancingCompany(product);
            const started = Date.now();
            await this.clickGenerateContract(opened);
            await expect(this.page, 'The quote page opens').toHaveURL(new RegExp(`/quote/${quoteId}/details`), { timeout: 90000 });
            this.record('Submit to quote page (record only — the case expects about 10 s for GAP / creditor)',
                `${((Date.now() - started) / 1000).toFixed(1)} s`);
            await expect(this.checkout.lblErrorText, 'No error page').toHaveCount(0);
            const flashes = (await this.checkout.lblAlerts.allInnerTexts()).map(t => t.replace(/\s+/g, ' ').trim()).filter(Boolean);
            await expect(this.summary.btnRowMenu(product), 'The row has no ⋯ menu any more').toHaveCount(0);
            await expect(this.summary.row(product), 'The row shows the contract').toContainText(CONTRACT_ON_ROW[product]);
            const contract = CONTRACT_ON_ROW[product].exec(await this.summary.row(product).innerText())?.[0] ?? '';
            this.record('Contract created on Dev', `${PRODUCT_ROW_NAME[product]} ${contract} on quote ${quoteId} — flash: ${flashes.join(' || ') || '—'}`);
            return contract;
        });
    }

    /** AP2550_010 step 4 (AP-2543 Q-001): opens the AutoShield contract read-only and records its App Number and VIN. */
    async recordAutoShieldContract(quoteId: string, contract: string, newVin: string): Promise<void> {
        await test.step(`Dealer opens AutoShield ${contract} read-only (App Number and VIN recorded)`, async () => {
            const id = /\d+/.exec(contract)?.[0] ?? '';
            const response = await this.checkout.open(`/quote/${quoteId}/auto-shield-contract/${id}?_locale=en`);
            const text = (await this.page.locator('main').first().innerText()).replace(/\s+/g, ' ');
            const app = /App Number\s*:?\s*([A-Z0-9-]+)/i.exec(text)?.[1] ?? 'not found';
            const vin = /vin\s*:?\s*([A-HJ-NPR-Z0-9]{17})/i.exec(text)?.[1] ?? (text.includes(newVin) ? newVin : 'not found');
            this.record('AutoShield contract (record only, AP-2543 Q-001)',
                `HTTP ${response?.status() ?? '—'}; Contract ID ${id}; App Number ${app}; VIN ${vin}${vin === newVin ? ' (the changed VIN)' : ''}`);
        });
    }

    /** REQ-002: the inventory vehicle's details heading carries the new VIN. */
    async verifyVehicleVin(vehicleId: string, vin: string): Promise<void> {
        await test.step(`VERIFY (REQ-002): /vehicle/${vehicleId}/details reads "Vehicle VIN:${vin}"`, async () => {
            const response = await this.checkout.open(`/vehicle/${vehicleId}/details?_locale=en`);
            expect(response?.status() ?? 0, 'Vehicle details status').toBeLessThan(400);
            await expect(this.checkout.lblHeading, 'Vehicle details heading').toHaveText(new RegExp(`Vehicle VIN:\\s*${vin}\\s*$`));
        });
    }

    /** REQ-006 on the quote page: the client name; the vehicle-row VIN is recorded only (ruling: judged on the vehicle page). */
    async verifyQuoteClient(quoteId: string, clientName: string, oldVin: string, newVin: string): Promise<void> {
        await test.step(`VERIFY (REQ-006): quote ${quoteId} names the client "${clientName}"`, async () => {
            await this.openQuoteDetails(quoteId);
            await expect(this.summary.lblHeading, 'Quote heading names the edited client').toContainText(clientName);
            const heading = await this.checkout.readText(this.summary.lblHeading);
            const shown = heading.includes(newVin) ? `new (${newVin})` : heading.includes(oldVin) ? `old (${oldVin})` : `neither — "${heading}"`;
            this.record('VIN on the quote page (record only)', shown);
            expect(heading.includes(newVin) || heading.includes(oldVin),
                'Quote page shows the original or the changed VIN, not one nobody typed').toBe(true);
        });
    }

    /** REQ-006 on /quote/{id}/client (read only — never saved). */
    async verifyClientForm(quoteId: string, lastName: string, city?: string): Promise<void> {
        await test.step(`VERIFY (REQ-006): the client form shows Last name ${lastName}${city ? ` and City ${city}` : ''}`, async () => {
            const response = await this.checkout.open(`/quote/${quoteId}/client?_locale=en`);
            expect(response?.status() ?? 0, 'Client form status').toBeLessThan(400);
            await expect(this.checkout.txtClientLastName, 'Client Last name').toHaveValue(lastName);
            if (city) await expect(this.checkout.txtClientCity, 'Client City').toHaveValue(city);
        });
    }

    /** Q-009: the co-applicant after the contract is one of the two typed names (recorded which); any other fails. */
    async verifyCoApplicantName(quoteId: string, before: string, after: string): Promise<void> {
        await test.step(`VERIFY: the quote's co-applicant reads "${before}" or "${after}" (which one is recorded, Q-009)`, async () => {
            await this.openQuoteDetails(quoteId);
            const text = await this.checkout.readText(this.checkout.cardQuoteFinancing());
            const found = text.includes(after) ? after : text.includes(before) ? before : '';
            expect(found, `Co-applicant name in the Financing card ("${text.slice(0, 200)}")`).not.toBe('');
            this.record('Co-applicant after the contract (Q-009, record only)', found);
        });
    }

    // ── AP2550_013 — contract addresses after the contract exists (read only) ─

    /** Precondition: the quote's product row shows this contract and no ⋯ menu. */
    async isContractOnRow(quoteId: string, product: CheckoutProduct, contract: string): Promise<boolean> {
        const response = await this.checkout.open(`/quote/${quoteId}/details?_locale=en`);
        if ((response?.status() ?? 0) >= 400) return false;
        if (await this.summary.row(product).count() !== 1) return false;
        return (await this.summary.row(product).innerText()).includes(contract)
            && await this.summary.btnRowMenu(product).count() === 0;
    }

    /** Types the contract address; no error page or 5xx. Landing, flash and owner editing are recorded (Q-010). */
    async openContractAddressAfterContract(quoteId: string, product: CheckoutProduct): Promise<void> {
        await test.step(`VERIFY: /quote/${quoteId}/${CHECKOUT_PATH[product]} opens with no error page (landing recorded, Q-010)`, async () => {
            const response = await this.checkout.open(`/quote/${quoteId}/${CHECKOUT_PATH[product]}?_locale=en`);
            const hops: string[] = [];
            for (let req = response?.request() ?? null; req; req = req.redirectedFrom()) {
                const r = await req.response();
                hops.unshift(`${new URL(req.url()).pathname} => ${r?.status() ?? '—'}`);
            }
            expect(response?.status() ?? 0, 'Final status').toBeLessThan(500);
            await expect(this.checkout.lblErrorText, 'No error page').toHaveCount(0);
            const flashes = (await this.checkout.lblAlerts.allInnerTexts()).map(t => t.replace(/\s+/g, ' ').trim()).filter(Boolean);
            let owner = 'no owner inputs';
            const lastName = this.checkout.field(product, 'ownerLastName');
            if (await lastName.count() === 1 && await lastName.isVisible()) {
                const before = await lastName.inputValue();
                await lastName.press('End');
                await lastName.pressSequentially('X');
                const typed = await lastName.inputValue();
                await lastName.press('Backspace');
                await expect(lastName, 'Owner Last name back to its value (never submitted)').toHaveValue(before);
                owner = typed === `${before}X` ? 'owner inputs take typing (page still live)' : 'owner inputs do not take typing';
            }
            this.record(`${PRODUCT_ROW_NAME[product]} address after its contract (Q-010, record only)`,
                `${hops.join(' → ')}; lands on ${new URL(this.page.url()).pathname}; flash: ${flashes.join(' || ') || '—'}; ${owner}`);
        });
    }

    /** AP2550_013 step 5: the row still shows exactly its one contract. */
    async verifyOneContract(quoteId: string, product: CheckoutProduct, contract: string): Promise<void> {
        await test.step(`VERIFY: quote ${quoteId} still shows exactly one contract (${contract}) on the ${PRODUCT_ROW_NAME[product]} row`, async () => {
            await this.openQuoteDetails(quoteId);
            const row = this.summary.row(product);
            await expect(row, 'The row shows its contract').toContainText(contract);
            const all = (await row.innerText()).match(new RegExp(CONTRACT_ON_ROW[product].source, 'g')) ?? [];
            expect(all, 'Exactly one contract number on the row').toHaveLength(1);
            await expect(this.summary.btnRowMenu(product), 'No ⋯ menu').toHaveCount(0);
        });
    }

    /** AP2550_012 step 3: the VIN input still holds the corrected VIN (the vehicle part is opened if needed — recorded). */
    async verifyVinKept(product: CheckoutProduct, vin: string): Promise<void> {
        await test.step(`VERIFY (REQ-002): the VIN input still shows ${vin} after the refused submit`, async () => {
            const hidden = !(await this.checkout.txtVin(product).isVisible());
            this.record('Vehicle part after a refused submit with a valid VIN (record only)', hidden ? 'collapsed — opened to read the VIN' : 'open');
            await this.expandVehicleDetails(product);
            await expect(this.checkout.txtVin(product), 'VIN after the refused submit').toHaveValue(vin);
        });
    }

    /** Records what a card holding this field shows (AP2550_012: the vehicle card once its VIN is valid). */
    async recordCardOf(product: CheckoutProduct, field: string, label: string): Promise<void> {
        const card = this.checkout.cardOf(this.checkout.field(product, field));
        const badges = (await this.checkout.cardCount(card).allInnerTexts()).map(t => t.trim());
        this.record(`${label} (record only, Q-006)`, `count ${badges.join('/') || 'none'}, ${await this.checkout.cardErrors(card).count()} error(s)`);
    }

    async typeIntoField(product: CheckoutProduct, name: string, value: string): Promise<void> {
        await this.checkout.field(product, name).fill(value);
    }

    fieldLocator(product: CheckoutProduct, name: string): Locator {
        return this.checkout.field(product, name);
    }

    /** Builds the QuoteClient of an AP-2550 case (Build Q values; a run stamp keeps it unique). */
    static client(tc: string, stamp: string): QuoteClient {
        return {
            email: `qa.ap2550.${tc}.${stamp}@yopmail.com`,
            firstName: 'Check',
            lastName: `Ux2550-${tc}-${stamp}`,
            secondaryOwnerOrCompany: '',
            distributorName: '',
            address: '300 Rue Test',
            address2: '',
            city: 'Montréal',
            province: 'Québec',
            postalCode: 'H2X 1Y4',
            telHome: '514-555-0550',
            telWork: '514-555-0552',
            indianStatusCertificate: '',
            driversLicense: '',
        };
    }
}
