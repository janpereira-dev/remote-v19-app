const { withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'remoteV19App',
  filename: 'remoteEntry.js',
  library: { type: 'module'},
  exposes: {
    './GridWebComponent': './src/bootstrap-grid-wc.ts'
  },
  // No compartimos dependencias entre host/remoto; cada app trae su runtime
  shared: {},
});
