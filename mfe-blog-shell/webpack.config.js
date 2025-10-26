const path = require('path');
const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');

const isProduction = process.env.APP_ENV === 'production';
const publicPath = isProduction
  ? '/aws/dadadev/blog-app/remote/mfe-blog-shell/'
  : 'http://localhost:3000/';
const blogComments = isProduction
  ? 'blogComments@http://localhost/aws/dadadev/blog-app/remote/mfe-blog-comments/remoteEntry.js'
  : 'blogComments@http://localhost:3001/remoteEntry.js';

console.log('Package is built in', isProduction ? 'production' : 'development');
console.log('Public path:', publicPath);
console.log(`Blog comments remote entry: ${blogComments}`);

module.exports = {
  entry: './src/index.js',
  mode: isProduction ? 'production' : 'development',
  devServer: {
    port: 3000,
    hot: true,
    historyApiFallback: true,
  },
  output: {
    path: path.resolve(__dirname, 'dist'),
    publicPath,
    filename: isProduction ? '[name].[contenthash:8].js' : '[name].js',
    chunkFilename: isProduction ? '[name].[contenthash:8].chunk.js' : '[name].chunk.js',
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
            presets: [
              '@babel/preset-env',
              '@babel/preset-react',
              '@babel/preset-typescript',
            ],
          },
        },
      },
      {
        test: /\.css$/,
        use: [
          'style-loader',
          {
            loader: 'css-loader',
            options: {
              modules: false,
              sourceMap: !isProduction,
              importLoaders: 1,
            },
          },
        ],
      },
    ],
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx'],
  },
  plugins: [
    new webpack.container.ModuleFederationPlugin({
      name: 'blogShell',
      filename: 'remoteEntry.js',
      remotes: { blogComments },
      shared: {
        react: {
          singleton: true,
          requiredVersion: '^19.0.0',
        },
        'react-dom': {
          singleton: true,
          requiredVersion: '^19.0.0',
        },
        'react-router-dom': {
          singleton: true,
          requiredVersion: '^7.9.4',
        },
      },
    }),
    new HtmlWebpackPlugin({
      template: './public/index.html',
      minify: isProduction ? {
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
      } : undefined,
    }),
  ],
};