import { Locator, Page } from '@playwright/test';

/** The five quote products that have their own Generate Contract page (AP-2550 "checkout ux"). */
export type CheckoutProduct = 'warranty' | 'permaplate' | 'gap' | 'creditors' | 'roadside';

/** Symfony form name of each product's Generate Contract page — every field id is `${form}_${field}`. */
export const CHECKOUT_FORM: Record<CheckoutProduct, string> = {
    warranty: 'warranty_finalize',
    permaplate: 'permaplate_contract',
    gap: 'insurance_chubb_contract',
    creditors: 'insurance_chubb_contract',
    roadside: 'quote_auto_shield_create_contract',
};

/** Address of each Generate Contract page after /quote/{id}/ (also the href of the row menu item). */
export const CHECKOUT_PATH: Record<CheckoutProduct, string> = {
    warranty: 'warranty/generate-contract',
    permaplate: 'permaplate-create-contract',
    gap: 'insurance/create-contract/gap',
    creditors: 'insurance/create-contract',
    roadside: 'road-side-protection-create-contract',
};

const CARD = 'xpath=ancestor::div[contains(concat(" ", normalize-space(@class), " "), " card ")][1]';
const FIELD_BOX = 'xpath=ancestor::*[self::dd or contains(concat(" ", normalize-space(@class), " "), " form-group ")][1]';

/**
 * The five Generate Contract pages of a quote on Dev (v2dev) — warranty, Esthetic protection, GAP, creditor and
 * roadside — read as cards: vehicle card (VIN behind the "Vehicle details" toggle), owner card, co-owner card
 * (GAP / creditor with a co-applicant), financing card and the right-hand summary card (the only card with an h3).
 * A card's error count is the red badge in its header; each error message is a `.form-error-message`.
 * Plus the few quote-page members the AP-2550 cases need that QuoteProductSummaryPage lacks (Generate Contract
 * row item, co-applicant modal, roadside tier step) and the client form / vehicle details read-backs.
 *
 * Locators verified on v2dev 2026-11-24 (AP-2550 s8) on quotes 6989 (warranty), 6990 (Esthetic), 6991 (GAP),
 * 6992 (creditor), 6993 (roadside), 7001 (GAP with co-applicant), 6996 (co-applicant modal) and vehicle 1427:
 * each counts 1 on its page, before and after a refused submit. Added as a new file so the shared contract page
 * objects (WarrantyGenerateContractPage, PermaplateContractPage) are left untouched.
 * No assertions here — see ContractCheckoutFlow.
 */
export class ContractCheckoutPage {
    private readonly page: Page;

    readonly lblHeading: Locator;
    readonly lblAlerts: Locator;
    readonly lblErrorText: Locator;
    readonly mdlOpen: Locator;

    // Co-applicant modal (/quote/{id}/financing/co-applicant)
    readonly txtCoAppFirstName: Locator;
    readonly txtCoAppLastName: Locator;
    readonly txtCoAppDateOfBirth: Locator;
    readonly txtCoAppAddress: Locator;
    readonly txtCoAppCity: Locator;
    readonly selCoAppProvince: Locator;
    readonly txtCoAppPostalCode: Locator;
    readonly txtCoAppPhone: Locator;
    readonly btnCoAppSave: Locator;

    // Roadside modal, product step (after Continue)
    readonly lblRsTiers: Locator;
    readonly txtRsSalePrice: Locator;
    readonly btnRsSave: Locator;

    // Client form (/quote/{id}/client) — read only
    readonly txtClientLastName: Locator;
    readonly txtClientCity: Locator;

