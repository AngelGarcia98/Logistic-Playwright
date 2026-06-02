import { test, expect } from '@playwright/test';

const LOGIN_URL = '/auth/login';

test('Usuarios', async ({ page }) => {
  test.setTimeout(120000);
  await page.goto(LOGIN_URL);
  await page.getByPlaceholder('Email').pressSequentially('cdelatorre@tecnolika.com', { delay: 150 });
  await page.getByPlaceholder('Contraseña').pressSequentially('Pea#2024*', { delay: 150 });
   await page.getByRole('button', { name: /iniciar sesión|login|entrar/i }).click();
   await expect(page).not.toHaveURL(LOGIN_URL);
   await page.getByRole('button', { name: 'Configuración' }).click();
   await page.waitForTimeout(1000);
   await page.getByRole('button', { name: 'add_circle Nuevo usuario' }).click();
   await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Nombre' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Nombre' }).press('CapsLock');
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Nombre' }).fill('QATESTER');
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Correo electrónico' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill('correoQA1@gmail.com');
  await page.waitForTimeout(1000);
  await page.getByRole('combobox').selectOption('3fa85f64-5717-4562-b3fc-2c963f66afa6');
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Contraseña', exact: true }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Contraseña', exact: true }).fill('12345678');
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Confirmar contraseña' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Confirmar contraseña' }).fill('12345678');
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Guardar' }).click();

  await page.pause();


  
});

test('Objetivos', async ({ page }) => {
  test.setTimeout(120000);
  await page.goto(LOGIN_URL);
  await page.getByPlaceholder('Email').pressSequentially('cdelatorre@tecnolika.com', { delay: 150 });
  await page.getByPlaceholder('Contraseña').pressSequentially('Pea#2024*', { delay: 150 });
   await page.getByRole('button', { name: /iniciar sesión|login|entrar/i }).click();
   await expect(page).not.toHaveURL(LOGIN_URL);
   await page.getByRole('button', { name: 'Configuración' }).click();
   await page.getByText('Objetivos de evaluaciones').click();
   await page.waitForTimeout(1500);
   await page.getByRole('button', { name: 'add_circle Nuevo Objetivo' }).click();
   await page.waitForTimeout(1000);
   await page.getByRole('textbox', { name: 'Descripción' }).click();
   await page.waitForTimeout(1000);
   await page.getByRole('textbox', { name: 'Descripción' }).press('CapsLock');
   await page.waitForTimeout(1000);
   await page.waitForTimeout(1000);
   await page.getByRole('textbox', { name: 'Descripción' }).fill('T');
   await page.getByRole('textbox', { name: 'Descripción' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Descripción' }).fill('Testing qa');
  await page.waitForTimeout(1000);
  await page.getByRole('combobox').nth(3).selectOption('1');
  await page.waitForTimeout(1000);
  await page.getByRole('combobox').nth(4).selectOption('Q');
  await page.waitForTimeout(1000);
  await page.getByRole('combobox').nth(5).selectOption('2');
  await page.waitForTimeout(1000);
  await page.locator('.placeholder-black.bg-secundaryColor.text-black.w-\\[320px\\].px-5.h-\\[40px\\].border-\\[1px\\].border-mainColor.rounded-\\[4px\\].sm\\:w-\\[400px\\].invalid\\:border-red-500.ng-untouched.ng-pristine').first().selectOption('4');
  await page.waitForTimeout(1000);
  await page.locator('.placeholder-black.bg-secundaryColor.text-black.w-\\[320px\\].px-5.h-\\[40px\\].border-\\[1px\\].border-mainColor.rounded-\\[4px\\].sm\\:w-\\[400px\\].invalid\\:border-red-500.ng-untouched.ng-pristine').selectOption('Lograr');
  await page.waitForTimeout(1000);
  await page.getByPlaceholder('Objetivo').click();
  await page.waitForTimeout(1000);
  await page.getByPlaceholder('Objetivo').fill('80');
  await page.waitForTimeout(1000);
  await page.getByPlaceholder('Peso').click();
  await page.waitForTimeout(1000);
  await page.getByPlaceholder('Peso').fill('5');
  await page.waitForTimeout(1000);
  await page.pause();
  await page.getByRole('button', { name: 'Guardar' }).click();
  await page.waitForTimeout(1000);
   await page.locator('tr:nth-child(16) > .flex > button').first().click();
   await page.waitForTimeout(1000);
  await page.locator('tr:nth-child(2) > .w-1\\/12.px-4 > .flex > .w-2\\/2 > .flex > button').click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Aceptar' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Actualizar' }).click();
  await page.pause();
  
});

test('Personal', async ({ page }) => {
  test.setTimeout(120000);
  await page.goto(LOGIN_URL);
  await page.getByPlaceholder('Email').pressSequentially('cdelatorre@tecnolika.com', { delay: 150 });
  await page.getByPlaceholder('Contraseña').pressSequentially('Pea#2024*', { delay: 150 });
  await page.getByRole('button', { name: /iniciar sesión|login|entrar/i }).click();
  await expect(page).not.toHaveURL(LOGIN_URL);
  await page.getByRole('button', { name: 'Configuración' }).click();
  await page.getByText('Personal').click();
  await page.waitForTimeout(1500);
  await page.getByRole('button', { name: 'add_circle Nuevo empleado' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Nombre' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Nombre' }).press('CapsLock');
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Nombre' }).fill('A');
  await page.getByRole('textbox', { name: 'Nombre' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Nombre' }).fill('Angeltester');
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Correo electrónico' }).click();
  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill('correoQA@gmail.com');
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Teléfono' }).click();
  await page.getByRole('textbox', { name: 'Teléfono' }).fill('4442874691');
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Identificador de nómina' }).click();
  await page.getByRole('textbox', { name: 'Identificador de nómina' }).fill('123456789258369');
  await page.waitForTimeout(1000);
  await page.getByRole('combobox').first().selectOption('Q');
  await page.waitForTimeout(1000);
  await page.getByRole('combobox').nth(1).selectOption('5');
  await page.waitForTimeout(1000);
  await page.getByRole('combobox').nth(2).selectOption('2');
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Guardar' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'edit' }).nth(5).click();
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Teléfono' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Teléfono' }).fill('4442874692');
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Editar' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'delete' }).nth(4).click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Aceptar' }).click();
  await page.pause();

});

