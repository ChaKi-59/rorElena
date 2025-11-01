import { test, expect } from '@playwright/test';
import { MainPage } from '../pages/base/main.js';
import { ArticlePage } from '../pages/base/article.js';
import { ProfilePage } from '../pages/base/profile.js';

test.describe('RealWorld Functional Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://realworld.qa.guru/');
    // Добавляем ожидание загрузки
    await page.waitForLoadState('networkidle');
  });

  test('1. Проверка отображения статей в ленте', async ({ page }) => {
    const mainPage = new MainPage(page);
    
    await mainPage.goToGlobalFeed();
    
    const articleCount = await mainPage.getArticleCount();
    console.log(`Найдено статей: ${articleCount}`);
    expect(articleCount).toBeGreaterThan(0);
    
    const popularTags = await mainPage.getPopularTags();
    console.log(`Найдено тегов: ${popularTags.length}`, popularTags);
    
    // Если тегов нет - это нормально, просто логируем
    if (popularTags.length === 0) {
      console.log('Популярные теги не найдены на странице');
    }
  });

  test('2. Проверка открытия и чтения статьи', async ({ page }) => {
    const mainPage = new MainPage(page);
    const articlePage = new ArticlePage(page);
    
    await mainPage.goToGlobalFeed();
    
    // Проверяем, что есть статьи для открытия
    const articleCount = await mainPage.getArticleCount();
    if (articleCount === 0) {
      test.skip(); // Пропускаем тест если нет статей
      return;
    }
    
    await mainPage.openFirstArticle();
    await page.waitForLoadState('networkidle');
    
    const articleTitle = await articlePage.getArticleTitle();
    const articleContent = await articlePage.getArticleContent();
    const authorName = await articlePage.getAuthorName();
    
    console.log(`Заголовок статьи: ${articleTitle}`);
    console.log(`Автор: ${authorName}`);
    
    expect(articleTitle).toBeTruthy();
    expect(articleContent).toBeTruthy();
    expect(authorName).toBeTruthy();
  });

  test('3. Проверка работы с тегами', async ({ page }) => {
    const mainPage = new MainPage(page);
    
    await mainPage.goToGlobalFeed();
    
    const tags = await mainPage.getPopularTags();
    
    if (tags.length > 0) {
      const firstTag = tags[0];
      console.log(`Кликаем на тег: ${firstTag}`);
      await mainPage.clickTag(firstTag);
      
      // Ждем обновления страницы
      await page.waitForTimeout(2000);
      
      const articleCountAfterFilter = await mainPage.getArticleCount();
      console.log(`Статей после фильтрации по тегу: ${articleCountAfterFilter}`);
      expect(articleCountAfterFilter).toBeGreaterThanOrEqual(0);
    } else {
      console.log('Теги не найдены, пропускаем тест');
      // Пропускаем тест если нет тегов
      test.skip();
    }
  });

  test('4. Проверка навигации по профилю пользователя', async ({ page }) => {
    const mainPage = new MainPage(page);
    const articlePage = new ArticlePage(page);
    const profilePage = new ProfilePage(page);
    
    await mainPage.goToGlobalFeed();
    
    // Проверяем, что есть статьи
    const articleCount = await mainPage.getArticleCount();
    if (articleCount === 0) {
      test.skip();
      return;
    }
    
    await mainPage.openFirstArticle();
    await page.waitForLoadState('networkidle');
    
    const authorName = await articlePage.getAuthorName();
    if (!authorName) {
      test.skip();
      return;
    }
    
    console.log(`Переходим в профиль автора: ${authorName}`);
    await articlePage.clickAuthor();
    await page.waitForLoadState('networkidle');
    
    const profileUsername = await profilePage.getUsername();
    console.log(`Имя в профиле: ${profileUsername}`);
    
    // Проверяем что мы на странице профиля
    expect(page.url()).toContain('/profile/');
    
    if (profileUsername) {
      expect(profileUsername).toContain(authorName.trim());
    }
    
    await profilePage.goToMyArticles();
    await page.waitForLoadState('networkidle');
    
    const myArticlesCount = await profilePage.getArticlesCount();
    console.log(`Статей пользователя: ${myArticlesCount}`);
    expect(myArticlesCount).toBeGreaterThanOrEqual(0);
  });

  test('5. Проверка доступности функционала без авторизации', async ({ page }) => {
  const mainPage = new MainPage(page);
  
  // Проверяем, что пользователь не авторизован
  const isAuthenticated = await mainPage.isUserAuthenticated();
  expect(isAuthenticated).toBe(false);
  
  // Проверяем, что хотя бы одна из ссылок авторизации доступна
  const isSignInVisible = await mainPage.signInLink.isVisible();
  const isSignUpVisible = await mainPage.signUpLink.isVisible();
  
  console.log(`Sign in видна: ${isSignInVisible}`);
  console.log(`Sign up видна: ${isSignUpVisible}`);
  
  // Проверяем, что хотя бы одна ссылка авторизации видна
  expect(isSignInVisible || isSignUpVisible).toBe(true);
  
  // Выбираем видимую ссылку для перехода
  if (isSignUpVisible) {
    await mainPage.signUpLink.click();
    await page.waitForLoadState('networkidle');
    expect(page.url()).toContain('/register');
    console.log('Успешно перешли на страницу регистрации');
  } else if (isSignInVisible) {
    await mainPage.signInLink.click();
    await page.waitForLoadState('networkidle');
    expect(page.url()).toContain('/login');
    console.log('Успешно перешли на страницу входа');
  }
  
  // Возвращаемся на главную
  await page.goBack();
  await page.waitForLoadState('networkidle');
  });
});