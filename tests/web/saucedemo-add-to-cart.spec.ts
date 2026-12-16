import { test } from '@playwright/test';
import { readCsv } from '../../utils/csv-reader';
import { LoginPage } from '../../pages/login.page';
import { InventoryPage } from '../../pages/inventory.page';
import { CartPage } from '../../pages/cart.page';
import * as allure from 'allure-js-commons';

type AddToCartRecord = {
    username: string;
    password: string;
    itemName: string;
    itemDescription: string;
};

const records = readCsv<AddToCartRecord>('add-to-cart.csv');

for (const record of records) {
    test(`Add '${record.itemName}' to cart and verify details. Username: ${record.username}`, async ({ page }) => {
        await allure.epic('SauceDemo Cart');
        await allure.feature('Cart Feature');
        await allure.story('Add Item To Cart');

        // 1. Log in with credentials from test data
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.enterUsername(record.username);
        await loginPage.enterPassword(record.password);
        await loginPage.clickLoginButton();
        await loginPage.expectNoErrorMessage();

        const inventoryPage = new InventoryPage(page);
        await inventoryPage.expectInventoryPageUrl();

        // 2. Add the item (name from test data) to the cart
        await inventoryPage.addItemToCart(record.itemName);

        // 3. Open the cart
        await inventoryPage.clickCartButton();

        // 4. Verify item is in the cart
        const cartPage = new CartPage(page);
        await cartPage.expectCartPageUrl();
        await cartPage.expectItemInCart(record.itemName);

        // 5. Verify name and description match test data
        await cartPage.expectItemName(record.itemName);
        await cartPage.expectItemDescription(record.itemName, record.itemDescription);
    });
}