test('CrearRuta', async ({ page }) => {
  test.setTimeout(120000);
  await page.goto(LOGIN_URL);
  await page.getByPlaceholder('Email').pressSequentially('cdelatorre@tecnolika.com', { delay: 150 });
  await page.getByPlaceholder('Contraseña').pressSequentially('Pea#2024*', { delay: 150 });
  await page.getByRole('button', { name: /iniciar sesión|login|entrar/i }).click();
  await expect(page).not.toHaveURL(LOGIN_URL);
  await page.getByRole('button', { name: 'Configuración' }).click();
  await page.getByText('Rutas').click();
  await page.waitForTimeout(1500);
  await page.getByRole('button', { name: 'add_circle Nueva Ruta' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Nombre' }).click();
  await page.getByRole('textbox', { name: 'Nombre' }).pressSequentially('Angeltester', { delay: 150 });
  await page.getByRole('combobox').first().selectOption('Local');
  await page.waitForTimeout(500); 
  await page.getByPlaceholder(' Número').pressSequentially('502', { delay: 150 });
  await page.waitForTimeout(600);
  await page.getByRole('button', { name: 'Agregar punto de control' }).click();
  await page.waitForTimeout(800); 
  await page.getByRole('textbox', { name: 'Descripción' }).pressSequentially('RustaTest', { delay: 150 });
  await page.waitForTimeout(600);
  const inputTiempo = page.getByPlaceholder(' Tiempo');
  await inputTiempo.click();
  await page.waitForTimeout(400);
  await inputTiempo.pressSequentially('0830', { delay: 150 });
  await page.waitForTimeout(300);
  await inputTiempo.press('ArrowDown'); 
  await page.waitForTimeout(400);
  await inputTiempo.press('Enter');
  await page.waitForTimeout(500);
  await page.getByRole('combobox').nth(1).selectOption('6');
  await page.waitForTimeout(700);
  await page.getByRole('button', { name: 'Guardar' }).click();
  await page.getByRole('button', { name: 'Siguiente arrow_forward' }).click();
  await page.getByRole('button', { name: 'Siguiente arrow_forward' }).click();
  await page.waitForTimeout(1000)
  await page.getByTitle('Eliminar', { exact: true }).click();
  await page.waitForTimeout(1000)
  await page.getByRole('button', { name: 'Aceptar' }).click();
  
  await page.pause();

});

test('Vehiculos', async ({ page }) => {
  test.setTimeout(120000);
  await page.goto(LOGIN_URL);
  await page.getByPlaceholder('Email').pressSequentially('cdelatorre@tecnolika.com', { delay: 150 });
  await page.getByPlaceholder('Contraseña').pressSequentially('Pea#2024*', { delay: 150 });
  await page.getByRole('button', { name: /iniciar sesión|login|entrar/i }).click();
  await expect(page).not.toHaveURL(LOGIN_URL);
  await page.getByRole('button', { name: 'Configuración' }).click();
  await page.getByText('Vehículos').click();
  await page.waitForTimeout(1500);
  await page.getByText('Nuevo vehículo').click();
  await page.getByPlaceholder(' Número').fill('1000');
  await page.getByRole('textbox', { name: 'Marca' }).fill('KIA');
  await page.getByRole('textbox', { name: 'Modelo' }).fill('SPORTAGE');
  
  // Reemplazamos los selectores genéricos de combobox por búsquedas más estables
  // Nota: Si estos selects tienen un label o un id/name, sería ideal usarlos en lugar de .first()
  await page.getByRole('combobox').first().selectOption('2026');
  await page.getByRole('combobox').nth(1).selectOption('1: 1');
  
  await page.getByRole('textbox', { name: 'Placa' }).fill('VHK-1234');
  await page.getByPlaceholder(' Próximo Servicio (Km)').fill('6000');
  await page.getByPlaceholder(' Rendimiento Mínimo (Km)').fill('52');
  await page.pause();
  await page.getByRole('button', { name: 'Guardar' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: /Filtro/i }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('combobox').selectOption('Marca');
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Escribe para buscar...' }).fill('kia');
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: /search/i }).click(); // Puedes usar /Buscar/i si el icono cambia a texto
  await page.waitForTimeout(1000);
  // 2. Editar el vehículo filtrado
  // Al filtrar por 'kia', asumimos que el resultado correcto estará visible. 
  // Usamos una clase de fila o localizador específico si hay más de un resultado.
  
  await page.getByRole('button', { name: 'edit', exact: true }).click();
  await page.waitForTimeout(1000);
  await page.getByPlaceholder('Próximo Servicio (Km)').click();
  await page.getByPlaceholder('Próximo Servicio (Km)').fill('6001');
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Guardar' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'refresh' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'filter_alt Filtro' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('combobox').selectOption('Modelo');
  await page.getByRole('textbox', { name: 'Escribe para buscar...' }).click();
  await page.getByRole('textbox', { name: 'Escribe para buscar...' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Escribe para buscar...' }).fill('SPORTAGE');
  await page.getByRole('button', { name: 'search' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'delete' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Aceptar' }).click();
  await page.pause();

});