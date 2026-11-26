import { Locator, Page } from '@playwright/test';

/**
 * Section headings of the roadside Generate Contract page /quote/{id}/road-side-protection-create-contract — AP-2553
 * (the page showed "Product Summary" and "Owner identification" and had no "Financing information" section).
 * Locators verified on v2dev 2026-11-19 (AP-2553 s8), read-only, on quotes 6874, 6875 and 6876:
 *  - "Owner information" heading (H4): 1 on each quote.
 *  - "Financing information" heading (H4): 1 on 6874 and 6875; 0 on 6876, where only a bare <legend> of that name
 *    exists — the heading locator never matches a legend, so the legend is never taken for the section.
 *  - "Program Summary" heading (H3): 1 on each quote; its right column (div.col-md-5) holds the Generate Contract
 *    button (#quote_auto_shield_create_contract_generateContract): 1 on each quote.
 *  - Quote page /quote/{id}/details: the Financing card's "Add a financing" link (count 1 on quote 6879, which has no
 *    financing; its href now ends in "?redirectUrl=…", so the older QuoteProductSummaryPage.lnkAddFinancing,
 *    built on href$="/financing", no longer matches) and the card's "You have not added financing details yet" (1).
 * Headings are matched on any level h1–h6, so a change of heading level does not break the check.
 * Added in its own file so the AP-2518 RoadsideContractPage stays as it is. No assertions here — see
 * RoadsideContractSectionsFlow.
 */
const heading = (text: string): string =>
    `xpath=//*[self::h1 or self::h2 or self::h3 or self::h4 or self::h5 or self::h6][normalize-space()="${text}"]`;

export class RoadsideContractSectionsPage {
    readonly lblOwnerInformation: Locator;
    readonly lblFinancingInformation: Locator;
    readonly lblFinancingLegend: Locator;
    readonly lblProgramSummary: Locator;
    readonly btnGenerateContractInSummaryColumn: Locator;
    readonly txtOwnerIdentification: Locator;
    readonly lblAllHeadings: Locator;

    // Quote page Financing card
    readonly lnkAddFinancing: Locator;
    readonly txtNoFinancing: Locator;

    constructor(page: Page) {
        this.lblOwnerInformation = page.locator(heading('Owner information'));
        this.lblFinancingInformation = page.locator(heading('Financing information'));
        this.lblFinancingLegend = page.locator('xpath=//legend[normalize-space()="Financing information"]');
        this.lblProgramSummary = page.locator(heading('Program Summary'));
        this.btnGenerateContractInSummaryColumn = page.locator(
            `${heading('Program Summary')}/ancestor::div[contains(concat(" ", normalize-space(@class), " "), " col-md-5 ")][1]`
            + '//*[@id="quote_auto_shield_create_contract_generateContract"]');
        this.txtOwnerIdentification = page.getByText(/Owner identification/i);
        this.lblAllHeadings = page.locator('main').locator('h1, h2, h3, h4, h5, h6, legend');

        this.lnkAddFinancing = page.locator('main a[href*="/financing"]', { hasText: 'Add a financing' });
        this.txtNoFinancing = page.getByText('You have not added financing details yet');
    }

    async clickAddFinancing(): Promise<void> {
        await this.lnkAddFinancing.click();
    }

    async readHeadings(): Promise<string[]> {
        return (await this.lblAllHeadings.allInnerTexts()).map(t => t.replace(/\s+/g, ' ').trim()).filter(Boolean);
    }
}
