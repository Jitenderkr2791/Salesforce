
import jwt from 'jsonwebtoken';
import fs from 'node:fs';
import path from 'node:path';
import { salesforceConfig, validateSalesforceConfig} from '../config.js';

export async function getSalesforceAccessToken() {

    validateSalesforceConfig();

    const privateKeyPath = path.resolve(process.cwd(),salesforceConfig.privateKeyPath);
    const privateKey = fs.readFileSync(privateKeyPath, 'utf8');
    const claims = {
        iss: salesforceConfig.clientId,
        sub: salesforceConfig.username,
        aud: salesforceConfig.loginUrl,
        exp: Math.floor(Date.now() / 1000) + 180
    };

    const assertion = jwt.sign(claims, privateKey, {algorithm: 'RS256'});
    const tokenUrl =`${salesforceConfig.loginUrl}/services/oauth2/token`;
    const response = await fetch(tokenUrl, {
        method: 'POST',
        headers: {'Content-Type': 'application/x-www-form-urlencoded'},
        body: new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion})
    });
    const result = await response.json();
    if (!response.ok) {
        throw new Error(`JWT authentication failed: ${JSON.stringify(result)}`);
    }
    console.log('JWT authentication successful!');
    console.log('Instance URL:', result.instance_url);
    return result;
}

export async function getSalesforceBrowserLoginUrl(accessToken) {
    const bridgeUrl = `${accessToken.instance_url}/services/oauth2/singleaccess`;
    const response = await fetch(bridgeUrl, {
        method: 'POST',
        headers: { Authorization: `Bearer ${accessToken.access_token}`,
                  'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({redirect_uri: salesforceConfig.redirectUri})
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
