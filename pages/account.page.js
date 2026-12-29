import CommonMethods from './commonmethods.js';
import accountPageLocators from '../pageobjects/accountPageLocators.js';
import { getTestData } from '../test-data/testDataGenerator.js';

export class AccountPageMethods extends CommonMethods
{
    constructor(page) {
        super(page);
        this.initializeLocators(accountPageLocators);
    }

     async navigateToAccountObject()
    {
        await this.selectNavigationItem('Accounts');
    }

    async enterAccountName() {
        await this.waitAndType(this.locators.accountName, this.accountData.accountName);
    }

    async enterAccountNumber() {
        await this.waitAndType(this.locators.accountNumber, this.accountData.accountNumber);
    }

    async enterAccountSite() {
        await this. waitAndType(this.locators.accountSite, this.accountData.accountSite);
    }

    async selectAccountType() {
        await this.selectPicklist(this.locators.type, this.accountData.type);
    }

    async selectIndustry() {
        await this.selectPicklist(this.locators.industry, this.accountData.industry);
    }

    async enterAnnualRevenue() {
        await this.waitAndType(this.locators.annualRevenue, this.accountData.annualRevenue);
    }

    async selectRating() {
        await this.selectPicklist(this.locators.rating, this.accountData.rating);
    }

    async enterPhone() {
        await this. waitAndType(this.locators.phone, this.accountData.phone);
    }

    async enterFax() {
        await this. waitAndType(this.locators.fax, this.accountData.fax);
    }

    async enterWebsite() {
        await this. waitAndType(this.locators.website, this.accountData.website);
    }

    async enterTickerSymbol() {
        await this. waitAndType(this.locators.tickerSymbol, this.accountData.tickerSymbol);
    }

    async selectOwnership() {
        await this.selectPicklist(this.locators.ownerShip, this.accountData.ownerShip);
    }

    async enterEmployees() {
        await this. waitAndType(this.locators.employees, this.accountData.employees);
    }

    async enterSicCode() {
        await this. waitAndType(this.locators.sicCode, this.accountData.sicCode);
    }

    async enterDescription() {
        await this. waitAndType(this.locators.description, this.accountData.description);
    }

    async clickSaveButton() {
        await this.clickStandardButton('Account', 'SaveEdit');
    }

    async fillAccountDetails() {
        await this.enterAccountName();
        await this.enterAccountNumber();
        await this.enterAccountSite();
        await this.selectAccountType();
        await this.selectIndustry();
        await this.enterAnnualRevenue();
        await this.selectRating();
        await this.enterPhone();
        await this.enterFax();
        await this.enterWebsite();
        await this.enterTickerSymbol();
        await this.selectOwnership();
        await this.enterEmployees();
        await this.enterSicCode();
        await this.enterDescription();
        await this.clickSaveButton();
        await this.verifyToastMessage('Account', this.accountData.accountName);
        await this.closeToastMessage();
        
    }
}
export default AccountPageMethods;