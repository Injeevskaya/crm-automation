import { expect, test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { CrmPage } from '../../pages/CrmPage';
import dotenv from 'dotenv';
dotenv.config();


test.describe('Create Contact UI tests', () => {
    let loginPage: LoginPage;
    let crmPage: CrmPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        crmPage = new CrmPage(page);
  
        await loginPage.openHomePage();
        await loginPage.login(process.env.username as string, process.env.password as string);
        await expect(page).toHaveURL(process.env.BASE_URL_UI as string);
        await expect(crmPage.isHeaderVisible()).toBeTruthy();
    });

    test('Positive flow: Search for existing contact', async ({ page }) => {
        //Navigate to Contacts page
        // Search for a contact that exists
        // Verify that the contact appears in the search results
        //Validate that all contact details (name, email, phone, organization, etc.) are displayed correctly in the search results
        //Click on the contact to open the contact details page
    });

    test('Positive flow: Search for a contact on organization page', async ({ page }) => {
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
            
    test('Negative flow: Search with empty search query', async ({ page }) => {
        //Navigate to Contacts page
        // Perform a search with an empty query
        // Verify that the application handles the empty search gracefully (e.g., shows all contacts or prompts user to enter a search term)
    });

});
