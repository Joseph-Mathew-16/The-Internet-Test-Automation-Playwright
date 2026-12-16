import { test } from '@playwright/test';
import { readCsv } from '../../utils/csv-reader';
import { readXlsx } from '../../utils/xlsx-reader';
import jsonData from '../../test-data/login.json';
import { LoginPage } from '../../pages/login.page';
import { InventoryPage } from '../../pages/inventory.page';
import * as allure from "allure-js-commons";

const csvData: any = readCsv('login.csv');
const xlsxData = readXlsx<{ username: string; password: string }>('login.xlsx');

for (const data of csvData) {
    test(`Log in with valid credentials from CSV. Username: ${data.username}, Password: ${data.password}`, async ({ page }) => {
        await allure.epic('SauceDemo Login');
        await allure.feature('Login Feature');
        await allure.story('Successful Login with CSV Test Data');

        // 1. Navigate to https://www.saucedemo.com/
        const loginPage = new LoginPage(page);
        await loginPage.goto();

        // 2. Fill username from CSV
        await loginPage.enterUsername(data.username);

        // 3. Fill password from CSV
        await loginPage.enterPassword(data.password);

        // 4. Click the 'Login' button
        await loginPage.clickLoginButton();

        // Expectations
        await loginPage.expectNoErrorMessage();

        const inventoryPage = new InventoryPage(page);
        await inventoryPage.expectInventoryPageUrl();
        await inventoryPage.expectTitleText('Products');
        await inventoryPage.expectInventoryItemCount(6);
    });
}

for (const data of jsonData) {
    test(`Log in with valid credentials from JSON. Username: ${data.username}, Password: ${data.password}`, async ({ page }) => {
        await allure.epic('SauceDemo Login');
        await allure.feature('Login Feature');
        await allure.story('Successful Login with JSON Test Data');

        // 1. Navigate to https://www.saucedemo.com/
        const loginPage = new LoginPage(page);
        await loginPage.goto();

        // 2. Fill username from JSON
        await loginPage.enterUsername(data.username);

        // 3. Fill password from JSON
        await loginPage.enterPassword(data.password);

        // 4. Click the 'Login' button
        await loginPage.clickLoginButton();

        // Expectations
        await loginPage.expectNoErrorMessage();

        const inventoryPage = new InventoryPage(page);
        await inventoryPage.expectInventoryPageUrl();
        await inventoryPage.expectTitleText('Products');
        await inventoryPage.expectInventoryItemCount(6);
    });
}

for (const data of xlsxData) {
    test(`Log in with valid credentials from XLSX. Username: ${data.username}, Password: ${data.password}`, async ({ page }) => {
        await allure.epic('SauceDemo Login');
        await allure.feature('Login Feature');
        await allure.story('Successful Login with XLSX Test Data');

        // 1. Navigate to https://www.saucedemo.com/
        const loginPage = new LoginPage(page);
        await loginPage.goto();

        // 2. Fill username from XLSX
        await loginPage.enterUsername(data.username);

        // 3. Fill password from XLSX
        await loginPage.enterPassword(data.password);

        // 4. Click the 'Login' button
        await loginPage.clickLoginButton();

        // Expectations
        await loginPage.expectNoErrorMessage();

        const inventoryPage = new InventoryPage(page);
        await inventoryPage.expectInventoryPageUrl();
        await inventoryPage.expectTitleText('Products');
        await inventoryPage.expectInventoryItemCount(6);
    });
}
