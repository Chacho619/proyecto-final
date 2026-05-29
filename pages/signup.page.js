// pages/signup.page.js
class SignUpPage {
  constructor(page) {
    this.page = page;

    // Selectores
    this.signUpBtn = '#signin2';
    this.usernameInput = '#sign-username';
    this.passwordInput = '#sign-password';
    this.submitBtn = 'button[onclick="register()"]';
    this.modal = '#signInModal';
  }

  async openHome(url) {
    await this.page.goto(url);
  }

  async openSignUpModal() {
    await this.page.click(this.signUpBtn);
    await this.page.waitForSelector(this.modal, { state: 'visible' });
  }

  async enterUsername(username) {
    await this.page.fill(this.usernameInput, username);
  }

  async enterPassword(password) {
    await this.page.fill(this.passwordInput, password);
  }

  async clickSignUp() {
    await this.page.click(this.submitBtn);
  }

  async handleAlert() {
    this.page.on('dialog', async (dialog) => {
      console.log(`Mensaje alerta: ${dialog.message()}`);
      await dialog.accept();
    });
  }

  async register(username, password) {
    await this.openSignUpModal();
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.handleAlert();
    await this.clickSignUp();
  }
}

module.exports = { SignUpPage };