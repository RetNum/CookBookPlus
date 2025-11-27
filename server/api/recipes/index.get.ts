import { connectDB } from '../../utils/db'
import { Recipe } from '../../models/Recipe.model'

/**
 * GET /api/recipes
 * 获取所有菜谱列表
 */

import { Recipe } from '../../models/Recipe.model'
import { connectDB } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const podName = process.env.HOSTNAME || 'unknown-pod'
  const timestamp = new Date().toISOString()
  
  try {
    console.log(`[${podName}] [${timestamp}] GET /api/recipes - Request received`)
    console.log('🔍 开始获取菜谱列表...')
    
    // 1. 连接 MongoDB
    await connectDB()
    console.log('✅ 数据库连接成功')
    
    // 2. 从查询参数中获取分页、排序等信息
    const query = getQuery(event)
    const page = Number(query.page) || 1
    const limit = Number(query.limit) || 100
    const sort = query.sort as string || '-createdAt'

    console.log(`📊 查询参数: page=${page}, limit=${limit}, sort=${sort}`)

    // 3. 查询数据库
    const recipes = await Recipe.find()
      .sort(sort)
      .limit(limit)
      .skip((page - 1) * limit)
      .lean()

    // 获取总数
    const total = await Recipe.countDocuments()
    
    console.log(`✅ 查询成功，共找到 ${total} 个菜谱，本页 ${recipes.length} 个`)
    console.log(`[${podName}] [${timestamp}] GET /api/recipes - Returning ${recipes.length} recipes (total: ${total})`)
    
    // 4. 转换字段格式以匹配前端期望
    const formattedRecipes = recipes.map((recipe: any) => ({
      ...recipe,
      image: recipe.imageUrl || recipe.image, // 支持两种字段名
      difficulty: mapDifficulty(recipe.difficulty) // 转换难度值
    }))
    
    // 5. 返回数据
    return {
      success: true,
      data: formattedRecipes,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    }

  } catch (error) {
    console.error('❌ 获取菜谱列表失败:', error)
    
    // 返回错误响应
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || '获取菜谱列表时发生错误'
    })
  }
})

// 难度值映射：中文 → 英文
function mapDifficulty(difficulty: string): string {
  const map: Record<string, string> = {
    '简单': 'easy',
    '中等': 'medium',
    '困难': 'hard'
  }
  return map[difficulty] || difficulty
}
