<template>
  <div class="min-h-screen py-12 px-4 sm:px-6 lg:px-8" style="background: linear-gradient(135deg, #ecfdf5 0%, #dbeafe 50%, #ffedd5 100%);">
    <div class="max-w-5xl mx-auto">
      <!-- Page Header -->
      <div class="mb-10 text-center">
        <div class="inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 shadow-lg" style="background: linear-gradient(135deg, #4ade80 0%, #3b82f6 100%);">
          <span class="text-4xl">👨‍🍳</span>
        </div>
        <h1 class="text-5xl font-bold text-gray-900 mb-3 tracking-tight">Create New Recipe</h1>
        <p class="text-gray-600 text-xl">Share your culinary masterpiece with the world</p>
      </div>

      <UCard class="shadow-2xl border-2 border-gray-200 rounded-2xl overflow-hidden bg-white">
        <template #header>
          <div class="flex items-center justify-between border-b border-gray-100 pb-4">
            <div class="flex items-center gap-3">
              <span class="text-2xl">📝</span>
              <h2 class="text-2xl font-bold text-gray-900">Recipe Details</h2>
            </div>
            <UButton
              icon="i-heroicons-arrow-left"
              color="gray"
              variant="outline"
              to="/"
              label="Back"
              size="lg"
            />
          </div>
        </template>

        <UForm
          :state="formData"
          :validate="validate"
          @submit="onSubmit"
          @error="onValidationError"
          class="space-y-8 p-8"
        >
          <!-- Basic Information Section -->
          <div class="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-8 border-2 border-green-100">
            <h3 class="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <span class="text-3xl">ℹ️</span>
              <span>Basic Information</span>
            </h3>
            
            <!-- 菜谱标题 -->
            <UFormGroup
              label="Recipe Title"
              name="title"
              required
              class="mb-6"
            >
              <template #label>
                <span class="text-lg font-semibold text-gray-700">Recipe Title *</span>
              </template>
              <UInput
                v-model="formData.title"
                placeholder="e.g., Kung Pao Chicken"
                size="xl"
                icon="i-heroicons-pencil-square"
                class="text-lg"
              />
            </UFormGroup>

            <!-- 菜谱描述 -->
            <UFormGroup
              label="Description"
              name="description"
              required
            >
              <template #label>
                <span class="text-lg font-semibold text-gray-700">Description *</span>
              </template>
              <UTextarea
                v-model="formData.description"
                placeholder="Brief introduction of this dish..."
                :rows="4"
                class="text-base"
              />
            </UFormGroup>
          </div>

          <!-- Classification Section -->
          <div class="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-8 border-2 border-blue-100">
            <h3 class="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <span class="text-3xl">🏷️</span>
              <span>Classification</span>
            </h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <UFormGroup
                label="Category"
                name="category"
                required
              >
                <template #label>
                  <span class="text-lg font-semibold text-gray-700">Category *</span>
                </template>
                <select
                  v-model="formData.category"
                  class="w-full px-5 py-4 text-xl border-2 border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white transition-all"
                >
                  <option value="" disabled>Please select</option>
                  <option value="Chinese">🥢 Chinese</option>
                  <option value="Western">🍴 Western</option>
                  <option value="Japanese">🍱 Japanese</option>
                  <option value="Korean">🌶️ Korean</option>
                  <option value="Dessert">🍰 Dessert</option>
                  <option value="Beverage">🥤 Beverage</option>
                  <option value="Other">🍽️ Other</option>
                </select>
              </UFormGroup>

              <UFormGroup
                label="Difficulty Level"
                name="difficulty"
              >
                <template #label>
                  <span class="text-lg font-semibold text-gray-700">Difficulty Level</span>
                </template>
                <select
                  v-model="formData.difficulty"
                  class="w-full px-5 py-4 text-xl border-2 border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white transition-all"
                >
                  <option value="Easy">😊 Easy</option>
                  <option value="Medium">🤔 Medium</option>
                  <option value="Hard">😰 Hard</option>
                </select>
              </UFormGroup>
            </div>
          </div>

          <!-- Time and Servings Section -->
          <div class="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-8 border-2 border-orange-100">
            <h3 class="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <span class="text-3xl">⏱️</span>
              <span>Time & Servings</span>
            </h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <UFormGroup
                label="Cooking Time (minutes)"
                name="cookingTime"
                required
              >
                <template #label>
                  <span class="text-lg font-semibold text-gray-700">Cooking Time (minutes) *</span>
                </template>
                <UInput
                  v-model.number="formData.cookingTime"
                  type="number"
                  placeholder="30"
                  min="1"
                  size="xl"
                  icon="i-heroicons-clock"
                  class="text-lg"
                />
              </UFormGroup>

              <UFormGroup
                label="Servings"
                name="servings"
              >
                <template #label>
                  <span class="text-lg font-semibold text-gray-700">Servings</span>
                </template>
                <UInput
                  v-model.number="formData.servings"
                  type="number"
                  placeholder="2"
                  min="1"
                  size="xl"
                  icon="i-heroicons-user-group"
                  class="text-lg"
                />
              </UFormGroup>
            </div>
          </div>

          <!-- Ingredients Section -->
          <div class="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-8 border-2 border-purple-100">
            <h3 class="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <span class="text-3xl">🥘</span>
              <span>Ingredients</span>
            </h3>
            
            <UFormGroup
              label="Ingredient List"
              name="ingredients"
              required
            >
              <template #label>
                <span class="text-lg font-semibold text-gray-700">Ingredient List *</span>
              </template>
              <div class="space-y-4">
                <div
                  v-for="(ingredient, index) in formData.ingredients"
                  :key="index"
                  class="flex gap-3"
                >
                  <UInput
                    v-model="formData.ingredients[index]"
                    placeholder="e.g., Chicken breast 300g"
                    class="flex-1 text-lg"
                    size="xl"
                  />
                  <UButton
                    icon="i-heroicons-trash"
                    color="red"
                    variant="soft"
                    size="xl"
                    @click="removeIngredient(index)"
                    :disabled="formData.ingredients.length === 1"
                  />
                </div>
                <UButton
                  icon="i-heroicons-plus"
                  label="Add Ingredient"
                  color="primary"
                  variant="outline"
                  @click="addIngredient"
                  block
                  size="xl"
                  class="text-lg font-semibold"
                />
              </div>
            </UFormGroup>
          </div>

          <!-- Instructions Section -->
          <div class="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-8 border-2 border-yellow-100">
            <h3 class="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <span class="text-3xl">📋</span>
              <span>Cooking Instructions</span>
            </h3>
            
            <UFormGroup
              label="Step-by-step guide"
              name="instructions"
              required
            >
              <template #label>
                <span class="text-lg font-semibold text-gray-700">Step-by-step guide *</span>
              </template>
              <UTextarea
                v-model="formData.instructions"
                placeholder="1. Prepare ingredients...&#10;2. Heat the pan...&#10;3. Cook for 10 minutes...&#10;4. Serve hot and enjoy!"
                :rows="10"
                size="xl"
                class="text-base"
              />
            </UFormGroup>
          </div>

          <!-- Additional Details Section -->
          <div class="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-8 border-2 border-indigo-100">
            <h3 class="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <span class="text-3xl">🖼️</span>
              <span>Additional Details</span>
            </h3>
            
            <!-- 图片链接 -->
            <UFormGroup
              label="Image URL (optional)"
              name="imageUrl"
              class="mb-6"
            >
              <template #label>
                <span class="text-lg font-semibold text-gray-700">Image URL (optional)</span>
              </template>
              <UInput
                v-model="formData.imageUrl"
                placeholder="https://example.com/image.jpg"
                type="url"
                size="xl"
                icon="i-heroicons-photo"
                class="text-lg"
              />
            </UFormGroup>

            <!-- 标签 -->
            <UFormGroup
              label="Tags (optional, comma separated)"
              name="tags"
            >
              <template #label>
                <span class="text-lg font-semibold text-gray-700">Tags (optional, comma separated)</span>
              </template>
              <UInput
                v-model="tagsInput"
                placeholder="e.g., home-style, quick, dinner"
                size="xl"
                icon="i-heroicons-tag"
                class="text-lg"
              />
            </UFormGroup>
          </div>

          <!-- 提交按钮 -->
          <div class="flex gap-3 pt-6">
            <UButton
              type="submit"
              size="xl"
              color="green"
              :loading="isSubmitting"
              :disabled="isSubmitting"
              block
              class="shadow-2xl hover:shadow-3xl transition-all font-bold text-2xl py-6 rounded-xl"
            >
              <span class="flex items-center justify-center gap-3">
                <span v-if="!isSubmitting" class="text-2xl">✨</span>
                <span>{{ isSubmitting ? 'Creating Your Recipe...' : 'Create Recipe' }}</span>
                <span v-if="!isSubmitting" class="text-2xl">🚀</span>
              </span>
            </UButton>
          </div>
        </UForm>
      </UCard>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter()
