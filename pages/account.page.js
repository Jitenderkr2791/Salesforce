import CommonMethods from './commonmethods.js';
import accountPageLocators from '../pageobjects/accountPageLocators.js';
import { getTestData } from '../test-data/testDataGenerator.js';

export class AccountPageMethods extends CommonMethods
{
    constructor(page) {
        super(page);
        this.accountLocators = accountPageLocators(page);
    }

    get accountData() {
        return getTestData().account;
    }

     async navigateToAccountObject()
    {
        await this.selectNavigationItem('Accounts');
    }

    async enterAccountName() {
        await this.waitAndType(this.accountLocators.accountName, this.accountData.accountName);
    }

    async enterAccountNumber() {
        await this.waitAndType(this.accountLocators.accountNumber, this.accountData.accountNumber);
    }

    async enterAccountSite() {
        await this. waitAndType(this.accountLocators.accountSite, this.accountData.accountSite);
    }

    async selectAccountType() {
        await this.selectPicklist(this.accountLocators.type, this.accountData.type);
    }

    async selectIndustry() {
        await this.selectPicklist(this.accountLocators.industry, this.accountData.industry);
    }

    async enterAnnualRevenue() {
        await this.waitAndType(this.accountLocators.annualRevenue, this.accountData.annualRevenue);
    }

    async selectRating() {
        await this.selectPicklist(this.accountLocators.rating, this.accountData.rating);
    }

    async enterPhone() {
        await this. waitAndType(this.accountLocators.phone, this.accountData.phone);
    }

    async enterFax() {
        await this. waitAndType(this.accountLocators.fax, this.accountData.fax);
    }

    async enterWebsite() {
        await this. waitAndType(this.accountLocators.website, this.accountData.website);
    }

    async enterTickerSymbol() {
        await this. waitAndType(this.accountLocators.tickerSymbol, this.accountData.tickerSymbol);
    }

    async selectOwnership() {
        await this.selectPicklist(this.accountLocators.ownerShip, this.accountData.ownerShip);
    }

    async enterEmployees() {
        await this. waitAndType(this.accountLocators.employees, this.accountData.employees);
    }

    async enterSicCode() {
        await this. waitAndType(this.accountLocators.sicCode, this.accountData.sicCode);
    }

    async enterDescription() {
        await this. waitAndType(this.accountLocators.description, this.accountData.description);
    }

    async clickSaveButton() {
        await this.clickStandardButton('Account', 'SaveEdit');
    }

    async fillAccountDetails() {
        await this.launchApplication('Sales');
        await this.navigateToAccountObject();
        await this.clickNewButton();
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