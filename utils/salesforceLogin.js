import { getSalesforceAccessToken, getSalesforceBrowserLoginUrl} from './jwtAuth.js';
export async function loginToSalesforce(page) {
    try {
        console.log('Step 1: Generating Salesforce JWT token');      // Step 1: Generate Salesforce JWT Access Token
        const token = await getSalesforceAccessToken();
        console.log('JWT Access Token generated successfully');
        
        console.log('Step 2: Generating Salesforce Browser Login URL');     // Step 2: Generate Browser Login URL
        const browserLoginUrl = await getSalesforceBrowserLoginUrl(token);
        console.log('Browser Login URL generated successfully');
        
        console.log('Step 3: Navigating to Salesforce');    // Step 3: Navigate to Salesforce
        await page.goto(browserLoginUrl, {waitUntil: 'domcontentloaded', timeout: 120000});
        await page.waitForTimeout(15000); // Wait for 5 seconds to ensure the page is fully loaded
        console.log('Step 4: Salesforce login completed');
        
        console.log('SUCCESS: Salesforce login completed!');
        const waitSeconds = Number(process.env.POST_LOGIN_WAIT || 10);
        await page.waitForTimeout(waitSeconds * 1000);
        return token;

    } catch (error) {
        console.error('SALESFORCE JWT LOGIN FAILED');
        console.error(error);
        throw error;
    }
}