import accountPageLocators from '../pageobjects/accountPageLocators.js';
import CommonMethods from './commonmethods.js';

export default class AccountPageMethods extends CommonMethods
{  
    async navigateToAccountObject()
    {
        await this.selectNavigationItem('Accounts');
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
}