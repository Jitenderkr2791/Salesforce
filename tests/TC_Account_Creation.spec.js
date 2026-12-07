import { test, expect } from '@playwright/test';
import AccountPageMethods from '../pages/account.page.js';
import { generateAccountData, getTestData } from '../test-data/testDataGenerator.js';
import { loginToSalesforce } from '../utils/salesforceLogin.js';
import { fetchSalesforceData } from '../utils/salesforceHelper.js';

test.describe.serial('Salesforce Account Tests', () => {
  let page; 
  let context;
  let token;
  let testData;
  let account ;
 
   // Login before executing tests
    test.beforeAll(async ({ browser }) => 
      { 
        context = await browser.newContext();
        page = await context.newPage(); 
        token = await loginToSalesforce(page);
        account = new AccountPageMethods(page);
      });

     // Close browser context after execution
    test.afterAll(async () => {     
        if (context) {
            await context.close();
                 }
          });
      
    test('Step 1 - create new account via Standard Process', async () => 
        { 
            generateAccountData(); 
            testData = getTestData();
            
            console.log('Generated Account Test Data:', testData);
            
            // Create Account
            await account.createNewAccount(testData);
            const result = await fetchSalesforceData('Account', `SELECT Id, Name FROM Account WHERE Name = '${testData.account.accountName}' `);
            expect(result.retrievedRecords).toBeGreaterThan(0);
            expect(result.records[0].Name).toBe(testData.account.accountName);
            expect(result.records[0].Id).toBeTruthy();
            expect(result.objectName).toBe('Account');

         });
});