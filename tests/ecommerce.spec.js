const { test, expect } = require('@playwright/test');

test('E-commerce flow - Login and Purchase', async ({ page }) => {
  // Increase timeout for this test
  test.setTimeout(60000);
  // Navigate to the login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Login with credentials
  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'learning');
  await page.click('#signInBtn');

  // Wait for the products page to load and become interactive
  await page.waitForURL('**/angularpractice/shop');
  
  // Wait for the product cards to be visible and ensure page is fully loaded
  await page.waitForLoadState('networkidle');
  await page.waitForSelector('.card-body', { state: 'visible' });

  // Log the number of cards found for debugging
  const cards = await page.locator('.card-body').all();
  console.log(`Found ${cards.length} product cards`);

  // Find iPhone X card
  for (const card of cards) {
    const title = await card.locator('h4.card-title').textContent();
    console.log(`Found product: ${title}`);
    if (title.toLowerCase().includes('iphone')) {
      // Wait for button to be clickable
      const button = card.locator('.card-footer button');
      await button.waitFor({ state: 'visible' });
      await button.click();
      console.log('Clicked add to cart button for iPhone');
      break;
    }
  }

  // Click on checkout button (cart link)
  await page.locator('a.nav-link.btn.btn-primary').click();

  // Wait for cart page to load and verify the product
  await page.waitForSelector('.media');
  const cartProduct = page.locator('.media-heading');
  await expect(cartProduct).toContainText('iphone', { ignoreCase: true });

  // Verify cart total is visible
  const cartTotal = page.locator('h3 strong');
  await expect(cartTotal).toBeVisible();
});