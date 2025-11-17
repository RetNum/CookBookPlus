<template>
  <div class="recipes-container">
    <!-- 页面标题和操作栏 -->
    <header class="page-header">
      <h1>Recipe Collection</h1>
      <NuxtLink to="/recipes/create" class="btn-create">
        <span class="icon">+</span>
        Create New Recipe
      </NuxtLink>
    </header>

    <!-- 加载状态 -->
    <div v-if="pending" class="loading">
      <div class="spinner"></div>
      <p>Loading recipes...</p>
    </div>

    <!-- 错误状态 -->
    <div v-else-if="error" class="error-message">
      <p>❌ Loading failed: {{ error.message }}</p>
      <button @click="refresh()" class="btn-retry">Retry</button>
    </div>

    <!-- 空状态 -->
    <div v-else-if="!recipes || recipes.length === 0" class="empty-state">
      <div class="empty-icon">🍳</div>
      <h2>No Recipes Yet</h2>
      <p>Create your first recipe now!</p>
      <NuxtLink to="/recipes/create" class="btn-primary">
        Create Recipe
      </NuxtLink>
    </div>

    <!-- 菜谱卡片列表 -->
    <div v-else class="recipes-grid">
      <div 
        v-for="recipe in recipes" 
        :key="recipe._id" 
        class="recipe-card"
      >
        <NuxtLink :to="`/recipes/${recipe._id}`" class="card-link">
          <!-- 菜谱图片 -->
          <div class="card-image">
            <img 
              :src="recipe.image || '/placeholder-recipe.jpg'" 
              :alt="recipe.title"
              @error="handleImageError"
            />
            <!-- 难度标签 -->
            <span v-if="recipe.difficulty" class="badge-difficulty" :class="`difficulty-${recipe.difficulty}`">
              {{ getDifficultyText(recipe.difficulty) }}
            </span>
          </div>

          <!-- 菜谱信息 -->
          <div class="card-content">
            <h3 class="card-title">{{ recipe.title }}</h3>
            <p class="card-description">
              {{ truncateText(recipe.description, 100) }}
            </p>

            <!-- 菜谱元数据 -->
            <div class="card-meta">
              <div class="meta-item">
                <span class="icon">⏱️</span>
                <span>{{ recipe.cookingTime || 'N/A' }} min</span>
              </div>
              <div class="meta-item">
                <span class="icon">👥</span>
                <span>{{ recipe.servings || 'N/A' }} servings</span>
              </div>
            </div>

            <!-- 标签 -->
            <div v-if="recipe.tags && recipe.tags.length > 0" class="card-tags">
              <span 
                v-for="tag in recipe.tags.slice(0, 3)" 
                :key="tag" 
                class="tag"
              >
                {{ tag }}
              </span>
              <span v-if="recipe.tags.length > 3" class="tag-more">
                +{{ recipe.tags.length - 3 }}
              </span>
            </div>
          </div>
        </NuxtLink>
      </div>
    </div>

    <!-- 分页或加载更多 (可选功能) -->
    <div v-if="recipes && recipes.length > 0" class="pagination">
      <p class="results-count">Total {{ recipes.length }} recipes</p>
    </div>
  </div>
</template>

<script setup lang="ts">
// 定义菜谱类型接口
interface Recipe {
  _id: string
  title: string
  description: string
  image?: string
  cookingTime?: number
  servings?: number
  difficulty?: 'easy' | 'medium' | 'hard'
  tags?: string[]
  ingredients?: string[]
  instructions?: string[]
  createdAt?: string
  updatedAt?: string
}

// 设置页面元数据
useHead({
  title: 'Recipe Collection - Home',
  meta: [
    { name: 'description', content: 'Browse and discover delicious recipes' }
  ]
})

// 调用后端 API 获取所有菜谱
// useFetch 是 Nuxt 3 提供的数据获取组合式函数
// 关键配置：
// 1. key: 缓存键，避免重复请求
// 2. 使用相对路径 /api/recipes，Nuxt 会自动处理
const { data: apiResponse, pending, error, refresh } = await useFetch<{
  success: boolean
  data: Recipe[]
  pagination: any
}>('/api/recipes', {
  key: 'recipes-list',  // 添加唯一的缓存键
  // 可以添加查询参数，例如分页、排序等
  // query: { page: 1, limit: 10, sort: 'createdAt' }
})

