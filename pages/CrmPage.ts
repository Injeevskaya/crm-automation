import { expect, Locator, Page } from '@playwright/test';

export class CrmPage {
    readonly page: Page;
    readonly crmHeader: Locator;
    readonly contactsMenu: Locator;
    readonly contactsHeader: Locator;
    readonly welcomeMessage: Locator
    readonly createContactButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.crmHeader = page.getByRole('heading', { name: 'Dashboard' });
        this.welcomeMessage = page.getByText('Hey there! Welcome to the QA App.');
        this.contactsHeader = page.getByRole('heading', { name: 'Contacts' });
        this.contactsMenu = page.getByRole('link', { name: 'Contacts' });
        this.createContactButton = page.getByRole('link', { name: 'Create Contact' });
    }

    async clickContactsMenu(): Promise<void> {
        await this.contactsMenu.click();
    }

    async clickCreateContactButton(): Promise<void> {

        await this.createContactButton.click();
    }

    async isHeaderVisible(): Promise<boolean> {
        return this.crmHeader.isVisible();
    }
}

