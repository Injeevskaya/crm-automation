import { expect, test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';
import { CreateContactPage } from '../../pages/CreateContactPage';
import dotenv from 'dotenv';
import { faker } from '@faker-js/faker';
dotenv.config();


test.describe('Create Contact UI tests', () => {
    let loginPage: LoginPage;
    let dashboardPage: DashboardPage;
    let createContactPage: CreateContactPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        dashboardPage = new DashboardPage(page);
        createContactPage = new CreateContactPage(page);

        await loginPage.openHomePage();
        await loginPage.login(process.env.username as string, process.env.password as string);
        await expect(page).toHaveURL(process.env.BASE_URL_UI as string);
        await expect(dashboardPage.isHeaderVisible()).toBeTruthy();
    });

    test.only('Positive flow: Create a new contact with valid data', async ({ page }) => {

        const contactData = {
            firstName: faker.person.firstName(),
            lastName: faker.person.lastName(),
            email: faker.internet.email(),
            phone: faker.phone.number(),
            address: faker.location.streetAddress(),
            city: faker.location.city(),
            province: faker.location.state(),
            postalCode: faker.location.zipCode(),
        };

        await dashboardPage.clickContactsMenu();
        await expect(dashboardPage.contactsHeader).toBeVisible();
        await expect(page).toHaveURL('/contacts');
        await dashboardPage.clickCreateContactButton();
        await expect(page).toHaveURL('/contacts/create');
        await createContactPage.addFirstName(contactData.firstName);
        await createContactPage.addLastName(contactData.lastName);
        await createContactPage.addOrganizationByIndex(5);
        await createContactPage.addEmail(contactData.email);
        await createContactPage.addPhone(contactData.phone);
        await createContactPage.addAddress(contactData.address);
        await createContactPage.addCity(contactData.city);
        await createContactPage.addProvince(contactData.province);
        // pass 1 for USA and 2 for Canada; 0 for empty country.
        // Todo: add logic for out scope indexes (if index > 2 throw error you use 1, 2 only)
        await createContactPage.addCountrybyIndex(1);

        await createContactPage.addPostalCode(contactData.postalCode);
        await createContactPage.saveContact();
        await expect(page).toHaveURL('/contacts');
        await expect(createContactPage.createContactSuccessMessage).toBeVisible();
        //preserve created contact data for futher validation;
        //navigate to the Contacts list page and 
        // check if the contact is present in the list
        //navigate to the organization list page and search for the organization
        //check if the contact is present in the organization contacts list

    });

    test('Positive flow: Create a new contact only with mandatory valid data', async ({ page }) => {
        //Navigate to Contacts page
        // Create Contact page
        //Fill only mandatory fields with valid data
        //Save contact
        //Verify that contact is created and present in the contacts list
    });

    test('Negative flow: Create a duplicate contact should show an error', async ({ page }) => {
        const contactData = {
            firstName: faker.person.firstName(),
            lastName: faker.person.lastName(),
            // we’ll reuse this email to simulate a duplicate
            email: faker.internet.email(),
            phone: faker.phone.number(),
            address: faker.location.streetAddress(),
            city: faker.location.city(),
            province: faker.location.state(),
            postalCode: faker.location.zipCode(),
        };
        await dashboardPage.clickContactsMenu();
        await expect(dashboardPage.contactsHeader).toBeVisible();
        await dashboardPage.clickCreateContactButton();
        await expect(page).toHaveURL('/contacts/create');

        await createContactPage.addFirstName(contactData.firstName);
        await createContactPage.addLastName(contactData.lastName);
        await createContactPage.addOrganizationByIndex(5);
        await createContactPage.addEmail(contactData.email);
        await createContactPage.addPhone(contactData.phone);
        await createContactPage.addAddress(contactData.address);
        await createContactPage.addCity(contactData.city);
        await createContactPage.addProvince(contactData.province);
        await createContactPage.addCountrybyIndex(1);
        await createContactPage.addPostalCode(contactData.postalCode);
        await createContactPage.saveContact();

        await expect(page).toHaveURL('/contacts');
        await expect(createContactPage.createContactSuccessMessage).toBeVisible();

        await dashboardPage.clickCreateContactButton();
        await expect(page).toHaveURL('/contacts/create');

        await createContactPage.addFirstName(contactData.firstName);
        await createContactPage.addLastName(contactData.lastName);
        await createContactPage.addOrganizationByIndex(5);
        await createContactPage.addEmail(contactData.email); // duplicate email!
        await createContactPage.addPhone(contactData.phone);
        await createContactPage.addAddress(contactData.address);
        await createContactPage.addCity(contactData.city);
        await createContactPage.addProvince(contactData.province);
        await createContactPage.addCountrybyIndex(1);
        await createContactPage.addPostalCode(contactData.postalCode);
        await createContactPage.saveContact();
        await expect(createContactPage.duplicateErrorMessage).toBeVisible();
        await expect(createContactPage.duplicateErrorMessage).toHaveText('The contact is duplacated');
    });

    test('Negative flow: Create a new contact with empty organization should show an error', async ({ page }) => {
        //Each contact should belong to an organization - bug

        const contactData = {
            firstName: faker.person.firstName(),
            lastName: faker.person.lastName(),
            email: faker.internet.email(),
            phone: faker.phone.number(),
            address: faker.location.streetAddress(),
            city: faker.location.city(),
            province: faker.location.state(),
            postalCode: faker.location.zipCode(),
        };

        await dashboardPage.clickContactsMenu();
        await expect(dashboardPage.contactsHeader).toBeVisible();
        await expect(page).toHaveURL('/contacts');
        await dashboardPage.clickCreateContactButton();
        await expect(page).toHaveURL('/contacts/create');
        await createContactPage.addFirstName(contactData.firstName);
        await createContactPage.addLastName(contactData.lastName);
        await createContactPage.addOrganizationByIndex(0);
        await createContactPage.addEmail(contactData.email);
        await createContactPage.addPhone(contactData.phone);
        await createContactPage.addAddress(contactData.address);
        await createContactPage.addCity(contactData.city);
        await createContactPage.addProvince(contactData.province);
        await createContactPage.addCountrybyIndex(1);

        await createContactPage.addPostalCode(contactData.postalCode);
        await createContactPage.saveContact();
        await expect(page).toHaveURL('/contacts/create');
        await expect(createContactPage.organizationErrorMessage).toBeVisible();
        await expect(createContactPage.organizationErrorMessage).toHaveText('The organization field is required.');
    });

});