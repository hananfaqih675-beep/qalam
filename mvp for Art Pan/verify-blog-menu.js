const { chromium } = require('playwright');
const path = 'file:///C:/Users/pc/Desktop/%D9%85%D9%88%D9%82%D8%B9%D9%8A%20%D9%85%D8%B9%20%D8%A7%D9%84%D9%85%D8%AF%D9%88%D9%86%D8%A9/mvp%20for%20Art%20Pan/blog.html';
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(path);
  const before = await page.$eval('#navLinks', el => el.className);
  await page.click('#mobileMenuBtn');
  const after = await page.$eval('#navLinks', el => el.className);
  const aria = await page.getAttribute('#mobileMenuBtn', 'aria-expanded');
  const count = await page.locator('.blog-card').count();
  console.log('TITLE=' + await page.title());
  console.log('MENU_BEFORE=' + before);
  console.log('MENU_AFTER=' + after);
  console.log('ARIA=' + aria);
  console.log('BLOG_ITEMS=' + count);
  await browser.close();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
