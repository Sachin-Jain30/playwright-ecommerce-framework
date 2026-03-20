const { test, expect } = require('@playwright/test')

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

await productPage.addProductToCart()

await productPage.openCart()

await cartPage.checkout()

await checkoutPage.enterCustomerInfo()

await checkoutPage.continueCheckout()

await checkoutPage.finishCheckout()

await expect(page.locator('.complete-header'))
.toHaveText('Thank you for your order!')

})