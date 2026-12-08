# Finanzas · emmymc

App de finanzas personales en español e inglés.

## Usarla

- **En la web:** https://emmymc.github.io/finanzas/
- **En la computadora o en Android:** descarga el instalador en
  [Releases](https://github.com/emmymc/finanzas/releases/latest):
  - Mac: [Finanzas-Mac.dmg](https://github.com/emmymc/finanzas/releases/latest/download/Finanzas-Mac.dmg)
  - Windows: [Finanzas-Windows.exe](https://github.com/emmymc/finanzas/releases/latest/download/Finanzas-Windows.exe)
  - Android: [Finanzas-Android.apk](https://github.com/emmymc/finanzas/releases/latest/download/Finanzas-Android.apk)

  Los instaladores no están firmados (es gratis así), por eso la primera vez aparece un aviso:
  - **Mac:** Configuración del Sistema → Privacidad y seguridad → *Abrir de todas formas*.
  - **Windows:** en el aviso azul, *Más información* → *Ejecutar de todas formas*.
  - **Android:** permite instalar apps de esa fuente (navegador o Archivos) y toca *Instalar*.

  Las apps de computadora y Android abren la versión web en su propia ventana, así que se actualiza sola.
- **En iPhone:** abre la dirección web en Safari → *Compartir* → *Agregar a pantalla de inicio*. La app muestra un aviso que lo explica.

## Invitar a alguien

Comparte **https://emmymc.github.io/finanzas/invitar/**: la página detecta si la persona abre desde iPhone, Android, Mac o Windows y le muestra cómo instalarla. Al pegar el enlace en WhatsApp sale con vista previa.

Para compartir como imagen (con código QR a esa página): `invitar/tarjeta.png` (español) e `invitar/tarjeta-en.png` (inglés).

## Archivos

- `index.html`, `i18n.js`, `sw.js`, `manifest.json`: la app web (GitHub Pages).
- `desktop/`: la app de computadora (Electron). `android/`: la app de Android (WebView).
  GitHub Actions (`.github/workflows/apps.yml`) fabrica los instaladores cuando cambia algo en esas
  carpetas. Para una versión nueva, sube el número de `version` en `desktop/package.json`.
