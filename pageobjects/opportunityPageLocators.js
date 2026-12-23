const  opportunityPageLocators = (page)=>({
 
        opportunityName : page.locator('input[name="Name"]'),

        type: page.getByRole('combobox', {name: 'Type'}),   

        leadSource: page.getByRole('combobox', {name: 'Lead Source'}),

        amount: page.locator('input[name="Amount"]'),
               
        closeDate: page.locator('input[name="CloseDate"]'),
                
        stage: page.getByRole('combobox', { name: 'Stage' }),

        private: page.locator('input[name="IsPrivate"]'),
               
        probability: page.locator('input[name="Probability"]'),

        accountName: page.getByRole('combobox',{name:'Account Name'} )

});
export default opportunityPageLocators; 