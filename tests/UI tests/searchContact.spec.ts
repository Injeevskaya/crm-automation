import { expect, test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';
import { CreateContactPage } from '../../pages/CreateContactPage';
import { EditOrganizationPage } from '../../pages/EditOrganizationPage';
import { faker } from '@faker-js/faker';
import dotenv from 'dotenv';
dotenv.config();


test.describe('Create Contact UI tests', () => {
    let loginPage: LoginPage;
    let dashboardPage: DashboardPage;
    let createContactPage: CreateContactPage;
    let editOrganizationPage: EditOrganizationPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        dashboardPage = new DashboardPage(page);
        createContactPage = new CreateContactPage(page);
        editOrganizationPage = new EditOrganizationPage(page);

        await loginPage.openHomePage();
        await loginPage.login(process.env.username as string, process.env.password as string);
        await expect(page).toHaveURL(process.env.BASE_URL_UI as string);
        await expect(dashboardPage.isHeaderVisible()).toBeTruthy();
    });


    test.skip('Positive flow: Search for existing contact by First and Last name', async ({ page }) => {

        //Navigate to Contacts page
        // Search for a contact that exists
        // Verify that the contact appears in the search results
        //Validate that all contact details (name, email, phone, organization, etc.) are displayed correctly in the search results
        //Click on the contact to open the contact details page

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
        // Create a contact to search for
        await dashboardPage.clickContactsMenu();
        await expect(dashboardPage.contactsHeader).toBeVisible();
        await expect(page).toHaveURL('/contacts');
        await dashboardPage.clickCreateContactButton();
        await expect(page).toHaveURL('/contacts/create');
        await createContactPage.addFirstName(contactData.firstName);
        await createContactPage.addLastName(contactData.lastName);
        await createContactPage.addOrganizationbyIndex(5);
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

        //Search for the created contact
        await dashboardPage.searchContactbyName(`${contactData.firstName} ${contactData.lastName}`);
        const fullName = `${contactData.firstName} ${contactData.lastName}`;
        await expect(page).toHaveURL(new RegExp(`/contacts\\?search=${encodeURIComponent(fullName)}`));
        await expect(await dashboardPage.getContactFromResults(`${contactData.firstName} ${contactData.lastName}`)).toBeVisible();
    });

    test('Positive flow: Search for existing contact by First name', async ({ page }) => {

        //Navigate to Contacts page
        // Search for a contact that exists
        // Verify that the contact appears in the search results
        //Validate that all contact details (name, email, phone, organization, etc.) are displayed correctly in the search results
        //Click on the contact to open the contact details page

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
        // Create a contact to search for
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
        await createContactPage.addCountrybyIndex(1);
        await createContactPage.addPostalCode(contactData.postalCode);
        await createContactPage.saveContact();

        await expect(page).toHaveURL('/contacts');
        await expect(createContactPage.createContactSuccessMessage).toBeVisible();

        //Search for the created contact
        await dashboardPage.searchContactbyName(`${contactData.firstName}`);
        //const fullName = `${contactData.firstName} ${contactData.lastName}`;
        await expect(page).toHaveURL(new RegExp(`/contacts\\?search=${encodeURIComponent(contactData.firstName)}`));
        await expect(await dashboardPage.getContactFromResults(`${contactData.firstName}`)).toBeVisible();
    });


    test.only('Positive flow: Search for a contact on particular organization page', async ({ page }) => {
        const organizationName = 'Bogisich Group';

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
        // Create a contact to search for
        await dashboardPage.clickContactsMenu();
        await expect(dashboardPage.contactsHeader).toBeVisible();
        await expect(page).toHaveURL('/contacts');
        await dashboardPage.clickCreateContactButton();
        await expect(page).toHaveURL('/contacts/create');
        await createContactPage.addFirstName(contactData.firstName);
        await createContactPage.addLastName(contactData.lastName);
        await createContactPage.addOrganizationByName(organizationName);
        await createContactPage.addEmail(contactData.email);
        await createContactPage.addPhone(contactData.phone);
        await createContactPage.addAddress(contactData.address);
        await createContactPage.addCity(contactData.city);
        await createContactPage.addProvince(contactData.province);
        await createContactPage.addCountrybyIndex(1);
        await createContactPage.addPostalCode(contactData.postalCode);
        await createContactPage.saveContact();

        await expect(createContactPage.createContactSuccessMessage).toBeVisible();
        expect(page).toHaveURL('/contacts');

        //Navigate to org page and search for the created contact for this the organization

        await dashboardPage.clickOrganizationsMenu();
        await expect(dashboardPage.organizationsHeader).toBeVisible();
        await expect(page).toHaveURL('/organizations');

        await dashboardPage.searchOrganizationByName(organizationName);
        await expect(page).toHaveURL(new RegExp(`/organizations\\?search=${encodeURIComponent(organizationName)}`));

        //open the organization page and verify that the contact is listed there
        const organizationResult = await dashboardPage.getOrganizationFromResults(organizationName);
        await expect(organizationResult).toBeVisible();
        await organizationResult.click();

        await expect(page).toHaveURL(new RegExp(/\/organizations\/[^/]+\/edit/));
        //check that the created contact is listed in the organization contacts list
        const contactFullName = `${contactData.firstName} ${contactData.lastName}`;
        const contactRow = await editOrganizationPage.getContactRowByName(contactFullName);
        await expect(contactRow).toBeVisible();

        //Navigate to Organization page
        // Search for organization that exists
        // Click on the organization to open the organization details page
        // Verify that the organization's contact list is displayed
        // Search for a contact within the organization's contact list
        // Verify that the contact appears in the search results within the organization context
        // Validate that all contact details (name, email, phone, organization, etc.) are displayed correctly in the search results
        // Click on the contact to open the contact details page from the organization context
    });

    test('Negative flow: Search for noexisting contact', async ({ page }) => {
        //Navigate to Contacts page
        // Search for a contact that does not exist
        // Verify that no results are found and appropriate message is displayed (e.g., 'No contacts found')
    });

    test('Negative flow: Search ', async ({ page }) => {
    });

});
