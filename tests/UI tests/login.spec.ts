import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';
const BASE_URL_UI = process.env.BASE_URL_UI as string;
dotenv.config()


test.describe('Create Contact UI tests', () => {
    let loginPage: LoginPage;
    let dashboardPage: DashboardPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        dashboardPage = new DashboardPage(page);
    });

    test('Login with valid credentials', async ({ page }) => {

        await loginPage.openHomePage();
        await loginPage.login(process.env.username as string, process.env.password as string);
        await expect(page).toHaveURL(BASE_URL_UI);
        await expect(dashboardPage.isHeaderVisible()).toBeTruthy();
        await expect(dashboardPage.welcomeMessage).toBeVisible();
    });

    test('Login with invalid credentials', async ({ page }) => {

        await loginPage.openHomePage();
        await loginPage.login('invalid@example.com', 'wrongpass');
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toHaveText('These credentials do not match our records.');
    });

});