const toast = useToast()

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
  author: 'Test User' // TODO: Get from session after authentication
})

const tagsInput = ref('')
const isSubmitting = ref(false)

// 选项数据 - 转换为 USelect 需要的格式
const categories = [
  { label: '中餐', value: '中餐' },
  { label: '西餐', value: '西餐' },
  { label: '日料', value: '日料' },
  { label: '韩餐', value: '韩餐' },
  { label: '甜点', value: '甜点' },
  { label: '饮品', value: '饮品' },
  { label: '其他', value: '其他' }
]

const difficulties = [
  { label: '简单', value: '简单' },
  { label: '中等', value: '中等' },
  { label: '困难', value: '困难' }
]

// 配料管理
const addIngredient = () => {
  formData.value.ingredients.push('')
}

const removeIngredient = (index: number) => {
  if (formData.value.ingredients.length > 1) {
    formData.value.ingredients.splice(index, 1)
  }
}

// 表单验证
const validate = (state: any) => {
  console.log('🔍 开始表单验证，当前数据:', state)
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
  
  if (errors.length > 0) {
    console.log('❌ 验证错误:', errors)
    
    // 显示弹窗提示第一个错误
    const firstError = errors[0]
    alert(`❌ Form Validation Failed\n\n${firstError.message}\n\nPlease fill in all required fields.`)
  }
  
  return errors
}

