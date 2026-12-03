// Proyecto vacío del Estudio de bloques Veranda: escenario en blanco y un objeto propio (sin personajes de Scratch).
// Reemplaza a scratch-gui/src/lib/default-project al compilar (ver webpack.config.js).
import fondo from '!raw-loader!./fondo.svg?';
import bloque from '!raw-loader!./bloque.svg?';

const FONDO = '15f37ae440b58748a8169885bd5123d0';
const BLOQUE = '954acf5398f964d0f6cf8a26a7293afe';

export const projectJson = () => ({
    targets: [
        {
            isStage: true,
            name: 'Stage',
            variables: {'veranda-mi-variable': ['mi variable', 0]},
            lists: {},
            broadcasts: {},
            blocks: {},
            currentCostume: 0,
            costumes: [{assetId: FONDO, name: 'fondo1', md5ext: `${FONDO}.svg`, dataFormat: 'svg', rotationCenterX: 240, rotationCenterY: 180}],
            sounds: [],
            volume: 100
        },
        {
            isStage: false,
            name: 'Objeto1',
            variables: {},
            lists: {},
            broadcasts: {},
            blocks: {},
            currentCostume: 0,
            costumes: [{assetId: BLOQUE, name: 'disfraz1', bitmapResolution: 1, md5ext: `${BLOQUE}.svg`, dataFormat: 'svg', rotationCenterX: 48, rotationCenterY: 48}],
            sounds: [],
            volume: 100,
            visible: true,
            x: 0,
            y: 0,
            size: 100,
            direction: 90,
            draggable: false,
            rotationStyle: 'all around'
        }
    ],
    meta: {semver: '3.0.0', vm: '0.1.0', agent: 'Estudio de bloques Veranda'}
});

const defaultProject = () => {
    const encoder = new TextEncoder();
    return [
        {id: 0, assetType: 'Project', dataFormat: 'JSON', data: JSON.stringify(projectJson())},
        {id: FONDO, assetType: 'ImageVector', dataFormat: 'SVG', data: encoder.encode(fondo)},
        {id: BLOQUE, assetType: 'ImageVector', dataFormat: 'SVG', data: encoder.encode(bloque)}
    ];
};

export default defaultProject;
