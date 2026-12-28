# OrangeHRM con Playwright y TypeScript

Proyecto de práctica: 10 casos sobre la demo pública de OrangeHRM. Es la versión en Playwright de mi [proyecto con Cypress](https://github.com/alexnietm/orangehrm-e2e-testing), con 4 casos nuevos.

**Autor:** Mauro Alexander Nieto, QA tester manual en formación en automatización.

**Estado:** 10 de 10 casos pasan contra la demo (28 de diciembre de 2026, Chromium, en [GitHub Actions](https://github.com/alexnietm/orangehrm-playwright/actions/runs/52258661320)). Detalle en [casos-de-prueba.md](casos-de-prueba.md).

## Cómo ejecutarlo

Hace falta Node.js 20 o superior.

```bash
npm install
npx playwright install chromium
npm test
```

| Orden | Para qué |
| :--- | :--- |
| `npm run ver` | Ver el navegador mientras prueba |
| `npm run ui` | Ejecutar los casos uno a uno, paso a paso |
| `npm run informe` | Abrir el último informe |
| `npx playwright test -g "TC-01"` | Ejecutar un solo caso |

## Qué hay aquí

| Carpeta | Contenido |
| :--- | :--- |
| `tests` | Los casos: acceso y empleados |
| `pages` | Los elementos y acciones de cada pantalla |
| `datos` | Usuarios de prueba, públicos en la demo |

## Qué cambia respecto a la versión con Cypress

- Cada caso de empleados crea el suyo. En Cypress, buscar y eliminar dependían de que el alta hubiera pasado antes.
- El borrado se comprueba volviendo a buscar, no solo con el mensaje de éxito.
- No se fuerzan los clics: si algo tapa un botón, la prueba falla.

## Límites

La demo es pública, la usa mucha gente y se reinicia. Un fallo puede deberse a la web y no a un error: hay que repetirlo a mano antes de informar.

He usado IA como apoyo para preparar este proyecto.
