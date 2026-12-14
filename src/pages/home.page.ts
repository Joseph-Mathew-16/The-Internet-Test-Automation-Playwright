import { BasePage } from '../core/base.page';
import { Locators, Roles } from '../locators/home.locators';

export class HomePage extends BasePage {
    async goto(): Promise<void> {
        await this.page.goto('/');
    }

    async clickFormAuthenticationLink(): Promise<void> {
        await this.page.getByRole(Roles.formAuthenticationLink.role, Roles.formAuthenticationLink.options).click({ "scroll": 'auto' });
    }
}
