class ProductPage {

constructor(page){

this.page = page
this.addToCart = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')
this.cartIcon = page.locator('.shopping_cart_link')

}

async addProductToCart(){

//await this.page.click(this.addToCart,{timeout: 100000 })
await this.addToCart.click()
}

async openCart(){

await this.page.click(this.cartIcon)

}

}

module.exports = ProductPage