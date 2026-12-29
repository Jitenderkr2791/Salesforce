import { expect } from '@playwright/test';

class BasePage 
{
    constructor(page)
    {
      this.page = page;
    }


    /** ---------- Clicks & Typing ---------- **/


     async selectPicklist(locator, value) {
        await locator.click();
        await this.page.getByRole('option', {
            name: String(value),
            exact: true
        }).click();
     }

     async waitAndClick(selector) 
        {
        const element = typeof selector === 'string'? this.page.locator(selector): selector;
        await this.page.waitForLoadState('domcontentloaded');
      //  await element.waitFor({ state: 'attached', timeout: 30000 });
        await expect(element).toBeEnabled({ timeout: 30000 });
        await element.click();
        }

    async waitAndFill(selector, text) 
    {
        const element = typeof selector === 'string'? this.page.locator(selector): selector;
        await element.waitFor({ state: 'visible', timeout: 30000 });
        await element.scrollIntoViewIfNeeded();
        await element.click();
        await element.fill(String(text));
        console.log(`Entered value: ${text}`);
    }

    async waitAndType(selector, text) 
    {
        await this.waitAndFill(selector, text);
    }

    

    async keyPress(selector, key) 
    {
        await this.page.locator(selector).press(key);
    }

    /** ---------- Verifications ---------- **/
    async verifyElementText(selector, expectedText) 
    {
        const textValue = await this.page.textContent(selector);
        expect(textValue?.trim()).toBe(expectedText);
    }

    async verifyElementContainsText(selector, expectedText) 
    {
        const locator = this.page.locator(selector);
        await expect(locator).toContainText(expectedText);
    }

    async verifyJSElementValue(selector, expectedValue) 
    {
        const value = await this.page.$eval(selector, el => el.value);
        expect(value?.trim()).toBe(expectedValue);
    }

    async verifyElementAttribute(selector, attribute, expectedValue) 
    {
        const attrValue = await this.page.getAttribute(selector, attribute);
        expect(attrValue?.trim()).toBe(expectedValue);
    }

    /** ---------- Element State Checks ---------- **/

    async isElementVisible(selector, errorMessage = 'Element not visible') {
        const element = this.page.locator(selector);
        const isVisible = await element.isVisible();
        if (!isVisible) throw new Error(errorMessage);
        expect(isVisible).toBeTruthy();
    }

    async isElementNotVisible(selector) {
        await expect(this.page.locator(selector)).toBeHidden();
    }

    async isElementEnabled(selector, errorMessage = 'Element not enabled') {
        const element = this.page.locator(selector);
        const isEnabled = await element.isEnabled();
        if (!isEnabled) throw new Error(errorMessage);
        expect(isEnabled).toBeTruthy();
    }

    async isElementChecked(selector, errorMessage = 'Checkbox not checked') {
        const element = this.page.locator(selector);
        const isChecked = await element.isChecked();
        if (!isChecked) throw new Error(errorMessage);
        expect(isChecked).toBeTruthy();
    }

    /** ---------- Lists / Collections ---------- **/

    async getFirstElementFromTheList(selector) {
        const rows = this.page.locator(selector);
        const count = await rows.count();
        if (count === 0) throw new Error('No elements found');
        return (await rows.nth(0).textContent())?.trim();
    }

    async getLastElementFromTheList(selector) {
        const rows = this.page.locator(selector);
        const count = await rows.count();
        if (count === 0) throw new Error('No elements found');
        return (await rows.nth(count - 1).textContent())?.trim();
    }

    async clickAllElements(selector) {
        const rows = this.page.locator(selector);
        const count = await rows.count();
        for (let i = 0; i < count; i++) {
            await rows.nth(i).click();
        }
    }

    async clickAllLinksInNewTabs(selector) {
        const rows = this.page.locator(selector);
        const count = await rows.count();
        for (let i = 0; i < count; i++) {
            await rows.nth(i).click({ modifiers: ['Control', 'Shift'] });
        }
    }

    /** ---------- Utility ---------- **/

    async takeScreenShot(name = 'screenshot.png') {
        await this.page.screenshot({ path: name, fullPage: true });
        console.log(`📸 Screenshot saved as: ${name}`);
    }

}
export default BasePage;