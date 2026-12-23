import { test, expect } from '@playwright/test';
import OpportunityPageMethods from '../pages/opportunity.page.js';
import { generateOpportunityData} from '../test-data/testDataGenerator.js';
import { loginToSalesforce } from '../utils/jwtAuth.js';
import { fetchSalesforceData, createSalesforceRecord, deleteSalesforceRecord,updateSalesforceRecord } from '../utils/salesforceHelper.js';
import CommonMethods from '../pages/commonmethods.js';
import { faker } from '@faker-js/faker';

test.describe.serial('Salesforce Opportunity Tests', () => {
  let page; 
  let context;
  let token;
  let opportunity ;
  let opportunityId;
  let commonMethods;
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
            generateOpportunityData();    
            await opportunity.fillOpportunityDetails();
            const result = await fetchSalesforceData('Opportunity', `SELECT Id, Name, StageName, CloseDate FROM Opportunity WHERE Name = '${commonMethods.opportunityData.opportunityName}' `);
            expect(result.records[0].Name).toBe(commonMethods.opportunityData.opportunityName);
            expect(result.objectName).toBe('Opportunity');
            expect(result.records[0].StageName).toBe(commonMethods.opportunityData.stage);
            const actualCloseDate = await commonMethods.convertDateToDDMMYYYY(result.records[0].CloseDate);
            expect(actualCloseDate).toBe(commonMethods.opportunityData.closeDate);
       });

    test('Step 2 - Create Opportunity', async () => {
        const OpportunityData = {
        Name: `Opportunity_${faker.company.name()}_${faker.number.int({ min: 1000, max: 999999 })}`,
        CloseDate: commonMethods.convertDateToSalesforceFormat(faker.date.future().toLocaleDateString('en-GB')),
        StageName: faker.helpers.arrayElement(['Prospecting','Qualification','Needs Analysis']),
      };
        const result = await createSalesforceRecord('Opportunity', OpportunityData)
        opportunityId = result.id;
        const queryResult = await fetchSalesforceData('Opportunity',`SELECT Id, Name, CloseDate, StageName FROM Opportunity WHERE Id = '${opportunityId}'`);
        expect(queryResult.retrievedRecords).toBe(1);
        const queryOpportunity = queryResult.records[0];
        expect(queryOpportunity.Id).toBe(opportunityId);
        expect(queryOpportunity.Name).toBe(OpportunityData.Name);
        const queryCloseDate = await commonMethods.convertDateToSalesforceFormat(queryOpportunity.CloseDate);
        expect(queryCloseDate).toBe(OpportunityData.CloseDate);
        expect(queryOpportunity.StageName).toBe(OpportunityData.StageName);
        console.log('Opportunity creation and SOQL verification successful');
        console.log('Created Opportunity:', queryOpportunity.Name + ' - ' + queryOpportunity.Id + ' - ' + queryCloseDate, + ' - ' + queryOpportunity.StageName);
    });

    test('Step 3 - Update Opportunity', async () => {
       const updatedAmount = 888888;
        const result = await updateSalesforceRecord('Opportunity',{ Id: opportunityId, Amount: updatedAmount });
        expect(result.id).toBe(opportunityId);
        const queryResult = await fetchSalesforceData('Opportunity',`SELECT Id, Name, Amount FROM Opportunity WHERE Id = '${opportunityId}'`);
        expect(queryResult.retrievedRecords).toBe(1);
        expect(queryResult.records[0].Amount).toBe(updatedAmount);
        console.log('Opportunity update verified successfully');
        console.log('Updated Opportunity:', queryResult.records[0].Name + ' - ' + queryResult.records[0].Id + ' - ' + queryResult.records[0].Amount);
    });

    test('Step 4 - Delete Opportunity', async () => {
        const result = await deleteSalesforceRecord('Opportunity', opportunityId);
        expect(result.id).toBe(opportunityId);
        const queryResult = await fetchSalesforceData('Opportunity',`SELECT Id, Name FROM Opportunity WHERE Id = '${opportunityId}'`);
        expect(queryResult.retrievedRecords).toBe(0);
        console.log('Opportunity deletion verified successfully');
        console.log('Deleted Opportunity ID:', opportunityId);
    });

    test('Step 5 - create new Opportunity via Standard Process', async () => 
          { 
            generateOpportunityData();
            await opportunity.launchApplication('Sales');
            await opportunity.navigateToOpportunityObject();
            await opportunity.HeaderActions('New');
            await opportunity.enterOpportunityName();
            await opportunity.enterCloseDate();
            await opportunity.selectStage();
            await opportunity.selectOpportunityType();
            await opportunity.selectLeadSource();
            await opportunity.enterAmount();
            await opportunity.selectPrivate();
            await opportunity.enterProbability();
            await opportunity.addAccount();
            await opportunity.clickSaveButton();
            await opportunity.verifyToastMessage("Opportunity", opportunity.opportunityData.opportunityName);
            await opportunity.closeToastMessage();

            // Verify Opportunity via Salesforce API
            const result = await fetchSalesforceData('Opportunity', `SELECT Id, Name, StageName, CloseDate FROM Opportunity WHERE Name = '${commonMethods.opportunityData.opportunityName}' `);
            
            // Assertions
            expect(result.records[0].Name).toBe(commonMethods.opportunityData.opportunityName);
            expect(result.objectName).toBe('Opportunity');
            expect(result.records[0].StageName).toBe(commonMethods.opportunityData.stage);
            const actualCloseDate = await commonMethods.convertDateToDDMMYYYY(result.records[0].CloseDate);
            expect(actualCloseDate).toBe(commonMethods.opportunityData.closeDate);         
          });

});