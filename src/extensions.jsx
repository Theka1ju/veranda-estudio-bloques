// Biblioteca de extensiones del Estudio de bloques Veranda. Adaptada de
// scratch-gui/src/lib/libraries/extensions/index.jsx (Scratch Foundation, AGPL-3.0): solo deja las
// extensiones que no usan internet, cámara, micrófono ni dispositivos (las mismas que acepta la VM).
import React from 'react';
import {FormattedMessage} from 'react-intl';

import musicIconURL from 'scratch-gui-src/lib/libraries/extensions/music/music.png';
import musicInsetIconURL from 'scratch-gui-src/lib/libraries/extensions/music/music-small.svg';
import penIconURL from 'scratch-gui-src/lib/libraries/extensions/pen/pen.png';
import penInsetIconURL from 'scratch-gui-src/lib/libraries/extensions/pen/pen-small.svg';
import makeymakeyIconURL from 'scratch-gui-src/lib/libraries/extensions/makeymakey/makeymakey.png';
import makeymakeyInsetIconURL from 'scratch-gui-src/lib/libraries/extensions/makeymakey/makeymakey-small.svg';

export default [
    {
        name: (
            <FormattedMessage
                defaultMessage="Music"
                description="Name for the 'Music' extension"
                id="gui.extension.music.name"
            />
        ),
        extensionId: 'music',
        iconURL: musicIconURL,
        insetIconURL: musicInsetIconURL,
        description: (
            <FormattedMessage
                defaultMessage="Play instruments and drums."
                description="Description for the 'Music' extension"
                id="gui.extension.music.description"
            />
        ),
        featured: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="Pen"
                description="Name for the 'Pen' extension"
                id="gui.extension.pen.name"
            />
        ),
        extensionId: 'pen',
        iconURL: penIconURL,
        insetIconURL: penInsetIconURL,
        description: (
            <FormattedMessage
                defaultMessage="Draw with your sprites."
                description="Description for the 'Pen' extension"
                id="gui.extension.pen.description"
            />
        ),
        featured: true
    },
    {
        name: 'Makey Makey',
        extensionId: 'makeymakey',
        collaborator: 'JoyLabz',
        iconURL: makeymakeyIconURL,
        insetIconURL: makeymakeyInsetIconURL,
        description: (
            <FormattedMessage
                defaultMessage="Make anything into a key."
                description="Description for the 'Makey Makey' extension"
                id="gui.extension.makeymakey.description"
            />
        ),
        featured: true
    }
];
