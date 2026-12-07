import {test, expect } from '@playwright/test';
import { getSalesforceAccessToken, getSalesforceBrowserLoginUrl} from './jwtAuth.js';

export async function loginToSalesforce(page) {

    try {

        // Step 1: Generate Salesforce JWT Access Token
        console.log('Step 1: Generating Salesforce JWT token');
        const token = await getSalesforceAccessToken();
        expect(token.access_token).toBeTruthy();
        console.log('JWT Access Token generated successfully');

        // Step 2: Generate Browser Login URL
        console.log('Step 2: Generating Salesforce Browser Login URL');
        const browserLoginUrl = await getSalesforceBrowserLoginUrl(token);
        expect(browserLoginUrl).toBeTruthy();
        console.log('Browser Login URL generated successfully');

        // Step 3: Navigate to Salesforce
        console.log('Step 3: Navigating to Salesforce');
        await page.goto(browserLoginUrl, {waitUntil: 'domcontentloaded', timeout: 120000});

        // Step 4: Verify Salesforce Lightning
        console.log('Step 4: Waiting for Salesforce Lightning');
        await page.locator('one-appnav').waitFor({state: 'visible',timeout: 120000});

        // Step 5: Verify successful login
        expect(page.url()).toContain('lightning.force.com');
        return token;

    } catch (error) {
        console.error('SALESFORCE JWT LOGIN FAILED');
        console.error(error);
        throw error;
    }
}