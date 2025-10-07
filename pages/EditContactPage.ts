import { Locator, Page } from '@playwright/test';

export class EditContactPage {

    readonly page: Page;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly organizationInput: Locator;
    readonly emailInput: Locator;
    readonly phoneInput: Locator;
    readonly addressInput: Locator;
    readonly cityInput: Locator;
    readonly provinceInput: Locator;
    readonly countryInput: Locator;
    readonly postalCodeInput: Locator;
    readonly saveButton: Locator;
    readonly deleteButton: Locator;
    readonly deletingContactSuccessMessage: Locator;
    readonly restoreButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstNameInput = page.getByLabel('First name:');
        this.lastNameInput = page.getByLabel('Last name:');
        this.organizationInput = page.getByLabel('Organization:');
        this.emailInput = page.getByLabel('Email:');
        this.phoneInput = page.getByLabel('Phone:');
        this.addressInput = page.getByLabel('Address:');
        this.cityInput = page.getByLabel('City:');
        this.provinceInput = page.getByLabel('Province/State:');
        this.countryInput = page.getByLabel('Country:');
        this.postalCodeInput = page.getByLabel('Postal code:');
        this.saveButton = page.getByRole('button', { name: 'Update Contact' });
        this.deleteButton = page.getByRole('button', {name: 'Delete Contact'});
        this.deletingContactSuccessMessage = page.getByText(' This contact has been deleted.');
        this.restoreButton = page.getByRole('button', {name: 'Restore Contact'});


    }
    async editFirstName(firstName: string, ): Promise<void> {
        await this.firstNameInput.fill(firstName);
    }
    async editLastName(lastName: string): Promise<void> {
        await this.lastNameInput.fill(lastName);
    }

    async editOrganizationbyIndex(index: number): Promise<void> {
        const option = await this.organizationInput.locator('option').all();
        const value = await option[index].getAttribute('value');
        await this.organizationInput.selectOption(value!);  
    }

    async editEmail(email: string): Promise<void> {
        await this.emailInput.fill(email);
    }

    async editPhone(phone: string): Promise<void> {
        await this.phoneInput.fill(phone);
    }

    async editAddress(address: string): Promise<void> {
        await this.addressInput.fill(address);
    }

    async editCity(city: string): Promise<void> {
        await this.cityInput.fill(city);
    }

    async editProvince(province: string): Promise<void> {
        await this.provinceInput.fill(province);
    }

    async editCountry(country: string): Promise<void> {
        await this.countryInput.fill(country);
    }

    async editPostalCode(postalCode: string): Promise<void> {
        await this.postalCodeInput.fill(postalCode);
    }

    async clickSaveButton(): Promise<void> {
        await this.saveButton.click();
    }

    async clickDeleteButton(): Promise<void> {
        await this.deleteButton.click()
    }
}