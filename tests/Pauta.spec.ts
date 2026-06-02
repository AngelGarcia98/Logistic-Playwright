import { test, expect } from '@playwright/test';

const LOGIN_URL = '/auth/login';

test('CrearPauta', async ({ page }) => {
  await page.goto(LOGIN_URL);

  await page.getByPlaceholder('Email').pressSequentially('cdelatorre@tecnolika.com', { delay: 150 });
  await page.getByPlaceholder('Contraseña').pressSequentially('Pea#2024*', { delay: 150 });

  await page.getByRole('button', { name: /iniciar sesión|login|entrar/i }).click();

  await expect(page).not.toHaveURL(LOGIN_URL);

  await page.getByRole('button', { name: 'local_shipping Programa de' }).click();
  await page.waitForTimeout(1000);

  await page.getByText('Pautas').click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'add_circle Nueva pauta' }).click();

  await page.getByPlaceholder(' Nombre').pressSequentially('Test2', { delay: 150 });
  await page.waitForTimeout(1000);
  await page.getByRole('combobox').first().selectOption('2');
  
  await page.getByRole('combobox').nth(1).selectOption('1: 1');
  await page.getByRole('combobox').nth(2).selectOption('6: 6');
  await page.getByRole('button', { name: 'Guardar' }).click();
 
  
});

test('EliminarPauta', async ({ page }) => {
  await page.goto(LOGIN_URL);
  await page.getByPlaceholder('Email').pressSequentially('cdelatorre@tecnolika.com', { delay: 150 });
  await page.getByPlaceholder('Contraseña').pressSequentially('Pea#2024*', { delay: 150 });
  await page.getByRole('button', { name: /iniciar sesión|login|entrar/i }).click();
  await expect(page).not.toHaveURL(LOGIN_URL);
  await page.getByRole('button', { name: 'local_shipping Programa de' }).click();
  await page.waitForTimeout(1000);
  await page.getByText('Pautas').click();
  await page.waitForTimeout(1000);
  await page.locator('tr:nth-child(10) > .flex > button:nth-child(2)').click();
  await page.getByRole('button', { name: 'Aceptar' }).click();

  
 

});


test('Ruta', async ({ page }) => {

    test.slow();
  await page.goto(LOGIN_URL);

  await page.getByPlaceholder('Email').pressSequentially('cdelatorre@tecnolika.com', { delay: 150 });
  await page.getByPlaceholder('Contraseña').pressSequentially('Pea#2024*', { delay: 150 });

  await page.getByRole('button', { name: /iniciar sesión|login|entrar/i }).click();

  await expect(page).not.toHaveURL(LOGIN_URL);

  await page.getByRole('button', { name: 'local_shipping Programa de' }).click();
  await page.waitForTimeout(2000);

  await page.getByText('Pautas').click();
  await page.waitForTimeout(1000);
  //Ruta
  await page.locator('tr:nth-child(10) > td:nth-child(6) > button').click();
  await page.waitForTimeout(1000);
  await page.getByRole('combobox').selectOption('f72d753c-0e1c-4b3b-aca7-68e9d8c92f85');
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'add_circle Nuevo Registro' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Fecha' }).fill('2026-04-30');
  await page.waitForTimeout(1000);
  await page.getByLabel('Vehículo').selectOption('1: 1');
  await page.waitForTimeout(1000);
  await page.locator('.ng-arrow-wrapper').first().click();
  await page.getByRole('option', { name: '053 ALBERTO PEREZ DE LOS' }).click();
  await page.waitForTimeout(1000);
  await page.locator('div').filter({ hasText: /^Seleccione los pagares$/ }).nth(1).click();
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Buscar...' }).click();
  await page.getByRole('textbox', { name: 'Buscar...' }).fill('11391');
  await page.waitForTimeout(1000);
  await page.locator('div').filter({ hasText: /^11391$/ }).nth(2).click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Siguiente' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('spinbutton', { name: 'Odómetro (km)' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('spinbutton', { name: 'Odómetro (km)' }).fill('21400');
  await page.waitForTimeout(1000);
  await page.getByRole('spinbutton', { name: 'Tanque Inicial (%)' }).click();
  await page.getByRole('spinbutton', { name: 'Tanque Inicial (%)' }).fill('50');
  await page.waitForTimeout(1000);
  await page.locator('#circulation-card').selectOption('1: true');
  await page.waitForTimeout(1000);
  await page.locator('#car-insurance-policy').selectOption('1: true');
  await page.waitForTimeout(1000);
  await page.locator('#tire-pressure-check').selectOption('1: true');
  await page.locator('#car-damage').selectOption('2: false');
  await page.waitForTimeout(1000);
  await page.getByLabel('Póliza de Seguro').selectOption('1: LIMPIO');
   await page.getByRole('button', { name: 'Guardar' }).click();
   await page.waitForTimeout(1000);
  await page.getByText('expand_more').nth(4).click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'delete' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Confirmar eliminación' }).click();
  await page.waitForTimeout(1000);
  await page.pause();

  //Ruta
  
  
    
  
});

function async(arg0: { page: any; }): (args: import("playwright/test").PlaywrightTestArgs & import("playwright/test").PlaywrightTestOptions & import("playwright/test").PlaywrightWorkerArgs & import("playwright/test").PlaywrightWorkerOptions, testInfo: import("playwright/test").TestInfo) => Promise<void> | void {
  throw new Error('Function not implemented.');
}
