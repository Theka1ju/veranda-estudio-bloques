// Biblioteca de objetos y fondos Veranda: arte original del curso de Programación Visual (nada de Scratch).
// Reemplaza a scratch-gui/src/lib/libraries/{sprites,backdrops,costumes}.json al compilar (ver webpack.config.js).
// Los SVG viajan dentro del editor: storage.js los guarda en el almacenamiento local y los íconos son data URIs.
import md5 from 'js-md5'; // ya viene con @scratch/scratch-storage, que lo usa para los mismos ids
import pixelParado from '!raw-loader!./pixel-parado.svg?';
import pixelCaminar1 from '!raw-loader!./pixel-caminar-1.svg?';
import pixelCaminar2 from '!raw-loader!./pixel-caminar-2.svg?';
import pixelSaludar from '!raw-loader!./pixel-saludar.svg?';
import cristal from '!raw-loader!./objeto-cristal.svg?';
import estrella from '!raw-loader!./objeto-estrella.svg?';
import corazon from '!raw-loader!./objeto-corazon.svg?';
import globo from '!raw-loader!./objeto-globo.svg?';
import cangrejo from '!raw-loader!./objeto-cangrejo.svg?';
import flor from '!raw-loader!./objeto-flor.svg?';
import islaPlaya from '!raw-loader!./fondo-isla-playa.svg?';
import islaBosque from '!raw-loader!./fondo-isla-bosque.svg?';
import estacion from '!raw-loader!./fondo-estacion.svg?';
import noche from '!raw-loader!./fondo-noche.svg?';
import fiesta from '!raw-loader!./fondo-fiesta.svg?';
import cuadricula from '!raw-loader!./fondo-cuadricula.svg?';
import tlaloc from '!raw-loader!./perro-tlaloc.svg?';
import yolotzin from '!raw-loader!./perro-yolotzin.svg?';
import bruno from '!raw-loader!./perro-bruno.svg?';
import koda from '!raw-loader!./perro-koda.svg?';
import {PERSONAJES_TAG} from './modules/sprite-tags.js';

const encoder = new TextEncoder();
/** id del recurso → bytes del SVG, para storage.js. */
export const libraryAssets = new Map();

/** Disfraz con el centro de rotación en medio del dibujo (los SVG traen width y height). */
const costume = (name, svg, tags) => {
    const data = encoder.encode(svg);
    const assetId = md5(data);
    libraryAssets.set(assetId, data);
    const size = name => Number(svg.match(new RegExp(`${name}="([\\d.]+)"`))[1]);
    return {name, assetId, md5ext: `${assetId}.svg`, dataFormat: 'svg', bitmapResolution: 1, rotationCenterX: size('width') / 2, rotationCenterY: size('height') / 2, tags};
};

const sprite = (name, tags, costumes) => ({name, tags, isStage: false, variables: {}, costumes, sounds: [], blocks: {}});
const single = (name, svg, tags) => sprite(name, tags, [costume(name.toLowerCase(), svg, tags)]);

const PIXEL = ['pixel', 'robot', 'personaje', 'veranda'];
const PERSONAJE = name => [PERSONAJES_TAG, name.toLowerCase(), 'perro', 'personaje', 'veranda'];
export const sprites = [
    sprite('Pixel', PIXEL, [
        costume('parado', pixelParado, PIXEL),
        costume('caminar-1', pixelCaminar1, PIXEL),
        costume('caminar-2', pixelCaminar2, PIXEL),
        costume('saludar', pixelSaludar, PIXEL)
    ]),
    single('Cristal', cristal, ['cristal', 'gema', 'premio']),
    single('Estrella', estrella, ['estrella', 'premio', 'cielo']),
    single('Corazón', corazon, ['corazón', 'vida', 'amor']),
    single('Globo', globo, ['globo', 'fiesta']),
    single('Cangrejo', cangrejo, ['cangrejo', 'animal', 'playa']),
    single('Flor', flor, ['flor', 'planta', 'jardín']),
    single('Tlaloc', tlaloc, PERSONAJE('Tlaloc')),
    single('Yolotzin', yolotzin, PERSONAJE('Yolotzin')),
    single('Bruno', bruno, PERSONAJE('Bruno')),
    single('Koda', koda, PERSONAJE('Koda'))
];

export const backdrops = [
    costume('isla-playa', islaPlaya, ['isla', 'playa', 'mar']),
    costume('isla-bosque', islaBosque, ['isla', 'bosque', 'árboles']),
    costume('estación', estacion, ['estación', 'ciudad', 'tren']),
    costume('noche', noche, ['noche', 'cielo', 'estrellas']),
    costume('fiesta', fiesta, ['fiesta', 'celebración']),
    costume('cuadrícula', cuadricula, ['cuadrícula', 'coordenadas', 'plano'])
];

export const costumes = sprites.flatMap(item => item.costumes);

/** Ícono de la biblioteca sin pedir nada a otro servidor (la CSP del editor permite img data:). */
export const libraryAssetUrl = assetId => {
    const data = libraryAssets.get(assetId);
    return data ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new TextDecoder().decode(data))}` : '';
};
