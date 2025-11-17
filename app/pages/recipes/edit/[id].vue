<template>
  <div class="recipe-create-container">
    <div class="recipe-create-content">
      <!-- Loading State -->
      <div v-if="pending" class="loading-state">
        <div class="spinner"></div>
        <p>Loading recipe...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="error-state">
        <div class="error-icon">⚠️</div>
        <h2>Failed to Load</h2>
        <p>{{ error.statusMessage || 'Unable to load recipe' }}</p>
        <NuxtLink to="/" class="btn-back-home">Return to Home</NuxtLink>
      </div>

      <!-- Page Header -->
      <div v-else class="page-header">
        <div class="header-icon">
          <span>✏️</span>
        </div>
        <h1>Edit Recipe</h1>
        <p>Update your culinary masterpiece</p>
      </div>

      <div v-if="!pending && !error" class="recipe-card">
        <div class="card-header">
          <div class="header-left">
            <span class="icon">📝</span>
            <h2>Recipe Details</h2>
          </div>
          <NuxtLink :to="`/recipes/${recipeId}`" class="back-button">
            ← Back
          </NuxtLink>
        </div>

        <form @submit.prevent="handleSubmit" class="recipe-form">
          <!-- Basic Information Section -->
          <div class="form-section section-green">
            <h3 class="section-title">
              <span class="section-icon">ℹ️</span>
              <span>Basic Information</span>
            </h3>
            
            <div class="form-group">
              <label>Recipe Title *</label>
              <input
                v-model="formData.title"
                type="text"
                placeholder="e.g., Kung Pao Chicken"
                class="form-input"
              />
            </div>

            <div class="form-group">
              <label>Description *</label>
              <textarea
                v-model="formData.description"
                placeholder="Brief introduction of this dish..."
                rows="4"
                class="form-textarea"
              ></textarea>
            </div>
          </div>

          <!-- Classification Section -->
          <div class="form-section section-blue">
            <h3 class="section-title">
              <span class="section-icon">🏷️</span>
              <span>Classification</span>
            </h3>
            
            <div class="form-row">
              <div class="form-group">
                <label>Category *</label>
                <select v-model="formData.category" class="form-select">
                  <option value="" disabled>Please select</option>
                  <option value="Chinese">🥢 Chinese</option>
                  <option value="Western">🍴 Western</option>
                  <option value="Japanese">🍱 Japanese</option>
                  <option value="Korean">🌶️ Korean</option>
                  <option value="Dessert">🍰 Dessert</option>
                  <option value="Beverage">🥤 Beverage</option>
                  <option value="Other">🍽️ Other</option>
                </select>
              </div>

              <div class="form-group">
                <label>Difficulty Level</label>
                <select v-model="formData.difficulty" class="form-select">
                  <option value="Easy">😊 Easy</option>
                  <option value="Medium">🤔 Medium</option>
                  <option value="Hard">😰 Hard</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Time and Servings Section -->
          <div class="form-section section-orange">
            <h3 class="section-title">
              <span class="section-icon">⏱️</span>
              <span>Time & Servings</span>
            </h3>
            
            <div class="form-row">
              <div class="form-group">
                <label>Cooking Time (minutes) *</label>
                <input
                  v-model.number="formData.cookingTime"
                  type="number"
                  placeholder="30"
                  min="1"
                  class="form-input"
                />
              </div>

              <div class="form-group">
                <label>Servings</label>
                <input
                  v-model.number="formData.servings"
                  type="number"
                  placeholder="2"
                  min="1"
                  class="form-input"
                />
              </div>
            </div>
          </div>

          <!-- Ingredients Section -->
          <div class="form-section section-purple">
            <h3 class="section-title">
              <span class="section-icon">🥘</span>
              <span>Ingredients</span>
            </h3>
            
            <div class="form-group">
              <label>Ingredient List *</label>
              <div class="ingredients-list">
                <div
                  v-for="(ingredient, index) in formData.ingredients"
                  :key="index"
                  class="ingredient-item"
                >
                  <input
                    v-model="formData.ingredients[index]"
                    type="text"
                    placeholder="e.g., Chicken breast 300g"
                    class="form-input"
                  />
                  <button
                    type="button"
                    @click="removeIngredient(index)"
                    :disabled="formData.ingredients.length === 1"
                    class="btn-remove"
                  >
                    🗑️
                  </button>
                </div>
                <button
                  type="button"
                  @click="addIngredient"
                  class="btn-add"
                >
                  ➕ Add Ingredient
                </button>
              </div>
            </div>
          </div>

          <!-- Instructions Section -->
          <div class="form-section section-yellow">
            <h3 class="section-title">
              <span class="section-icon">📋</span>
              <span>Cooking Instructions</span>
            </h3>
            
            <div class="form-group">
              <label>Step-by-step guide *</label>
              <textarea
                v-model="formData.instructions"
                placeholder="1. Prepare ingredients...&#10;2. Heat the pan...&#10;3. Cook for 10 minutes...&#10;4. Serve hot and enjoy!"
                rows="8"
                class="form-textarea"
              ></textarea>
            </div>
          </div>

          <!-- Additional Details Section -->
          <div class="form-section section-indigo">
            <h3 class="section-title">
              <span class="section-icon">🖼️</span>
              <span>Additional Details</span>
            </h3>
            
            <div class="form-group">
              <label>Recipe Image (optional)</label>
              <div class="image-upload-area">
                <input
                  type="file"
                  accept="image/*"
                  @change="handleImageUpload"
                  class="file-input"
                  id="imageUpload"
                />
                <label for="imageUpload" class="file-label">
                  <span class="upload-icon">📁</span>
                  <span>{{ imageFileName || 'Choose image from computer' }}</span>
                </label>
                <div v-if="imagePreview" class="image-preview">
                  <img :src="imagePreview" alt="Preview" />
                  <button type="button" @click="removeImage" class="btn-remove-image">
                    ✕ Remove
                  </button>
                </div>
              </div>
            </div>

            <div class="form-group">
              <label>Tags (optional, comma separated)</label>
              <input
                v-model="tagsInput"
                type="text"
                placeholder="e.g., home-style, quick, dinner"
                class="form-input"
              />
            </div>
          </div>

          <!-- Submit Button -->
          <div class="submit-section">
            <button
              type="submit"
              :disabled="isSubmitting"
              class="btn-submit"
            >
              <span v-if="!isSubmitting">✨</span>
              <span>{{ isSubmitting ? 'Updating Recipe...' : 'Update Recipe' }}</span>
              <span v-if="!isSubmitting">🚀</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter()
