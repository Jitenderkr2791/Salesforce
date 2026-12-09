const  accountPageLocators = (page)=>({ 
    accountName: {
        locator: page.getByRole('textbox', { name: 'Name' }),
        type: 'text'
      },
    ratingValue: {
        locator: page.getByRole('combobox', { name: 'Rating' }),
        type: 'picklist'
      },
  /*  phone: {
        locator: page.getByRole('textbox', { name: 'Phone' }),
        type: 'phone'
      },
    annualRevenue: {
        locator: page.getByRole('spinbutton', { name: 'Annual Revenue' }),
        type: 'currency'
    },
    active: {
        locator: page.getByRole('checkbox', { name: 'Active' }),
        type: 'checkbox'
    },

    description: {
        locator: page.getByRole('textbox', { name: 'Description' }),
        type: 'textarea'
    }
       */ 
    });
export default accountPageLocators;
