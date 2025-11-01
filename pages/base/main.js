import { BasePage } from './page.js';

export class MainPage extends BasePage {
  constructor(page) {
    super(page);
    
    // Локаторы
    this.globalFeedTab = page.locator('a').filter({ hasText: 'Global Feed' }).first();
    this.articlePreviews = page.locator('.article-preview');
    this.readMoreButtons = page.getByRole('link').filter({ hasText: 'Read more' });
    this.authorLinks = page.locator('.author');
    this.newArticleButton = page.getByRole('link').filter({ hasText: 'New Article' });
    this.popularTags = page.locator('.tag-pill');
    this.signInLink = page.getByRole('link').filter({ hasText: 'Sign in' });
    this.signUpLink = page.getByRole('link').filter({ hasText: 'Sign up' });
  }

  async goToGlobalFeed() {
    if (await this.globalFeedTab.isVisible()) {
      await this.globalFeedTab.click();
    }
    await this.page.waitForTimeout(1000);
  }

  async openFirstArticle() {
    if (await this.readMoreButtons.first().isVisible()) {
      await this.readMoreButtons.first().click();
    }
  }

  async goToNewArticle() {
    // Кнопка "New Article" доступна только авторизованным пользователям
    // Если не авторизованы, пропускаем
    if (await this.newArticleButton.isVisible()) {
      await this.newArticleButton.click();
    } else {
      console.log('Кнопка "New Article" не найдена - пользователь не авторизован');
      return false;
    }
    return true;
  }

  async getArticleCount() {
    return await this.articlePreviews.count();
  }

  async getPopularTags() {
    const tags = await this.popularTags.allTextContents();
    return tags.filter(tag => tag.trim() !== '');
  }

  async clickTag(tagName) {
    const tag = this.popularTags.filter({ hasText: tagName }).first();
    if (await tag.isVisible()) {
      await tag.click();
    }
  }

  async isUserAuthenticated() {
    return await this.newArticleButton.isVisible();
  }
}