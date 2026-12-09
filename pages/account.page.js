import accountPageLocators from '../pageobjects/accountPageLocators.js';
import CommonMethods from './commonmethods.js';

export default class AccountPageMethods extends CommonMethods
{  
    async navigateToAccountObject()
    {
        await this.navigateToObject('Account');
    }

    async createAccountForm(accountData) {
        const locators = accountPageLocators(this.page);
        await this.fillForm(locators,accountData);
    }
    
    async clickSaveButton()
    {        
        await this.clickStandardButton('Account', 'SaveEdit') ; //await this.waitAndClick(accountPageLocators.saveButton);
    }

    async createNewAccount(testData)
    {   const accountData = testData.account;
        if (!accountData) {
            throw new Error('Account test data is missing!');
        }
        console.log(`Creating Account: ${accountData.accountName}`);

        await this.launchApplication('Sales');
        await this.navigateToAccountObject();
        await this.clickNewButton();
        await this.createAccountForm(accountData);
        await this.clickSaveButton();
        await this.verifyToastMessage("Account", accountData.accountName);
        await this.closeToastMessage();
    }   

     async clickOppoPagenewAccount()
    {
        await this.waitAndClick(accountPageLocators.OppoPagenewAccount);
    }

    async enterOppoPageNewAccountInput(accountName)
    {
        await this.waitAndFill(accountPageLocators.OppoPageAccountNameInput,String(accountName));
    }

    async clickOppoPageNewAccountSaveButton()
    {        
        await this.clickStandardButton('Account','SaveEdit');        //await this.waitAndClick(accountPageLocators.OppoPageNewAccountSaveButton);
    }
    
    async createAccountViaOpportunityCreation(testData)
    {
        const opportunity = new OpportunityPageMethods(this.page);
        await this.launchApplication('Sales');
        await opportunity.navigateToOpportunityTab();
        await this.clickNewButton();
        await opportunity.enterOpportunityName(testData.opportunity.opportunityName);
        await this.waitAndClick(opportunityPageLocators.accountNameInput);
        await this.clickOppoPagenewAccount();
        await this.enterOppoPageNewAccountInput(testData.account.accountName);
        await this.clickOppoPageNewAccountSaveButton();
        await this.verifyToastMessage("Account", testData.account.accountName);
        await this.closeToastMessage();
        await opportunity.enterCloseDate(testData.opportunity.closeDate);
        await opportunity.selectStage(testData.opportunity.stage);
        await opportunity.clickSaveButton();
        await this.verifyToastMessage("Opportunity", testData.opportunity.opportunityName);
        await this.closeToastMessage();
    }
}