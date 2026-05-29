const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  use: {
    headless: false,
    slowMo: 3000 // ⬅️ 1 segundo entre acciones
  },
});