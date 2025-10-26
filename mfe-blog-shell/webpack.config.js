const path = require('path');
const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');

const publicPath = 'http://localhost:3000/';

const getRemotesEntryUrl = () => {
  const REMOTE_BASE_URL = 'http://localhost';

  return {
    blogComments: 'blogComments@' + REMOTE_BASE_URL + ':3001/remoteEntry.js',
    blogHome: 'blogHome@' + REMOTE_BASE_URL + ':3002/remoteEntry.js',
  };
}

console.log('Public path:', publicPath);
console.log(`Blog remotes entry:`, getRemotesEntryUrl());

module.exports = {
  entry: './src/index.js',
  mode: 'development',
  devServer: { port: 3000, hot: true, historyApiFallback: true, },
  output: {
    path: path.resolve(__dirname, 'dist'),
    publicPath,
    filename: '[name].js',
    chunkFilename: '[name].chunk.js',
    clean: true,
  },
  module: {
    rules: [
      {
        test: /\.(ts|tsx|js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [ '@babel/preset-env', '@babel/preset-react', '@babel/preset-typescript', ],
          },
        },
      },
      {
        test: /\.css$/,
        use: [
          'style-loader',
          {
            loader: 'css-loader',
            options: { modules: false, sourceMap: true, importLoaders: 1, },
          },
        ],
      },
    ],
  },
  resolve: { extensions: ['.ts', '.tsx', '.js', '.jsx'], },
  plugins: [
    new webpack.container.ModuleFederationPlugin({
      name: 'blogShell',
      filename: 'remoteEntry.js',
      remotes: getRemotesEntryUrl(),
      shared: {
        react: { singleton: true, requiredVersion: '^19.0.0', },
        'react-dom': { singleton: true, requiredVersion: '^19.0.0', },
        'react-router-dom': { singleton: true, requiredVersion: '^7.9.4', },
      },
    }),
    new HtmlWebpackPlugin({
      template: './public/index.html',
      minify: {
        removeComments: true,
        collapseWhitespace: true,
        removeRedundantAttributes: true,
        useShortDoctype: true,
        removeEmptyAttributes: true,
        removeStyleLinkTypeAttributes: true,
        keepClosingSlash: true,
        minifyJS: true,
        minifyCSS: true,
        minifyURLs: true,
      },
    }),
  ],
};