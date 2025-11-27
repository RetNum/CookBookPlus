import { connectDB } from '../../utils/db'
import { Recipe } from '../../models/Recipe.model'
import { requireAuth } from '../../utils/auth'
import mongoose from 'mongoose'

export default defineEventHandler(async (event) => {
  const podName = process.env.HOSTNAME || 'unknown-pod'
  const timestamp = new Date().toISOString()
  const id = getRouterParam(event, 'id')
  
  console.log(`[${podName}] [${timestamp}] PUT /api/recipes/${id} - Request received`)
  
  try {
    // 要求用户登录
    const user = await requireAuth(event)

    // 连接数据库
    await connectDB()

    if (!id) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Missing recipe ID'
      })
    }

    // 验证 ID 格式
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid recipe ID format'
      })
    }

    // 先查找食谱
    const recipe = await Recipe.findById(id)

    if (!recipe) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Recipe not found'
      })
    }

    // 检查权限：只有管理员或食谱作者可以编辑
    if (user.role !== 'admin' && recipe.authorId !== user.id) {
      throw createError({
        statusCode: 403,
        statusMessage: 'You can only edit your own recipes'
      })
    }

    // 读取请求体
    const body = await readBody(event)

    // 验证必填字段
    if (!body.title || !body.description || !body.category) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Missing required fields'
      })
    }

    // 更新菜谱（不允许修改 authorId）
    const { authorId: _, ...updateData } = body
    const updatedRecipe = await Recipe.findByIdAndUpdate(
      id,
      {
        ...updateData,
        updatedAt: new Date()
      },
      { new: true, runValidators: true }
    )

    console.log(`[${podName}] [${timestamp}] PUT /api/recipes/${id} - Recipe updated successfully: ${body.title}`)
    
    return {
      success: true,
      data: updatedRecipe,
      message: 'Recipe updated successfully'
    }
  } catch (error: any) {
    console.error('Update recipe failed:', error)
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || 'Error updating recipe'
    })
  }
})
