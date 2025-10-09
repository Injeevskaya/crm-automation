import { expect, test } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';
import { CreateContactPage } from '../../pages/CreateContactPage';
import dotenv from 'dotenv';
import { faker } from '@faker-js/faker';
dotenv.config();

test.describe('Deleting Contact UI tests', () => {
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

    test('Positive flow: Delete an existing contact', async ({ page }) => {
        
        // Navigate to Contacts page
        // Open existing contact
        // Click on the Delete button
        // Confirm deletion in the popup/modal ('Are you sure you want to delete this contact?')
        // Verify that it is possible to cancel deletion in the popup by clicking 'Cancel' button
        // Verify that contact is removed from the contacts list of the organization
        // Try to search for the deleted contact in the contacts list to ensure it is no longer present
        //Abbott /Murray-toy

    });
        test('Positive flow: Restore the deleted contact', async ({ page }) => {
        // Navigate to Contacts page
        // Open existing contact
        // Click on the Restore button
        // Confirm deletion in the popup/modal ('Are you sure you want to restore this contact?')
        // Verify that it is possible to cancel restoring in the popup by clicking 'Cancel' button
        // Verify that contact is restored from the contacts list of the organization
        // Try to search for the deleted contact in the contacts list to ensure it is no longer present
        //Abbott /Murray-toy
    });
    test('TBD', async ({ page }) => {});
});