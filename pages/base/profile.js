import { BasePage } from './page.js';

export class ProfilePage extends BasePage {
  constructor(page) {
    super(page);
    
    this.profileUsername = page.locator('h4').first();
    this.bioText = page.locator('p').first();
    this.myArticlesTab = page.getByRole('link').filter({ hasText: 'My Articles' });
    this.favoritedArticlesTab = page.getByRole('link').filter({ hasText: 'Favorited Articles' });
    this.userArticles = page.locator('.article-preview');
    this.editProfileButton = page.getByRole('link').filter({ hasText: 'Edit Profile Settings' });
  }

  async getUsername() {
    if (await this.profileUsername.isVisible()) {
      return await this.profileUsername.textContent();
    }
    return null;
  }

  async getBio() {
    if (await this.bioText.isVisible()) {
      return await this.bioText.textContent();
    }
    return null;
  }

  async goToMyArticles() {
    if (await this.myArticlesTab.isVisible()) {
      await this.myArticlesTab.click();
    }
  }

  async getArticlesCount() {
    return await this.userArticles.count();
  }

  async isEditProfileVisible() {
    return await this.editProfileButton.isVisible();
  }
}