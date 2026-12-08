
// ==========================================
// Salesforce Environment Configuration
// ==========================================

import dotenv from 'dotenv';
dotenv.config();

// Load environment variables before selecting environment
export const NODE_ENV = (process.env.NODE_ENV || 'dev').trim().toLowerCase();

// ==========================================
// Environment Details
// ==========================================

// Local .env uses SF_DEV_*; GitHub Actions secrets use the plain SF_* names
const environments = {
    dev: {
        username: process.env.SF_DEV_USERNAME || process.env.SF_USERNAME,
        clientId: process.env.SF_DEV_CLIENT_ID || process.env.SF_CLIENT_ID,
        loginUrl: process.env.SF_DEV_LOGIN_URL || process.env.SF_LOGIN_URL,
        privateKeyPath: process.env.SF_DEV_PRIVATE_KEY_PATH || process.env.SF_PRIVATE_KEY_PATH,
        appUrl: process.env.SF_DEV_URL || process.env.SF_URL
    },
    /*
    stage: {
        username: process.env.SF_STAGE_USERNAME,
        clientId: process.env.SF_STAGE_CLIENT_ID,
        loginUrl: process.env.SF_STAGE_LOGIN_URL,
        privateKeyPath: process.env.SF_STAGE_PRIVATE_KEY_PATH,
        appUrl: process.env.SF_STAGE_URL
    },

    prod: {
        username: process.env.SF_PROD_USERNAME,
        clientId: process.env.SF_PROD_CLIENT_ID,
        loginUrl: process.env.SF_PROD_LOGIN_URL,
        privateKeyPath: process.env.SF_PROD_PRIVATE_KEY_PATH,
        appUrl: process.env.SF_PROD_URL
    }*/
};

// ==========================================
// Select Active Environment
// ==========================================
 const activeEnvironment = environments[NODE_ENV];

if (!activeEnvironment) {
    throw new Error(`Invalid NODE_ENV: ${NODE_ENV}. Use: ${Object.keys(environments).join(', ')}.`);
}

// ==========================================
// Salesforce JWT Configuration
// ==========================================

export const salesforceConfig = {

    // Active Salesforce username
    username:  activeEnvironment.username,

    // External Client App Consumer Key
    clientId: activeEnvironment.clientId,

    // OAuth authentication endpoint
    loginUrl: activeEnvironment.loginUrl,

    // Private key location
    privateKeyPath: activeEnvironment.privateKeyPath,

    // Salesforce object navigation
    redirectUri: process.env.SF_REDIRECT_URI ||'/lightning/o/Account/list?filterName=__Recent',
    //redirectUri: process.env.SF_REDIRECT_URI ||'/lightning/o/Space_Station__c/list?filterName=__Recent',

    // Active Salesforce environment
    environment: NODE_ENV,

    // Salesforce Lightning URL
    appUrl: activeEnvironment.appUrl
};

// ==========================================
// Configuration Validation
// ==========================================

export function validateSalesforceConfig() {

    const required = ['username', 'clientId', 'loginUrl', 'redirectUri', 'appUrl'];
    const missing = Object.entries(salesforceConfig).filter(([key, value]) => !value).map(([key]) => key);

    if (!salesforceConfig.privateKey && !salesforceConfig.privateKeyPath) {
        missing.push('privateKey (SF_PRIVATE_KEY_PATH) or privateKeyPath');
    }
    
    if (missing.length > 0) {
        throw new Error(`Missing Salesforce configuration: ${missing.join(', ')}`);
    }

    console.log('Salesforce configuration validated.');
    console.log('Active Environment:', NODE_ENV);
    console.log('Salesforce Username:', salesforceConfig.username);
}