const express = require('express');
const router = express.Router();
const recipiesController = require('../controllers/recipiesController');
const { authenticate } = require('../middlewares/authenticate');
const { recipieValidation, updateRecipieValidation } = require("../middlewares/recipieValidation");

router.get('/', (req,res)=>{
    res.send('Home Page');
})//home page
//unprotected routes
router.get('/api/recipies/stats', recipiesController.getStats)//get recipies stats
router.get('/api/recipies', recipiesController.getAllRecipies)//show all recipies


//protected routes
router.get('/api/recipies/:id', authenticate, recipiesController.getRecipieById)//show recipie with id
router.post('/api/recipies', authenticate, recipieValidation, recipiesController.createRecipie)//create a new recipie
router.patch('/api/recipies/:id', authenticate, updateRecipieValidation, recipiesController.updateRecipie)//update new recipie
router.delete('/api/recipies/:id', authenticate, recipiesController.deleteRecipie)//delete recepie with id
//router.get('/api/recipes/my-recipes', authenticate, recipiesController.getMyRecipies)//get user's own recipes

module.exports = router;