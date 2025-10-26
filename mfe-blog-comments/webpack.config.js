const path = require('path');
const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');

const LOCAL_PORT = 3001;
const isProduction = process.env.APP_ENV === 'production';
const publicPath = isProduction
  ? '/aws/dadadev/blog-app/remote/mfe-blog-comments/'
  : 'http://localhost:' + LOCAL_PORT + '/';

console.log('Package is built in', isProduction ? 'production' : 'development');
console.log('Public path:', publicPath);

module.exports = {
  entry: './src/index.js',
  mode: isProduction ? 'production' : 'development',
  devServer: {
    port: LOCAL_PORT,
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
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx'],
  },
  plugins: [
    new webpack.container.ModuleFederationPlugin({
      name: 'blogComments',
      filename: 'remoteEntry.js',
      exposes: {
        './BlogComments': './src/App',
      },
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
    }),
  ],
};
