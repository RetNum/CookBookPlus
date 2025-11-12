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

      {
        _id: '1',
        title: '宫保鸡丁',
        description: '经典川菜，麻辣鲜香，鸡肉鲜嫩，花生酥脆，是一道老少皆宜的家常菜。',
        image: 'https://images.unsplash.com/photo-1603073203506-c7c4e4b14c1c?w=500',
        cookingTime: 30,
        servings: 4,
        difficulty: 'medium',
        tags: ['川菜', '家常菜', '下饭菜'],
        ingredients: ['鸡胸肉 300g', '花生米 100g', '干辣椒 10个'],
        instructions: ['鸡肉切丁，腌制15分钟', '热锅爆炒'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        _id: '2',
        title: '番茄炒蛋',
        description: '最简单的家常菜，酸甜可口，营养丰富，10分钟就能上桌。',
        image: 'https://images.unsplash.com/photo-1604908177453-7462950a6a3f?w=500',
        cookingTime: 10,
        servings: 2,
        difficulty: 'easy',
        tags: ['家常菜', '快手菜', '素菜'],
        ingredients: ['番茄 2个', '鸡蛋 3个', '葱花 适量'],
        instructions: ['鸡蛋打散炒熟', '番茄切块翻炒'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        _id: '3',
        title: '红烧肉',
        description: '肥而不腻，软糯香甜，色泽红亮，是传统的中式名菜。',
        image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=500',
        cookingTime: 90,
        servings: 6,
        difficulty: 'hard',
        tags: ['硬菜', '宴客菜', '肉菜'],
        ingredients: ['五花肉 500g', '冰糖 50g', '料酒 适量'],
        instructions: ['五花肉焯水', '慢炖1小时'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ]

    // 模拟数据库查询
    // 实际代码示例：
    /*
    import { Recipe } from '~/server/models/recipe.model'
    import { connectDB } from '~/server/utils/db'
    
    await connectDB()
    
    const recipes = await Recipe.find()
      .sort({ [sort]: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean()
    
    const total = await Recipe.countDocuments()
    
    return {
      success: true,
      data: recipes,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    }
    */

    // 返回模拟数据
    return {
      success: true,
      data: mockRecipes,
      pagination: {
        page,
        limit,
        total: mockRecipes.length,
        totalPages: 1
      }
    }

  } catch (error) {
    console.error('Error fetching recipes:', error)
    
    // 返回错误响应
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to fetch recipes',
      message: error instanceof Error ? error.message : 'Unknown error'
    })
  }
})
