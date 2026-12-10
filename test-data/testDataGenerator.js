import fs from 'fs';
import path from 'path';
import { faker } from '@faker-js/faker';
const filePath = path.resolve('./test-data/generatedData.json');

export function generateAccountData()                                                  // Generate Account Data Only
{
    const data = 
    {     
        account: {  accountName: `Account_${faker.company.name()}_${faker.number.int({ min: 1000, max: 999999 })}`, 
                    accountNumber :`Acc${faker.string.numeric(8)}`,
                    accountSite : faker.location.city(),
                    type : faker.helpers.arrayElement(['Prospect','Customer - Direct','Customer - Channel','Channel Partner / Reseller','Installation Partner','Technology Partner','Other']),
                    industry : faker.helpers.arrayElement(['Technology','Banking','Chemicals','Construction','Education','Electronics','Energy','Finance','Healthcare','Manufacturing','Retail','Telecommunications']),
                    annualRevenue : faker.number.int({min: 10000,max: 9999999}),
                    rating:faker.helpers.arrayElement(['Hot','Warm','Cold']),
                    phone: `4${faker.string.numeric(8)}`,
                    fax: `4${faker.string.numeric(8)}`,
                    website:faker.internet.url(),
                    tickerSymbol:faker.string.alpha({length: 4,casing: 'upper'}),
                    ownerShip : faker.helpers.arrayElement(['Public','Private','Subsidiary','Other']),
                    employees :faker.number.int({min: 1,max: 10000}),
                    sicCode :faker.number.int({min: 1000,max: 9999}),
                    description: faker.lorem.paragraphs(2)
                }
     };
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    console.log('Account Data Generated');
    return data;
}

export function generateOpportunityData()                                            // Generate Opportunity Data Only
{
    const existingData = JSON.parse(fs.readFileSync(filePath, 'utf-8'));            // Read existing account data
    const data = 
    {
        ...existingData,
        opportunity: {
                        opportunityName: `Opportunity_${faker.company.name()}_${faker.number.int({ min: 1000, max: 999999 })}`,
                        closeDate: faker.date.future().toLocaleDateString('en-GB'),
                        stage: faker.helpers.arrayElement(['Prospecting','Qualification','Needs Analysis']),
                        type: faker.helpers.arrayElement(['Existing Customer - Upgrade','Existing Customer - Replacement','Existing Customer - Downgrade','New Customer']),
                        leadSource: faker.helpers.arrayElement(['Web','Phone Inquiry','Partner Referral','Purchased List','Other']),
                        amount: faker.number.int({min: 10000,max: 9999999}),
                        private : faker.datatype.boolean(),
                        probability : faker.number.int({min:1, max:100}),
                     }
    };
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    console.log('Opportunity Data Generated');
    return data;
}

export function generateContactData()
{
    const existingData = JSON.parse(fs.readFileSync(filePath, 'utf-8'));            // Read existing account data
    const data = 
    {
        ...existingData,
        contact: {
                    firstName: faker.person.firstName(),
                    accountName: existingData.account.accountName,
                    lastName: faker.person.lastName(),
                  }
    };
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    console.log('Contact Data Generated');
    return data;
}

export function getTestData()           // Read Test Data
{
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}