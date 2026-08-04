const fs = require('fs/promises');
const path = require('path');
const nanoid = require('nanoid');
const crypto = require('crypto');
const Recipe = require('./Recipie')

async function getAllRecipies(){
    return await Recipe.findAll({
        order: [['created_at', 'DESC']],
    })
}
async function getRecipieById(id){
    return await Recipe.findByPk(id);
}


async function processAndSaveImage(input) {
    if (!input) return null;

    // Retain existing relative upload paths
    if (input.startsWith('/uploads/recipies/')) {
        return input;
    }

    // Resolves to: backend/uploads/recipies
    const targetDir = path.join(__dirname, '../uploads/recipies');
    await fs.mkdir(targetDir, { recursive: true });

    // Generate unique name using crypto (built-in, no external library issues)
    const imageName = `${crypto.randomUUID()}.png`;
    const imagePath = path.join(targetDir, imageName);

    if (input.startsWith('data:image/')) {
        // Base64 Data URI string
        const base64Data = input.split(',')[1] || input;
        const imageBuffer = Buffer.from(base64Data, 'base64');
        await fs.writeFile(imagePath, imageBuffer);
    } else if (input.startsWith('http://') || input.startsWith('https://')) {
        // Remote URL (Node 18+)
        const response = await fetch(input);
        if (!response.ok) throw new Error(`Failed to fetch remote image: ${response.statusText}`);
        const arrayBuffer = await response.arrayBuffer();
        await fs.writeFile(imagePath, Buffer.from(arrayBuffer));
    } else {
        // Local path
        await fs.copyFile(input, imagePath);
    }

    return `/uploads/recipies/${imageName}`;
}
async function createRecipie(body, user_id){
    let savedImgPath = null;
    if(body.imageUrl){
        savedImgPath = await processAndSaveImage(body.imageUrl);
    }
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
        user_id: user_id || body.user_id,
        imageUrl: savedImgPath
    });
}
async function updateRecipie(id, body){
    const recipe = await Recipe.findByPk(id);
    if(!recipe) return null;
    
    let savedImgPath = null;
    if(body.imageUrl){
        savedImgPath = await processAndSaveImage(body.imageUrl);
    }
    
    return await recipe.update({
        title: body.title !== undefined ? body.title : recipe.title,
        description: body.description !== undefined ? body.description : recipe.description,
        ingredients: body.ingredients !== undefined ? body.ingredients : recipe.ingredients,
        instructions: body.instructions !== undefined ? body.instructions : recipe.instructions,
        cookingTime: body.cookingTime !== undefined ? body.cookingTime : recipe.cookingTime,
        servings: body.servings !== undefined ? body.servings : recipe.servings,
        difficulty: body.difficulty !== undefined ? body.difficulty : recipe.difficulty,
        imageUrl: savedImgPath
    });
    }
async function deleteRecipie(id){
    const recipe = await Recipe.findByPk(id);
    if(!recipe) return null;
    if(recipe.imageUrl){
        //delete the image file from the uploads folder
        const imagePath = path.join(__dirname, '../', recipe.imageUrl);
        await fs.unlink(imagePath);
    }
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