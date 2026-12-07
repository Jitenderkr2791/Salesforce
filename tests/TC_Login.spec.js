import { test, expect } from '@playwright/test';
import { loginToSalesforce } from '../utils/salesforceLogin.js';

test.describe('Salesforce JWT Authentication', () => {

    test('TC_LOGIN_001 - Login and open Space Station', async ({ page }) => {

        const token = await loginToSalesforce(page);
        console.log('Step 1: Verifying Space Station page');
        await expect(page).toHaveURL(/Space_Station__c/);
        console.log('SUCCESS: Salesforce login completed!');
        console.log('SUCCESS: Space Station object opened!');
        const waitSeconds = Number(process.env.POST_LOGIN_WAIT || 10);
        await page.waitForTimeout(waitSeconds * 1000);

    });
});