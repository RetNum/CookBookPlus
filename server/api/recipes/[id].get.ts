import { connectDB } from '../../utils/db'
import { Recipe } from '../../models/Recipe.model'
import mongoose from 'mongoose'

export default defineEventHandler(async (event) => {
  const podName = process.env.HOSTNAME || 'unknown-pod'
  const timestamp = new Date().toISOString()
  const id = getRouterParam(event, 'id')
  
  console.log(`[${podName}] [${timestamp}] GET /api/recipes/${id} - Request received`)
  
  try {
    // 连接数据库
    await connectDB()

    if (!id) {
      throw createError({
        statusCode: 400,
        statusMessage: '缺少菜谱 ID'
      })
    }

    // 验证 ID 格式
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw createError({
        statusCode: 400,
        statusMessage: '无效的菜谱 ID 格式'
      })
    }

    // 查询菜谱
    const recipe = await Recipe.findById(id)

    if (!recipe) {
      console.log(`[${podName}] [${timestamp}] GET /api/recipes/${id} - Recipe not found`)
      throw createError({
        statusCode: 404,
        statusMessage: '未找到该菜谱'
      })
    }

    console.log(`[${podName}] [${timestamp}] GET /api/recipes/${id} - Recipe found: ${recipe.title}`)
    return {
      success: true,
      data: recipe
    }
  } catch (error: any) {
    console.error('获取菜谱失败:', error)
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || '获取菜谱时发生错误'
    })
  }
})
