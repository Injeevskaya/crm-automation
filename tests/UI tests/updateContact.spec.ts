import { expect, test } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage';
import { CrmPage } from '../../pages/CrmPage';
import { CreateContactPage } from '../../pages/CreateContactPage';
import dotenv from 'dotenv';
import { faker } from '@faker-js/faker';
dotenv.config();

test.describe('Update Contact UI tests', () => {
    let loginPage: LoginPage;
    let crmPage: CrmPage;
    let createContactPage: CreateContactPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        crmPage = new CrmPage(page);
        createContactPage = new CreateContactPage(page);

        await loginPage.openHomePage();
        await loginPage.login(process.env.username as string, process.env.password as string);
        await expect(page).toHaveURL(process.env.BASE_URL_UI as string);
        await expect(crmPage.isHeaderVisible()).toBeTruthy();
    });

    test('Positive flow: Update an existing contact with valid data and linked organization', async ({ page }) => {
        //Navigate to Contacts page
        // Open existing contact
        // Update contact with valid data (change last name and phone numbe)
        // Save contact
        // Verify that contact is updated with new data in the contacts list

    });
    test('Negative flow: not update an existing contact with empty value of organization', async ({ page }) => {
        //Navigate to Contacts page
        // Open existing contact
        // Update contact with empty organization value
        // Save contact
        // Verify that contact is not updated with empty organization value
    });
});