    constructor(page: Page) {
        this.page = page;
        this.lblHeading = page.locator('main h1').first();
        this.lblAlerts = page.locator('[role="alert"]');
        this.lblErrorText = page.locator('body', { hasText: /HTTP \d{3}|difficultés techniques|Whoops|Internal Server Error/ });
        this.mdlOpen = page.locator('#myModal.show');

        this.txtCoAppFirstName = this.mdlOpen.locator('#quote_financing_co_applicant_firstName');
        this.txtCoAppLastName = this.mdlOpen.locator('#quote_financing_co_applicant_lastName');
        this.txtCoAppDateOfBirth = this.mdlOpen.locator('#quote_financing_co_applicant_dateOfBirth');
        this.txtCoAppAddress = this.mdlOpen.locator('#quote_financing_co_applicant_address');
        this.txtCoAppCity = this.mdlOpen.locator('#quote_financing_co_applicant_city');
        this.selCoAppProvince = this.mdlOpen.locator('#quote_financing_co_applicant_province');
        this.txtCoAppPostalCode = this.mdlOpen.locator('#quote_financing_co_applicant_postalCode');
        this.txtCoAppPhone = this.mdlOpen.locator('#quote_financing_co_applicant_phone');
        this.btnCoAppSave = this.mdlOpen.locator('form[name="quote_financing_co_applicant"] button[type="submit"]');

        this.lblRsTiers = this.mdlOpen.locator('label[for^="quote_auto_shield_selectedTier_"]');
        this.txtRsSalePrice = this.mdlOpen.locator('#quote_auto_shield_salePrice');
        this.btnRsSave = this.mdlOpen.locator('#quote_auto_shield_save');

        this.txtClientLastName = page.locator('#quote_client_lastName');
        this.txtClientCity = page.locator('#quote_client_city');
    }

    // ── Quote page ───────────────────────────────────────────────────────────

    /** "Generate Contract" item of a product row's ⋯ menu. */
    lnkRowGenerateContract(quoteId: string, product: CheckoutProduct): Locator {
        return this.page.locator(`a.dropdown-item[href="/quote/${quoteId}/${CHECKOUT_PATH[product]}"]`);
    }

    /** "Add co-applicant" (or the edit pencil) of the quote page's Financing card. */
    lnkCoApplicant(quoteId: string): Locator {
        return this.page.locator(`main a[href^="/quote/${quoteId}/financing/co-applicant"]`).first();
    }

    /** "Add a financing" of the quote page — on Dev (2026-11-24) its href carries "?redirectUrl=…", so QuoteProductSummaryPage.lnkAddFinancing (href$="/financing") no longer matches. */
    lnkAddFinancing(quoteId: string): Locator {
        return this.page.locator(`main a.btn[href^="/quote/${quoteId}/financing?"]`, { hasText: 'Add a financing' });
    }

    /** The Financing card of the quote page (its "Co-applicant" block names the co-applicant). */
    cardQuoteFinancing(): Locator {
        return this.page.locator('main .card').filter({ has: this.page.locator('h3', { hasText: /^\s*Financing\s*$/ }) });
    }

    // ── Generate Contract page ───────────────────────────────────────────────

    form(product: CheckoutProduct): Locator {
        return this.page.locator(`form[name="${CHECKOUT_FORM[product]}"]`);
    }

    /** A field of the contract form by its Symfony name, e.g. field('gap', 'coOwnerLastName'). */
    field(product: CheckoutProduct, name: string): Locator {
        return this.page.locator(`#${CHECKOUT_FORM[product]}_${name}`);
    }

    txtVin(product: CheckoutProduct): Locator {
        return this.field(product, 'vehicleVIN');
    }

    /** The chevron of the vehicle card ("Vehicle details"). */
    btnVehicleDetails(product: CheckoutProduct): Locator {
        return this.page.locator(`button[data-target="#${CHECKOUT_FORM[product]}_vehicle_details"]`);
    }

    /** The collapsible part of the vehicle card that holds the VIN input. */
    pnlVehicleDetails(product: CheckoutProduct): Locator {
        return this.page.locator(`#${CHECKOUT_FORM[product]}_vehicle_details`);
    }

    /** Financing company select of the warranty / Esthetic summary card. */
    selFinancingCompany(product: CheckoutProduct): Locator {
        return product === 'roadside'
            ? this.field(product, 'financingCompany')
            : this.field(product, 'financingInformation_financingCompany');
    }

