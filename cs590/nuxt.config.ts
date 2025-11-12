// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxt/ui'
  ],

  runtimeConfig: {
    // 服务器端环境变量
    mongodbUri: process.env.MONGODB_URI
  },

  // 开发服务器配置
  devServer: {
    port: 3000
  }
})
