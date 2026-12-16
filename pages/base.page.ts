import { expect, Location, test, TestStepInfo, type Locator, type Page } from '@playwright/test';
import * as allure from 'allure-js-commons';

export class BasePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async step(title: string, body: (step: TestStepInfo) => void | Promise<void>, options?: {
        box?: boolean;
        location?: Location;
        timeout?: number;
        params?: {
            [key: string]: any;
        };
        subtitle?: string;
    }) {
        await test.step(title, async (step) => {
            try {
                await body(step);
            }
            finally {
                await this.attachScreenshot();
            }
        }, options);
    }

    /** Attaches a screenshot to the Allure report only. Never fails the test. */
    async attachScreenshot() {
        try {
            await allure.attachment('Screenshot', await this.page.screenshot(), { contentType: 'image/png' });
        } catch (error) {
            console.warn(`Could not attach screenshot.`, error);
        }
    }

}
