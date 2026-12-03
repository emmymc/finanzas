# Finanzas · emmymc

App de finanzas personales en español e inglés.

## Usarla

- **En la web:** https://emmymc.github.io/finanzas/
- **En la computadora (Mac o Windows):** descarga el instalador en
  [Releases](https://github.com/emmymc/finanzas/releases/latest):
  - Mac: [Finanzas-Mac.dmg](https://github.com/emmymc/finanzas/releases/latest/download/Finanzas-Mac.dmg)
  - Windows: [Finanzas-Windows.exe](https://github.com/emmymc/finanzas/releases/latest/download/Finanzas-Windows.exe)

  Los instaladores no están firmados (es gratis así), por eso la primera vez aparece un aviso:
  - **Mac:** Configuración del Sistema → Privacidad y seguridad → *Abrir de todas formas*.
  - **Windows:** en el aviso azul, *Más información* → *Ejecutar de todas formas*.

  La app de computadora abre la versión web en su propia ventana, así que se actualiza sola.
- **En el teléfono:** abre la dirección web y elige *Agregar a pantalla de inicio* (Safari) o *Instalar app* (Chrome).

## Archivos

- `index.html`, `i18n.js`, `sw.js`, `manifest.json`: la app web (GitHub Pages).
- `desktop/`: la app de computadora (Electron). GitHub Actions (`.github/workflows/escritorio.yml`)
  fabrica los instaladores cuando cambia algo en `desktop/`. Para una versión nueva del instalador,
  sube el número de `version` en `desktop/package.json`.
