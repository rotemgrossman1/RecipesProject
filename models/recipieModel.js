const fs = require('fs');
const path = require('path');
const nanoid = require('nanoid');
const recipesFilePath = path.join(__dirname, '../data/recipies.json');
async function getAllRecipies(){
    const data = await fs.promises.readFile(recipesFilePath, 'utf-8');
    const recipies = JSON.parse(data);
    return recipies;
}
async function getRecipieById(id){
    const recipies = await getAllRecipies();
    const recipie = recipies.find((recipie)=>recipie.id === id);
    return recipie;
}
async function createRecipie(body){
    const recipies = await getAllRecipies();
    const newRecipie = {
        id: crypto.randomUUID(),
        title: body.title,
        description: body.description,
        ingredients: body.ingredients || [],
        instructions: body.instructions || [],
        cookingTime: body.cookingTime,
        servings: body.servings,
        difficulty: body.difficulty,
        rating: body.rating,
        createdAt: new Date().toISOString()
    };
    recipies.push(newRecipie);
    await fs.promises.writeFile(recipesFilePath, JSON.stringify(recipies, null, 2));
    return newRecipie;
}
async function updateRecipie(id, body){
    const recipies = await getAllRecipies();
    const index = recipies.findIndex((recipie)=>recipie.id === id);
    if(index === -1){//not found the recipie with the given id
        return null;
    }
    //we want to chande just the new fields and not the entire recipie
    recipies[index] = {
        ...recipies[index],//keep the old fields
        ...body,//update the new fields
    };

    await fs.promises.writeFile(recipesFilePath, JSON.stringify(recipies, null, 2));//write the updated recipies array to the file
    return recipies[index];//return the updated recipie
}
async function deleteRecipie(id){
    const recipies = await getAllRecipies();
    const index = recipies.findIndex((recipie)=>recipie.id === id);
    if(index === -1){//not found the recipie with the given id
        return null;
    }
    const [deletedRecipie] = recipies.splice(index, 1);//remove the recipie from the recipies array
    await fs.promises.writeFile(recipesFilePath, JSON.stringify(recipies, null, 2));//write the updated recipies array to the file
    return deletedRecipie;//return the deleted recipie
}
async function getStats(){
    const recipies = await getAllRecipies();
    const stats = {
        "total number of recipies": recipies.length,
        "average cooking time": recipies.reduce((acc, recipie) => acc + recipie.cookingTime, 0) / recipies.length
    }
    return stats;
}

module.exports = {
    getAllRecipies,
    getRecipieById,
    createRecipie,
    updateRecipie,
    deleteRecipie, 
    getStats
}