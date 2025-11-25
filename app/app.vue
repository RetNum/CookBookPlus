<template>
  <div class="min-h-screen">
    <!-- 导航栏 -->
    <header class="bg-white shadow-sm sticky top-0 z-50">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center gap-2">
            <UIcon name="i-heroicons-book-open" class="text-2xl text-primary" />
            <NuxtLink to="/" class="text-xl font-bold text-gray-900 hover:text-primary transition">
              Recipe Collection
            </NuxtLink>
          </div>

          <div class="flex items-center gap-4">
            <!-- 登录状态下显示用户信息和创建按钮 -->
            <template v-if="loggedIn">
              <UButton
                to="/recipes/create"
                color="primary"
                icon="i-heroicons-plus"
                label="Create Recipe"
              />
              <div class="flex items-center gap-2">
                <img
                  v-if="user?.avatar_url"
                  :src="user.avatar_url"
                  :alt="user.name"
                  class="w-8 h-8 rounded-full"
                />
                <div class="flex flex-col">
                  <span class="text-sm text-gray-700">{{ user?.name }}</span>
                  <UBadge
                    v-if="user?.role === 'admin'"
                    color="error"
                    size="xs"
                    variant="soft"
                  >
                    Admin
                  </UBadge>
                </div>
              </div>
              <UButton
                color="neutral"
                variant="ghost"
                icon="i-heroicons-arrow-right-on-rectangle"
                label="Logout"
                @click="logout"
              />
            </template>
            <!-- 未登录显示登录按钮 -->
            <template v-else>
              <UButton
                color="primary"
                icon="i-heroicons-arrow-left-on-rectangle"
                label="Login with GitLab"
                @click="loginWithGitLab"
              />
            </template>
          </div>
        </div>
      </nav>
    </header>

    <!-- 主内容区域 -->
    <main>
      <NuxtRouteAnnouncer />
      <NuxtPage />
    </main>

    <!-- 页脚 -->
    <footer class="bg-white bg-opacity-80 backdrop-blur-sm border-t border-gray-200 mt-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p class="text-center text-gray-600">
          © 2025 Recipe Collection | CS590 Final Project
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
// 使用 nuxt-auth-utils 提供的 composable
const { loggedIn, user, clear } = useUserSession()

// 登录 - 重定向到 GitLab OAuth
function loginWithGitLab() {
  navigateTo('/auth/gitlab', { external: true })
}

// 登出
async function logout() {
  await clear()
  navigateTo('/')
}
</script>
