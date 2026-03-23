const { test, expect } = require('@playwright/test')
const {askClaude, askClaudeYesNo } = require('../../utils/claudeHelper.cjs');

const LoginPage = require('../../pages/LoginPage')
const HomePage = require('../../pages/HomePage')
const ProductPage = require('../../pages/ProductPage')
const CartPage = require('../../pages/CartPage')
const CheckoutPage = require('../../pages/CheckoutPage')

const user = require('../../test-data/userData.json')
const product = require('../../test-data/productData.json')

test('Complete E-commerce Purchase Flow', async ({ page }) => {

const loginPage = new LoginPage(page)
const homePage = new HomePage(page)
const productPage = new ProductPage(page)
const cartPage = new CartPage(page)
const checkoutPage = new CheckoutPage(page)

await loginPage.navigate()

await loginPage.login(
user.user.username,
user.user.password
)

await homePage.selectProduct(product.product.name)
//await page.pause();
await productPage.addProductToCart()

await productPage.openCart()

await cartPage.checkout()

await checkoutPage.enterCustomerInfo()

await checkoutPage.continueCheckout()

await checkoutPage.finishCheckout()

await expect(page.locator('.complete-header'))
.toHaveText('Thank you for your order!')

//SJ start

  // ===== AI-ASSISTED VALIDATION =====
  // Ask Claude to semantically confirm that the page truly represents a successful order
  const bodyText = await page.locator('body').innerText();

  const aiDecision = await askClaudeYesNo(
    `You are QA. Based on the page text below, did checkout succeed and was the order placed?
Respond ONLY YES or NO.
Page content:
${bodyText}`
  );

  expect(aiDecision).toBe('YES');

  // Optional: ask Claude for a 1-line summary for logs (no PII)
  const aiSummary = await askClaude(
    `Summarize the key order confirmation details from this text in one sentence (no PII, no order IDs if present):
${bodyText}`
  );
  console.log('[AI Summary]', aiSummary);
});

// ===== AI FAILURE ANALYSIS HOOK =====
// If the test fails, ask Claude to suggest likely root cause and fixes.
test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus && testInfo.error) {
    let lastPageText = '';
    try {
      lastPageText = await page.locator('body').innerText();
    } catch (e) {
      // page may be closed on failure; ignore
    }

    const analysis = await askClaude(
      `You are a senior QA engineer. Analyze the Playwright failure and propose likely root cause and 2-3 concrete fixes (selectors, waits, flow corrections).

Error message:
${testInfo.error.message}

Stack:
${testInfo.error.stack || '(no stack)'}

Last seen page text:
${lastPageText}`
    );

    console.log('\n===== AI Failure Analysis =====\n' + analysis + '\n================================\n');
  }


//SJ End

})