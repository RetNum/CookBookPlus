<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Hero 区域 -->
    <div class="bg-gradient-to-r from-primary-500 to-primary-600 text-white py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-5xl font-bold mb-4">菜谱集成中心</h1>
        <p class="text-xl mb-8 text-primary-100">
          发现、创建、分享美味菜谱
        </p>
        <UButton
          to="/recipes/create"
          size="xl"
          color="white"
          variant="solid"
          icon="i-heroicons-plus"
          label="创建你的第一个菜谱"
        />
      </div>
    </div>

    <!-- 菜谱列表区域 -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- 加载状态 -->
      <div v-if="pending" class="flex justify-center items-center min-h-[400px]">
        <UIcon name="i-heroicons-arrow-path" class="animate-spin text-4xl text-primary" />
        <span class="ml-3 text-lg text-gray-600">加载中...</span>
      </div>

      <!-- 错误状态 -->
      <div v-else-if="error" class="text-center py-12">
        <UIcon name="i-heroicons-exclamation-triangle" class="text-6xl text-red-500 mb-4" />
        <h2 class="text-2xl font-bold text-gray-900 mb-2">加载失败</h2>
        <p class="text-gray-600 mb-6">{{ error.statusMessage || '无法获取菜谱列表' }}</p>
        <UButton @click="refresh" label="重试" />
      </div>

      <!-- 空状态 -->
      <div v-else-if="!recipes || recipes.length === 0" class="text-center py-20">
        <UIcon name="i-heroicons-document-text" class="text-6xl text-gray-400 mb-4" />
        <h2 class="text-2xl font-bold text-gray-900 mb-2">还没有菜谱</h2>
        <p class="text-gray-600 mb-6">成为第一个创建菜谱的人吧！</p>
        <UButton
          to="/recipes/create"
          color="primary"
          icon="i-heroicons-plus"
          label="创建菜谱"
        />
      </div>

      <!-- 菜谱网格 -->
      <div v-else>
        <div class="flex justify-between items-center mb-8">
          <h2 class="text-3xl font-bold text-gray-900">所有菜谱</h2>
          <p class="text-gray-600">共 {{ recipes.length }} 个菜谱</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <UCard
            v-for="recipe in recipes"
            :key="recipe._id"
            class="hover:shadow-lg transition-shadow cursor-pointer"
            @click="navigateTo(`/recipes/${recipe._id}`)"
          >
            <!-- 图片 -->
            <div v-if="recipe.imageUrl" class="mb-4">
              <img
                :src="recipe.imageUrl"
                :alt="recipe.title"
                class="w-full h-48 object-cover rounded-lg"
                @error="onImageError"
              />
            </div>
            <div v-else class="mb-4 bg-gray-100 h-48 rounded-lg flex items-center justify-center">
              <UIcon name="i-heroicons-photo" class="text-6xl text-gray-400" />
            </div>

            <!-- 内容 -->
            <div>
              <div class="flex items-start justify-between mb-2">
                <h3 class="text-xl font-semibold text-gray-900 line-clamp-1">
                  {{ recipe.title }}
                </h3>
              </div>

              <p class="text-gray-600 mb-4 line-clamp-2">
                {{ recipe.description }}
              </p>

              <!-- 徽章和信息 -->
              <div class="flex flex-wrap gap-2 mb-4">
                <UBadge :label="recipe.category" color="primary" variant="soft" />
                <UBadge :label="recipe.difficulty" :color="getDifficultyColor(recipe.difficulty)" variant="soft" />
              </div>

              <!-- 元信息 -->
              <div class="flex items-center gap-4 text-sm text-gray-500">
                <div class="flex items-center gap-1">
                  <UIcon name="i-heroicons-clock" />
                  <span>{{ recipe.cookingTime }} 分钟</span>
                </div>
                <div class="flex items-center gap-1">
                  <UIcon name="i-heroicons-user-group" />
                  <span>{{ recipe.servings }} 人份</span>
                </div>
              </div>
            </div>

            <template #footer>
              <div class="flex items-center justify-between text-sm text-gray-500">
                <div class="flex items-center gap-1">
                  <UIcon name="i-heroicons-user" class="text-xs" />
                  <span>{{ recipe.author }}</span>
                </div>
                <span>{{ formatDate(recipe.createdAt) }}</span>
              </div>
            </template>
          </UCard>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// 获取所有菜谱
const { data, pending, error, refresh } = await useFetch('/api/recipes')

const recipes = computed(() => data.value?.data || [])

// 难度颜色映射
const getDifficultyColor = (difficulty: string) => {
  const colorMap: Record<string, string> = {
    '简单': 'green',
    '中等': 'yellow',
    '困难': 'red'
  }
  return colorMap[difficulty] || 'gray'
}

// 格式化日期
const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN', {
    month: 'short',
    day: 'numeric'
  })
}

// 图片加载失败处理
const onImageError = (e: Event) => {
  const target = e.target as HTMLImageElement
  target.style.display = 'none'
}

// SEO 元数据
useHead({
  title: '菜谱集成中心 - 发现美味',
  meta: [
    {
      name: 'description',
      content: '浏览和创建各种美味菜谱'
    }
  ]
})
</script>
