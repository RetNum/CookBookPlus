<template>
  <div class="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-3xl mx-auto">
      <UCard>
        <template #header>
          <div class="flex items-center justify-between">
            <h2 class="text-2xl font-bold text-gray-900">创建新菜谱</h2>
            <UButton
              icon="i-heroicons-arrow-left"
              color="gray"
              variant="ghost"
              to="/"
              label="返回首页"
            />
          </div>
        </template>

        <UForm
          :state="formData"
          :validate="validate"
          @submit="onSubmit"
        >
          <!-- 菜谱标题 -->
          <UFormGroup
            label="菜谱标题"
            name="title"
            required
            class="mb-4"
          >
            <UInput
              v-model="formData.title"
              placeholder="例如：宫保鸡丁"
              size="lg"
            />
          </UFormGroup>

          <!-- 菜谱描述 -->
          <UFormGroup
            label="菜谱描述"
            name="description"
            required
            class="mb-4"
          >
            <UTextarea
              v-model="formData.description"
              placeholder="简单介绍一下这道菜的特点和口味..."
              :rows="3"
            />
          </UFormGroup>

          <!-- 分类和难度 -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <UFormGroup
              label="菜谱分类"
              name="category"
              required
            >
              <USelect
                v-model="formData.category"
                :options="categories"
                placeholder="选择分类"
              />
            </UFormGroup>

            <UFormGroup
              label="难度等级"
              name="difficulty"
            >
              <USelect
                v-model="formData.difficulty"
                :options="difficulties"
                placeholder="选择难度"
              />
            </UFormGroup>
          </div>

          <!-- 烹饪时间和份量 -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <UFormGroup
              label="烹饪时间（分钟）"
              name="cookingTime"
              required
            >
              <UInput
                v-model.number="formData.cookingTime"
                type="number"
                placeholder="30"
                min="1"
              />
            </UFormGroup>

            <UFormGroup
              label="份量（人份）"
              name="servings"
            >
              <UInput
                v-model.number="formData.servings"
                type="number"
                placeholder="2"
                min="1"
              />
            </UFormGroup>
          </div>

          <!-- 配料列表 -->
          <UFormGroup
            label="配料列表"
            name="ingredients"
            required
            class="mb-4"
          >
            <div class="space-y-2">
              <div
                v-for="(ingredient, index) in formData.ingredients"
                :key="index"
                class="flex gap-2"
              >
                <UInput
                  v-model="formData.ingredients[index]"
                  placeholder="例如：鸡胸肉 300g"
                  class="flex-1"
                />
                <UButton
                  icon="i-heroicons-trash"
                  color="red"
                  variant="soft"
                  @click="removeIngredient(index)"
                  :disabled="formData.ingredients.length === 1"
                />
              </div>
              <UButton
                icon="i-heroicons-plus"
                label="添加配料"
                color="gray"
                variant="soft"
                @click="addIngredient"
                block
              />
            </div>
          </UFormGroup>

          <!-- 制作步骤 -->
          <UFormGroup
            label="制作步骤"
            name="instructions"
            required
            class="mb-4"
          >
            <UTextarea
              v-model="formData.instructions"
              placeholder="详细描述制作步骤，可以分行书写..."
              :rows="8"
            />
          </UFormGroup>

          <!-- 图片链接 -->
          <UFormGroup
            label="图片链接（可选）"
            name="imageUrl"
            class="mb-4"
          >
            <UInput
              v-model="formData.imageUrl"
              placeholder="https://example.com/image.jpg"
              type="url"
            />
          </UFormGroup>

          <!-- 标签 -->
          <UFormGroup
            label="标签（可选，用逗号分隔）"
            name="tags"
            class="mb-6"
          >
            <UInput
              v-model="tagsInput"
              placeholder="例如：家常菜, 快手菜, 下饭菜"
            />
          </UFormGroup>

          <!-- 提交按钮 -->
          <div class="flex gap-3">
            <UButton
              type="submit"
              size="lg"
              :loading="isSubmitting"
              :disabled="isSubmitting"
              block
            >
              {{ isSubmitting ? '创建中...' : '创建菜谱' }}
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
  difficulty: '中等',
  cookingTime: null as number | null,
  servings: 2,
  ingredients: [''],
  instructions: '',
  imageUrl: '',
  author: '测试用户' // TODO: 认证后从 session 获取
})

const tagsInput = ref('')
const isSubmitting = ref(false)

// 选项数据
const categories = ['中餐', '西餐', '日料', '韩餐', '甜点', '饮品', '其他']
const difficulties = ['简单', '中等', '困难']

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
  const errors = []
  
  if (!state.title?.trim()) {
    errors.push({ path: 'title', message: '请输入菜谱标题' })
  }
  
  if (!state.description?.trim()) {
    errors.push({ path: 'description', message: '请输入菜谱描述' })
  }
  
  if (!state.category) {
    errors.push({ path: 'category', message: '请选择菜谱分类' })
  }
  
  if (!state.cookingTime || state.cookingTime < 1) {
    errors.push({ path: 'cookingTime', message: '请输入有效的烹饪时间' })
  }
  
  const validIngredients = state.ingredients.filter((i: string) => i.trim())
  if (validIngredients.length === 0) {
    errors.push({ path: 'ingredients', message: '请至少添加一种配料' })
  }
  
  if (!state.instructions?.trim()) {
    errors.push({ path: 'instructions', message: '请输入制作步骤' })
  }
  
  return errors
}

// 提交表单
const onSubmit = async () => {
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
      throw new Error('创建成功但无法获取菜谱ID')
    }

    toast.add({
      title: '创建成功！',
      description: '菜谱已成功创建',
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
      title: '创建失败',
      description: err.message || '请检查表单并重试',
      color: 'red',
      icon: 'i-heroicons-x-circle'
    })
  } finally {
    isSubmitting.value = false
  }
}
</script>
