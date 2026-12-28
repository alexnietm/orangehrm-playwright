import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PimPage } from '../pages/PimPage';
import { usuarioValido } from '../datos/usuarios';

// Número distinto en cada prueba, para no chocar con otros usuarios de la demo.
// La web admite 10 caracteres como máximo.
const idNuevo = () => `9${Date.now().toString().slice(-8)}`;

test.describe('Empleados', () => {
  let pim: PimPage;

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.abrir();
    await login.entrar(usuarioValido.usuario, usuarioValido.clave);
    await expect(page).toHaveURL(/dashboard/);
    pim = new PimPage(page);
  });

  // Cada prueba crea su propio empleado: se puede ejecutar sola y en cualquier orden.
  test('TC-04: dar de alta un empleado', async () => {
    const id = idNuevo();
    await pim.crearEmpleado('Prueba', 'Playwright', id);
    await pim.buscarPorId(id);
    await expect(pim.fila(id)).toHaveCount(1);
    await expect(pim.fila(id)).toContainText('Playwright');
  });

  test('TC-05: buscar un empleado por su número', async () => {
    const id = idNuevo();
    await pim.crearEmpleado('Busqueda', 'Playwright', id);
    await pim.buscarPorId(id);
    // Solo debe aparecer el empleado buscado.
    await expect(pim.filas).toHaveCount(1);
    await expect(pim.filas).toContainText(id);
  });

  test('TC-06: eliminar un empleado', async () => {
    const id = idNuevo();
    await pim.crearEmpleado('Borrado', 'Playwright', id);
    await pim.buscarPorId(id);
    await pim.eliminar(id);
    await expect(pim.aviso).toContainText('Success');
    await pim.buscarPorId(id);
    await expect(pim.sinResultados).toBeVisible();
    await expect(pim.fila(id)).toHaveCount(0);
  });

  test('TC-09: alta sin apellido', async ({ page }) => {
    await pim.abrirAlta();
    await pim.nombre.fill('SinApellido');
    await pim.botonGuardar.click();
    await expect(pim.avisosObligatorio).toHaveCount(1);
    await expect(page).toHaveURL(/addEmployee/);
  });

  test('TC-10: buscar un número que no existe', async () => {
    await pim.buscarPorId('NOEXISTE99');
    await expect(pim.sinResultados).toBeVisible();
    await expect(pim.filas).toHaveCount(0);
  });
});
