import { Locator, Page } from '@playwright/test';

const escapeRegExp = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Roadside (AutoShield) "Product info" step of the add-roadside-protection modal on the quote page, and the
 * roadside Generate Contract page /quote/{id}/road-side-protection-create-contract with the dealer's roadside
 * contract list /road-side-protection-contracts — AP-2518.
 * Locators verified on v2dev 2026-11-19 (AP-2518 s8) on quote 6479 (read-only): the contract form, its
 * Back link, the "Road Side Protection Option" value, Stock number, In service date, Home phone and the
 * Generate Contract button each count 1; the modal's tier radios (5), Policy Sale price and Save count 1
 * in the open modal (#myModal.show). Added in its own file so the existing roadside page objects stay as they are.
 * No assertions here — see RoadsideGenerateContractFlow.
 */
export class RoadsideContractPage {
    private readonly page: Page;

    // Modal "Product info" step (form quote_auto_shield), shown after the vehicle step's Continue
    readonly mdlOpen: Locator;
    readonly lblModalTiers: Locator;
    readonly txtModalSalePrice: Locator;
    readonly btnModalSave: Locator;

    // Generate Contract page
    readonly lblHeading: Locator;
    readonly frmCreateContract: Locator;
    readonly lblRoadsideOption: Locator;
    readonly txtStockNumber: Locator;
    readonly txtInServiceDate: Locator;
    readonly txtOwnerTelHome: Locator;
    readonly btnGenerateContract: Locator;

    // Dealer roadside contract list
    readonly contractRows: Locator;

    constructor(page: Page) {
        this.page = page;
        this.mdlOpen = page.locator('#myModal.show');
        this.lblModalTiers = this.mdlOpen.locator('label[for^="quote_auto_shield_selectedTier_"]');
        this.txtModalSalePrice = this.mdlOpen.locator('#quote_auto_shield_salePrice');
        this.btnModalSave = this.mdlOpen.locator('#quote_auto_shield_save');

        this.lblHeading = page.locator('h1');
        this.frmCreateContract = page.locator('form[name="quote_auto_shield_create_contract"]');
        this.lblRoadsideOption = page.locator('xpath=//dt[normalize-space()="Road Side Protection Option"]/following-sibling::dd[1]');
        this.txtStockNumber = page.locator('#quote_auto_shield_create_contract_stockNumber');
        this.txtInServiceDate = page.locator('#quote_auto_shield_create_contract_inServiceDate');
        this.txtOwnerTelHome = page.locator('#quote_auto_shield_create_contract_ownerTelHome');
        this.btnGenerateContract = page.locator('#quote_auto_shield_create_contract_generateContract');

        this.contractRows = page.locator('tbody tr');
    }

    /** The Roadside Protection row's ⋯ menu item "Generate Contract" (a plain link on Dev since 2026-11-07). */
    lnkGenerateContract(quoteId: string): Locator {
        return this.page.locator(`a.dropdown-item[href^="/quote/${quoteId}/road-side-protection-create-contract"]`);
    }

    /** The contract form posts to this quote's own create-contract address. */
    frmCreateContractFor(quoteId: string): Locator {
        return this.page.locator(
            `form[name="quote_auto_shield_create_contract"][action*="/quote/${quoteId}/road-side-protection-create-contract"]`);
    }

    /** The page's "Back" link to the quote. */
    lnkBackToQuote(quoteId: string): Locator {
        return this.page.locator(`main a.btn-link[href="/quote/${quoteId}/details"]`);
    }

    /** The "Contract #N" link a product row shows once its roadside contract exists. */
    lnkContract(quoteId: string, contractId: string): Locator {
        return this.page.locator(`a[href="/quote/${quoteId}/auto-shield-contract/${contractId}"]`);
    }

    /** A row of /road-side-protection-contracts whose ID cell is exactly the contract id. */
    contractRow(contractId: string): Locator {
        return this.contractRows.filter({
            has: this.page.locator('td', { hasText: new RegExp(`^\\s*${escapeRegExp(contractId)}\\s*$`) }),
        });
    }

    /** A modal tier option, matched on its whole label text (a trailing "*" allowed). */
    lblModalTier(tier: string): Locator {
        return this.lblModalTiers.filter({ hasText: new RegExp(`^\\s*${escapeRegExp(tier)}\\s*\\*?\\s*$`) });
    }

    async chooseModalTier(tier: string): Promise<void> {
        await this.lblModalTier(tier).click();
    }

    async saveModalProduct(salePrice: string): Promise<void> {
        await this.txtModalSalePrice.fill(salePrice);
        await this.btnModalSave.click();
    }

    async clickGenerateContractLink(quoteId: string): Promise<void> {
        await this.lnkGenerateContract(quoteId).click();
    }

    async fillContractForm(values: { stockNumber: string; inServiceDate: string; homePhone: string }): Promise<void> {
        await this.txtStockNumber.fill(values.stockNumber);
        await this.txtInServiceDate.fill(values.inServiceDate);
        await this.txtOwnerTelHome.fill(values.homePhone);
    }

    async clickGenerateContract(): Promise<void> {
        await this.btnGenerateContract.click();
    }

    async readRoadsideOption(): Promise<string> {
        return (await this.lblRoadsideOption.innerText()).replace(/\s+/g, ' ').trim();
    }

    async readHeading(): Promise<string> {
        return (await this.lblHeading.first().innerText()).trim();
    }
}
