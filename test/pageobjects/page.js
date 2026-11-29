class Page {
  async open(path = '') {
    await browser.url(`https://www.epam.com${path}`);
  }
}

module.exports = Page;