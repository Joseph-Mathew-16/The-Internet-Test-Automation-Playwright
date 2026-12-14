import { expect, type Locator } from '@playwright/test';
import { BasePage } from '../core/base.page';
import { Locators, Roles } from '../locators/form-authentication.locators';

export class FormAuthenticationPage extends BasePage {
    async enterUsername(username: string) {
        const role = Roles.usernameField;
        await this.page.getByRole(role.role, role.options).fill(username);
    }

    async enterPassword(password: string) {
        const role = Roles.passwordField;
        await this.page.getByRole(role.role, role.options).fill(password);
    }

    async clickLoginButton() {
        const role = Roles.loginButton;
        await this.page.getByRole(role.role, role.options).click();
    }

    async expectFlashMessageText(expected: string) {
        const locator = Locators.flashMessage;
        const element = this.page.locator(locator);
        await expect(element).toContainText(expected);
    }
}