    btnGenerateContract(product: CheckoutProduct): Locator {
        return product === 'roadside'
            ? this.field(product, 'generateContract')
            : this.form(product).locator('button[type="submit"]');
    }

    /** Every card of the contract form (vehicle, owner, co-owner, financing, summary). */
    cards(product: CheckoutProduct): Locator {
        return this.form(product).locator('div.card');
    }

    /** The right-hand summary card: the only card whose title is an h3. */
    cardSummary(product: CheckoutProduct): Locator {
        return this.cards(product).filter({ has: this.page.locator('h3') });
    }

    /** The card that holds a field. */
    cardOf(field: Locator): Locator {
        return field.locator(CARD);
    }

    /** Title of a card (h4 for the left cards, h3 for the summary). */
    cardTitle(card: Locator): Locator {
        return card.locator('h4, h3').first();
    }

    /** The red error count of a card — a badge that is not the "Error" tag of a message. */
    cardCount(card: Locator): Locator {
        return card.locator('.badge.badge-danger:not(.form-error-icon)');
    }

    cardErrors(card: Locator): Locator {
        return card.locator('.form-error-message');
    }

    /** The error message(s) shown with one field. */
    fieldErrors(field: Locator): Locator {
        return field.locator(FIELD_BOX).locator('.form-error-message');
    }

    /** A <dt> label of the summary card, e.g. "Start Date". */
    summaryTerm(product: CheckoutProduct, label: string): Locator {
        return this.cardSummary(product).locator('dt').filter({ hasText: new RegExp(`^\\s*${label}\\s*$`) });
    }

    /** Every <dt> label of the whole contract form with this text (to see which card holds it). */
    formTerm(product: CheckoutProduct, label: string): Locator {
        return this.form(product).locator('dt').filter({ hasText: new RegExp(`^\\s*${label}\\s*$`) });
    }

    // ── Actions ──────────────────────────────────────────────────────────────

    async open(path: string) {
        return this.page.goto(path);
    }

    async clickRowGenerateContract(quoteId: string, product: CheckoutProduct): Promise<void> {
        await this.lnkRowGenerateContract(quoteId, product).click();
    }

    async toggleVehicleDetails(product: CheckoutProduct): Promise<void> {
        await this.btnVehicleDetails(product).click();
    }

    /** Hidden native <select> behind bootstrap-select: set by value, change event fired. */
    async chooseOption(select: Locator, value: string): Promise<void> {
        await select.selectOption(value, { force: true });
    }

    async readSelectedValue(select: Locator): Promise<string> {
        return select.evaluate(el => (el as HTMLSelectElement).value);
    }

    async readText(locator: Locator): Promise<string> {
        return (await locator.innerText()).replace(/\s+/g, ' ').trim();
    }

    async fillCoApplicant(c: {
        firstName: string; lastName: string; dateOfBirth: string; address: string; city: string;
        provinceId: string; postalCode: string; phone: string;
    }): Promise<void> {
        await this.txtCoAppFirstName.fill(c.firstName);
        await this.txtCoAppLastName.fill(c.lastName);
        await this.txtCoAppDateOfBirth.fill(c.dateOfBirth);
        await this.txtCoAppAddress.fill(c.address);
        await this.txtCoAppCity.fill(c.city);
        await this.chooseOption(this.selCoAppProvince, c.provinceId);
        await this.txtCoAppPostalCode.fill(c.postalCode);
        await this.txtCoAppPhone.fill(c.phone);
        await this.btnCoAppSave.click();
    }

    async chooseFirstRoadsideTier(): Promise<string> {
        const label = this.lblRsTiers.first();
        const text = await this.readText(label);
        await label.click();
        return text;
    }

    async saveRoadsideProduct(salePrice: string): Promise<void> {
        await this.txtRsSalePrice.fill(salePrice);
        await this.btnRsSave.click();
    }
}