const route = useRoute()
const recipeId = route.params.id as string

// 获取现有菜谱数据
const { data: recipeData, pending, error } = await useFetch(`/api/recipes/${recipeId}`)

// 表单数据
const formData = ref({
  title: '',
  description: '',
  category: '',
  difficulty: 'Medium',
  cookingTime: null as number | null,
  servings: 2,
  ingredients: [''],
  instructions: '',
  imageUrl: '',
  author: 'Test User'
})

const tagsInput = ref('')
const isSubmitting = ref(false)
const imagePreview = ref('')
const imageFileName = ref('')

// 当数据加载完成后，填充表单
watch(recipeData, (data) => {
  if (data?.data) {
    const recipe = data.data
    formData.value = {
      title: recipe.title || '',
      description: recipe.description || '',
      category: recipe.category || '',
      difficulty: recipe.difficulty || 'Medium',
      cookingTime: recipe.cookingTime || null,
      servings: recipe.servings || 2,
      ingredients: recipe.ingredients?.length ? recipe.ingredients : [''],
      instructions: recipe.instructions || '',
      imageUrl: recipe.imageUrl || '',
      author: recipe.author || 'Test User'
    }
    
    if (recipe.tags?.length) {
      tagsInput.value = recipe.tags.join(', ')
    }
    
    if (recipe.imageUrl) {
      imagePreview.value = recipe.imageUrl
    }
  }
}, { immediate: true })

// 配料管理
const addIngredient = () => {
  formData.value.ingredients.push('')
}

const removeIngredient = (index: number) => {
  if (formData.value.ingredients.length > 1) {
    formData.value.ingredients.splice(index, 1)
  }
}

