<template>
  <div class="recipe-detail-container">
    <div class="recipe-detail-content">
      <!-- 加载状态 -->
      <div v-if="pending" class="loading-state">
        <div class="spinner"></div>
        <p>Loading recipe...</p>
      </div>

      <!-- 错误状态 -->
      <div v-else-if="error" class="error-state">
        <div class="error-icon">⚠️</div>
        <h2>Failed to Load</h2>
        <p>{{ error.statusMessage || 'Unable to retrieve recipe information' }}</p>
        <NuxtLink to="/" class="btn-back-home">Return to Home</NuxtLink>
      </div>

      <!-- 菜谱详情 -->
      <div v-else-if="recipe" class="recipe-details">
        <!-- 返回按钮和操作按钮 -->
        <div class="top-actions">
          <NuxtLink to="/" class="back-link">
            ← Back to Recipe Collection
          </NuxtLink>
          <div class="action-buttons">
            <NuxtLink :to="`/recipes/edit/${recipeId}`" class="btn-edit">
              ✏️ Edit
            </NuxtLink>
            <button @click="handleDelete" class="btn-delete">
              🗑️ Delete
            </button>
          </div>
        </div>

        <!-- 主要信息卡片 -->
        <div class="recipe-card">
          <!-- 标题和标签 -->
          <div class="recipe-header">
            <h1 class="recipe-title">{{ recipe.title }}</h1>
            <div class="badges">
              <span class="badge badge-primary">{{ recipe.category }}</span>
              <span class="badge" :class="`badge-${getDifficultyColor(recipe.difficulty)}`">
                {{ recipe.difficulty }}
              </span>
            </div>
          </div>

          <!-- 图片 -->
          <div v-if="recipe.imageUrl" class="recipe-image">
            <img
              :src="recipe.imageUrl"
              :alt="recipe.title"
              @error="onImageError"
            />
          </div>

          <!-- 描述 -->
          <div class="recipe-section section-description">
            <h2 class="section-title">
              <span class="section-icon">📖</span>
              Description
            </h2>
            <p class="description-text">{{ recipe.description }}</p>
          </div>

          <!-- 基本信息 -->
          <div class="recipe-info-grid">
            <div class="info-item">
              <div class="info-icon">⏱️</div>
              <p class="info-label">Cooking Time</p>
              <p class="info-value">{{ recipe.cookingTime }} min</p>
            </div>
            <div class="info-item">
              <div class="info-icon">👥</div>
              <p class="info-label">Servings</p>
              <p class="info-value">{{ recipe.servings }} servings</p>
            </div>
            <div class="info-item">
              <div class="info-icon">👤</div>
              <p class="info-label">Author</p>
              <p class="info-value">{{ recipe.author }}</p>
            </div>
            <div class="info-item">
              <div class="info-icon">📅</div>
              <p class="info-label">Created</p>
              <p class="info-value">{{ formatDate(recipe.createdAt) }}</p>
            </div>
          </div>

          <!-- 配料列表 -->
          <div class="recipe-section section-ingredients">
            <h2 class="section-title">
              <span class="section-icon">🛒</span>
              Ingredients
            </h2>
            <ul class="ingredients-list">
              <li
                v-for="(ingredient, index) in recipe.ingredients"
                :key="index"
                class="ingredient-item"
              >
                <span class="ingredient-check">✓</span>
                <span class="ingredient-text">{{ ingredient }}</span>
              </li>
            </ul>
          </div>

          <!-- 制作步骤 -->
          <div class="recipe-section section-instructions">
            <h2 class="section-title">
              <span class="section-icon">📋</span>
              Cooking Instructions
            </h2>
            <div class="instructions-content">
              <pre class="instructions-text">{{ recipe.instructions }}</pre>
            </div>
          </div>

          <!-- 标签 -->
          <div v-if="recipe.tags && recipe.tags.length > 0" class="recipe-section section-tags">
            <h2 class="section-title">
              <span class="section-icon">🏷️</span>
              Tags
            </h2>
            <div class="tags-list">
              <span
                v-for="tag in recipe.tags"
                :key="tag"
                class="tag"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const router = useRouter()
const recipeId = route.params.id as string

// 获取菜谱数据
const { data, pending, error } = await useFetch(`/api/recipes/${recipeId}`)

const recipe = computed(() => data.value?.data)

// 删除菜谱
const handleDelete = async () => {
  if (!confirm('Are you sure you want to delete this recipe? This action cannot be undone.')) {
    return
  }

  try {
    const { error } = await useFetch(`/api/recipes/${recipeId}`, {
      method: 'DELETE'
    })

    if (error.value) {
      throw new Error(error.value.statusMessage || 'Delete failed')
    }

    alert('✅ Recipe deleted successfully!')
    router.push('/')
  } catch (err: any) {
    console.error('❌ Delete recipe failed:', err)
    alert(`❌ ${err.message || 'Failed to delete recipe'}`)
  }
}

// 难度颜色映射
const getDifficultyColor = (difficulty: string) => {
  const colorMap: Record<string, string> = {
    '简单': 'green',
    '中等': 'yellow',
    '困难': 'red',
    'Easy': 'green',
    'Medium': 'yellow',
    'Hard': 'red'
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

<style scoped>
.recipe-detail-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #fef3c7 0%, #dbeafe 50%, #fce7f3 100%);
  padding: 2rem 1rem;
}

.recipe-detail-content {
  max-width: 900px;
  margin: 0 auto;
}

/* Loading State */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  gap: 1rem;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 4px solid #e5e7eb;
  border-top: 4px solid #3b82f6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loading-state p {
  color: #6b7280;
  font-size: 1.125rem;
}

