// ======================
// Recipe Data (8 recipes)
// ======================
const recipes = [
  { title: "Pasta Alfredo", difficulty: "easy", time: 20 },
  { title: "Chicken Curry", difficulty: "medium", time: 45 },
  { title: "Beef Steak", difficulty: "hard", time: 60 },
  { title: "Grilled Cheese", difficulty: "easy", time: 10 },
  { title: "Vegetable Biryani", difficulty: "medium", time: 50 },
  { title: "Chocolate Cake", difficulty: "hard", time: 70 },
  { title: "Salad Bowl", difficulty: "easy", time: 15 },
  { title: "Paneer Butter Masala", difficulty: "medium", time: 35 }
];

// ======================
// State Management
// ======================
let currentFilter = "all";
let currentSort = "none";

const recipeContainer = document.getElementById("recipe-container");
const filterButtons = document.querySelectorAll("[data-filter]");
const sortButtons = document.querySelectorAll("[data-sort]");

// ======================
// Render Recipes
// ======================
function renderRecipes(recipeList) {
  recipeContainer.innerHTML = "";

  recipeList.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "recipe-card";

    card.innerHTML = `
      <h3>${recipe.title}</h3>
      <p><strong>Difficulty:</strong> ${recipe.difficulty}</p>
      <p><strong>Time:</strong> ${recipe.time} mins</p>
    `;

    recipeContainer.appendChild(card);
  });
}

// ======================
// Pure Filter Functions
// ======================
const filterByDifficulty = (recipes, level) =>
  recipes.filter(recipe => recipe.difficulty === level);

const filterByTime = (recipes, maxTime) =>
  recipes.filter(recipe => recipe.time < maxTime);

function applyFilter(recipes, filterType) {
  switch (filterType) {
    case "easy":
      return filterByDifficulty(recipes, "easy");
    case "medium":
      return filterByDifficulty(recipes, "medium");
    case "hard":
      return filterByDifficulty(recipes, "hard");
    case "quick":
      return filterByTime(recipes, 30);
    default:
      return recipes;
  }
}

// ======================
// Pure Sort Functions
// ======================
const sortByName = (recipes) =>
  [...recipes].sort((a, b) => a.title.localeCompare(b.title));

const sortByTime = (recipes) =>
  [...recipes].sort((a, b) => a.time - b.time);

function applySort(recipes, sortType) {
  switch (sortType) {
    case "name":
      return sortByName(recipes);
    case "time":
      return sortByTime(recipes);
    default:
      return recipes;
  }
}

// ======================
// Update Display
// ======================
function updateDisplay() {
  let result = recipes;

  result = applyFilter(result, currentFilter);
  result = applySort(result, currentSort);

  console.log(`Displaying ${result.length} recipes (Filter: ${currentFilter}, Sort: ${currentSort})`);
  renderRecipes(result);
}

// ======================
// Active Button Styling
// ======================
function updateActiveButtons() {
  filterButtons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === currentFilter);
  });

  sortButtons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.sort === currentSort);
  });
}

// ======================
// Event Handlers
// ======================
filterButtons.forEach(button => {
  button.addEventListener("click", (e) => {
    currentFilter = e.target.dataset.filter;
    updateActiveButtons();
    updateDisplay();
  });
});

sortButtons.forEach(button => {
  button.addEventListener("click", (e) => {
    currentSort = e.target.dataset.sort;
    updateActiveButtons();
    updateDisplay();
  });
});

// ======================
// Initialize App
// ======================
updateDisplay();
updateActiveButtons();