import { expect } from '@playwright/test';
import commonLocators from '../pageobjects/commonLocators.js';
import BasePage from './base.page.js';
import readline from 'readline';

class CommonMethods extends BasePage
{
    constructor(page) {
    super(page);
    this.page = page;
    this.commonLocators = commonLocators(page);
    this.salesforceNavigationItems = this.commonLocators.salesforceNavigationItems.locator;
    }

    async launchApplication(applicationName) 
         {   const currentApplication = this.page.locator("//span[contains(@class,'slds-truncate') and @title]");
             const currentAppName = await currentApplication.first().getAttribute('title');
        
            if (currentAppName === applicationName) {
                console.log(`Already in ${applicationName} application. Skipping launch.`);
                return;
             }
            await this.waitAndClick("//div[@role='navigation']");
            await this.waitAndClick("//button[@aria-label='View All Applications']");
            const applications = this.page.locator("//one-app-launcher-app-tile");
            await expect(applications.first()).toBeVisible();
            const application = applications.filter({ has: this.page.getByText(applicationName, {exact: true}) });
            await expect(application).toHaveCount(1);
            await application.click();
            console.log(`Launched Application: ${applicationName}`);
        }

   async selectNavigationItem(objectName) 
   {    const items = this.salesforceNavigationItems;
        await items.first().waitFor({ state: 'visible' });
        const targetItem = items.filter({hasText: objectName.trim()}).filter({has: this.page.locator(`[data-id]`)}).first();
        const count = await items.count();
        for (let i = 0; i < count; i++) {
                const item = items.nth(i);
                const text = (await item.innerText()).trim().split('\n')[0];
                console.log(text);
                if (text.toLowerCase() === objectName.trim().toLowerCase()) {
                    await item.click();
                    console.log(`Successfully navigated to: ${text}`);
                    return text;
                }
            }
            throw new Error(`"${objectName}" not found in Salesforce navigation.`);
    }
   
    async verifyToastMessage(entityName, recordName)
     {
            const toastLocator = this.commonLocators.toastMessage.locator;
            await toastLocator.waitFor({ state: 'visible' });
            const actualMessage = await toastLocator.textContent();
            console.log(" Actual Toast Message:", actualMessage);
            const regex = new RegExp(`${entityName}\\s+"${recordName}"\\s+was created\\.?`);
                if (!regex.test(actualMessage))
                {
                    throw new Error(` Toast message mismatch! Expected pattern: ${entityName} "${recordName}" was created  Actual: ${trimmedMessage}`);
                }
                console.log(" Toast verified:", actualMessage);
    }
    
    async closeToastMessage()
        {
            console.log(" Closing toast message...");
            const toast = this.commonLocators.toastMessage.locator;
            const closeBtn = this.commonLocators.toastCloseButton.locator;
            if (await closeBtn.isVisible())
            {
                await closeBtn.click();
                console.log(" Close button clicked");
                await expect(toast).toBeHidden({ timeout: 10000 });       // Wait until toast disappears (max 10 sec)
                console.log(" Toast closed successfully");
            }
            else
            {
                console.log(" Toast close button not visible");
            }
    }


    async printBrowserDetails(mode = 'Unknown') 
        {
            const page = this.page;
            console.log(`\n ===== Browser Details (${mode}) =====`);
            const viewport = page.viewportSize();                     // Playwright viewport
            console.log('🖥️ Playwright Viewport:', viewport || 'null (uses window size)');
            const browserDetails = await page.evaluate(() =>         //Browser window + zoom
            {
                return {
                    innerWidth: window.innerWidth,
                    innerHeight: window.innerHeight,
                    outerWidth: window.outerWidth,
                    outerHeight: window.outerHeight,
                    devicePixelRatio: window.devicePixelRatio,
                    zoom: document.body.style.zoom || '100%'
                };
            });
            console.log(' Browser Size + Zoom:', browserDetails);
    }

    async setZoom(zoomPercent = 100) 
    {
        await this.page.evaluate((zoom) => { document.body.style.zoom = zoom + '%'; }, zoomPercent);
    }

    async convertDateToDDMMYYYY(date)
     {    if (/^\d{2}\/\d{2}\/\d{4}$/.test(date)) 
            {  return date;  }
          if (/^\d{4}-\d{2}-\d{2}$/.test(date))       // Convert YYYY-MM-DD to DD/MM/YYYY
            {
                const [year, month, day] = date.split('-');
                return `${day}/${month}/${year}`;
            }
        throw new Error(`Invalid date format: ${date}`);
    }

    convertDateToSalesforceFormat(date) 
    {
        if (/^\d{4}-\d{2}-\d{2}$/.test(date)) 
            {   return date;    }
        if (/^\d{2}\/\d{2}\/\d{4}$/.test(date))     // Convert DD/MM/YYYY to YYYY-MM-DD
            {   
            const [day, month, year] = date.split('/');
            return `${year}-${month}-${day}`;
            }
        throw new Error(`Invalid date format: ${date}`);
    }


    async navigateToObject(objectName) {
        const objectFilters = { Account: 'AllAccounts', Opportunity: 'AllOpportunities', Contact: 'AllContacts', Resource__c: 'All' };
        const filterName = objectFilters[objectName];
        if (!filterName) {
            throw new Error(`Unsupported Salesforce Object: ${objectName}`);
        }
        const baseUrl = this.page.url().split('/lightning/')[0];
        const url = `${baseUrl}/lightning/o/${objectName}/list?filterName=${filterName}`;
        await this.page.goto(url, { waitUntil: 'domcontentloaded' });
        console.log(`Navigated to ${objectName} List View`);
    }
 
