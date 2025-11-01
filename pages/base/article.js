import { BasePage } from './page.js';

export class ArticlePage extends BasePage {
  constructor(page) {
    super(page);
    
    // Локаторы
    this.articleTitle = page.locator('h1').first();
    this.articleContent = page.locator('.article-content').first();
    this.authorLinks = page.locator('.author');
    // Берем первого автора (основного автора статьи)
    this.articleAuthor = page.locator('.article-meta .author').first();
  }

  async getArticleTitle() {
    if (await this.articleTitle.isVisible()) {
      return await this.articleTitle.textContent();
    }
    return null;
  }

  async getArticleContent() {
    if (await this.articleContent.isVisible()) {
      return await this.articleContent.textContent();
    }
    return null;
  }

  async getAuthorName() {
    if (await this.articleAuthor.isVisible()) {
      return await this.articleAuthor.textContent();
    }
    return null;
  }

  async clickAuthor() {
    if (await this.articleAuthor.isVisible()) {
      await this.articleAuthor.click();
    }
  }
}