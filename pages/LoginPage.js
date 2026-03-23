class LoginPage {

constructor(page){

this.page = page
// this.username = '#user-name'
// this.password = '#password'
// this.loginButton = '#login-button'
//sj start
   // Define selectors
this.usernameField = '[data-test="username"]';
this.passwordField = '[data-test="password"]';
this.loginButton = '[data-test="login-button"]';
//sj end


}

async navigate(){

await this.page.goto('https://www.saucedemo.com', {
waitUntil: 'domcontentloaded',
timeout: 100000
})


}

async login(username,password){

//await this.page.fill(this.username, username)
//await this.page.fill(this.password, password)
// Replace basic click/fill with network-aware login
await this.page.fill(this.usernameField, username);
await this.page.fill(this.passwordField, password);
await this.page.click(this.loginButton);
// Wait for navigation to complete
await this.page.waitForURL('**/inventory.html');
//await this.page.click(this.loginButton)
//sj start
// Wait for network request completion after login
// await Promise.all([
//   page.waitForResponse(response => response.url().includes('/inventory') || response.status() === 200),
//   page.click('[data-test="login-button"]')
// ]);

//sj end
}

}

module.exports = LoginPage