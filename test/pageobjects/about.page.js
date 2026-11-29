const Page = require('./page');

class AboutPage extends Page {
  get heading() {
    return $('//h1');
  }

  async open() {
    await super.open('/about');
  }
}

module.exports = new AboutPage();