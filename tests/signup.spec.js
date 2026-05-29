// tests/signup.spec.js
const { test, expect } = require('@playwright/test');
const { SignUpPage } = require('../pages/signup.page');

test('Registro en demoblaze', async ({ page }) => {
  const signUpPage = new SignUpPage(page);
  
  await signUpPage.openHome('https://www.demoblaze.com/');

  // Usuario dinámico para evitar duplicados
  const username = `user_${Date.now()}`;
  const password = 'Test1234';

  await signUpPage.register(username, password);

  // Validación opcional: esperar alerta
  // (ya se imprime el mensaje en consola desde el listener)
  await page.waitForTimeout(2000);
});
``