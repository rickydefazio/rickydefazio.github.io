import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('keyboard filters and section navigation', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await page.getByText('View work').click();
  await expect(page.locator('#portfolio')).toBeInViewport();
  const cards = page.locator('.project');
  const total = await cards.count();
  for (const filter of ['Client', 'Personal', 'All']) {
    const expected = filter === 'All' ? total : await page.locator('[data-category="' + filter + '"]').count();
    const button = page.getByRole('button', { name: filter, exact: true });
    await button.press('Enter');
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    const visible = page.locator('.project:visible');
    await expect(visible).toHaveCount(expected);
    for (const card of await visible.all()) {
      if (filter !== 'All') await expect(card).toHaveAttribute('data-category', filter);
    }
  }
  for (const section of ['about-me', 'contact', 'home']) {
    await page.locator('header a[href="/#' + section + '"]').click();
    await expect(page).toHaveURL('/#' + section);
    await expect(page.locator('#' + section)).toBeInViewport();
  }
  await expect(page.locator('a[href^="mailto:"]')).toBeVisible();
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('project pages, responsive layout and accessibility', async ({ page }, info) => {
  await page.goto('/');
  const routes = await page.locator('.project').evaluateAll(cards => cards.map(card => card.getAttribute('href')!));
  expect(routes.length).toBeGreaterThan(0);
  for (const route of ['/', ...routes]) {
    const response = await page.goto(route);
    expect(response?.ok()).toBeTruthy();
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map(img => {
        img.loading = 'eager';
        return img.decode();
      }));
    });
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    if (route !== '/') {
      await expect(page.getByText('Visit site')).toHaveAttribute('href', /^https:/);
      await expect(page.getByText('All work')).toHaveAttribute('href', '/#portfolio');
    }
    for (const width of [1440, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(overflow, route + ' at ' + width).toBe(0);
      if ([1440, 390].includes(width)) {
        if (route === '/') {
          for (const id of ['home', 'portfolio', 'about-me', 'contact']) {
            await page.evaluate(id => document.getElementById(id)?.scrollIntoView(), id);
            await page.screenshot({ path: info.outputPath(id + '-' + width + '.png') });
          }
          await page.evaluate(() => scrollTo(0, 0));
        }
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect.soft(violations.map(v => [v.id, v.nodes.map(n => n.target)]), route).toEqual([]);
      }
    }
  }
});

test('all projects remain available without JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await page.goto('/#portfolio');
  await expect(page.locator('#filters')).toBeHidden();
  await expect(page.locator('.project:visible')).toHaveCount(await page.locator('.project').count());
  await page.locator('.project').first().click();
  await expect(page.getByText('Visit site')).toBeVisible();
  await page.close();
});
