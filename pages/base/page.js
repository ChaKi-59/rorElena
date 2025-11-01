export class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigateTo(path) {
    await this.page.goto(path);
  }

  async getPageTitle() {
    return await this.page.title();
  }

  async waitForLoadState(state = 'load') {
    await this.page.waitForLoadState(state);
  }
}