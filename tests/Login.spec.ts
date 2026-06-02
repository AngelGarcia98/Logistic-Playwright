import { test, expect } from '@playwright/test';

const LOGIN_URL = '/auth/login';

test('Login correcto', async ({ page }) => {
  await page.goto(LOGIN_URL);
  await page.getByPlaceholder('Email').pressSequentially('qa1@tecnolika.com', { delay: 150 });
  await page.getByPlaceholder('Contraseña').pressSequentially('administrador123', { delay: 150 });
  await page.getByRole('button', { name: /iniciar sesión|login|entrar/i }).click();
  await expect(page).not.toHaveURL(LOGIN_URL);
});

test('Login negativo - credenciales incorrectas no permiten el acceso', async ({ page }) => {
  await page.goto(LOGIN_URL);
  await page.getByPlaceholder('Email').pressSequentially('usuario_falso@test.com', { delay: 150 });
  await page.getByPlaceholder('Contraseña').pressSequentially('contraseña_incorrecta', { delay: 150 });
  await page.getByRole('button', { name: /iniciar sesión|login|entrar/i }).click();
  // El sistema no debe redirigir fuera del login
  await expect(page).toHaveURL(LOGIN_URL);
});
