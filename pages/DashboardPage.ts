import { expect, Locator, Page } from '@playwright/test';

export class DashboardPage {
    readonly page: Page;
    readonly crmHeader: Locator;
    readonly contactsMenu: Locator;
    readonly orhanizationMenu: Locator;
    readonly contactsHeader: Locator;
    readonly organizationsHeader: Locator;
    readonly welcomeMessage: Locator
    readonly createContactButton: Locator;
    readonly searchInput: Locator;

    constructor(page: Page) {
        this.page = page;
        this.crmHeader = page.getByRole('heading', { name: 'Dashboard' });
        this.welcomeMessage = page.getByText('Hey there! Welcome to the QA App.');
        this.contactsHeader = page.getByRole('heading', { name: 'Contacts' });
        this.organizationsHeader = page.getByRole('heading', { name: 'Organizations' });
        this.contactsMenu = page.getByRole('link', { name: 'Contacts' });
        this.orhanizationMenu = page.getByRole('link', { name: 'Organizations' });
        this.createContactButton = page.getByRole('link', { name: 'Create Contact' });
        this.searchInput = page.getByRole('textbox', { name: 'Search…' })
    }

    async clickContactsMenu(): Promise<void> {
        await this.contactsMenu.click();
    }

    async clickOrganizationsMenu(): Promise<void> {
        await this.orhanizationMenu.click();
    }

    async clickCreateContactButton(): Promise<void> {
        await this.createContactButton.click();
    }

    async isHeaderVisible(): Promise<boolean> {
        return this.crmHeader.isVisible();
    }

    async searchContactbyName(name: string): Promise<void> {
        await this.searchInput.fill(name);
        await this.page.keyboard.press('Enter');
        await this.page.waitForLoadState('networkidle');  
    }

    async getContactFromResults(name: string): Promise<Locator> {
        return this.page.getByRole('link', { name: name }).first();
    }

    async searchOrganizationByName(name: string): Promise<void> {
        await this.searchInput.fill(name);
        await this.page.keyboard.press('Enter');
        await this.page.waitForLoadState('networkidle');  
    }
    
    async getOrganizationFromResults(name: string): Promise<Locator> {
        return this.page.getByRole('link', { name: name }).first();
    }

}