const Recipe = require('../models/Recipe.js');
const User = require('../models/User.js');

// All recipe-related logic (create, read, update, delete) will go here.

// GET all recipes
exports.getAllRecipes = async (req, res) => {
    try {
        const recipes = await Recipe.find({});
        res.status(200).json(recipes);
    } catch (error) {
        res.status(500).json({ message: "Error fetching recipes", error: error.message });
    }
};

// POST create a new recipe
exports.createRecipe = async (req, res) => {
    const { title, description, ingredients, instructions, imageUrl, cookingTime } = req.body;

    const newRecipe = new Recipe({
        title,
        description,
        ingredients,
        instructions,
        imageUrl,
        cookingTime,
        userOwner: req.user.id, // from verifyToken middleware
    });

    try {
        const savedRecipe = await newRecipe.save();
        res.status(201).json(savedRecipe);
    } catch (error) {
        res.status(500).json({ message: "Error creating recipe", error: error.message });
    }
};

// GET a single recipe by ID
exports.getRecipeById = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.recipeId);
        if (!recipe) return res.status(404).json({ message: "Recipe not found" });
        res.status(200).json(recipe);
    } catch (error) {
        res.status(500).json({ message: "Error fetching recipe", error: error.message });
    }
};

// PUT save a recipe
exports.saveRecipe = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.body.recipeID);
        if (!recipe) return res.status(404).json({ message: "Recipe not found!" });

        const user = await User.findById(req.user.id);
        const isSaved = user.savedRecipes.includes(recipe._id);

        if (isSaved) {
            // Unsave the recipe
            user.savedRecipes.pull(recipe._id);
            await user.save();
            res.json({ message: "Recipe unsaved successfully." });
        } else {
            // Save the recipe
            user.savedRecipes.push(recipe._id);
            await user.save();
            res.json({ message: "Recipe saved successfully." });
        }
    } catch (error) {
        res.status(500).json({ message: "Error saving recipe", error: error.message });
    }
};

// GET recipes created by a specific user
exports.getRecipesByUser = async (req, res) => {
    try {
        const userRecipes = await Recipe.find({ userOwner: req.params.userId });
        res.status(200).json(userRecipes);
    } catch (error) {
        res.status(500).json({ message: "Error fetching user recipes", error: error.message });
    }
};

// PUT update a recipe
exports.updateRecipe = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.recipeId);
        if (!recipe) return res.status(404).json({ message: "Recipe not found" });

        // Check if the logged-in user is the owner of the recipe
        if (recipe.userOwner.toString() !== req.user.id) {
            return res.status(403).json({ message: "User not authorized to update this recipe" });
        }

        const updatedRecipe = await Recipe.findByIdAndUpdate(req.params.recipeId, req.body, { new: true });
        res.status(200).json(updatedRecipe);
    } catch (error) {
        res.status(500).json({ message: "Error updating recipe", error: error.message });
    }
};

// DELETE a recipe
exports.deleteRecipe = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.recipeId);
        if (!recipe) return res.status(404).json({ message: "Recipe not found" });

        if (recipe.userOwner.toString() !== req.user.id) {
            return res.status(403).json({ message: "User not authorized to delete this recipe" });
        }

        await Recipe.findByIdAndDelete(req.params.recipeId);
        res.status(200).json({ message: "Recipe deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting recipe", error: error.message });
    }
};

// GET search for recipes
exports.searchRecipes = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query) {
            return res.status(400).json({ message: "Search query is required." });
        }

        const recipes = await Recipe.find({
            $or: [
                { title: { $regex: query, $options: "i" } }, // Case-insensitive search on title
                { "ingredients.name": { $regex: query, $options: "i" } } // Case-insensitive search on ingredient names
            ]
        });

        res.status(200).json(recipes);

    } catch (error) {
        res.status(500).json({ message: "Error searching for recipes", error: error.message });
    }
};