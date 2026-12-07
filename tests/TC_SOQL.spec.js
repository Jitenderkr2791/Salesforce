
import { test, expect } from '@playwright/test';

import { fetchSalesforceData } from '../utils/salesforceHelper.js';

test.describe('Salesforce SOQL Data Extraction', () => {

    test('TC_OPPORTUNITY_SOQL_001 - Retrieve Opportunity', async () => {

        const result = await fetchSalesforceData('Opportunity', `SELECT Id, Name, StageName, CloseDate, Amount FROM Opportunity`);

        expect(result.objectName).toBe('Opportunity');

        expect(result.retrievedRecords).toBeGreaterThan(0);

    });

});
