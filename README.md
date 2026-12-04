# Estudio de bloques Veranda

Editor de programación por bloques que usa la plataforma educativa Veranda. Es una versión modificada del editor de
Scratch 3 de la Scratch Foundation ([`scratch-editor`](https://github.com/scratchfoundation/scratch-editor),
paquete `@scratch/scratch-gui` 15.4.0) y se distribuye, como el original, bajo la **AGPL-3.0** (ver `LICENSE`).

Veranda lo sirve como página estática en un `iframe` de su mismo dominio y se comunica con él **solo por
`postMessage`**. No comparten código.

## Qué cambia respecto al original

| Cambio | Dónde |
|---|---|
| Nombre "Estudio de bloques Veranda"; sin logo, barra de menú, compartir, página del proyecto ni tutoriales | `src/index.jsx`, `src/stubs/`, reemplazos en `webpack.config.js` |
| Proyecto vacío sin el Gato de Scratch (un objeto propio, sin sonidos) | `src/default-project/` |
| Biblioteca Veranda de objetos, disfraces y fondos con arte original (Pixel, cristal, estrella, corazón, globo, cangrejo, flor, los personajes Tlaloc, Yolotzin, Bruno y Koda con su filtro «Personajes Veranda», y 6 fondos) en lugar de la de Scratch; viaja dentro del editor | `src/library/`, reemplazos en `webpack.config.js` |
| Sin biblioteca de sonidos, ni "sorpresa" ni grabar con el micrófono | `patches/@scratch+scratch-gui+15.4.0.patch` |
| Solo las extensiones Música, Lápiz y Makey Makey; la VM rechaza las demás y cualquier extensión por URL | `src/extensions.jsx`, `patches/@scratch+scratch-vm+15.4.0.patch` |
| Sin servidores: almacenamiento sin web stores, sin nube, sin Scratch Link y CSP `connect-src 'self'` | `src/storage.js`, `src/index.html` |
| Textos que nombraban a Scratch o a sus personajes, reescritos | `src/messages.js` |
| Página de créditos | `src/creditos.html` |

Los cambios al código de la Scratch Foundation están en `patches/` (se aplican con `patch-package` al instalar) y
en los módulos que `webpack.config.js` reemplaza al compilar.

## Protocolo con Veranda

Todos los mensajes van entre ventanas del mismo origen; el editor ignora cualquier otro origen o forma.

| Dirección | Mensaje |
|---|---|
| Veranda → editor | `{source: 'veranda', type: 'load', project: ArrayBuffer \| null}` (`null` = proyecto vacío; máximo 10 MB) |
| Veranda → editor | `{source: 'veranda', type: 'get-project', requestId}` |
| editor → Veranda | `{source: 'veranda-estudio', type: 'ready'}` |
| editor → Veranda | `{source: 'veranda-estudio', type: 'loaded' \| 'changed', projectJson}` |
| editor → Veranda | `{source: 'veranda-estudio', type: 'project', requestId, project: ArrayBuffer}` (el `.sb3`) |
| editor → Veranda | `{source: 'veranda-estudio', type: 'error', code: 'load' \| 'save', message}` |

Con `?modo=jugar` abre solo el escenario, para ejecutar un proyecto sin editarlo.

## Compilar

```bash
npm install      # aplica los parches de patches/
npm run build    # deja la página estática en build/web/
```

Veranda copia `build/web/` a su carpeta `public/estudio-bloques/`.

## Marcas

Scratch, el logo de Scratch, el Gato de Scratch, Gobo, Pico, Nano, Tera y Giga son marcas de la Scratch Foundation.
Este proyecto no las usa y no está afiliado ni respaldado por la Scratch Foundation ni por el MIT.
