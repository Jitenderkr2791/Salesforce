const  accountPageLocators = (page)=>({ 
    accountName: {
        locator: page.getByRole('textbox', { name: 'Name' }),
        type: 'text'
      },

    accountNumber: {
        locator: page.locator('input[name="AccountNumber"]'),
        type: 'text'
      },

    accountSite: {
        locator: page.locator('input[name="Site"]'),
        type: 'text'
      },

    type: {
        locator: page.getByRole('combobox', { name: 'Type' }),
        type: 'picklist'
    },

    industry: {
        locator: page.getByRole('combobox', { name: 'Industry' }),
        type: 'picklist'
    },

    annualRevenue: {
        locator: page.locator('input[name="AnnualRevenue"]'),
        type: 'currency'
    },

    rating: {
        locator: page.getByRole('combobox', { name: 'Rating' }),
        type: 'picklist'
    },

    phone: {
        locator: page.locator('input[name="Phone"]'),
        type: 'phone'
    },
    
    fax: {
         locator: page.locator('input[name="Fax"]'),
        type: 'phone'
    },

    website: {
        locator: page.locator('input[name="Website"]'),
        type: 'url'
    },

    tickerSymbol: {
        locator: page.locator('input[name="TickerSymbol"]'),
        type: 'text'
    },

    ownerShip : {
        locator: page.getByRole('combobox', { name: 'Ownership' }),
        type: 'picklist'
    },

    employees : {
        locator: page.locator('input[name="NumberOfEmployees"]'),
        type: 'number'
    },

    sicCode : {
        locator: page.locator('input[name="Sic"]'),
        type: 'number'
    },

    description: {
        locator: page.locator('textarea.slds-textarea[maxlength="32000"]'),
        type: 'Long Text Area'
    }

    /*
    active: {
        locator: page.getByRole('checkbox', { name: 'Active' }),
        type: 'checkbox'
    },*/

    });
export default accountPageLocators;
