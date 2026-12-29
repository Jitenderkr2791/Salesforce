const commonLocators = (scope) => ({
    // Toast Messages
    toastMessage:  scope.locator('span.toastMessage'),

    toastCloseButton: scope.locator('button.toastClose'),

    // Salesforce Navigation
    salesforceNavigationItems:scope.locator('one-app-nav-bar-item-root'),

    // Navigation Dropdown
    navigationDropdown: scope.getByRole('button', {name: 'Show Navigation Menu'}),
    
});

export default commonLocators;