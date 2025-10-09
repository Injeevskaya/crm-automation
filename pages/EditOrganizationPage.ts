import { Locator, Page } from '@playwright/test';

export class EditOrganizationPage {
    readonly page: Page;
    readonly organizationHeader: Locator;
    readonly contactsTable: Locator;

    constructor(page: Page) {
        this.page = page;
        this.organizationHeader = page.getByRole('heading', { level: 1 });
        this.contactsTable = page.getByRole('table');
    }

    async getOrganizationHeaderText(): Promise<string | null> {
        return this.organizationHeader.textContent();
    }

    async getContactRowByName(name: string): Promise<Locator> {
        return this.contactsTable.locator('tr', { hasText: name });
    }

}