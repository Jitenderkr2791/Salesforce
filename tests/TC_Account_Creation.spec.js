import { test, expect } from '@playwright/test';
import AccountPageMethods from '../pages/account.page.js';
import { generateAccountData, generateOpportunityData} from '../test-data/testDataGenerator.js';
import { loginToSalesforce } from '../utils/jwtAuth.js';
import {  } from '../utils/salesforceHelper.js';
import { fetchSalesforceData, createSalesforceRecord, updateSalesforceRecord, deleteSalesforceRecord } from '../utils/salesforceHelper.js';
import { faker } from '@faker-js/faker'; 
import OpportunityPageMethods from '../pages/opportunity.page.js';

test.describe.serial('Salesforce Account Tests', () => {
  let page; 
  let context;
  let token;
  let account, opportunity ;
  let createdAccountId;
 
   // Login before executing tests
    test.beforeAll(async ({ browser }) => 
      { 
        context = await browser.newContext();
        page = await context.newPage(); 
        token = await loginToSalesforce(page);
        account = new AccountPageMethods(page);
        opportunity = new OpportunityPageMethods(page);
      
      });

     // Close browser context after execution
    test.afterAll(async () => {     
        if (context) {
            await context.close();
                 }
          });
      
    test ('Step 1 - create new account', async () => 
        { 
            generateAccountData(); 
            await account.launchApplication('Sales');
            await account.navigateToAccountObject();
            await account.clickNewButton(); 
            await account.fillAccountDetails();          // Create Account via UI
            
            // Verify Account via Salesforce API
            const result = await fetchSalesforceData('Account', `SELECT Id, Name FROM Account WHERE Name = '${account.accountData.accountName}' `);

             // Assertions
            expect(result.retrievedRecords).toBeGreaterThan(0);
            expect(result.records[0].Name).toBe(account.accountData.accountName);
            expect(result.records[0].Id).toBeTruthy();
            expect(result.objectName).toBe('Account');
            createdAccountId = result.records[0].Id;
         });

    test ('Step 2 - Create Account', async () => {
      const accountData = {
        Name: `Account_${faker.company.name()}_${faker.number.int({ min: 1000, max: 999999 })}`,
        Phone: `4${faker.string.numeric(8)}`,
        Industry: faker.helpers.arrayElement(['Technology','Banking','Chemicals','Construction','Education','Electronics','Energy','Finance','Healthcare','Manufacturing','Retail','Telecommunications'])
      };
        const result = await createSalesforceRecord('Account', accountData)
        createdAccountId = result.id;
        const queryResult = await fetchSalesforceData('Account',`SELECT Id, Name, Phone, Industry FROM Account WHERE Id = '${createdAccountId}'`);
        expect(queryResult.retrievedRecords).toBe(1);
        const createdAccount = queryResult.records[0];
        expect(createdAccount.Id).toBe(createdAccountId);
        expect(createdAccount.Name).toBe(accountData.Name);
        expect(createdAccount.Phone).toBe(accountData.Phone);
        expect(createdAccount.Industry).toBe(accountData.Industry);
        console.log('Account creation and SOQL verification successful');
        console.log('Created Account ID:', createdAccount.Name + ' - ' + createdAccount.Id + ' - ' + createdAccount.Phone + ' - ' + createdAccount.Industry);
    });

    test ('Step 3 - Update Account', async () => {
      const updatedPhone = '9999999999';
        const result = await updateSalesforceRecord('Account',{ Id: createdAccountId, Phone: updatedPhone });
        expect(result.success).toBeTruthy();
        expect(result.id).toBe(createdAccountId);
        const queryResult = await fetchSalesforceData('Account',`SELECT Id, Name, Phone FROM Account WHERE Id = '${createdAccountId}' `);
        expect(queryResult.retrievedRecords).toBe(1);
        expect(queryResult.records[0].Phone).toBe(updatedPhone);
        console.log('Account update verified successfully');
        console.log('Updated Account ID:', queryResult.records[0].Name + ' - ' + queryResult.records[0].Id + ' - ' + queryResult.records[0].Phone);
    });

    test ('Step 4 - Delete Account', async () => {
        const result = await deleteSalesforceRecord('Account', createdAccountId);
        expect(result.id).toBe(createdAccountId);
        const queryResult = await fetchSalesforceData('Account',`SELECT Id, Name FROM Account WHERE Id = '${createdAccountId}' `);
        expect(queryResult.retrievedRecords).toBe(0);
        console.log('Account deletion verified successfully');
        console.log('Deleted Account ID:', createdAccountId);
    });


    test('Step 5 - create new account via Standard Process', async () => 
        { 
            generateAccountData();  
            await account.launchApplication('Sales');
            await account.navigateToAccountObject();
            await account.clickNewButton();
            await account.enterAccountName();
            await account.enterAccountNumber();
            await account.enterAccountSite();
            await account.selectAccountType();
            await account.selectIndustry();
            await account.enterAnnualRevenue();
            await account.selectRating();
            await account.enterPhone();
            await account.enterFax();
            await account.enterWebsite();
            await account.enterTickerSymbol();
            await account.selectOwnership();
            await account.enterEmployees();
            await account.enterSicCode();
            await account.enterDescription();         // Create Account via UI
            await account.clickSaveButton();
            await account.verifyToastMessage('Account', account.accountData.accountName);
            await account.closeToastMessage();

            // Verify Account via Salesforce API
            const result = await fetchSalesforceData('Account', `SELECT Id, Name FROM Account WHERE Name = '${account.accountData.accountName}' `);

             // Assertions
            expect(result.retrievedRecords).toBeGreaterThan(0);
            expect(result.records[0].Name).toBe(account.accountData.accountName);
            expect(result.records[0].Id).toBeTruthy();
            expect(result.objectName).toBe('Account');
         });
         
    test('Step 6 - create new account Via Opportunity', async () => 
        { 
            generateAccountData(); 
            generateOpportunityData(); 
            await account.launchApplication('Sales');
            await opportunity.navigateToOpportunityObject();
            await opportunity.clickNewButton();
            await opportunity.enterOpportunityName();
            await opportunity.oppoNewAcc();
            await account.switchForm('Opportunity', 'Account');
            await account.fillAccountDetails();
            await account.switchForm('Account','Opportunity' );
            await opportunity.enterCloseDate();
            await opportunity.selectStage();
            await opportunity.selectOpportunityType();
            await opportunity.selectLeadSource();
            await opportunity.enterAmount();
            await opportunity.selectPrivate();
            await opportunity.enterProbability();
            await opportunity.clickSaveButton();
            await opportunity.verifyToastMessage("Opportunity", opportunity.opportunityData.opportunityName);
            await opportunity.closeToastMessage();

            // Verify Account via Salesforce API
            const result = await fetchSalesforceData('Account', `SELECT Id, Name FROM Account WHERE Name = '${account.accountData.accountName}' `);

             // Assertions
            expect(result.retrievedRecords).toBeGreaterThan(0);
            expect(result.records[0].Name).toBe(account.accountData.accountName);
            expect(result.records[0].Id).toBeTruthy();
            expect(result.objectName).toBe('Account');
         });
});