// 图片上传处理
const handleImageUpload = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  
  if (file) {
    if (file.size > 5 * 1024 * 1024) {
      alert('Image size should be less than 5MB')
      return
    }
    
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file')
      return
    }
    
    imageFileName.value = file.name
    
    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      imagePreview.value = result
      formData.value.imageUrl = result
    }
    reader.readAsDataURL(file)
  }
}

const removeImage = () => {
  imagePreview.value = ''
  imageFileName.value = ''
  formData.value.imageUrl = ''
  const input = document.getElementById('imageUpload') as HTMLInputElement
  if (input) input.value = ''
}

// 表单验证
const validate = (state: any) => {
  const errors = []
  
  if (!state.title?.trim()) {
    errors.push({ path: 'title', message: 'Please enter recipe title' })
  }
  
  if (!state.description?.trim()) {
    errors.push({ path: 'description', message: 'Please enter recipe description' })
  }
  
  if (!state.category) {
    errors.push({ path: 'category', message: 'Please select recipe category' })
  }
  
  if (!state.cookingTime || state.cookingTime < 1) {
    errors.push({ path: 'cookingTime', message: 'Please enter valid cooking time' })
  }
  
  const validIngredients = state.ingredients.filter((i: string) => i.trim())
  if (validIngredients.length === 0) {
    errors.push({ path: 'ingredients', message: 'Please add at least one ingredient' })
  }
  
  if (!state.instructions?.trim()) {
    errors.push({ path: 'instructions', message: 'Please enter cooking instructions' })
  }
  
  return errors
}

// 提交表单
const handleSubmit = async () => {
  const errors = validate(formData.value)
  if (errors.length > 0) {
    const firstError = errors[0]
    alert(`❌ Form Validation Failed\n\n${firstError.message}\n\nPlease fill in all required fields.`)
    return
  }

  isSubmitting.value = true

  try {
    const validIngredients = formData.value.ingredients.filter(i => i.trim())
    
    const tags = tagsInput.value
      ? tagsInput.value.split(',').map(tag => tag.trim()).filter(tag => tag)
      : []

    const payload = {
      ...formData.value,
      ingredients: validIngredients,
      tags
    }

    const { data, error } = await useFetch(`/api/recipes/${recipeId}`, {
      method: 'PUT',
      body: payload
    })

    if (error.value) {
      throw new Error(error.value.statusMessage || error.value.message || 'Update failed')
    }

    if (!data.value?.success) {
      throw new Error(data.value?.message || 'Update failed')
    }

    alert('✅ Recipe updated successfully!')
    
    setTimeout(() => {
      router.push(`/recipes/${recipeId}`)
    }, 500)
    
  } catch (err: any) {
    console.error('❌ Update recipe failed:', err)
    alert(`❌ ${err.message || 'Please check the form and try again'}`)
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
/* 使用与 create.vue 相同的样式 */
.recipe-create-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #ecfdf5 0%, #dbeafe 50%, #ffedd5 100%);
  padding: 2rem 1rem;
}

.recipe-create-content {
  max-width: 900px;
  margin: 0 auto;
}

/* Loading & Error States */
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

.page-header {
  text-align: center;
  margin-bottom: 3rem;
}

.header-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #4ade80 0%, #3b82f6 100%);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin-bottom: 1rem;
}

.header-icon span {
  font-size: 2.5rem;
}

.page-header h1 {
  font-size: 2.5rem;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 0.5rem 0;
}

.page-header p {
  font-size: 1.125rem;
  color: #6b7280;
}

.recipe-card {
  background: white;
  border-radius: 1rem;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem;
  border-bottom: 1px solid #e5e7eb;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.header-left .icon {
  font-size: 1.5rem;
}

.header-left h2 {
  font-size: 1.5rem;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
}

.back-button {
  padding: 0.5rem 1rem;
  background: #f3f4f6;
  color: #374151;
  text-decoration: none;
  border-radius: 0.5rem;
  font-weight: 500;
  transition: all 0.2s;
}

.back-button:hover {
  background: #e5e7eb;
}

.recipe-form {
  padding: 2rem;
}

.form-section {
  padding: 2rem;
  border-radius: 1rem;
  margin-bottom: 1.5rem;
  border: 1px solid;
  transition: box-shadow 0.2s;
}

