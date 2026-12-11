const commonLocators = (page) => ({
    // Toast Messages
    toastMessage: {
        locator: page.locator('span.toastMessage'),
        type: 'text'
    },

    toastCloseButton: {
        locator: page.locator('button.toastClose'),
        type: 'button'
    },

    // Salesforce Navigation
    salesforceNavigationItems: {
        locator: page.locator('one-app-nav-bar-item-root'),
        type: 'navigation'
    },

    // Navigation Dropdown
    navigationDropdown: {
        locator: page.getByRole('button', {
            name: 'Show Navigation Menu'
        }),
        type: 'button'
    }

});

export default commonLocators;