// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  // 指定使用 app/ 目录作为源代码目录
  srcDir: 'app/',
  
  // 指定 server 目录（API 路由）在根目录
  serverDir: 'server/',

  modules: [
    '@nuxt/ui',
    'nuxt-auth-utils'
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
