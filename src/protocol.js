// Protocolo postMessage entre Veranda (página padre) y el Estudio de bloques (este iframe, mismo dominio).
//
// Veranda → Estudio  {source: 'veranda', type: 'load', project: ArrayBuffer | null}   (null = proyecto vacío)
//                    {source: 'veranda', type: 'get-project', requestId: string}
// Estudio → Veranda  {source: 'veranda-estudio', type: 'ready'}
//                    {source: 'veranda-estudio', type: 'loaded', projectJson: string}
//                    {source: 'veranda-estudio', type: 'changed', projectJson: string}
//                    {source: 'veranda-estudio', type: 'project', requestId: string, project: ArrayBuffer}
//                    {source: 'veranda-estudio', type: 'error', code: 'load' | 'save', message: string}
export const FROM_VERANDA = 'veranda';
export const FROM_STUDIO = 'veranda-estudio';
export const MAX_PROJECT_BYTES = 10 * 1024 * 1024;

const REQUEST_ID = /^[A-Za-z0-9_-]{1,64}$/;

/** Devuelve el mensaje si es uno válido de Veranda, o null. */
export const parseVerandaMessage = data => {
    if (!data || typeof data !== 'object' || data.source !== FROM_VERANDA) return null;
    if (data.type === 'load') {
        if (data.project === null) return {type: 'load', project: null};
        if (data.project instanceof ArrayBuffer && data.project.byteLength <= MAX_PROJECT_BYTES) {
            return {type: 'load', project: data.project};
        }
        return null;
    }
    if (data.type === 'get-project' && typeof data.requestId === 'string' && REQUEST_ID.test(data.requestId)) {
        return {type: 'get-project', requestId: data.requestId};
    }
    return null;
};
