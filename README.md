<p align="center"><img src="assets/icon.png" alt="Discord Presence de Germán" width="104" /></p>

<h1 align="center">Discord Presence de Germán</h1>

<p align="center"><strong>Versión personal de Discord Presence para mostrar la actividad de VS Code en Discord, basada en el proyecto de iCrawl.</strong></p>

<p align="center">
  <a href="https://github.com/GermanBartoli/discord-vscode/releases"><img src="https://img.shields.io/github/v/release/GermanBartoli/discord-vscode?label=versi%C3%B3n&amp;style=flat-square&amp;color=344f88" alt="Última versión publicada" /></a>
  <img src="https://img.shields.io/badge/Proyecto-Visual%20Studio%20Code-344f88?style=flat-square" alt="Proyecto · Visual Studio Code" />
  <img src="https://img.shields.io/badge/Funci%C3%B3n-Actividad%20en%20Discord-344f88?style=flat-square" alt="Función · Actividad en Discord" />
  <img src="https://img.shields.io/badge/Funci%C3%B3n-Privacidad-344f88?style=flat-square" alt="Función · Privacidad" />
  <a href="https://github.com/GermanBartoli/discord-vscode"><img src="https://img.shields.io/badge/GitHub-GermanBartoli-181717?logo=github" alt="Repositorio" /></a>
  <a href="https://github.com/GermanBartoli/discord-vscode/actions/workflows/tests.yml"><img src="https://github.com/GermanBartoli/discord-vscode/actions/workflows/tests.yml/badge.svg" alt="Verificaciones" /></a>
</p>

<p align="center">
  <a href="https://github.com/GermanBartoli/discord-vscode/releases">Descargas</a> ·
  <a href="#primeros-pasos">Empezar</a> ·
  <a href="#mapa-del-repositorio">Mapa del repositorio</a> ·
  <a href="#autoría-de-esta-documentación">Autoría</a>
</p>

[Abrir la guía visual de Discord Presence de Germán](docs/readme/guia.svg)

_Esquema de orientación; no representa una captura de la aplicación._

## Primeros pasos

1. Descargá el archivo VSIX de la release estable de este repositorio.
2. En VS Code abrí Extensiones → menú de tres puntos → **Install from VSIX…** y elegí el archivo descargado.
3. Abrí Discord de escritorio y un proyecto. Desde la paleta usá **Enable Discord Presence in the current workspace** o **Reconnect Discord Presence to Discord**.

## Qué cambia en esta versión

Esta distribución se identifica como **Discord Presence de Germán**, con publisher `GermanBartoli` y versión de aplicación 5.9.3. Conserva el proyecto original y sus créditos; los badges de la tienda de iCrawl no representan instalaciones de esta versión personal.

## Uso y privacidad

Permite habilitar o deshabilitar la presencia por espacio de trabajo y personalizar los textos desde la configuración de la extensión. Revisá los nombres de archivos y proyectos que querés mostrar antes de habilitarla. Usá **Disconnect Discord Presence from Discord** para desconectar la presencia.

## Si no conecta

Comprobá que Discord de escritorio esté abierto y usá **Reconnect Discord Presence to Discord**. En Windows ejecutá VS Code y Discord con el mismo nivel de permisos. La comunicación es local; una instalación aislada de Discord puede impedir el acceso al IPC.

## Desarrollo

Usá la versión de pnpm indicada en `package.json` y revisá su política de scripts de dependencias antes de instalar.

```powershell
pnpm install --frozen-lockfile
pnpm run build:check
pnpm run build
```

El build incluye lint y genera la extensión con esbuild. El paquete VSIX debe corresponder a esta distribución personal.

## Proyecto original

Basado en [Discord Presence de iCrawl](https://github.com/iCrawl/discord-vscode), bajo la licencia MIT incluida en el repositorio. Se conservan el autor original y sus colaboradores; Germán Bartoli mantiene esta adaptación personal.

## Mapa del repositorio

- [package.json](package.json)
- [LICENSE](LICENSE)

## Autoría de esta documentación

Repositorio mantenido por [Germán Bartoli](https://github.com/GermanBartoli). Guía revisada y actualizada con **Codex**, coautor de esta actualización documental. Los autores, colaboradores, licencias y recursos de terceros conservan sus créditos originales.

Los commits de esta revisión incluyen `Co-authored-by: Codex <noreply@openai.com>`; esta atribución no modifica la autoría del historial anterior.

<!-- firma-german-bartoli -->
<p align="center">
  <a href="https://germanbartoli.pages.dev/">
    <img src="docs/autor/german-bartoli.webp" alt="German Bartoli — Developer" width="96" height="96" /><br />
    Hecho por Germán Bartoli · Ver portfolio
  </a>
</p>

## Actualizar dependencias

Ejecutar `pnpm dlx npm-check-updates -u --target latest` y `pnpm install`. TypeScript permanece en la versión 6 porque `typescript-eslint` aún no admite la API de TypeScript 7; `.ncurc.json` conserva esa excepción.

## Guías y comunidad

[Guía de uso](GUIA_DE_USO.md) · [Preguntas frecuentes](PREGUNTAS_FRECUENTES.md) · [Cómo colaborar](CONTRIBUTING.md) · [Código de conducta](CODE_OF_CONDUCT.md)
