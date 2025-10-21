const express = require('express');
const router = express.Router();
const { register, login, getSavedRecipeIds, getSavedRecipes } = require('../controllers/userController.js');

// POST /auth/register
router.post('/register', register);

// POST /auth/login
router.post('/login', login);

// GET /auth/savedRecipes/ids/:userId - Get IDs of saved recipes
router.get('/savedRecipes/ids/:userId', getSavedRecipeIds);

// GET /auth/savedRecipes/:userId - Get full saved recipes
router.get('/savedRecipes/:userId', getSavedRecipes);


module.exports = router;