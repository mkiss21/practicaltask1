const HomePage = require('../pageobjects/home.page');
const AboutPage = require('../pageobjects/about.page');

describe('EPAM website', () => {
  it('should open the EPAM homepage', async () => {
    await HomePage.open();

    await expect(browser).toHaveTitle(
      expect.stringContaining('EPAM'),
    );
  });

  it('should navigate to the Careers page', async () => {
    await HomePage.open();
    await HomePage.openCareers();

    await expect(browser).toHaveUrl(
      expect.stringContaining('/careers'),
    );
  });

  it('should display the About page heading', async () => {
    await AboutPage.open();

    await expect(AboutPage.heading).toBeDisplayed();
  });

  it('should display the main navigation on the homepage', async () => {
    await HomePage.open();

    await expect(HomePage.navigation).toBeDisplayed();
  });

  it('should navigate to the Services page', async () => {
    await HomePage.open();
    await HomePage.openServices();

    await expect(browser).toHaveUrl(
      expect.stringContaining('/services'),
    );
  });
});