import { connectDB } from '../../utils/db'
import { Recipe } from '../../models/Recipe.model'
import mongoose from 'mongoose'

export default defineEventHandler(async (event) => {
  try {
    // 连接数据库
    await connectDB()

    // 获取路由参数中的 ID
    const id = getRouterParam(event, 'id')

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

    // 删除菜谱
    const deletedRecipe = await Recipe.findByIdAndDelete(id)

    if (!deletedRecipe) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Recipe not found'
      })
    }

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
