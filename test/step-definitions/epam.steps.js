const { Given, When, Then } = require('@wdio/cucumber-framework');

const HomePage = require('../pageobjects/home.page');
const AboutPage = require('../pageobjects/about.page');

Given('I open the EPAM homepage', async () => {
  await HomePage.open();
});

Given('I open the EPAM About page', async () => {
  await AboutPage.open();
});

When('I navigate to the {string} page', async (page) => {
  if (page === 'Careers') {
    await HomePage.openCareers();
  } else if (page === 'Services') {
    await HomePage.openServices();
  } else {
    throw new Error(`Unknown page: ${page}`);
  }
});

Then('the page title should contain {string}', async (text) => {
  await expect(browser).toHaveTitle(
    expect.stringContaining(text),
  );
});

Then('the URL should contain {string}', async (path) => {
  await expect(browser).toHaveUrl(
    expect.stringContaining(path),
  );
});

Then('the About page heading should be displayed', async () => {
  await expect(AboutPage.heading).toBeDisplayed();
});

Then('the main navigation should be displayed', async () => {
  await expect(HomePage.navigation).toBeDisplayed();
});