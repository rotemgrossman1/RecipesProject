const express = require('express');
//const database = require('../models/recipies.json');
const models = require('../models/recipieModel');  
const getAllRecipies=async(req,res)=>{
    const recipies = await models.getAllRecipies();
    res.json(recipies);
}
const getRecipieById=async(req,res)=>{
    try{
        const recipie = await models.getRecipieById(req.params.id);
        if(!recipie){
            return res.status(404).json({error: 'Recipie not found'})
        }
        res.json(recipie)
    }catch(error){
        res.status(500).json({error: error.message})
    }
}
const createRecipie= async(req,res)=>{
    try{
        const newRecipie = await  models.createRecipie(req.body);
        res.status(201).json({
            message: 'Recipie created successfully',
            data: newRecipie
        })
    }catch(error){
        console.error("Error inside createRecipie:", error);
        console.error("Request missing required fields");
        missingFields = [];
        if(!req.body.title) missingFields.push('title');
        if(!req.body.description) missingFields.push('description');
        if(!req.body.ingredients) missingFields.push('ingredients');
        if(!req.body.instructions) missingFields.push('instructions');
        if(!req.body.cookingTime) missingFields.push('cookingTime');
        if(!req.body.servings) missingFields.push('servings');
        if(!req.body.difficulty) missingFields.push('difficulty');
        if(!req.body.rating) missingFields.push('rating');
        res.status(400).json({error: 'Missing required fields', fields: missingFields});
    }
}
const deleteRecipie=async(req, res)=>{
    try{
        const deleted = await models.deleteRecipie(req.params.id);
        if(!deleted){
            return res.status(404).json({error: 'Recipie not found'})
        }
        res.status(200).json({
            message: 'Recipie deleted successfully',
            data: deleted
        })
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}
const updateRecipie=async(req,res)=>{
    try{
        const updatedRecipie = await models.updateRecipie(req.params.id, req.body);
        if(!updatedRecipie){
            return res.status(404).json({error: 'Recipie not found'})
        }
        res.status(200).json({
            message: 'Recipie updated successfully',
            data: updatedRecipie
        })
    }catch(error){
        res.status(500).json({error: error.message})
    }
}
const getStats=async(req,res)=>{
    try{
        const stats = await models.getStats();
        res.json(stats);
    }catch(error){
        res.status(500).json({error: error.message})
    }
}
module.exports={getAllRecipies, getRecipieById, createRecipie, deleteRecipie, updateRecipie, getStats}