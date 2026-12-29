const accountPageLocators = (scope) => ({

    accountName: scope.getByRole('textbox', { name: 'Name' }),

    accountNumber: scope.locator('input[name="AccountNumber"]'),

    accountSite: scope.locator('input[name="Site"]'),

    type: scope.getByRole('combobox', { name: 'Type' }),

    industry: scope.getByRole('combobox', { name: 'Industry' }),

    annualRevenue: scope.locator('input[name="AnnualRevenue"]'),

    rating: scope.getByRole('combobox', { name: 'Rating' }),

    phone: scope.locator('input[name="Phone"]'),

    fax: scope.locator('input[name="Fax"]'),

    website: scope.locator('input[name="Website"]'),

    tickerSymbol: scope.locator('input[name="TickerSymbol"]'),

    ownerShip: scope.getByRole('combobox', { name: 'Ownership' }),

    employees: scope.locator('input[name="NumberOfEmployees"]'),

    sicCode: scope.locator('input[name="Sic"]'),

    description: scope.locator('textarea.slds-textarea[maxlength="32000"]')

    // active: page.getByRole('checkbox', { name: 'Active' })

});

export default accountPageLocators;