import jwt from 'jsonwebtoken';
import fs from 'node:fs';
import path from 'node:path';
import { salesforceConfig, validateSalesforceConfig } from '../config.js';


function getPrivateKey() {
    const value = salesforceConfig.privateKey || salesforceConfig.privateKeyPath;

    // Key text (GitHub Actions secret)
    if (value.includes('BEGIN')) {
        return value.replace(/\\n/g, '\n');
    }
    // File path (local .env)
    return fs.readFileSync(path.resolve(process.cwd(), value), 'utf8');
}

export async function getSalesforceAccessToken() {
    validateSalesforceConfig();

    const claims = {
        iss: salesforceConfig.clientId,
        sub: salesforceConfig.username,
        aud: salesforceConfig.loginUrl,
        exp: Math.floor(Date.now() / 1000) + 180
    };

    const assertion = jwt.sign(claims, getPrivateKey(), { algorithm: 'RS256' });

    const response = await fetch(`${salesforceConfig.loginUrl}/services/oauth2/token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
            grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
            assertion
        })
    });

    const result = await response.json();
    if (!response.ok) {
        throw new Error(`JWT authentication failed: ${JSON.stringify(result)}`);
    }

    console.log('JWT authentication successful!');
    return result;
}

export async function getSalesforceBrowserLoginUrl(accessToken) {
    const response = await fetch(`${accessToken.instance_url}/services/oauth2/singleaccess`, {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${accessToken.access_token}`,
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({ redirect_uri: salesforceConfig.redirectUri })
    });

    const result = await response.json();
    if (!response.ok) {
        throw new Error(`UI Bridge failed: ${JSON.stringify(result)}`);
    }
    if (!result.frontdoor_uri) {
        throw new Error('Salesforce frontdoor_uri was not returned.');
    }
    console.log('Browser login URL generated successfully.');
    return result.frontdoor_uri;
}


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
        await page.waitForTimeout(3000); // Wait for 3 seconds to ensure the page is fully loaded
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