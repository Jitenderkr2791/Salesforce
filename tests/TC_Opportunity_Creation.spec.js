import { test, expect } from '@playwright/test';
import OpportunityPageMethods from '../pages/opportunity.page.js';
import { generateOpportunityData} from '../test-data/testDataGenerator.js';
import { loginToSalesforce } from '../utils/salesforceLogin.js';
import { fetchSalesforceData } from '../utils/salesforceHelper.js';
import CommonMethods from '../pages/commonmethods.js';

test.describe.serial('Salesforce Opportunity Tests', () => {
  let page; 
  let context;
  let token;
  let testData;
  let opportunity ;
  let commonMethods ;
   // Login before executing tests
    test.beforeAll(async ({ browser }) => 
      { 
        context = await browser.newContext();
        page = await context.newPage(); 
        token = await loginToSalesforce(page);
        opportunity = new OpportunityPageMethods(page);
        commonMethods = new CommonMethods(page);

      });

     // Close browser context after execution
    test.afterAll(async () => {     
        if (context) {
            await context.close();
                 }
          });

    test('Step 1 - create new opportunity via Standard Process', async () => 
        {
            testData = generateOpportunityData();   
            console.log('Generated Opportunity Test Data:', testData); 
            
            //create Opportunity
            await opportunity.createNewOpportunity(testData);
            const result = await fetchSalesforceData('Opportunity', `SELECT Id, Name, StageName, CloseDate FROM Opportunity WHERE Name = '${testData.opportunity.opportunityName}' `);
            expect(result.records[0].Name).toBe(testData.opportunity.opportunityName);
            expect(result.objectName).toBe('Opportunity');
            expect(result.records[0].StageName).toBe(testData.opportunity.stage);
            const actualCloseDate = await commonMethods.convertDateToDDMMYYYY(result.records[0].CloseDate);
            expect(actualCloseDate).toBe(testData.opportunity.closeDate);
       });
});