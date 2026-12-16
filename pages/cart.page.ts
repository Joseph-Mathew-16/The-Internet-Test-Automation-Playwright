import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class CartPage extends BasePage {
    readonly title: Locator;
    readonly cartList: Locator;
    readonly cartItems: Locator;

    constructor(page: Page) {
        super(page);
        this.title = page.locator('[data-test="title"]');
        this.cartList = page.locator('[data-test="cart-list"]');
        this.cartItems = this.cartList.locator('[data-test="inventory-item"]');
    }

    private itemByName(itemName: string): Locator {
        return this.cartItems.filter({
            has: this.page.locator('[data-test="inventory-item-name"]', { hasText: itemName }),
        });
    }

    async expectCartPageUrl(): Promise<void> {
        await this.step('Verify Cart page URL', async () => {
            await expect(this.page).toHaveURL(/cart\.html/);
            await expect(this.title).toHaveText('Your Cart');
        });
    }

    async expectItemInCart(itemName: string): Promise<void> {
        await this.step(`Verify '${itemName}' Is In Cart`, async () => {
            await expect(this.itemByName(itemName)).toHaveCount(1);
        });
    }

    async expectItemName(itemName: string): Promise<void> {
        await this.step('Verify Item Name In Cart', async () => {
            await expect(this.itemByName(itemName).locator('[data-test="inventory-item-name"]')).toHaveText(itemName);
        });
    }

    async expectItemDescription(itemName: string, description: string): Promise<void> {
        await this.step('Verify Item Description In Cart', async () => {
            await expect(this.itemByName(itemName).locator('[data-test="inventory-item-desc"]')).toHaveText(description);
        });
    }
}
