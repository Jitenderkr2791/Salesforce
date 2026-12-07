import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getSalesforceAccessToken } from './jwtAuth.js';
import { getSalesforceConnection } from './jsforceConnection.js';

const API_VERSION = 'v66.0';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname,'../test-results/SOQL-Data');

// ======================================================
// 1. VALIDATE SALESFORCE OBJECT NAME
// ======================================================
function validateObjectName(objectName) {
    if (
        typeof objectName !== 'string' ||!/^[a-zA-Z][a-zA-Z0-9_]*$/.test(objectName)
    ) {
        throw new Error('Invalid Salesforce object API name');
    }
}

// ======================================================
// 2. NORMALIZE RECORD DATA
// ======================================================
function normalizeRecords(recordData) {
    const records = Array.isArray(recordData)? recordData: [recordData];
    if (records.length === 0 ||records.some(record =>!record ||typeof record !== 'object' ||Array.isArray(record))
    ) {
        throw new Error('Provide valid Salesforce record data');
    }
    return records;
}

// ======================================================
// 3. IDENTIFY OBJECT FROM SOQL
// ======================================================
function getObjectName(soql) {
    if (typeof soql !== 'string' || !soql.trim()) {
        throw new Error('Provide a valid SOQL query');
    }
    const match = soql.match(/\bFROM\s+([a-zA-Z][a-zA-Z0-9_]*)/i);
    if (!match) {
        throw new Error('Unable to identify Salesforce object from SOQL');
    }
    return match[1];
}

// ======================================================
// 4. HANDLE SALESFORCE API ERRORS
// ======================================================
function validateResults(result, operation) {
    const results = Array.isArray(result)? result: [result];
    const failedRecords = results.filter(item => !item.success);

    if (failedRecords.length > 0) {
        throw new Error(`Salesforce ${operation} failed: ${JSON.stringify(failedRecords)}`
        );
    }
    return results;
}


// ======================================================
// 5. FETCH SALESFORCE DATA USING SOQL
// ======================================================
export async function fetchSalesforceData(objectName, soql) {
    try {
        validateObjectName(objectName);
        const queryObject = getObjectName(soql);
        if (
            queryObject.toLowerCase() !== objectName.toLowerCase()
        ) {
            throw new Error(
                `Object mismatch: Expected ${objectName}, Got ${queryObject}`
            );
        }

        console.log(`Fetching Salesforce ${objectName} data...`);
        const token = await getSalesforceAccessToken();
        if (!token?.access_token || !token?.instance_url) {
            throw new Error('Invalid Salesforce access token');
        }

        const instanceUrl = token.instance_url;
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
            throw new Error(`SOQL failed: ${JSON.stringify(responseData)}`
            );
        }

        // First batch
        let records = [...responseData.records];
        const totalSize = responseData.totalSize;
        let nextRecordsUrl = responseData.nextRecordsUrl;
        // Retrieve remaining batches
        while (nextRecordsUrl) { response = await fetch( `${instanceUrl}${nextRecordsUrl}`,
                {
                    method: 'GET',
                    headers: {
                        Authorization: `Bearer ${token.access_token}`
                    }
                }
            );

            responseData = await response.json();
            if (!response.ok) {
                throw new Error(`Query-more failed: ${JSON.stringify(responseData)}`
                );
            }

            records = records.concat(responseData.records);
            nextRecordsUrl = responseData.nextRecordsUrl;
        }
        // Create output folder
        await fs.mkdir(OUTPUT_DIR, {recursive: true});

        // Object-specific JSON file
        const filePath = path.join(OUTPUT_DIR,`${objectName}.json`);
        const outputData = {objectName,query: soql.trim(),totalSize,retrievedRecords: records.length,records};

        // Overwrite previous file
        await fs.writeFile(filePath,JSON.stringify(outputData, null, 4),'utf-8');

        console.log('-----------------------------------');
        console.log('Salesforce Data Export Successful');
        console.log('Object:', objectName);
        console.log('Total Records:', totalSize);
        console.log('Retrieved Records:', records.length);
        console.log('File:', filePath);
        console.log('-----------------------------------');
        return {...outputData, filePath
        };

    } 
    catch (error) {
        console.error('Fetch Error:', error.message);
        throw error;
    }
}

export async function normalizeResult(results, isBulk) {
    if (!Array.isArray(results)) {
        results = [results];
    }

    if (!results.length) {
        throw new Error('Salesforce returned an empty CRUD response.');
    }

    // Validate every Salesforce CRUD response
    results.forEach((item) => {
        if (!item?.success) {
            throw new Error(`Salesforce operation failed: ${JSON.stringify(item?.errors || item)}`);
        }
    });

    // Return object for single record, array for bulk records
    return isBulk ? results : results[0];
}

// ======================================================
// 6. CREATE SALESFORCE RECORD - ANY OBJECT
// ======================================================

export async function createSalesforceRecord(objectName, recordData) {
    try {
        validateObjectName(objectName);
        const isBulk = Array.isArray(recordData);
        const records = normalizeRecords(recordData);
        console.log(`Creating ${objectName} record(s)...`);
        const conn = await getSalesforceConnection();
        const result = await conn.sobject(objectName).create(records);
        const results = validateResults(result, 'creation');
        console.log(`${results.length} ${objectName} record(s) created`);
        results.forEach((item, index) => 
            {
            console.log(`Created Record ${index + 1}: ${item.id}`);
        });
        return normalizeResult(results, isBulk);
    } catch (error) 
    {
        console.error('Create Error:', error.message);
        throw error;
    }
}


// ======================================================
// 7. UPDATE SALESFORCE RECORD - ANY OBJECT
// ======================================================

export async function updateSalesforceRecord(objectName, recordData) {
    try {
        validateObjectName(objectName);
        const isBulk = Array.isArray(recordData);
        const records = normalizeRecords(recordData);
        // Every record must contain Salesforce Id
        const invalidRecords = records.filter(record => !record.Id);

        if (invalidRecords.length > 0) {
            throw new Error('Every record must contain an Id for update');
        }
        console.log(`Updating ${objectName} record(s)...`);
        const conn = await getSalesforceConnection();
        const result = await conn.sobject(objectName).update(records);
        const results = validateResults(result, 'update');
        console.log(`${results.length} ${objectName} record(s) updated`);
        results.forEach((item, index) => {
            console.log(`Updated Record ${index + 1}: ${item.id}`);
        });
        return normalizeResult(results, isBulk);
    } 
    catch (error) {
        console.error('Update Error:', error.message);
        throw error;
    }
}


// ======================================================
// 8. DELETE SALESFORCE RECORD - ANY OBJECT
// ======================================================
export async function deleteSalesforceRecord(objectName, recordIds) {
    try {
        validateObjectName(objectName);
        const isBulk = Array.isArray(recordIds);
        const ids = isBulk ? recordIds : [recordIds];
        if (ids.length === 0 || ids.some(id => typeof id !== 'string' || !id.trim())) {
            throw new Error('Provide valid Salesforce record IDs');
        }

        console.log(`Deleting ${objectName} record(s)...`);
        const conn = await getSalesforceConnection();
        const result = await conn.sobject(objectName).destroy(ids);
        const results = validateResults(result, 'deletion');
        console.log(`${results.length} ${objectName} record(s) deleted`);
        results.forEach((item, index) => {
            console.log(`Deleted Record ${index + 1}: ${item.id}`);
        });
        return normalizeResult(results, isBulk);
    } 
    catch (error) {
        console.error('Delete Error:', error.message);
        throw error;
    }
}