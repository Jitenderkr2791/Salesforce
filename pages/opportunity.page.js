import opportunityPageLocators from '../pageobjects/opportunityPageLocators.js';
import CommonMethods from './commonmethods.js';

export class OpportunityPageMethods extends CommonMethods
{
    constructor(page) {
        super(page);
        this.initializeLocators(opportunityPageLocators);
    }
    
    async navigateToOpportunityObject()
    {
       await this.navigateToObject('Opportunity');
    }

    /** ---------- Opportunity Field Methods ---------- **/

    async enterOpportunityName()
    {
        await this.waitAndType(this.locators.opportunityName, this.opportunityData.opportunityName);
    }

    async enterCloseDate()
    {
        await this.waitAndType(this.locators.closeDate, this.opportunityData.closeDate);
    }

    async selectStage()
    {
        await this.selectPicklist(this.locators.stage, this.opportunityData.stage);
    }

    async selectOpportunityType()
    {
        await this.selectPicklist(this.locators.type, this.opportunityData.type);
    }

    async selectLeadSource()
    {
        await this.selectPicklist(this.locators.leadSource, this.opportunityData.leadSource);
    }

    async enterAmount()
    {
        await this.waitAndType(this.locators.amount,this.opportunityData.amount);
    }

    async selectPrivate()
    {
        await this.locators.private.setChecked(this.opportunityData.private);
    }

    async enterProbability()
    {
        await this.waitAndType(this.locators.probability, this.opportunityData.probability);
    }

    async addAccount()
    {
      await this.picklist(this.locators.accountName, this.accountData.accountName);
    }

    async oppoNewAcc()
    {   await this.waitAndClick(this.locators.accountName);
        await this.waitAndClick(this.locators.OppAddNewAccount);
    }
   
    async clickSaveButton()
      {
        await this.clickStandardButton('Opportunity', 'SaveEdit');
      }

    async fillOpportunityDetails()
    { 

      await this.launchApplication('Sales');
      await this.navigateToOpportunityObject();
      await this.HeaderActions('New');
      await this.enterOpportunityName();
      await this.addAccount();
      await this.enterCloseDate();
      await this.selectStage();
      await this.selectOpportunityType();
      await this.selectLeadSource();
      await this.enterAmount();
      await this.selectPrivate();
      await this.enterProbability();
      await this.clickSaveButton();
      await this.verifyToastMessage("Opportunity", this.opportunityData.opportunityName);
      await this.closeToastMessage();
    }
}
export default OpportunityPageMethods;