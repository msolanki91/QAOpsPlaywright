const {POManager} = require('../../pageobjects/POManager');
const playwright = require('@playwright/test');
const {Before, After} = require('@cucumber/cucumber');
const {AfterStep, BeforeStep, Status} = require('@cucumber/cucumber');


Before({tags:"@Regression or @Validation"}, async function () {
    const browser = await playwright.chromium.launch(
      {
        headless: false,
      }
    );
    const context =  await browser.newContext();
    this.page = await context.newPage();
    this.poManager = new POManager(this.page);
});


// Asynchronous Promise
After(function () {
  // Assuming this.driver is a selenium webdriver
  console.log("I am last to execute");
});


BeforeStep( async function () {
  // This hook will be executed before all steps in a scenario with tag @foo
});

AfterStep( async function ({result}) {
  // This hook will be executed after all steps, and take a screenshot on step failure
  if (result.status === Status.FAILED) {
    //await this.page.Screenshot()
    await this.page.Screenshot({path: 'screenshot1.png'});
  }
});