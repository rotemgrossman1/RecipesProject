const express = require('express');
const router = express.Router();
const recipiesController = require('../controllers/recipiesController');
const { recipieValidation, updateRecipieValidation } = require("../middlewares/recipieValidation");

router.get('/', (req,res)=>{
    res.send('Home Page');
})//home page
router.get('/api/recipies/stats', recipiesController.getStats)//get recipies stats
router.get('/api/recipies', recipiesController.getAllRecipies)//show all recipies
router.get('/api/recipies/:id',recipiesController.getRecipieById)//show recipie with id
router.post('/api/recipies', recipieValidation, recipiesController.createRecipie)//create a new recipie
router.patch('/api/recipies/:id', updateRecipieValidation, recipiesController.updateRecipie)//update new recipie
router.delete('/api/recipies/:id',recipiesController.deleteRecipie)//delete recepie with id


module.exports = router;