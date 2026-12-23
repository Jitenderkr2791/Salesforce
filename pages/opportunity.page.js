import opportunityPageLocators from '../pageobjects/opportunityPageLocators.js';
import CommonMethods from './commonmethods.js';

export class OpportunityPageMethods extends CommonMethods
{
    constructor(page) {
        super(page);
        this.opportunityLocators = opportunityPageLocators(page);
    }
    
    async navigateToOpportunityObject()
    {
       await this.navigateToObject('Opportunity');
    }

    /** ---------- Opportunity Field Methods ---------- **/

    async enterOpportunityName()
    {
        await this.waitAndType(this.opportunityLocators.opportunityName, this.opportunityData.opportunityName);
    }

    async enterCloseDate()
    {
        await this.waitAndType(this.opportunityLocators.closeDate, this.opportunityData.closeDate);
    }

    async selectStage()
    {
        await this.selectPicklist(this.opportunityLocators.stage, this.opportunityData.stage);
    }

    async selectOpportunityType()
    {
        await this.selectPicklist(this.opportunityLocators.type, this.opportunityData.type);
    }

    async selectLeadSource()
    {
        await this.selectPicklist(this.opportunityLocators.leadSource, this.opportunityData.leadSource);
    }

    async enterAmount()
    {
        await this.waitAndType(this.opportunityLocators.amount,this.opportunityData.amount);
    }

    async selectPrivate()
    {
        await this.opportunityLocators.private.setChecked(this.opportunityData.private);
    }

    async enterProbability()
    {
        await this.waitAndType(this.opportunityLocators.probability, this.opportunityData.probability);
    }

    async addAccount()
    {
      await this.picklist(this.opportunityLocators.accountName, this.accountData.accountName)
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