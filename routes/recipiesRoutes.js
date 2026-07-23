const express = require('express');
const router = express.Router();
const recipiesController = require('../controllers/recipiesController');
const app = express();
app.use(express.json());

app.get('/', )//home page
app.get('/api/recipies', )//show all recipies
app.get('/api/recipies/:id',)//show recipie with id
app.post('/api/recipies',)//create a new recipie
app.put('/api/recipies/:id',)//update new recipie
app.delete('/api/recipes/:id',)//delete recepie with id
app.get('/api/recipes/stats',)//get recipies stats