const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  chainWebpack: config => {
    config.module
    .rule('component-path-webpack-loader')
    .test(/\.vue$/)
    .use('component-path-webpack-loader')
      .loader('component-path-loader')
      .end()
  }
})
