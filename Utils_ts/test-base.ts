const base = require('@playwright/test');

import{test as baseTest} from '@playwright/test';

interface TestDataForOrder {
    username: string;
    password: string;
    productName: string;
}

export const customTest = baseTest.extend<{testDataForOrder: TestDataForOrder}>(
{
 testDataForOrder: {
   username: "solankimayaank@gmail.com",
   password: "Mayank@123",
   productName: "ZARA COAT 3"
 }
});