/* Error State */
.error-state {
  background: white;
  border-radius: 1rem;
  padding: 3rem 2rem;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.error-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.error-state h2 {
  font-size: 1.875rem;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 0.5rem 0;
}

.error-state p {
  color: #6b7280;
  margin-bottom: 1.5rem;
}

.btn-back-home {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background: #3b82f6;
  color: white;
  text-decoration: none;
  border-radius: 0.5rem;
  font-weight: 600;
  transition: all 0.2s;
}

.btn-back-home:hover {
  background: #2563eb;
  transform: translateY(-2px);
}

/* Recipe Details */
.recipe-details {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.top-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.action-buttons {
  display: flex;
  gap: 0.75rem;
}

.btn-edit,
.btn-delete {
  padding: 0.75rem 1.25rem;
  border-radius: 0.75rem;
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  transition: all 0.2s;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.btn-edit {
  background: #3b82f6;
  color: white;
}

.btn-edit:hover {
  background: #2563eb;
  transform: translateY(-2px);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.15);
}

.btn-delete {
  background: #ef4444;
  color: white;
  border: none;
  cursor: pointer;
}

.btn-delete:hover {
  background: #dc2626;
  transform: translateY(-2px);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.15);
}

.back-link {
  display: inline-flex;
  align-items: center;
  padding: 0.75rem 1.25rem;
  background: white;
  color: #374151;
  text-decoration: none;
  border-radius: 0.75rem;
  font-weight: 500;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: all 0.2s;
  align-self: flex-start;
}

.back-link:hover {
  background: #f9fafb;
  transform: translateX(-4px);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

/* Recipe Card */
.recipe-card {
  background: white;
  border-radius: 1.25rem;
  padding: 2.5rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

/* Header */
.recipe-header {
  margin-bottom: 2rem;
}

.recipe-title {
  font-size: 2.5rem;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 1rem 0;
  line-height: 1.2;
}

.badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.badge {
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 600;
}

.badge-primary {
  background: #dbeafe;
  color: #1e40af;
}

.badge-green {
  background: #d1fae5;
  color: #065f46;
}

.badge-yellow {
  background: #fef3c7;
  color: #92400e;
}

.badge-red {
  background: #fee2e2;
  color: #991b1b;
}

/* Image */
.recipe-image {
  width: 100%;
  height: 400px;
  border-radius: 1rem;
  overflow: hidden;
  margin-bottom: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.recipe-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Sections */
.recipe-section {
  margin-bottom: 2rem;
  padding: 1.5rem;
  border-radius: 1rem;
  background: linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%);
}

.section-description {
  background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
}

.section-ingredients {
  background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%);
}

.section-instructions {
  background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
}

.section-tags {
  background: linear-gradient(135deg, #e9d5ff 0%, #d8b4fe 100%);
}

.section-title {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.5rem;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 1.25rem 0;
}

.section-icon {
  font-size: 1.75rem;
}

/* Description */
.description-text {
  font-size: 1.125rem;
  line-height: 1.75;
  color: #374151;
  margin: 0;
}

/* Info Grid */
.recipe-info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 2rem;
}

.info-item {
  text-align: center;
  padding: 1.5rem;
  background: linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%);
  border-radius: 1rem;
  transition: transform 0.2s;
}

.info-item:hover {
  transform: translateY(-4px);
}

.info-icon {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.info-label {
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0 0 0.25rem 0;
}

.info-value {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

/* Ingredients */
.ingredients-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.ingredient-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 1rem;
  background: white;
  border-radius: 0.75rem;
  transition: transform 0.2s;
}

.ingredient-item:hover {
  transform: translateX(4px);
}

.ingredient-check {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  background: #10b981;
  color: white;
  border-radius: 50%;
  font-weight: bold;
  flex-shrink: 0;
}

.ingredient-text {
  font-size: 1rem;
  color: #374151;
  line-height: 1.5;
}

/* Instructions */
.instructions-content {
  background: white;
  border-radius: 0.75rem;
  padding: 1.5rem;
}

.instructions-text {
  white-space: pre-wrap;
  font-family: inherit;
  font-size: 1rem;
  line-height: 1.75;
  color: #374151;
  margin: 0;
}

/* Tags */
.tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.tag {
  padding: 0.5rem 1rem;
  background: white;
  color: #6b7280;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 500;
  transition: all 0.2s;
}

.tag:hover {
  background: #f3f4f6;
  transform: translateY(-2px);
}

/* Responsive */
@media (max-width: 768px) {
  .recipe-detail-container {
    padding: 1rem 0.5rem;
  }

  .recipe-card {
    padding: 1.5rem;
  }

  .recipe-title {
    font-size: 2rem;
  }

  .recipe-image {
    height: 250px;
  }

  .recipe-info-grid {
    grid-template-columns: 1fr;
  }

  .section-title {
    font-size: 1.25rem;
  }

  .info-item {
    padding: 1rem;
  }

  .back-link {
    width: 100%;
    justify-content: center;
  }

  .top-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .action-buttons {
    width: 100%;
  }

  .btn-edit,
  .btn-delete {
    flex: 1;
    justify-content: center;
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  .recipe-info-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>