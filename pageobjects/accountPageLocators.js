const accountPageLocators = (page) => ({

    accountName: page.getByRole('textbox', { name: 'Name' }),

    accountNumber: page.locator('input[name="AccountNumber"]'),

    accountSite: page.locator('input[name="Site"]'),

    type: page.getByRole('combobox', { name: 'Type' }),

    industry: page.getByRole('combobox', { name: 'Industry' }),

    annualRevenue: page.locator('input[name="AnnualRevenue"]'),

    rating: page.getByRole('combobox', { name: 'Rating' }),

    phone: page.locator('input[name="Phone"]'),

    fax: page.locator('input[name="Fax"]'),

    website: page.locator('input[name="Website"]'),

    tickerSymbol: page.locator('input[name="TickerSymbol"]'),

    ownerShip: page.getByRole('combobox', { name: 'Ownership' }),

    employees: page.locator('input[name="NumberOfEmployees"]'),

    sicCode: page.locator('input[name="Sic"]'),

    description: page.locator('textarea.slds-textarea[maxlength="32000"]')

    // active: page.getByRole('checkbox', { name: 'Active' })

});

export default accountPageLocators;