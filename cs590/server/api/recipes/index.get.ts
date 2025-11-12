import { connectDB } from '../../utils/db'
import { Recipe } from '../../models/Recipe.model'

/**
 * GET /api/recipes
 * 获取所有菜谱列表
 */
export default defineEventHandler(async (event) => {
  try {
    // 连接数据库
    await connectDB()

    // 可以从查询参数中获取分页、排序等信息
    const query = getQuery(event)
    const page = Number(query.page) || 1
    const limit = Number(query.limit) || 100
    const sort = query.sort as string || '-createdAt'

    // 从 MongoDB 查询所有菜谱
    const recipes = await Recipe.find()
      .sort(sort)
      .limit(limit)
      .skip((page - 1) * limit)
      .lean()

    // 获取总数
    const total = await Recipe.countDocuments()

    return {
      success: true,
      data: recipes,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    }
  } catch (error: any) {
    console.error('获取菜谱列表失败:', error)
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || '获取菜谱列表时发生错误'
    })
  }
})
