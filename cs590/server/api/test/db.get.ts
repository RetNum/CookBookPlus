/**
 * MongoDB 连接测试 API
 * 访问 http://localhost:3000/api/test/db 来测试数据库连接
 */

import { connectDB } from '../../utils/db'
import { Recipe } from '../../models/Recipe.model'

export default defineEventHandler(async (event) => {
  try {
    console.log('🔍 开始测试 MongoDB 连接...')
    
    // 1. 测试连接
    await connectDB()
    console.log('✅ 步骤 1: 数据库连接成功')
    
    // 2. 测试查询（获取菜谱数量）
    const count = await Recipe.countDocuments()
    console.log(`✅ 步骤 2: 查询成功，当前有 ${count} 个菜谱`)
    
    // 3. 测试插入一条测试数据（然后删除）
    const testRecipe = await Recipe.create({
      title: '测试菜谱',
      description: '这是一个测试菜谱，用于验证数据库连接',
      ingredients: ['测试食材1', '测试食材2'],
      instructions: '这是测试步骤',
      cookingTime: 10,
      servings: 1,
      difficulty: '简单',
      category: '其他',
      author: '系统测试'
    })
    console.log('✅ 步骤 3: 插入测试数据成功，ID:', testRecipe._id)
    
    // 4. 删除测试数据
    await Recipe.findByIdAndDelete(testRecipe._id)
    console.log('✅ 步骤 4: 删除测试数据成功')
    
    // 5. 返回成功信息
    return {
      success: true,
      message: '🎉 MongoDB 连接测试成功！',
      details: {
        connected: true,
        recipesCount: count,
        database: process.env.MONGODB_URI?.includes('mongodb.net') 
          ? 'MongoDB Atlas (云数据库)' 
          : 'Local MongoDB',
        timestamp: new Date().toISOString()
      }
    }
    
  } catch (error) {
    console.error('❌ MongoDB 连接测试失败:', error)
    
    // 返回详细的错误信息
    return {
      success: false,
      message: '❌ MongoDB 连接失败',
      error: {
        name: error instanceof Error ? error.name : 'Unknown',
        message: error instanceof Error ? error.message : 'Unknown error',
        hint: getErrorHint(error)
      }
    }
  }
})

// 根据错误类型提供解决提示
function getErrorHint(error: any): string {
  const errorMsg = error?.message || ''
  
  if (errorMsg.includes('ENOTFOUND') || errorMsg.includes('getaddrinfo')) {
    return '网络连接问题：请检查网络连接，确保可以访问 MongoDB Atlas'
  }
  
  if (errorMsg.includes('authentication failed') || errorMsg.includes('Authentication failed')) {
    return '认证失败：请检查 MongoDB URI 中的用户名和密码是否正确'
  }
  
  if (errorMsg.includes('MONGODB_URI')) {
    return '环境变量未设置：请确保 .env 文件中设置了 MONGODB_URI'
  }
  
  if (errorMsg.includes('timeout') || errorMsg.includes('ETIMEDOUT')) {
    return '连接超时：请检查 MongoDB Atlas 的网络访问权限（IP 白名单）'
  }
  
  if (errorMsg.includes('MongooseError')) {
    return 'Mongoose 错误：请检查数据模型定义是否正确'
  }
  
  return '请检查 MongoDB URI 是否正确，并确保数据库服务正在运行'
}
