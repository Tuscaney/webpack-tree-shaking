const path = require('path');

module.exports = {
  mode: 'production', // Enables tree shaking
  entry: './src/index.js',
  output: {
    filename: 'main.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true
  }
};
