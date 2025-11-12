<template>
  <div class="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-4xl mx-auto">
      <!-- 加载状态 -->
      <div v-if="pending" class="flex justify-center items-center min-h-[400px]">
        <UIcon name="i-heroicons-arrow-path" class="animate-spin text-4xl text-primary" />
      </div>

      <!-- 错误状态 -->
      <UCard v-else-if="error">
        <div class="text-center py-12">
          <UIcon name="i-heroicons-exclamation-triangle" class="text-6xl text-red-500 mb-4" />
          <h2 class="text-2xl font-bold text-gray-900 mb-2">加载失败</h2>
          <p class="text-gray-600 mb-6">{{ error.statusMessage || '无法获取菜谱信息' }}</p>
          <UButton to="/" label="返回首页" />
        </div>
      </UCard>

      <!-- 菜谱详情 -->
      <div v-else-if="recipe" class="space-y-6">
        <!-- 返回按钮 -->
        <UButton
          icon="i-heroicons-arrow-left"
          color="gray"
          variant="ghost"
          to="/"
          label="返回首页"
        />

        <!-- 主要信息卡片 -->
        <UCard>
          <template #header>
            <div class="space-y-4">
              <h1 class="text-3xl font-bold text-gray-900">{{ recipe.title }}</h1>
              <div class="flex flex-wrap gap-2">
                <UBadge :label="recipe.category" color="primary" variant="soft" />
                <UBadge :label="recipe.difficulty" :color="getDifficultyColor(recipe.difficulty)" variant="soft" />
              </div>
            </div>
          </template>

          <!-- 图片 -->
          <div v-if="recipe.imageUrl" class="mb-6">
            <img
              :src="recipe.imageUrl"
              :alt="recipe.title"
              class="w-full h-64 object-cover rounded-lg"
              @error="onImageError"
            />
          </div>

          <!-- 描述 -->
          <div class="mb-6">
            <h2 class="text-xl font-semibold text-gray-900 mb-3">简介</h2>
            <p class="text-gray-700 leading-relaxed">{{ recipe.description }}</p>
          </div>

          <!-- 基本信息 -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
            <div class="text-center">
              <UIcon name="i-heroicons-clock" class="text-2xl text-gray-600 mb-1" />
              <p class="text-sm text-gray-600">烹饪时间</p>
              <p class="text-lg font-semibold">{{ recipe.cookingTime }} 分钟</p>
            </div>
            <div class="text-center">
              <UIcon name="i-heroicons-user-group" class="text-2xl text-gray-600 mb-1" />
              <p class="text-sm text-gray-600">份量</p>
              <p class="text-lg font-semibold">{{ recipe.servings }} 人份</p>
            </div>
            <div class="text-center">
              <UIcon name="i-heroicons-user" class="text-2xl text-gray-600 mb-1" />
              <p class="text-sm text-gray-600">作者</p>
              <p class="text-lg font-semibold">{{ recipe.author }}</p>
            </div>
            <div class="text-center">
              <UIcon name="i-heroicons-calendar" class="text-2xl text-gray-600 mb-1" />
              <p class="text-sm text-gray-600">创建日期</p>
              <p class="text-lg font-semibold">{{ formatDate(recipe.createdAt) }}</p>
            </div>
          </div>

          <!-- 配料列表 -->
          <div class="mb-6">
            <h2 class="text-xl font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <UIcon name="i-heroicons-shopping-cart" />
              配料清单
            </h2>
            <ul class="space-y-2">
              <li
                v-for="(ingredient, index) in recipe.ingredients"
                :key="index"
                class="flex items-start gap-2 p-3 bg-gray-50 rounded-lg"
              >
                <UIcon name="i-heroicons-check-circle" class="text-green-500 mt-0.5 flex-shrink-0" />
                <span class="text-gray-700">{{ ingredient }}</span>
              </li>
            </ul>
          </div>

          <!-- 制作步骤 -->
          <div class="mb-6">
            <h2 class="text-xl font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <UIcon name="i-heroicons-book-open" />
              制作步骤
            </h2>
            <div class="prose prose-gray max-w-none">
              <pre class="whitespace-pre-wrap text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg font-sans">{{ recipe.instructions }}</pre>
            </div>
          </div>

          <!-- 标签 -->
          <div v-if="recipe.tags && recipe.tags.length > 0">
            <h2 class="text-xl font-semibold text-gray-900 mb-3">标签</h2>
            <div class="flex flex-wrap gap-2">
              <UBadge
                v-for="tag in recipe.tags"
                :key="tag"
                :label="tag"
                color="gray"
                variant="soft"
              />
            </div>
          </div>
        </UCard>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const recipeId = route.params.id as string

// 获取菜谱数据
const { data, pending, error } = await useFetch(`/api/recipes/${recipeId}`)

const recipe = computed(() => data.value?.data)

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
    year: 'numeric',
    month: 'long',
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
  title: computed(() => recipe.value ? `${recipe.value.title} - 菜谱详情` : '加载中...'),
  meta: [
    {
      name: 'description',
      content: computed(() => recipe.value?.description || '')
    }
  ]
})
</script>
