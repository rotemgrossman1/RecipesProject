const fs = require('fs');
const path = require('path');
const nanoid = require('nanoid');
const Recipe = require('./Recipie')
const recipesFilePath = path.join(__dirname, '../data/recipies.json');
async function getAllRecipies(){
    return await Recipe.findAll({
        order: [['created_at', 'DESC']],
    })
}
async function getRecipieById(id){
    return await Recipe.findByPk(id);
}
async function createRecipie(body, userId){
    return await Recipe.create({
        id: crypto.randomUUID(),
        title: body.title,
        description: body.description,
        ingredients: body.ingredients || [],
        instructions: body.instructions || [],
        cookingTime: body.cookingTime,
        servings: body.servings,
        difficulty: body.difficulty,
        rating: body.rating,
        createdAt: new Date().toISOString(),
        userId: userId || body.userId,
    });
}
async function updateRecipie(id, body){
    const recipe = await Recipe.findByPk(id);
    if(!recipe) return null;
    
    return await recipe.update({
        title: body.title !== undefined ? body.title : recipe.title,
        description: body.description !== undefined ? body.description : recipe.description,
        ingredients: body.ingredients !== undefined ? body.ingredients : recipe.ingredients,
        instructions: body.instructions !== undefined ? body.instructions : recipe.instructions,
        cookingTime: body.cookingTime !== undefined ? body.cookingTime : recipe.cookingTime,
        servings: body.servings !== undefined ? body.servings : recipe.servings,
        difficulty: body.difficulty !== undefined ? body.difficulty : recipe.difficulty,
        imageUrl: body.imageUrl !== undefined ? body.imageUrl : recipe.imageUrl
    });
    }
async function deleteRecipie(id){
    const recipe = await Recipe.findByPk(id);
    if(!recipe) return null;
    await recipe.destroy();
    return recipe;
 }
async function getStats() {
  const totalRecipes = await Recipe.count();
  const avgCookingTime = await Recipe.aggregate('cookingTime', 'AVG');

  return {
    "total number of recipies": totalRecipes,
    "average cooking time": avgCookingTime ? parseFloat(avgCookingTime) : 0,
  };
}

module.exports = {
    getAllRecipies,
    getRecipieById,
    createRecipie,
    updateRecipie,
    deleteRecipie, 
    getStats
}