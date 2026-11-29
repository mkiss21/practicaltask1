const Page = require('./page');

class HomePage extends Page {
  get navigation() {
    return $('header');
  }

  get careersLinks() {
    return $$('=Careers');
  }

  get servicesLinks() {
    return $$('*=Services');
  }

  async open() {
    await super.open('');
  }

  async clickFirstDisplayed(elements) {
    for (const element of elements) {
      if (await element.isDisplayed()) {
        await element.click();
        return;
      }
    }

    throw new Error('No displayed matching element found');
  }

  async openCareers() {
    await this.clickFirstDisplayed(await this.careersLinks);
  }

  async openServices() {
    await this.clickFirstDisplayed(await this.servicesLinks);
  }
}

module.exports = new HomePage();