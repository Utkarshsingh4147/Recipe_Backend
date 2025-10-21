const express = require('express');
const router = express.Router();
const { getAllRecipes, createRecipe, getRecipeById, saveRecipe, getRecipesByUser, updateRecipe, deleteRecipe, searchRecipes } = require('../controllers/recipeController.js');
const { verifyToken } = require('../middleware/auth.js');

// GET /recipes - Get all recipes (Public)
router.get('/', getAllRecipes);

// POST /recipes - Create a new recipe (Protected)
router.post('/', verifyToken, createRecipe);

// GET /recipes/search?query=... - Search for recipes (Public)
router.get('/search', searchRecipes);

// GET /recipes/:recipeId - Get a single recipe by ID (Public)
router.get('/:recipeId', getRecipeById);

// PUT /recipes - Save a recipe (Protected)
router.put('/', verifyToken, saveRecipe);

// GET /recipes/user/:userId - Get recipes created by a user (Public)
router.get('/user/:userId', getRecipesByUser);

// PUT /recipes/:recipeId - Update a recipe (Protected)
router.put('/:recipeId', verifyToken, updateRecipe);

// DELETE /recipes/:recipeId - Delete a recipe (Protected)
router.delete('/:recipeId', verifyToken, deleteRecipe);


module.exports = router;