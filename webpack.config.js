const path = require('path');
const webpack = require('webpack');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const ScratchWebpackConfigBuilder = require('scratch-webpack-configuration');

const GUI = path.join(__dirname, 'node_modules/@scratch/scratch-gui');
const NODE_MODULES = path.join(__dirname, 'node_modules');

const config = new ScratchWebpackConfigBuilder({
    rootPath: __dirname,
    distPath: path.join(__dirname, 'build'),
    publicPath: '',
    enableReact: true,
    enableTs: false,
    shouldSplitChunks: false,
    cssModuleExceptions: [/\.raw\.css$/, /[\/]driver\.js[\/].*\.css$/]
})
    .setTarget('browserslist')
    .merge({
        entry: {editor: './src/index.jsx'},
        output: {assetModuleFilename: 'static/assets/[name].[hash][ext][query]', clean: true},
        performance: {hints: false},
        resolve: {
            // El cÃ³digo fuente de scratch-gui (no su dist), para poder cambiar mÃ³dulos al compilar.
            alias: {'scratch-gui-src': path.join(GUI, 'src')},
            extensions: ['.ts', '.tsx'],
            fallback: {Buffer: require.resolve('buffer/'), stream: require.resolve('stream-browserify')},
            symlinks: false
        }
    })
    .addModuleRule({
        test: /\.[cm]?[jt]sx?$/,
        include: [path.join(GUI, 'src'), path.join(NODE_MODULES, '@scratch/scratch-paint/src')],
        loader: 'babel-loader',
        options: {presets: ['@babel/preset-env', '@babel/preset-react', ['@babel/preset-typescript', {allExtensions: true, isTSX: true}]]}
    })
    .addModuleRule({test: /\.(svg|png|wav|mp3|gif|jpg)$/, resourceQuery: /^$/, type: 'asset'})
    .addPlugin(new webpack.DefinePlugin({
        'process.env.DEBUG': false,
        'process.env.GA_ID': '""',
        'process.env.GTM_ENV_AUTH': '""',
        'process.env.GTM_ID': null
    }))
    .addPlugin(new CopyWebpackPlugin({
        patterns: [
            {from: path.join(NODE_MODULES, 'scratch-blocks/media'), to: 'static/blocks-media/default'},
            {from: path.join(NODE_MODULES, 'scratch-blocks/media'), to: 'static/blocks-media/high-contrast'},
            {from: path.join(GUI, 'src/lib/settings/color-mode/high-contrast/blocks-media'), to: 'static/blocks-media/high-contrast', force: true}
        ]
    }))
    .addPlugin(new webpack.NormalModuleReplacementPlugin(/libraries[\/]decks[\/]index\.jsx$/, path.join(__dirname, 'src/stubs/decks.js')))
    .addPlugin(new webpack.NormalModuleReplacementPlugin(/libraries[\/]decks[\/]translate-image\.js$/, path.join(__dirname, 'src/stubs/translate-image.js')))
    .addPlugin(new webpack.NormalModuleReplacementPlugin(/libraries[\/]extensions[\/]index\.jsx$/, path.join(__dirname, 'src/extensions.jsx')))
    // Biblioteca Veranda (arte propio) en lugar de la de Scratch, y sin sus etiquetas.
    .addPlugin(new webpack.NormalModuleReplacementPlugin(/libraries[\/](sprites|backdrops|costumes)\.json$/, resource => {
        resource.request = path.join(__dirname, `src/library/modules/${path.basename(resource.request, '.json')}.js`);
    }))
    .addPlugin(new webpack.NormalModuleReplacementPlugin(/libraries[\/]sprite-tags(\.js)?$/, path.join(__dirname, 'src/library/modules/sprite-tags.js')))
    .addPlugin(new webpack.NormalModuleReplacementPlugin(/libraries[\/]backdrop-tags(\.js)?$/, path.join(__dirname, 'src/library/modules/tags.js')))
    // Logos de Scratch (barra de menú oculta, modo incrustado y temas): no se distribuyen.
    .addPlugin(new webpack.NormalModuleReplacementPlugin(/(scratch-logo(-android)?|cat_logo|nineties_logo|prehistoric-logo)\.svg$/, path.join(__dirname, 'src/stubs/blank.svg')))
    .addPlugin(new webpack.NormalModuleReplacementPlugin(/generated[\/]microbit-hex-url\.cjs$/, path.join(__dirname, 'src/stubs/microbit-hex-url.cjs')))
    // Proyecto vacío propio (sin el gato) en todos los lugares donde scratch-gui pide el suyo.
    .addPlugin(new webpack.NormalModuleReplacementPlugin(/^(\.\.?\/)+(lib\/)?default-project(\/index(\.ts)?)?$/, resource => {
        if (resource.context.startsWith(path.join(GUI, 'src'))) resource.request = path.join(__dirname, 'src/default-project/index.js');
    }))
    .addPlugin(new HtmlWebpackPlugin({template: 'src/index.html', filename: 'index.html', chunks: ['editor']}))
    .addPlugin(new HtmlWebpackPlugin({template: 'src/creditos.html', filename: 'creditos.html', chunks: [], minify: false}));

module.exports = config.get();
