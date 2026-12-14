import { expect, test, type Locator } from '@playwright/test';
import { BasePage } from '../core/base.page';
import { Locators, Roles } from '../locators/form-authentication.locators';

export class FormAuthenticationPage extends BasePage {
    async enterUsername(username: string) {
        await test.step(`Enter username "${username}"`, async () => {
            const role = Roles.usernameField;
            await this.page.getByRole(role.role, role.options).fill(username);
        });
    }

    async enterPassword(password: string) {
        await test.step(`Enter password "${password}"`, async () => {
            const role = Roles.passwordField;
            await this.page.getByRole(role.role, role.options).fill(password);
        });
    }

    async clickLoginButton() {
        await test.step('Click the Login button', async () => {
            const role = Roles.loginButton;
            await this.page.getByRole(role.role, role.options).click();
        });
    }

    async expectFlashMessageText(expected: string) {
        await test.step(`Verify the flash message contains "${expected}"`, async () => {
            const locator = Locators.flashMessage;
            const element = this.page.locator(locator);
            await expect(element).toContainText(expected);
        });
    }
}
