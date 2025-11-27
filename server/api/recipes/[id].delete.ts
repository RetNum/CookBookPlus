import { connectDB } from '../../utils/db'
import { Recipe } from '../../models/Recipe.model'
import { requireAuth } from '../../utils/auth'
import mongoose from 'mongoose'

export default defineEventHandler(async (event) => {
  const podName = process.env.HOSTNAME || 'unknown-pod'
  const timestamp = new Date().toISOString()
  const id = getRouterParam(event, 'id')
  
  console.log(`[${podName}] [${timestamp}] DELETE /api/recipes/${id} - Request received`)
  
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

    // 检查权限：只有管理员或食谱作者可以删除
    if (user.role !== 'admin' && recipe.authorId !== user.id) {
      throw createError({
        statusCode: 403,
        statusMessage: 'You can only delete your own recipes'
      })
    }

    // 删除菜谱
    await Recipe.findByIdAndDelete(id)

    console.log(`[${podName}] [${timestamp}] DELETE /api/recipes/${id} - Recipe deleted successfully`)
    
    return {
      success: true,
      message: 'Recipe deleted successfully'
    }
  } catch (error: any) {
    console.error('Delete recipe failed:', error)
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || 'Error deleting recipe'
    })
  }
})
