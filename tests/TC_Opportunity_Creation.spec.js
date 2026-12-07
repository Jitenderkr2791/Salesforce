import { test, expect } from '@playwright/test';
import OpportunityPageMethods from '../pages/opportunity.page.js';
import { generateOpportunityData, getTestData } from '../test-data/testDataGenerator.js';
import { loginToSalesforce } from '../utils/salesforceLogin.js';
import { fetchSalesforceData } from '../utils/salesforceHelper.js';

test.describe.serial('Salesforce Opportunity Tests', () => {
  let page; 
  let context;
  let token;
  let testData;
  let opportunity ;
 
   // Login before executing tests
    test.beforeAll(async ({ browser }) => 
      { 
        context = await browser.newContext();
        page = await context.newPage(); 
        token = await loginToSalesforce(page);
        opportunity = new OpportunityPageMethods(page);
      });

     // Close browser context after execution
    test.afterAll(async () => {     
        if (context) {
            await context.close();
                 }
          });

    test('Step 2 - create new opportunity via Standard Process', async () => 
        {
            generateOpportunityData(); 
            testData = getTestData();  
            console.log('Generated Opportunity Test Data:', testData); 
            
            //create Opportunity
            await opportunity.createNewOpportunity(testData);
            const result = await fetchSalesforceData('Opportunity', `SELECT Id, Name, StageName, CloseDate FROM Opportunity WHERE Name = '${testData.opportunity.opportunityName}' `);
            expect(result.records[0].Name).toBe(testData.opportunity.opportunityName);
            expect(result.objectName).toBe('Opportunity');
            expect(result.records[0].StageName).toBe(testData.opportunity.stageName);
            expect(result.records[0].CloseDate).toBe(testData.opportunity.closeDate);
            
       });

});