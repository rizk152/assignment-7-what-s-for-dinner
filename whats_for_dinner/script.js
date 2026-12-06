// The meals array stores all the food information.
// Every meal is an object with its name, ingredients and steps.

const meals = [
    {
        name: "Grilled Chicken with Rice",
        emoji: "🍗",
        description: "A simple and tasty dinner for any day of the week.",
        time: "30 minutes",
        ingredients: ["Chicken breast", "Rice", "Olive oil", "Garlic", "Salt and pepper", "Mixed spices"],
        steps: [
            "Season the chicken with salt, pepper and spices.",
            "Heat olive oil in a pan and cook the chicken until golden.",
            "Cook the rice according to the package instructions.",
            "Serve the chicken with rice and enjoy."
        ],
        photo: "Parboiled rice with chicken, peppers, cucurbita, peas and tomato.jpg"
    },
    {
        name: "Creamy Chicken Pasta",
        emoji: "🍝",
        description: "Creamy pasta with chicken, perfect for a filling meal.",
        time: "25 minutes",
        ingredients: ["Pasta", "Chicken pieces", "Cooking cream", "Garlic", "Parmesan cheese", "Salt and pepper"],
        steps: [
            "Boil the pasta in salted water until cooked.",
            "Cut the chicken into small pieces and cook it in a pan.",
            "Add garlic and cooking cream, then stir.",
            "Mix in the pasta and add Parmesan cheese."
        ],
        photo: "Chicken fettuccine alfredo.JPG"
    },
    {
        name: "Homemade Beef Burger",
        emoji: "🍔",
        description: "A homemade burger with fresh vegetables and a soft bun.",
        time: "20 minutes",
        ingredients: ["Ground beef", "Burger buns", "Cheese slices", "Tomato", "Lettuce", "Salt and pepper"],
        steps: [
            "Season the ground beef and make burger patties.",
            "Cook the patties in a hot pan until fully cooked.",
            "Put a cheese slice on each patty.",
            "Serve in the bun with tomato and lettuce."
        ],
        photo: "Hamburger (black bg).jpg"
    },
    {
        name: "Vegetable Fried Rice",
        emoji: "🍚",
        description: "A quick dinner made with rice and colorful vegetables.",
        time: "15 minutes",
        ingredients: ["Cooked rice", "Carrots", "Peas", "Egg", "Soy sauce", "Cooking oil"],
        steps: [
            "Cut the carrots into small pieces.",
            "Heat oil in a pan and cook the carrots and peas.",
            "Add the egg and stir until cooked.",
            "Add rice and soy sauce and mix everything."
        ],
        photo: "Egg Fried rice.jpg"
    },
    {
        name: "Baked Fish with Potatoes",
        emoji: "🐟",
        description: "A light and delicious meal with baked fish and potatoes.",
        time: "40 minutes",
        ingredients: ["Fish fillets", "Potatoes", "Lemon", "Olive oil", "Garlic", "Salt and cumin"],
        steps: [
            "Heat the oven to 200°C.",
            "Season the fish with lemon, garlic, salt and cumin.",
            "Put the potatoes in a baking tray with olive oil.",
            "Add the fish and bake until everything is cooked."
        ],
        photo: "Salmon al horno.jpg"
    }
];

// These are the elements that will change when we choose a meal.
const mealName = document.getElementById("mealName");
const mealDescription = document.getElementById("mealDescription");
const mealImage = document.getElementById("mealImage");
const ingredients = document.getElementById("ingredients");
const steps = document.getElementById("steps");
const mealTime = document.getElementById("mealTime");
const surpriseButton = document.getElementById("surpriseButton");
const mealsList = document.getElementById("mealsList");

// Get the food photo from Wikimedia Commons.
function getPhoto(photoName) {
    return "https://commons.wikimedia.org/wiki/Special:FilePath/" +
        encodeURIComponent(photoName) + "?width=700";
}

// Display the photo. If it does not load, show the meal emoji instead.
function addPhoto(place, meal) {
    place.innerHTML = "";

    const picture = document.createElement("img");
    picture.src = getPhoto(meal.photo);
    picture.alt = meal.name;

    picture.onerror = function () {
        place.textContent = meal.emoji;
    };

    place.appendChild(picture);
}

// This function displays all details of the selected meal.
function showMeal(meal) {
    mealName.textContent = meal.name;
    mealDescription.textContent = meal.description;
    mealTime.textContent = "⏱ " + meal.time;

    addPhoto(mealImage, meal);

    // Remove the old ingredients before adding the new ones.
    ingredients.innerHTML = "";

    meal.ingredients.forEach(function (item) {
        const li = document.createElement("li");
        li.textContent = item;
        ingredients.appendChild(li);
    });

    // Add the cooking steps.
    steps.innerHTML = "";

    meal.steps.forEach(function (step) {
        const li = document.createElement("li");
        li.textContent = step;
        steps.appendChild(li);
    });
}

// Choose a random meal from the array.
function chooseMeal() {
    const number = Math.floor(Math.random() * meals.length);
    showMeal(meals[number]);
}

// When the button is clicked, choose another meal.
surpriseButton.addEventListener("click", chooseMeal);

// Create a small card for every meal in the list.
meals.forEach(function (meal) {
    const card = document.createElement("button");
    card.className = "meal-card";
    card.type = "button";

    const photo = document.createElement("div");
    photo.className = "meal-photo";
    addPhoto(photo, meal);

    const name = document.createElement("span");
    name.textContent = meal.name;

    card.appendChild(photo);
    card.appendChild(name);

    // Clicking a card shows that meal at the top of the page.
    card.addEventListener("click", function () {
        showMeal(meal);
        document.getElementById("home").scrollIntoView({
            behavior: "smooth"
        });
    });

    mealsList.appendChild(card);
});

// Show the first meal when the website opens.
showMeal(meals[0]);
