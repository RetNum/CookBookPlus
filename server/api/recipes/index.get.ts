import { connectDB } from '../../utils/db'
import { Recipe } from '../../models/Recipe.model'

/**
 * GET /api/recipes
 * Get all recipes
 */

import { Recipe } from '../../models/Recipe.model'
import { connectDB } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const podName = process.env.HOSTNAME || 'unknown-pod'
  const timestamp = new Date().toISOString()
  
  try {
    console.log(`[${podName}] [${timestamp}] GET /api/recipes - Request received`)
    console.log('🔍 Starting to fetch recipes...')
    
    // 1. Connect to MongoDB
    await connectDB()
    console.log('✅ Database connected successfully')
    
    // 2. Get pagination and sort info from query
    const query = getQuery(event)
    const page = Number(query.page) || 1
    const limit = Number(query.limit) || 100
    const sort = query.sort as string || '-createdAt'

    console.log(`📊 Query params: page=${page}, limit=${limit}, sort=${sort}`)

    // 3. Query database
    const recipes = await Recipe.find()
      .sort(sort)
      .limit(limit)
      .skip((page - 1) * limit)
      .lean()

    // Get total count
    const total = await Recipe.countDocuments()
    
    console.log(`✅ Query successful, found ${total} recipes, ${recipes.length} on this page`)
    console.log(`[${podName}] [${timestamp}] GET /api/recipes - Returning ${recipes.length} recipes (total: ${total})`)
    
    // 4. Format fields to match frontend expectations
    const formattedRecipes = recipes.map((recipe: any) => ({
      ...recipe,
      image: recipe.imageUrl || recipe.image, // Support both field names
      difficulty: mapDifficulty(recipe.difficulty) // Map difficulty values
    }))
    
    // 5. Return data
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
    console.error('❌ Failed to fetch recipes:', error)
    
    // Return error response
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || 'Error occurred while fetching recipes'
    })
  }
})

// Difficulty mapping: Chinese -> English
function mapDifficulty(difficulty: string): string {
  const map: Record<string, string> = {
    '简单': 'easy',
    '中等': 'medium',
    '困难': 'hard'
  }
  return map[difficulty] || difficulty
}
