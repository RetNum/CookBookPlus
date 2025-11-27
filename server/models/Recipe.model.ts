import mongoose from 'mongoose'

const RecipeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Recipe title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Recipe description is required'],
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  ingredients: {
    type: [String],
    required: [true, 'Ingredients list is required'],
    validate: {
      validator: (v: string[]) => v && v.length > 0,
      message: 'At least one ingredient is required'
    }
  },
  instructions: {
    type: String,
    required: [true, 'Instructions are required'],
    trim: true
  },
  cookingTime: {
    type: Number,
    required: [true, 'Cooking time is required'],
    min: [1, 'Cooking time must be at least 1 minute']
  },
  servings: {
    type: Number,
    default: 1,
    min: [1, 'Servings must be at least 1']
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Medium'
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Chinese', 'Western', 'Japanese', 'Korean', 'Dessert', 'Beverage', 'Other']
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

// Automatically update updatedAt on save
RecipeSchema.pre('save', function(next) {
  this.updatedAt = new Date()
  next()
})

export const Recipeeeeee = mongoose.models.Recipe || mongoose.model('Recipe', RecipeSchema)
