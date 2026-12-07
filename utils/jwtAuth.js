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