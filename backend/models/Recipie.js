const {DataTypes} = require('sequelize');
const sequelize = require('./db');

const Recipe = sequelize.define('Recipe', {
    id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  ingredients: {
    type: DataTypes.JSONB,
    allowNull: false,
    defaultValue: [],
  },
  instructions: {
    type: DataTypes.JSONB,
    allowNull: false,
    defaultValue: [],
  },
  cookingTime: {
    type: DataTypes.INTEGER,
    field: 'cooking_time',
    validate: {
      min: 0,
    },
  },
  servings: {
    type: DataTypes.INTEGER,
    field: 'servings',
    validate: {
      min: 1,
    },
  },
  difficulty: {
    type: DataTypes.ENUM('easy', 'medium', 'hard'),
  },
  imageUrl: {
    type: DataTypes.TEXT,
    field: 'image_url',
  },
  isPublic: {
    type: DataTypes.BOOLEAN,
    field: 'is_public',
    allowNull: false,
    defaultValue: true,
  },
  user_id: {
    type: DataTypes.UUID,
    field: 'user_id',
    allowNull: false,
  },
}, {
  tableName: 'recipes',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',

});
module.exports=Recipe;