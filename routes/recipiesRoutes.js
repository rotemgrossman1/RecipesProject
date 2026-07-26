const express = require('express');
const router = express.Router();
const recipiesController = require('../controllers/recipiesController');


router.get('/', (req,res)=>{
    res.send('Home Page');
})//home page
router.get('/api/recipies/stats', recipiesController.getStats)//get recipies stats
router.get('/api/recipies', recipiesController.getAllRecipies)//show all recipies
router.get('/api/recipies/:id',recipiesController.getRecipieById)//show recipie with id
router.post('/api/recipies', recipiesController.createRecipie)//create a new recipie
router.put('/api/recipies/:id',recipiesController.updateRecipie)//update new recipie
router.delete('/api/recipies/:id',recipiesController.deleteRecipie)//delete recepie with id


module.exports = router;