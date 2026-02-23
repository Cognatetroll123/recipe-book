const recipeGrid = document.getElementById('recipeGrid');
const recipeModal = document.getElementById('recipeModal');


let recipes = JSON.parse(localStorage.getItem('recipes')) || [
{
name: "Biryani",
ingredients: "Rice, Chicken, Spices, Yogurt, Onions",
instructions: "Cook rice and chicken separately. Layer with spices and cook on low flame."
},
{
name: "Paneer Butter Masala",
ingredients: "Paneer, Tomatoes, Cream, Butter, Spices",
instructions: "Make tomato gravy, add paneer cubes, finish with cream and butter."
},
{
name: "Masala Dosa",
ingredients: "Dosa batter, Potatoes, Onions, Spices",
instructions: "Spread dosa, stuff with spiced potato filling, and serve with chutney."
}
];


function displayRecipes() {
recipeGrid.innerHTML = '';
recipes.forEach((recipe) => {
const card = document.createElement('div');
card.className = 'recipe-card';
card.innerHTML = `
<h3>${recipe.name}</h3>
<p><strong>Ingredients:</strong> ${recipe.ingredients}</p>
<p><strong>Instructions:</strong> ${recipe.instructions}</p>
`;
recipeGrid.appendChild(card);
});
}


function openModal() {
recipeModal.style.display = 'flex';
}


function closeModal() {
recipeModal.style.display = 'none';
}


function saveRecipe() {
const name = document.getElementById('recipeName').value;
const ingredients = document.getElementById('recipeIngredients').value;
const instructions = document.getElementById('recipeInstructions').value;


if (name && ingredients && instructions) {
recipes.push({ name, ingredients, instructions });
localStorage.setItem('recipes', JSON.stringify(recipes));
displayRecipes();
closeModal();
document.getElementById('recipeName').value = '';
document.getElementById('recipeIngredients').value = '';
document.getElementById('recipeInstructions').value = '';
} else {
alert('Please fill all fields');
}
}


// Close modal when clicking outside
window.onclick = function(event) {
if (event.target == recipeModal) {
closeModal();
}
}


displayRecipes();