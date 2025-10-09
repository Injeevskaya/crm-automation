import { Locator, Page } from '@playwright/test';

export class CreateContactPage {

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
    readonly createContactSuccessMessage: Locator;
    readonly organizationErrorMessage: Locator;
    readonly duplicateErrorMessage: Locator;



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
        this.saveButton = page.getByRole('button', { name: 'Create Contact' });
        this.createContactSuccessMessage = page.getByText('Contact created');
        this.organizationErrorMessage = page.getByText('The organization field is required.');
        this.duplicateErrorMessage = page.getByText('The email has already been taken.');

    }
    async addFirstName(firstName: string,): Promise<void> {
        await this.firstNameInput.fill(firstName);
    }

    async addLastName(lastName: string): Promise<void> {
        await this.lastNameInput.fill(lastName);
    }

    async addOrganizationByIndex(index: number): Promise<void> {
        const option = await this.organizationInput.locator('option').all();
        const value = await option[index].getAttribute('value');
        await this.organizationInput.selectOption(value!);
    }

    /*async addOrganizationByName(name: string): Promise<void> {
        await this.organizationInput.click();
        await this.organizationInput.locator('option').first().waitFor({ state: 'visible' });

        const options = await this.organizationInput.locator('option').all();
        for (const option of options) {
            const optionText = (await option.textContent())?.trim();
            if (optionText === name) {
                const value = await option.getAttribute('value');
                await this.organizationInput.selectOption(value!);
                return;
            }
        }

        throw new Error(`Option with name "${name}" not found in organization dropdown`);
    }*/
    /*async addOrganizationByName(name: string): Promise<void> {
        await this.organizationInput.click();
        const option = this.page.getByRole('option', { name });
        await option.click();
    }*/


    /*
    async addOrganizationByName(name: string): Promise<void> {
    await this.organizationInput.click(); // ensure dropdown is opened
    const options = await this.organizationInput.locator('option').all();
    for (const option of options) {
        const optionText = await option.textContent();
        if (optionText?.trim() === name) {
            const value = await option.getAttribute('value');
            await this.organizationInput.selectOption(value!);
            return;
        }
    }
    throw new Error(`Option with name "${name}" not found in organization dropdown`);
}
    */

    async addOrganizationByName(name: string): Promise<void> {

        const tagName = await this.organizationInput.evaluate(el => el.tagName.toLowerCase());

        if (tagName === 'select') {
            await this.organizationInput.selectOption({ label: name });
        } else {
            await this.organizationInput.click();
            const dropdownList = this.page.locator('[role="listbox"], .select__menu, .dropdown-menu');
            await dropdownList.waitFor({ state: 'visible', timeout: 5000 });
            const option = dropdownList.getByRole('option', { name });
            await option.first().click();
        }
    }

    async addEmail(email: string): Promise<void> {
        await this.emailInput.fill(email);
    }

    async addPhone(phone: string): Promise<void> {
        await this.phoneInput.fill(phone);
    }

    async addAddress(address: string): Promise<void> {
        await this.addressInput.fill(address);
    }

    async addCity(city: string): Promise<void> {
        await this.cityInput.fill(city);
    }

    async addProvince(province: string): Promise<void> {
        await this.provinceInput.fill(province);
    }

    async addCountrybyIndex(index: number): Promise<void> {
        const country = await this.countryInput.locator('option').all();
        const value = await country[index].getAttribute('value');
        await this.countryInput.selectOption(value!);

    }

    async addPostalCode(postalCode: string): Promise<void> {
        await this.postalCodeInput.fill(postalCode);
    }

    async saveContact(): Promise<void> {
        await this.saveButton.click();

    }

}