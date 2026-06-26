import { test, expect } from '@playwright/test';

const BASE = '/portfolio/';

test('hero and nav render', async ({ page }) => {
  await page.goto(BASE);
  await expect(page.locator('.at-nav')).toBeVisible();
  await expect(page.locator('h1').first()).toBeVisible();
});

test('scroll reveal fires for above-fold elements', async ({ page }) => {
  await page.goto(BASE);
  await page.waitForTimeout(500);
  const revealed = await page.locator('[data-reveal][data-revealed]').count();
  expect(revealed).toBeGreaterThan(0);
});

test('rich text renders in About paragraphs', async ({ page }) => {
  await page.goto(BASE);
  const html = await page.locator('.at-about-body p').first().innerHTML();
  expect(html).toContain('<strong>');
  expect(html).toContain('<em>');
});

test('rich text renders in Work bullets', async ({ page }) => {
  await page.goto(BASE);
  await page.locator('.at-job-bullets').first().scrollIntoViewIfNeeded();
  const html = await page.locator('.at-job-bullets li').first().innerHTML();
  expect(html).toContain('<strong>');
});

test('burger menu opens on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(BASE);
  await expect(page.locator('.at-burger')).toBeVisible();
  await page.click('.at-burger');
  await expect(page.locator('.at-mobile-menu--open')).toBeVisible();
});

test('burger menu closes on Escape', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(BASE);
  await page.click('.at-burger');
  await expect(page.locator('.at-mobile-menu--open')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.at-mobile-menu--open')).not.toBeVisible();
});
