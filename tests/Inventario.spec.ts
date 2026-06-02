import { test, expect } from '@playwright/test';

const LOGIN_URL = '/auth/login';

test('Inventario', async ({ page }) => {
  test.setTimeout(120000);
  await page.goto(LOGIN_URL);
  await page.waitForTimeout(1000);
  await page.getByText('Inventarios').click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'add_circle Nuevo inventario' }).click();
  await page.waitForTimeout(8000);
  await page.locator('#warehouseCode').selectOption('A');
  await page.waitForTimeout(2000);
  await page.getByRole('checkbox', { name: 'Solo artículos con stock' }).check();
  await page.waitForTimeout(2000);
  await page.getByLabel('Grupo').selectOption('534');
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Guardar' }).click();
  await page.waitForTimeout(2000);
  await page.getByRole('button', { name: 'edit' }).nth(1).click();
  await page.getByRole('spinbutton').first().click();
  await page.waitForTimeout(1000);
  await page.getByRole('spinbutton').first().fill('2');
  await page.waitForTimeout(1000);
  await page.getByRole('spinbutton').nth(2).click();
  await page.waitForTimeout(1000);
  await page.getByRole('spinbutton').nth(2).fill('2');
  await page.waitForTimeout(1000);
  await page.getByRole('spinbutton').nth(4).click();
  await page.waitForTimeout(1000);
  await page.getByRole('spinbutton').nth(4).fill('2');
  await page.waitForTimeout(1000);
  await page.getByRole('spinbutton').nth(5).click();
  await page.waitForTimeout(1000);
  await page.getByRole('spinbutton').nth(5).fill('1');
  await page.waitForTimeout(1000);
  await page.getByRole('row', { name: '300524 HARINA RANCHERITA' }).locator('input[type="date"]').fill('2026-05-31');
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Completar con 0\'s' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Guardar' }).click();
  await page.waitForTimeout(3000);
  await page.getByRole('button', { name: 'delete' }).first().click();
  await page.waitForTimeout(2000);
  await page.getByRole('button', { name: 'Aceptar' }).click();
  await page.pause();
});