// 验证错误处理
const onValidationError = (errors: any) => {
  console.error('❌ 表单验证失败:', errors)
  toast.add({
    title: 'Form Validation Failed',
    description: 'Please check all required fields',
    color: 'red',
    icon: 'i-heroicons-x-circle'
  })
}

// 提交表单
const onSubmit = async () => {
  console.log('🚀 提交函数被调用！')
  isSubmitting.value = true

  try {
    // 过滤空的配料
    const validIngredients = formData.value.ingredients.filter(i => i.trim())
    
    // 处理标签
    const tags = tagsInput.value
      ? tagsInput.value.split(',').map(tag => tag.trim()).filter(tag => tag)
      : []

    const payload = {
      ...formData.value,
      ingredients: validIngredients,
      tags
    }

    console.log('📤 正在提交菜谱数据:', payload)

    const { data, error } = await useFetch('/api/recipes', {
      method: 'POST',
      body: payload
    })

    console.log('📥 API 响应:', { data: data.value, error: error.value })

    if (error.value) {
      console.error('❌ API 错误:', error.value)
      throw new Error(error.value.statusMessage || error.value.message || '创建失败')
    }

    // 检查返回的数据结构
    if (!data.value) {
      throw new Error('服务器没有返回数据')
    }

    if (!data.value.success) {
      throw new Error(data.value.message || '创建失败')
    }

    if (!data.value.data || !data.value.data._id) {
      console.error('❌ 返回数据缺少 _id:', data.value)
      throw new Error('Created successfully but cannot get recipe ID')
    }

    toast.add({
      title: 'Created Successfully!',
      description: 'Recipe has been created',
      color: 'green',
      icon: 'i-heroicons-check-circle'
    })

    // 确保有 _id 才跳转到详情页
    const recipeId = data.value.data._id
    console.log('✅ 创建成功，跳转到详情页:', `/recipes/${recipeId}`)
    
    // 使用 setTimeout 确保 toast 显示
    setTimeout(() => {
      router.push(`/recipes/${recipeId}`)
    }, 500)
    
  } catch (err: any) {
    console.error('❌ 创建菜谱失败:', err)
    toast.add({
      title: 'Creation Failed',
      description: err.message || 'Please check the form and try again',
      color: 'red',
      icon: 'i-heroicons-x-circle'
    })
  } finally {
    isSubmitting.value = false
  }
}
</script>
