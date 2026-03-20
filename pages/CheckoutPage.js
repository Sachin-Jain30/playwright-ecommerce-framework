class CheckoutPage {

constructor(page){

this.page = page

this.firstName = '#first-name'
this.lastName = '#last-name'
this.postalCode = '#postal-code'

this.continueButton = '#continue'
this.finishButton = '#finish'

}

async enterCustomerInfo(){

await this.page.fill(this.firstName,'John')
await this.page.fill(this.lastName,'Doe')
await this.page.fill(this.postalCode,'12345')

}

async continueCheckout(){

await this.page.click(this.continueButton)

}

async finishCheckout(){

await this.page.click(this.finishButton)

}

}

module.exports = CheckoutPage