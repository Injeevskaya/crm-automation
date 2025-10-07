import { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator

    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.getByLabel('Email:');
        this.passwordInput = page.getByLabel('Password:');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.errorMessage = page.locator('.form-error')
    }
    async openHomePage(): Promise<void> {
        await this.page.goto('/', { waitUntil: 'networkidle' });
    }
    async login(email: string, password: string): Promise<void> {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

}