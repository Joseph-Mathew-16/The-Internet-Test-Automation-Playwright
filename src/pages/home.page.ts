import { test } from '@playwright/test';
import { BasePage } from '../core/base.page';
import { Locators, Roles } from '../locators/home.locators';

export class HomePage extends BasePage {
    async goto(): Promise<void> {
        await this.page.goto('/');
    }

    async clickFormAuthenticationLink() {
        await test.step('Click the Form Authentication link', async () => {
            const role = Roles.formAuthenticationLink;
            await this.page.getByRole(role.role, role.options).click();
        });
    }
}
