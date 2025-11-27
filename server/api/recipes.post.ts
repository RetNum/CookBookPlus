import { connectDB } from '../utils/db'
import { Recipe } from '../models/Recipe.model'
import { requireAuth } from '../utils/auth'

export default defineEventHandler(async (event) => {
  const podName = process.env.HOSTNAME || 'unknown-pod'
  const timestamp = new Date().toISOString()
  
  console.log(`[${podName}] [${timestamp}] POST /api/recipes - Request received`)
  
  try {
    // 要求用户登录才能创建食谱
    const user = await requireAuth(event)

    // 连接数据库
    await connectDB()

    // 读取请求体
    const body = await readBody(event)

    // 验证必填字段
    const { title, description, ingredients, instructions, cookingTime, category } = body

    if (!title || !description || !ingredients || !instructions || !cookingTime || !category) {
      throw createError({
        statusCode: 400,
        statusMessage: '缺少必填字段：标题、描述、配料、步骤、烹饪时间、分类都是必填项'
      })
    }

    // 验证配料是否为数组且不为空
    if (!Array.isArray(ingredients) || ingredients.length === 0) {
      throw createError({
        statusCode: 400,
        statusMessage: '配料必须是数组且至少包含一项'
      })
    }

    // 创建新菜谱（从 session 获取作者信息）
    const newRecipe = await Recipe.create({
      title,
      description,
      ingredients,
      instructions,
      cookingTime,
      servings: body.servings || 1,
      difficulty: body.difficulty || '中等',
      category,
      author: user.name || user.username,
      authorId: user.id,
      imageUrl: body.imageUrl || '',
      tags: body.tags || []
    })

    console.log(`[${podName}] [${timestamp}] POST /api/recipes - Recipe created successfully: ${title} (ID: ${newRecipe._id})`)
    
    return {
      success: true,
      message: '菜谱创建成功',
      data: newRecipe
    }
  } catch (error: any) {
    console.error('创建菜谱失败:', error)
    
    // 处理 Mongoose 验证错误
    if (error.name === 'ValidationError') {
      throw createError({
        statusCode: 400,
        statusMessage: `数据验证失败: ${Object.values(error.errors).map((e: any) => e.message).join(', ')}`
      })
    }

    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || '创建菜谱时发生错误'
    })
  }
})
