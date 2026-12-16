import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class LoginPage extends BasePage {
    readonly usernameField: Locator;
    readonly passwordField: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        super(page);
        this.usernameField = page.getByPlaceholder('Username');
        this.passwordField = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.errorMessage = page.locator('[data-test="error"]');
    }

    async goto(): Promise<void> {
        await this.step('Navigate to Login page', async () => {
            await this.page.goto('/');
        });
    }

    async enterUsername(username: string): Promise<void> {
        await this.step('Enter Username', async () => {
            await this.usernameField.fill(username);
        });
    }

    async enterPassword(password: string): Promise<void> {
        await this.step('Enter Password', async () => {
            await this.passwordField.fill(password);
        });
    }

    async clickLoginButton(): Promise<void> {
        await this.step('Click Login Button', async () => {
            await this.loginButton.click();
        });
    }

    async expectNoErrorMessage(): Promise<void> {
        await this.step('Verify No Error Message Is Displayed', async () => {
            await expect(this.errorMessage).toHaveCount(0);
        });
    }
}