// 从 API 响应中提取菜谱数据
const recipes = computed(() => apiResponse.value?.data || [])

console.log('📊 API 响应:', apiResponse.value)
console.log('📋 菜谱数据:', recipes.value)

// 工具函数：截断文本
const truncateText = (text: string, maxLength: number): string => {
  if (!text) return ''
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

// 工具函数：获取难度文本
const getDifficultyText = (difficulty: string): string => {
  const difficultyMap: Record<string, string> = {
    'easy': 'Easy',
    'medium': 'Medium',
    'hard': 'Hard'
  }
  return difficultyMap[difficulty] || difficulty
}

// 处理图片加载错误
const handleImageError = (event: Event) => {
  const target = event.target as HTMLImageElement
  target.src = '/placeholder-recipe.jpg'
}
</script>

<style scoped>
/* 容器样式 */
.recipes-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

/* 页面头部 */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.page-header h1 {
  font-size: 2.5rem;
  color: #2c3e50;
  margin: 0;
}

.btn-create {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: #42b983;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-create:hover {
  background: #359268;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(66, 185, 131, 0.3);
}

.btn-create .icon {
  font-size: 1.5rem;
  line-height: 1;
}

/* 加载状态 */
.loading {
  text-align: center;
  padding: 4rem 2rem;
}

.spinner {
  width: 50px;
  height: 50px;
  margin: 0 auto 1rem;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #42b983;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 错误状态 */
.error-message {
  text-align: center;
  padding: 2rem;
  background: #fff3f3;
  border: 2px solid #ff6b6b;
  border-radius: 8px;
  margin: 2rem 0;
}

.error-message p {
  color: #c92a2a;
  margin-bottom: 1rem;
}

.btn-retry {
  padding: 0.5rem 1.5rem;
  background: #ff6b6b;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.3s ease;
}

.btn-retry:hover {
  background: #ee5a52;
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 4rem 2rem;
}

.empty-icon {
  font-size: 5rem;
  margin-bottom: 1rem;
}

.empty-state h2 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.empty-state p {
  color: #7f8c8d;
  margin-bottom: 2rem;
}

.btn-primary {
  display: inline-block;
  padding: 0.75rem 2rem;
  background: #42b983;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  background: #359268;
  transform: translateY(-2px);
}

/* 菜谱网格布局 */
.recipes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

/* 菜谱卡片 */
.recipe-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.recipe-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.card-link {
  text-decoration: none;
  color: inherit;
  display: block;
}

/* 卡片图片 */
.card-image {
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
  background: #f8f9fa;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.recipe-card:hover .card-image img {
  transform: scale(1.05);
}

.badge-difficulty {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
  background: rgba(255, 255, 255, 0.9);
}

.difficulty-easy {
  color: #42b983;
}

.difficulty-medium {
  color: #ff9800;
}

.difficulty-hard {
  color: #ff6b6b;
}

/* 卡片内容 */
.card-content {
  padding: 1.5rem;
}

.card-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #2c3e50;
  margin: 0 0 0.5rem 0;
  line-height: 1.3;
}

.card-description {
  color: #7f8c8d;
  font-size: 0.9rem;
  line-height: 1.5;
  margin: 0 0 1rem 0;
  min-height: 3rem;
}

/* 卡片元数据 */
.card-meta {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #ecf0f1;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.875rem;
  color: #7f8c8d;
}

.meta-item .icon {
  font-size: 1rem;
}

/* 标签 */
.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  padding: 0.25rem 0.75rem;
  background: #ecf0f1;
  color: #2c3e50;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 500;
}

.tag-more {
  padding: 0.25rem 0.75rem;
  background: #bdc3c7;
  color: white;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 500;
}

/* 分页 */
.pagination {
  text-align: center;
  padding: 2rem 0;
  border-top: 1px solid #ecf0f1;
}

.results-count {
  color: #7f8c8d;
  font-size: 0.9rem;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .recipes-container {
    padding: 1rem;
  }

  .page-header h1 {
    font-size: 2rem;
  }

  .recipes-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}
</style>
