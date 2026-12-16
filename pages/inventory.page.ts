import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class InventoryPage extends BasePage {
    readonly title: Locator;
    readonly inventoryList: Locator;
    readonly inventoryItems: Locator;
    readonly cartLink: Locator;

    constructor(page: Page) {
        super(page);
        this.title = page.locator('[data-test="title"]');
        this.inventoryList = page.locator('[data-test="inventory-list"]');
        this.inventoryItems = page.locator('[data-test="inventory-item"]');
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    }

    async expectInventoryPageUrl(): Promise<void> {
        await this.step('Verify Inventory page URL', async () => {
            await expect(this.page).toHaveURL(/inventory\.html/);
        });
    }

    async expectTitleText(expected: string): Promise<void> {
        await this.step('Verify Page Title Text', async () => {
            await expect(this.title).toHaveText(expected);
        });
    }

    async expectInventoryItemCount(expected: number): Promise<void> {
        await this.step('Verify Inventory Item Count', async () => {
            await expect(this.inventoryList).toBeVisible();
            await expect(this.inventoryItems).toHaveCount(expected);
        });
    }

    async addItemToCart(itemName: string): Promise<void> {
        await this.step(`Add '${itemName}' To Cart`, async () => {
            const item = this.inventoryItems.filter({
                has: this.page.locator('[data-test="inventory-item-name"]', { hasText: itemName }),
            });
            await item.getByRole('button', { name: 'Add to cart' }).click();
            await expect(item.getByRole('button', { name: 'Remove' })).toBeVisible();
        });
    }

    async clickCartButton(): Promise<void> {
        await this.step('Click Cart Button', async () => {
            await this.cartLink.click();
        });
    }
}
