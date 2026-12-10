// pages/opportunity.page.js
import BasePage from './base.page.js';
import opportunityPageLocators from '../pageobjects/opportunityPageLocators.js';
import accountPageLocators from '../pageobjects/accountPageLocators.js';
import commonLocators from '../pageobjects/commonLocators.js';
import CommonMethods from './commonmethods.js';

export default class OpportunityPageMethods extends CommonMethods
{
    async navigateToOpportunityObject()
    {
       await this.navigateToObject('Opportunity');
    }

    async createOpportunity(opportunityData)
    {
      const locators = opportunityPageLocators(this.page);
        await this.fillForm(locators,opportunityData);
    } 

    async enterCloseDate(closeDate)
    {
      await this.waitAndType(opportunityPageLocators.closeDateInput, String(closeDate));
    }

    async selectStage(stage)
    {
      await this.selectValueFromDropdown(opportunityPageLocators.stageDropdown, opportunityPageLocators.stageOption, String(stage));
    }

    async clickSaveButton()
      {
        await this.clickStandardButton('Opportunity', 'SaveEdit');
      }

    async createNewOpportunity(testData)
    { const opportunityData=testData.opportunity;
      if(!opportunityData){
        throw new Error('Opportunity test data is missing!');
      }
      console.log(`Creating Opportunity: $(OpportunityData.OpportunityName}`);
      await this.launchApplication('Sales');
      await this.navigateToOpportunityObject();
      await this.HeaderActions('New');
      await this.createOpportunity(opportunityData);
      await this.clickSaveButton();
      await this.verifyToastMessage("Opportunity", testData.opportunity.opportunityName);
      await this.closeToastMessage();
    }

    async clickRelatedTab()
    {
        await this.waitAndClick(opportunityPageLocators.accountRelatableTab);
    }

    async clickRelatedTabNewOpportunityButton()
    {
        await this.waitAndClick(opportunityPageLocators.accountOpportunityNewTab);
    }

    
    async createNewOpportunityViaAccountRelatedTab(testData)
    {
        await this.navigationTab('Accounts');
        await this.waitAndType(opportunityPageLocators.searchAccountInput, String(testData.account.accountName));
        await this.page.keyboard.press('Enter');
        await this.waitAndClick(opportunityPageLocators.accountLink(testData.account.accountName));
        await this.clickRelatedTab();
        await this.clickRelatedTabNewOpportunityButton();
        await this.enterOpportunityName(testData.opportunity.opportunityName);
        await this.enterCloseDate(testData.opportunity.closeDate);
        await this.selectStage(testData.opportunity.stage);
        await this.clickSaveButton();
        await this.verifyToastMessage("Opportunity", testData.opportunity.opportunityName);
        await this.closeToastMessage();
    }
}