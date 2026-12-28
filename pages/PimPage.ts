import { type Locator, type Page, expect } from '@playwright/test';

export class PimPage {
  readonly nombre: Locator;
  readonly apellido: Locator;
  readonly idEmpleado: Locator;
  readonly botonGuardar: Locator;
  readonly botonBuscar: Locator;
  readonly filas: Locator;
  readonly aviso: Locator;
  readonly avisosObligatorio: Locator;
  readonly sinResultados: Locator;
  readonly confirmarBorrado: Locator;

  constructor(readonly page: Page) {
    this.nombre = page.locator('input[name="firstName"]');
    this.apellido = page.locator('input[name="lastName"]');
    // El campo no tiene nombre propio: se localiza por su etiqueta.
    this.idEmpleado = page
      .locator('.oxd-input-group')
      .filter({ hasText: 'Employee Id' })
      .locator('input');
    this.botonGuardar = page.getByRole('button', { name: 'Save' });
    this.botonBuscar = page.getByRole('button', { name: 'Search' });
    this.filas = page.locator('.oxd-table-card');
    this.aviso = page.locator('.oxd-toast-content');
    this.avisosObligatorio = page.getByText('Required', { exact: true });
    this.sinResultados = page.locator('.orangehrm-horizontal-padding').getByText('No Records Found');
    this.confirmarBorrado = page.getByRole('button', { name: 'Yes, Delete' });
  }

  async abrirLista() {
    await this.page.goto('/web/index.php/pim/viewEmployeeList');
    await expect(this.botonBuscar).toBeVisible();
  }

  async abrirAlta() {
    await this.page.goto('/web/index.php/pim/addEmployee');
    await expect(this.nombre).toBeVisible();
  }

  async crearEmpleado(nombre: string, apellido: string, id: string) {
    await this.abrirAlta();
    await this.nombre.fill(nombre);
    await this.apellido.fill(apellido);
    await this.idEmpleado.fill(id);
    await this.botonGuardar.click();
    await expect(this.aviso).toContainText('Success');
    // Al guardar, la web abre la ficha del empleado nuevo.
    await expect(this.page).toHaveURL(/viewPersonalDetails/);
  }

  async buscarPorId(id: string) {
    await this.abrirLista();
    await this.idEmpleado.fill(id);
    await this.botonBuscar.click();
  }

  fila(id: string): Locator {
    return this.filas.filter({ hasText: id });
  }

  async eliminar(id: string) {
    await this.fila(id).locator('button:has(.bi-trash)').click();
    await this.confirmarBorrado.click();
  }
}