.form-section:hover {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.section-green {
  background: linear-gradient(135deg, #f0fdf4 0%, #d1fae5 100%);
  border-color: #a7f3d0;
}

.section-blue {
  background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
  border-color: #bfdbfe;
}

.section-orange {
  background: linear-gradient(135deg, #fff7ed 0%, #fed7aa 100%);
  border-color: #fdba74;
}

.section-purple {
  background: linear-gradient(135deg, #faf5ff 0%, #e9d5ff 100%);
  border-color: #d8b4fe;
}

.section-yellow {
  background: linear-gradient(135deg, #fefce8 0%, #fef3c7 100%);
  border-color: #fde68a;
}

.section-indigo {
  background: linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%);
  border-color: #c7d2fe;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.5rem;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 1.5rem 0;
}

.section-icon {
  font-size: 1.75rem;
}

.form-group {
  margin-bottom: 1.25rem;
}

.form-group:last-child {
  margin-bottom: 0;
}

.form-group label {
  display: block;
  font-size: 1rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.5rem;
}

.form-input,
.form-textarea,
.form-select {
  width: 100%;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  border: 2px solid #d1d5db;
  border-radius: 0.5rem;
  background: white;
  transition: all 0.2s;
  font-family: inherit;
}

.form-input:focus,
.form-textarea:focus,
.form-select:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-input:hover,
.form-textarea:hover,
.form-select:hover {
  border-color: #9ca3af;
}

.form-textarea {
  resize: vertical;
  line-height: 1.5;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.ingredients-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.ingredient-item {
  display: flex;
  gap: 0.5rem;
}

.btn-remove {
  padding: 0.75rem 1rem;
  background: #fee2e2;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  font-size: 1.25rem;
  transition: all 0.2s;
  flex-shrink: 0;
}

.btn-remove:hover:not(:disabled) {
  background: #fecaca;
}

.btn-remove:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-add {
  width: 100%;
  padding: 0.75rem;
  background: white;
  border: 2px dashed #3b82f6;
  border-radius: 0.5rem;
  color: #3b82f6;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  margin-top: 0.5rem;
}

.btn-add:hover {
  background: #eff6ff;
  border-color: #2563eb;
}

.image-upload-area {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.file-input {
  display: none;
}

.file-label {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 1.5rem;
  background: white;
  border: 2px dashed #3b82f6;
  border-radius: 0.75rem;
  color: #3b82f6;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.file-label:hover {
  background: #eff6ff;
  border-color: #2563eb;
  transform: translateY(-2px);
}

.upload-icon {
  font-size: 1.5rem;
}

.image-preview {
  position: relative;
  width: 100%;
  max-width: 400px;
  border-radius: 0.75rem;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.image-preview img {
  width: 100%;
  height: auto;
  display: block;
}

.btn-remove-image {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  padding: 0.5rem 1rem;
  background: rgba(239, 68, 68, 0.9);
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-remove-image:hover {
  background: rgba(220, 38, 38, 1);
  transform: scale(1.05);
}

.submit-section {
  margin-top: 2rem;
}

.btn-submit {
  width: 100%;
  padding: 1.25rem;
  font-size: 1.25rem;
  font-weight: bold;
  color: white;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  border: none;
  border-radius: 0.75rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s;
}

.btn-submit:hover:not(:disabled) {
  background: linear-gradient(135deg, #059669 0%, #047857 100%);
  transform: translateY(-2px);
  box-shadow: 0 10px 15px rgba(0, 0, 0, 0.15);
}

.btn-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-submit span {
  font-size: 1.5rem;
}

@media (max-width: 768px) {
  .recipe-create-container {
    padding: 1rem 0.5rem;
  }

  .page-header h1 {
    font-size: 2rem;
  }

  .page-header p {
    font-size: 1rem;
  }

  .header-icon {
    width: 60px;
    height: 60px;
  }

  .header-icon span {
    font-size: 2rem;
  }

  .card-header {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }

  .recipe-form {
    padding: 1rem;
  }

  .form-section {
    padding: 1.25rem;
  }

  .section-title {
    font-size: 1.25rem;
  }

  .form-row {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .btn-submit {
    font-size: 1.125rem;
    padding: 1rem;
  }
}
</style>
