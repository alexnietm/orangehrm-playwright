import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { usuarioErroneo, usuarioValido } from '../datos/usuarios';

test.describe('Acceso', () => {
  let login: LoginPage;

  test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    await login.abrir();
  });

  test('TC-01: entrar con datos válidos', async ({ page }) => {
    await login.entrar(usuarioValido.usuario, usuarioValido.clave);
    await expect(page).toHaveURL(/dashboard/);
  });

  test('TC-02: clave incorrecta', async ({ page }) => {
    await login.entrar(usuarioErroneo.usuario, usuarioErroneo.clave);
    await expect(login.mensajeError).toHaveText('Invalid credentials');
    await expect(page).toHaveURL(/auth\/login/);
  });

  test('TC-03: cerrar sesión', async ({ page }) => {
    await login.entrar(usuarioValido.usuario, usuarioValido.clave);
    await expect(page).toHaveURL(/dashboard/);
    await login.salir();
    await expect(page).toHaveURL(/auth\/login/);
    await expect(login.botonEntrar).toBeVisible();
  });

  test('TC-07: entrar con los campos vacíos', async ({ page }) => {
    await login.botonEntrar.click();
    await expect(login.avisosObligatorio).toHaveCount(2);
    await expect(page).toHaveURL(/auth\/login/);
  });

  test('TC-08: abrir una página interna sin sesión', async ({ page }) => {
    await page.goto('/web/index.php/pim/viewEmployeeList');
    await expect(page).toHaveURL(/auth\/login/);
    await expect(login.botonEntrar).toBeVisible();
  });
});
