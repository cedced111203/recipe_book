
const recipeForm = document.getElementById("recipe-form");

const recipeName = document.getElementById("recipe-name");
const category = document.getElementById("category");
const ingredients = document.getElementById("ingredients");
const photoURL = document.getElementById("photo-url");
const instructions = document.getElementById("instructions");

const recipeId = document.getElementById("recipe-id");
const recipeList = document.getElementById("recipe-list");
const emptyState = document.getElementById("empty-state");

const totalRecipes = document.getElementById("total-recipes");
const totalCategories = document.getElementById("total-categories");
const saveButton = document.getElementById("save-button");

const searchInput = document.getElementById("search-input");
const filterCategory = document.getElementById("filter-category");

const API_URL = "api/";

let recipes = [];

// Request helper
async function apiRequest(file, method = "GET", data = null) {
    const options = {
        method: method,
        headers: {}
    };

    if (data !== null) {
        options.headers["Content-Type"] = "application/json";
        options.body = JSON.stringify(data);
    }

    const response = await fetch(API_URL + file, options);

    const result = await response.json();

    if (!response.ok || result.success === false) {
        throw new Error(result.message || "Something went wrong.");
    }

    return result;
}

// Load recipes from MySQL
async function loadRecipes() {
    try {
        recipes = await apiRequest("read.php");
        displayRecipes();
    } catch (error) {
        console.error(error);
        alert("Unable to load recipes: " + error.message);
    }
}

// Display recipes
function displayRecipes() {
    recipeList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedCategory = filterCategory.value;

    const filteredRecipes = recipes.filter(function(recipe) {
        const matchesSearch =
            recipe.recipe_name.toLowerCase().includes(searchText) ||
            recipe.ingredients.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "" ||
            recipe.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    if (filteredRecipes.length === 0) {
        emptyState.style.display = "block";

        emptyState.textContent = recipes.length === 0
            ? "No recipes yet. Add your first recipe!"
            : "No matching recipes found.";
    } else {
        emptyState.style.display = "none";
    }

    filteredRecipes.forEach(function(recipe) {
        const card = document.createElement("div");
        card.className = "recipe-card";

        const image = document.createElement("img");
        image.src = recipe.photo_url ||
            "https://placehold.co/600x400/e7f0e8/315d43?text=No+Recipe+Photo";
        image.alt = recipe.recipe_name;

        image.onerror = function() {
            this.src = "https://placehold.co/600x400/e7f0e8/315d43?text=No+Recipe+Photo";
        };

        const content = document.createElement("div");
        content.className = "recipe-card-content";

        const title = document.createElement("h3");
        title.textContent = recipe.recipe_name;

        const recipeCategory = document.createElement("p");
        recipeCategory.className = "recipe-category";
        recipeCategory.textContent = recipe.category;

        const ingredientText = document.createElement("p");
        ingredientText.textContent =
            "Ingredients: " + recipe.ingredients;

        const instructionText = document.createElement("p");
        instructionText.textContent =
            "Instructions: " + recipe.instructions;

        const actions = document.createElement("div");
        actions.className = "recipe-actions";

        const editButton = document.createElement("button");
        editButton.className = "edit-button";
        editButton.textContent = "Edit";

        editButton.addEventListener("click", function() {
            editRecipe(recipe.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-button";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            deleteRecipe(recipe.id);
        });

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        content.appendChild(title);
        content.appendChild(recipeCategory);
        content.appendChild(ingredientText);
        content.appendChild(instructionText);
        content.appendChild(actions);

        card.appendChild(image);
        card.appendChild(content);

        recipeList.appendChild(card);
    });

    updateStatistics();
}

// Update statistics
function updateStatistics() {
    totalRecipes.textContent = recipes.length;

    const categories = [
        ...new Set(recipes.map(recipe => recipe.category))
    ];

    totalCategories.textContent = categories.length;
}

// Add or update recipe
recipeForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    if (
        !recipeName.value.trim() ||
        !category.value ||
        !ingredients.value.trim() ||
        !instructions.value.trim()
    ) {
        alert("Please complete all required fields.");
        return;
    }

    const data = {
        recipe_name: recipeName.value.trim(),
        category: category.value,
        ingredients: ingredients.value.trim(),
        photo_url: photoURL.value.trim(),
        instructions: instructions.value.trim()
    };

    try {
        if (recipeId.value) {
            data.id = Number(recipeId.value);

            await apiRequest("update.php", "POST", data);

            alert("Recipe updated successfully!");
        } else {
            await apiRequest("create.php", "POST", data);

            alert("Recipe added successfully!");
        }

        recipeForm.reset();
        recipeId.value = "";
        saveButton.textContent = "Save Recipe";

        await loadRecipes();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
});

// Edit recipe
function editRecipe(id) {
    const recipe = recipes.find(function(item) {
        return Number(item.id) === Number(id);
    });

    if (!recipe) {
        alert("Recipe not found!");
        return;
    }

    recipeId.value = recipe.id;
    recipeName.value = recipe.recipe_name;
    category.value = recipe.category;
    ingredients.value = recipe.ingredients;
    photoURL.value = recipe.photo_url || "";
    instructions.value = recipe.instructions;

    saveButton.textContent = "Update Recipe";

    recipeForm.scrollIntoView({
        behavior: "smooth"
    });
}

// Delete recipe
async function deleteRecipe(id) {
    if (!confirm("Are you sure you want to delete this recipe?")) {
        return;
    }

    try {
        await apiRequest("delete.php", "POST", {
            id: Number(id)
        });

        alert("Recipe deleted successfully!");

        await loadRecipes();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

// Search
searchInput.addEventListener("input", displayRecipes);

// Category filter
filterCategory.addEventListener("change", displayRecipes);

// Initial loading from MySQL
loadRecipes();
