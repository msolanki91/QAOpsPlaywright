const { test, expect, request } = require('@playwright/test');
const { APIUtils } = require('../Utils/APIUtils');
const loginPayload = { userEmail: "solankimayaank@gmail.com", userPassword: "Mayank@123" };
const orderPayload = { orders: [{ country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68" }] }
const fakePayLoad = { data: [], message: "No Orders" };


let response;
test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload);
    response = await apiUtils.createOrder(orderPayload);
});

test.beforeEach(() => { });


test('First Playwright Test', async ({ page }) => {
    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);

    await page.goto('https://rahulshettyacademy.com/client');
    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*',
        async route => {
            const response = await page.request.fetch(route.request());
            let body = JSON.stringify(fakePayLoad);
            route.fulfill({
                response,
                body
            });
        });

    // await page.locator('#userEmail').fill(email);
    // await page.locator('#userPassword').fill('Mayank@123');
    // await page.locator("[value='Login']").click();
    // await page.waitForLoadState("networkidle");
    //await page.locator(".card-body b").first().waitFor();
    //await page.pause();
    await page.locator('button[routerlink*="myorders"]').click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    console.log(await page.locator(".mt-4").textContent());




});