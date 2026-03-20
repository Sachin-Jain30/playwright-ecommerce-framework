class HomePage {

constructor(page){

this.page = page
this.productTitle = '.inventory_item_name'

}

async selectProduct(productName){

await this.page.click(`text=${productName}`, { timeout: 100000 })

}

}

module.exports = HomePage