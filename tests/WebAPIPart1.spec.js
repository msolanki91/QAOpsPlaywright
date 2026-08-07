const {test, expect, request} = require('@playwright/test');
const {APIUtils} = require('../Utils/APIUtils');
const loginPayload = {userEmail:"solankimayaank@gmail.com",userPassword:"Mayank@123"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]}


let response;
test.beforeAll( async () =>
{
   const apiContext = await request.newContext();
   const apiUtils = new APIUtils(apiContext,loginPayload);
   response = await apiUtils.createOrder(orderPayload);
 
 



 

});

test.beforeEach( () =>
{});


test('@API  First Playwright Test', async ({page}) => {


    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }  , response.token);
  
await page.goto('https://rahulshettyacademy.com/client');
// await page.locator('#userEmail').fill(email);
// await page.locator('#userPassword').fill('Mayank@123');
// await page.locator("[value='Login']").click();
// await page.waitForLoadState("networkidle");
//await page.locator(".card-body b").first().waitFor();
await page.locator('button[routerlink*="myorders"]').click();
await page.locator("tbody").waitFor();
const rows = await page.locator("tbody tr");

for (let i = 0; i < await rows.count(); i++) {
    const rowOrderId = await rows.nth(i).locator("th").textContent();
    if (response.orderId.includes(rowOrderId)) {
        await rows.nth(i).locator("button").first().click();
        break;
    }
}

const orderIdDetails = await page.locator(".col-text").textContent();
await page.pause();
expect(response.orderId.includes(orderIdDetails)).toBeTruthy();
console.log("Order ID in details page: " + orderIdDetails);


});