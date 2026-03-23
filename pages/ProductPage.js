class ProductPage {

constructor(page){

this.page = page
this.addToCart = page.locator('[data-test="inventory-item-name"]')
//this.cartIcon = page.locator('.shopping_cart_link')
this.cartButton = '.shopping_cart_link'; // Keep as string selector

}

async addProductToCart(){

//await this.page.click(this.addToCart,{timeout: 100000 })
await this.addToCart.click()
}

async openCart(){

//await this.page.click(this.cartIcon)
await this.page.click(this.cartButton); // Now passing string

}

}

module.exports = ProductPage