    async HeaderActions(value) 
        {
            console.log(`\n Searching Header Action: ${value}`);
            await this.page.waitForLoadState('domcontentloaded');
            const header = this.page.locator('div.slds-page-header').first();
            await expect(header).toBeVisible({ timeout: 15000 });
            await header.waitFor({ state: 'visible' });
            const items = header.locator('button, a, [title], [aria-label],[name]');
            const count = await items.count();
            console.log(` Total header items: ${count}`);
            for (let i = 0; i < count; i++) 
            {
                const el = items.nth(i);
                let text =
                    (await el.innerText().catch(() => '')) ||
                    (await el.getAttribute('title').catch(() => '')) ||
                    (await el.getAttribute('aria-label').catch(() => ''))||
                    (await el.getAttribute('name').catch(() => ''));
                if (!text) continue;
                console.log(`Item ${i + 1}: ${text}`);
                if (text.includes(value)) 
                {
                    console.log(`Clicking: ${text}`);
                    await el.click();
                    return;
                }
            }
            throw new Error(` "${value}" not found in header`);
    }
    
    async selectValueFromDropdown(inputSelector, optionSelector, value) 
    {
        const input = this.page.locator(inputSelector);      // 1. Click dropdown
        await input.waitFor({ state: 'visible', timeout: 15000 });   
        await input.click();
        console.log(`Clicked dropdown: ${inputSelector}`);
        const options = this.page.locator(`${optionSelector}:visible`);  // 2. Locate options dynamically
        await options.first().waitFor({ state: 'visible', timeout: 15000 });
        const count = await options.count();
        console.log(`Total options found: ${count}`);
        for (let i = 0; i < count; i++)      // 3. Loop through options
        {
            const option = options.nth(i);
            let text = await option.locator('[title]').getAttribute('title');
            if (!text) 
                {
                text = (await option.textContent())?.trim();
                }
            console.log(`Option ${i + 1}: ${text}`);
            if (text && text.toLowerCase() === value.toLowerCase())      // 4. Match & click
                {
                    console.log(`Selected: ${text}`);
                    await option.scrollIntoViewIfNeeded();
                    await option.click();
                    return;
                }
        }
    throw new Error(`Value "${value}" not found in dropdown`);
    }

    async picklist(inputSelector, value) {
        const input = typeof inputSelector === 'string'? this.page.locator(inputSelector): inputSelector;
        await input.waitFor({ state: 'visible', timeout: 15000 });
        await input.click();
        console.log(`Clicked dropdown: ${inputSelector}`);
        // Options render in a listbox; use the visible one (only one is open at a time)
        const option = this.page.locator('lightning-base-combobox-item:visible, [role="listbox"]:visible [role="option"]')
            .filter({ has: this.page.locator(`[title="${value}"]`) }).first();

        // Fallback: match by exact visible text if no title attribute exists
        const optionByText = this.page.getByRole('option', { name: value, exact: true }).first();
        const target = (await option.count()) > 0 ? option : optionByText;
        await target.waitFor({ state: 'visible', timeout: 15000 });
        await target.scrollIntoViewIfNeeded();
        await target.click();
        console.log(`Selected: ${value}`);
    }

    async enterAndSelectFromValueDropDown(placeholderClick,dropdownOptions,valueToSelect)
    {
      await this.waitAndType(placeholderClick,String(valueToSelect));
      const option = this.page.locator(dropdownOptions);
      await option.first().click();
    }

    async clickStandardButton(objectName, buttonName) 
    {
        const locator = `//li[contains(@data-target-selection-name,"${objectName}.${buttonName}")]//button`;
        await this.page.locator(locator).waitFor({ state: 'visible', timeout: 30000 });
        await this.page.waitForLoadState('domcontentloaded');
        await this.page.waitForTimeout(1000);
        await this.page.locator(locator).click();
        //await this.clickStandardButton('Opportunity', 'SaveEdit');
        //await this.clickStandardButton('Opportunity', 'SaveAndNew');
        //await this.clickStandardButton('Opportunity', 'CancelEdit');
    }

    async clickNewButton()  
    {
        await this.HeaderActions('New');
    }


   async fillForm(fieldDefinitions, testData) 
   {
    for (const [fieldName, config] of Object.entries(fieldDefinitions)) {
        const { locator, type } = config;
        const value = testData[fieldName];

        if (value === undefined || value === null) {
            console.log(`Skipping field: ${fieldName} (No test data)`);
            continue;
        }

        console.log(`Filling field: ${fieldName}, Type: ${type}, Value: ${value}`);
        switch (type.toLowerCase()) { 
                                case 'text':
                                case 'email':
                                case 'phone':
                                case 'url':
                                case 'date':
                                case 'textarea':
                                case 'long text area':
                                      await this.waitAndFill(locator, String(value));
                                      break;

                                 // Numeric fields
                                case 'number':
                                case 'percent':
                                case 'currency':
                                      await this.waitAndFill(locator, String(value));
                                      break;

                                //picklist fields    
                                case 'picklist':
                                    await this.picklist(locator, String(value));
                                    break;

                                // Checkbox fields
                                case 'checkbox':
                                    await locator.waitFor({ state: 'visible' });
                                    await locator.setChecked(Boolean(value));
                                    break;
                                
                                case 'date':
                                    await this.waitAndFill(locator, String(value));
                                    break;

                                default:
                                    throw new Error(`Unsupported field type: ${type} for ${fieldName}`);
                            }
            console.log(`Successfully filled: ${fieldName}`);
            }
    }
}
export default CommonMethods;