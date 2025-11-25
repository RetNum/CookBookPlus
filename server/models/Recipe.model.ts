import mongoose from 'mongoose'

const RecipeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, '菜谱标题是必填项'],
    trim: true,
    maxlength: [100, '标题不能超过100个字符']
  },
  description: {
    type: String,
    required: [true, '菜谱描述是必填项'],
    trim: true,
    maxlength: [500, '描述不能超过500个字符']
  },
  ingredients: {
    type: [String],
    required: [true, '配料列表是必填项'],
    validate: {
      validator: (v: string[]) => v && v.length > 0,
      message: '至少需要添加一种配料'
    }
  },
  instructions: {
    type: String,
    required: [true, '制作步骤是必填项'],
    trim: true
  },
  cookingTime: {
    type: Number,
    required: [true, '烹饪时间是必填项'],
    min: [1, '烹饪时间至少为1分钟']
  },
  servings: {
    type: Number,
    default: 1,
    min: [1, '份量至少为1人份']
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard', '简单', '中等', '困难'],
    default: 'Medium'
  },
  category: {
    type: String,
    required: [true, '菜谱分类是必填项'],
    enum: ['Chinese', 'Western', 'Japanese', 'Korean', 'Dessert', 'Beverage', 'Other', '中餐', '西餐', '日料', '韩餐', '甜点', '饮品', '其他']
  },
  author: {
    type: String,
    required: true
  },
  authorId: {
    type: Number,
    required: true,
    index: true
  },
  imageUrl: {
    type: String,
    default: ''
  },
  tags: {
    type: [String],
    default: []
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
})

// 更新时自动更新 updatedAt
RecipeSchema.pre('save', function(next) {
  this.updatedAt = new Date()
  next()
})

export const Recipe = mongoose.models.Recipe || mongoose.model('Recipe', RecipeSchema)
