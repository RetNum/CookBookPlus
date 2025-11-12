<template>
  <div class="min-h-screen bg-gray-50">
    <!-- 导航栏 -->
    <header class="bg-white shadow-sm sticky top-0 z-50">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center gap-2">
            <UIcon name="i-heroicons-book-open" class="text-2xl text-primary" />
            <NuxtLink to="/" class="text-xl font-bold text-gray-900 hover:text-primary transition">
              菜谱集成中心
            </NuxtLink>
          </div>
          
          <div class="flex items-center gap-4">
            <UButton
              to="/recipes/create"
              color="primary"
              icon="i-heroicons-plus"
              label="创建菜谱"
            />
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
    <footer class="bg-white border-t border-gray-200 mt-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p class="text-center text-gray-600">
          © 2025 菜谱集成中心 | CS590 Final Project
        </p>
      </div>
    </footer>
  </div>
</template>
