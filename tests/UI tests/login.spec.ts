import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { LoginPage } from '../../pages/LoginPage'
import { CrmPage } from '../../pages/CrmPage'
const BASE_URL_UI = process.env.BASE_URL_UI as string;
dotenv.config()


test.describe('Create Contact UI tests', () => {
    let loginPage: LoginPage;
    let crmPage: CrmPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        crmPage = new CrmPage(page);
    });

    test('Login with valid credentials', async ({ page }) => {

        await loginPage.openHomePage();
        await loginPage.login(process.env.username as string, process.env.password as string);
        await expect(page).toHaveURL(BASE_URL_UI);
        await expect(crmPage.isHeaderVisible()).toBeTruthy();
        await expect(crmPage.welcomeMessage).toBeVisible();
    });

    test('Login with invalid credentials', async ({ page }) => {

        await loginPage.openHomePage();
        await loginPage.login('invalid@example.com', 'wrongpass');
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toHaveText('These credentials do not match our records.');
    });

});
