// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  // 指定使用 app/ 目录作为源代码目录
  srcDir: 'app/',
  
  // 指定 server 目录（API 路由）在根目录
  serverDir: 'server/'
})
