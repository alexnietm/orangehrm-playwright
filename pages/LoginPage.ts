import { type Locator, type Page, expect } from '@playwright/test';

export class LoginPage {
  readonly usuario: Locator;
  readonly clave: Locator;
  readonly botonEntrar: Locator;
  readonly mensajeError: Locator;
  readonly avisosObligatorio: Locator;
  readonly menuPerfil: Locator;
  readonly opcionSalir: Locator;

  constructor(readonly page: Page) {
    this.usuario = page.locator('input[name="username"]');
    this.clave = page.locator('input[name="password"]');
    this.botonEntrar = page.getByRole('button', { name: 'Login' });
    this.mensajeError = page.locator('.oxd-alert-content-text');
    this.avisosObligatorio = page.getByText('Required', { exact: true });
    this.menuPerfil = page.locator('.oxd-userdropdown-tab');
    this.opcionSalir = page.getByRole('menuitem', { name: 'Logout' });
  }

  async abrir() {
    await this.page.goto('/web/index.php/auth/login');
    await expect(this.botonEntrar).toBeVisible();
  }

  async entrar(usuario: string, clave: string) {
    await this.usuario.fill(usuario);
    await this.clave.fill(clave);
    await this.botonEntrar.click();
  }

  async salir() {
    await this.menuPerfil.click();
    await this.opcionSalir.click();
  }
}
