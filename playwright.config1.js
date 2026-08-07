// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  timeout: 40 * 1000,
  workers: 3,
  retries: 1,
  expect: { 
    timeout: 5000
  },
  reporter: 'html',
  projects: [
 
{
  name:"chrome",
  use: {
  browserName: 'chromium',
  headless: false,
  screenshots: 'on',
  trace: 'on',
  ignoreHTTPSErrors: true,
  permissions: ['geolocation'],
  video: 'retain-on-failure',
  //...devices['iPhone X'],
  viewport: { width: 720, height: 720 },
}    
}
]
         
  /* Run tests in files in parallel */

});
module.exports = config;

