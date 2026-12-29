const  opportunityPageLocators = (scope)=>({
 
        opportunityName : scope.locator('input[name="Name"]'),

        type: scope.getByRole('combobox', {name: 'Type'}),   

        leadSource: scope.getByRole('combobox', {name: 'Lead Source'}),

        amount: scope.locator('input[name="Amount"]'),
               
        closeDate: scope.locator('input[name="CloseDate"]'),
                
        stage: scope.getByRole('combobox', { name: 'Stage' }),

        private: scope.locator('input[name="IsPrivate"]'),
               
        probability: scope.locator('input[name="Probability"]'),

        accountName: scope.getByRole('combobox',{name:'Account Name'} ),

        OppAddNewAccount: scope.getByRole('listbox', { name: 'Account Name', exact: true}).locator('[data-value="actionCreateNew"]')

});
export default opportunityPageLocators; 