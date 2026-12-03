// Almacenamiento sin servidores: los recursos vienen dentro del .sb3 que manda Veranda, del proyecto vacío
// o de la biblioteca Veranda (src/library).
// No hay web stores, así que el editor nunca pide nada a assets.scratch.mit.edu ni a otro host.
import {ScratchStorage} from '@scratch/scratch-storage';
import defaultProject from './default-project';
import {libraryAssets, libraryAssetUrl} from './library';

export class VerandaStorage {
    constructor () {
        this.scratchStorage = new ScratchStorage();
        for (const asset of defaultProject()) {
            this.scratchStorage.builtinHelper._store(
                this.scratchStorage.AssetType[asset.assetType],
                this.scratchStorage.DataFormat[asset.dataFormat],
                asset.data,
                asset.id
            );
        }
        const {AssetType, DataFormat} = this.scratchStorage;
        for (const [id, data] of libraryAssets) this.scratchStorage.builtinHelper._store(AssetType.ImageVector, DataFormat.SVG, data, id);
    }

    getLibraryAssetUrl (assetId) {
        return libraryAssetUrl(assetId);
    }

    // Veranda guarda el proyecto por postMessage; el editor no sube nada por su cuenta.
    saveProject () {
        return Promise.reject(new Error('El Estudio de bloques Veranda no guarda en servidores.'));
    }
}
