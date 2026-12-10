const  opportunityPageLocators = (page)=>({
 
        opportunityName : {
                locator: page.locator('input[name="Name"]'),
                type: 'text'
        },

        type: {
                locator: page.getByRole('combobox', {name: 'Type'}),
                type: 'picklist'
        },

        leadSource : {
                locator: page.getByRole('combobox', {name: 'Lead Source'}),
                type: 'picklist'
        },

        amount : {
                locator: page.locator('input[name="Amount"]'),
                type : 'Currency'
        },

        closeDate : {
                locator: page.locator('input[name="CloseDate"]'),
                type :'date'
        },

        stage : {
                locator: page.getByRole('combobox', { name: 'Stage' }),
                type : 'picklist'
        },

        private : {
                locator: page.locator('input[name="IsPrivate"]'),
                type:'checkbox'
        },

        probability : {
                locator: page.locator('input[name="Probability"]'),
                type:'percent'
        },


});
export default opportunityPageLocators; 