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

    // 读取请求体
    const body = await readBody(event)

    // 验证必填字段
    if (!body.title || !body.description || !body.category) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Missing required fields'
      })
    }

    // 更新菜谱
    const updatedRecipe = await Recipe.findByIdAndUpdate(
      id,
      {
        ...body,
        updatedAt: new Date()
      },
      { new: true, runValidators: true }
    )

    if (!updatedRecipe) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Recipe not found'
      })
    }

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
