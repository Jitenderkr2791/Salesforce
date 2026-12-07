// pages/login.page.js
import loginPageLocators from '../pageobjects/loginPageLocators.js';
import { salesforceUsername, salesforcePassword } from '../config.js';
import CommonMethods from './commonmethods.js';

export default class LoginPageMethods extends CommonMethods {
  async enterCredentials() {
    await this.waitAndFill(loginPageLocators.userNameInput, salesforceUsername);
    await this.waitAndClick(loginPageLocators.loginButton);
    await this.waitAndFill(loginPageLocators.passwordInput, salesforcePassword);
    await this.waitAndClick(loginPageLocators.loginButton);
  }

  async login() {
    console.log('Starting Salesforce Login...');
    await this.enterCredentials();
    await this.page.waitForURL(/lightning\/page\/home/, { timeout: 30000 });
  }
}