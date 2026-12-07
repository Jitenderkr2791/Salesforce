import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getSalesforceAccessToken } from './jwtAuth.js';

const API_VERSION = 'v66.0';

// File and directory configuration
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname,'../test-results/SOQL-Data');


// Identify Salesforce object from SOQL
function getObjectName(soql) {
    const match = soql.match(/\bFROM\s+([a-zA-Z][a-zA-Z0-9_]*)/i);
    if (!match) {
        throw new Error('Unable to identify Salesforce object from SOQL');
    }
    return match[1];
}


// Main reusable function
export async function fetchSalesforceData(objectName, soql) {
    console.log(`Fetching Salesforce ${objectName} data...`);

    // Validate SOQL object
    const queryObject = getObjectName(soql);
    if (queryObject.toLowerCase() !== objectName.toLowerCase()) {
        throw new Error(`Object mismatch: Expected ${objectName}, Got ${queryObject}`);
    }

    // Generate JWT access token
    const token = await getSalesforceAccessToken();
    const instanceUrl = token.instance_url;

    if (!instanceUrl || !token.access_token) {
        throw new Error('Invalid Salesforce access token');
    }

    // Execute SOQL query
    const queryUrl = `${instanceUrl}/services/data/${API_VERSION}/query/?q=` + encodeURIComponent(soql);

    let response = await fetch(queryUrl, {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${token.access_token}`,
            'Content-Type': 'application/json'
        }
    });

    let responseData = await response.json();

    if (!response.ok) {
        throw new Error(`Salesforce SOQL failed: ${JSON.stringify(responseData)}`);
    }

    // Collect first batch
    let records = [...responseData.records];

    let nextRecordsUrl = responseData.nextRecordsUrl;

    // Retrieve remaining batches
    while (nextRecordsUrl) {

        response = await fetch(
            `${instanceUrl}${nextRecordsUrl}`,
            {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${token.access_token}`
                }
            }
        );

        responseData = await response.json();

        if (!response.ok) {
            throw new Error(`Salesforce query-more failed: ${JSON.stringify(responseData)}`);
        }

        records = records.concat(responseData.records);
        nextRecordsUrl = responseData.nextRecordsUrl;
    }

    // Create output directory
    await fs.mkdir(OUTPUT_DIR, { recursive: true });

    // Generate object-specific JSON filename
    const filePath = path.join( OUTPUT_DIR, `${objectName}.json`);

    // Prepare JSON data
    const outputData = {objectName, query: soql.trim(), totalSize: records.length, retrievedRecords: records.length, records};

    // Save or overwrite JSON file
    await fs.writeFile(filePath,JSON.stringify(outputData, null, 4),'utf-8');

    // Execution summary
    console.log('-----------------------------------');
    console.log('Salesforce Data Export Successful');
    console.log('Object:', objectName);
    console.log('Total Records:', records.length);
    console.log('File:', filePath);
    console.log('-----------------------------------');

    return {...outputData, filePath};
}
