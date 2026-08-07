const base = require('@playwright/test');

exports.customtest = base.test.extend(
{
 testDataForOrder:
{
username: "solankimayaank@gmail.com",
password: "Mayank@123",
productName: "ZARA COAT 3"
}

 })
