

const meals = [
  // ---------- 1) Carbonara ----------
  {
    title: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    image: "images/carbonara.jpg",
    rating: 4.8,
    reviews: 234,
    difficulty: "Easy",
    cuisine: "Italian",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    ingredients: [
      "400g spaghetti pasta",
      "200g pancetta or guanciale, diced",
      "4 large eggs",
      "100g Pecorino Romano cheese, grated",
      "50g Parmesan cheese, grated",
      "Freshly ground black pepper",
      "Salt for pasta water"
    ],
    instructions: [
      "Bring a large pot of salted water to boil. Cook spaghetti until al dente.",
      "Heat a large skillet over medium heat. Add diced pancetta and cook until crispy.",
      "Whisk together eggs, grated cheeses, and plenty of black pepper.",
      "Reserve 1 cup of pasta water, drain the pasta, and add it to the skillet.",
      "Remove from heat, pour in the egg mixture while tossing, adding pasta water until creamy.",
      "Serve immediately with extra cheese and pepper."
    ],
    nutrition: { calories: "520 kcal", protein: "28g", carbs: "62g", fat: "18g", fiber: "3g", sodium: "680mg" },
    tips: [
      "Use room temperature eggs for a smoother sauce consistency",
      "Work quickly when mixing eggs with hot pasta to avoid scrambling",
      "Reserve extra pasta water - it's the secret to perfect creaminess",
      "Freshly grated cheese makes all the difference in flavor",
      "Never add cream - authentic carbonara is made with eggs only"
    ]
  },

  // ---------- 2) Koshari ----------
  {
    title: "Egyptian Koshari",
    description: "Egypt's favorite street food: rice, lentils, pasta and chickpeas with spicy tomato sauce",
    image: "images/koshari.jpg",
    rating: 4.9,
    reviews: 412,
    difficulty: "Medium",
    cuisine: "Egyptian",
    prepTime: "20 min",
    cookTime: "45 min",
    servings: "6 people",
    ingredients: [
      "1 cup brown lentils",
      "1 cup short-grain rice",
      "1 cup small macaroni",
      "1 can chickpeas, drained",
      "3 large onions, thinly sliced",
      "400g crushed tomatoes",
      "4 garlic cloves, minced",
      "2 tbsp white vinegar",
      "1 tsp cumin",
      "Oil, salt and chili flakes"
    ],
    instructions: [
      "Boil the lentils until tender, then drain and set aside.",
      "Cook the rice with a pinch of salt and a little oil until fluffy.",
      "Boil the macaroni until al dente and drain.",
      "Fry the sliced onions in oil until deep golden and crispy.",
      "For the sauce, saute garlic, add tomatoes, cumin, salt and chili, and simmer for 15 minutes.",
      "Layer rice, lentils, macaroni and chickpeas on a plate, then top with sauce, vinegar and crispy onions."
    ],
    nutrition: { calories: "610 kcal", protein: "20g", carbs: "105g", fat: "12g", fiber: "14g", sodium: "720mg" },
    tips: [
      "Fry the onions in batches so they get crispy, not soggy",
      "Save a little onion oil to flavor the rice",
      "Add a splash of garlic vinegar (daqqa) at the end for authentic taste",
      "Serve with extra hot sauce on the side"
    ]
  },

  // ---------- 3) Shakshuka ----------
  {
    title: "Spicy Shakshuka",
    description: "Eggs poached in a rich, spiced tomato and pepper sauce",
    image: "images/shakshuka.jpg",
    rating: 4.7,
    reviews: 189,
    difficulty: "Easy",
    cuisine: "Middle Eastern",
    prepTime: "10 min",
    cookTime: "25 min",
    servings: "3 people",
    ingredients: [
      "6 large eggs",
      "1 onion, diced",
      "1 red bell pepper, diced",
      "3 garlic cloves, minced",
      "800g canned tomatoes",
      "1 tsp cumin",
      "1 tsp paprika",
      "Chili flakes to taste",
      "Fresh parsley, chopped",
      "Olive oil and salt"
    ],
    instructions: [
      "Heat olive oil in a wide pan and saute onion and pepper until soft.",
      "Add garlic and spices and cook for one minute.",
      "Pour in the tomatoes, season with salt, and simmer for 10-12 minutes until thick.",
      "Make small wells in the sauce and crack an egg into each one.",
      "Cover and cook on low heat for 5-8 minutes until the whites are set.",
      "Sprinkle with parsley and serve hot with bread."
    ],
    nutrition: { calories: "320 kcal", protein: "17g", carbs: "20g", fat: "19g", fiber: "5g", sodium: "610mg" },
    tips: [
      "Let the sauce thicken well before adding the eggs",
      "Cover the pan so the egg tops cook in the steam",
      "Add crumbled feta for extra creaminess",
      "Serve straight from the pan with warm bread"
    ]
  },

  // ---------- 4) Margherita Pizza ----------
  {
    title: "Homemade Margherita Pizza",
    description: "Crispy crust topped with tomato sauce, fresh mozzarella and basil",
    image: "images/pizza.jpg",
    rating: 4.8,
    reviews: 356,
    difficulty: "Medium",
    cuisine: "Italian",
    prepTime: "90 min",
    cookTime: "12 min",
    servings: "4 people",
    ingredients: [
      "500g bread flour",
      "7g dry yeast",
      "325ml warm water",
      "1 tsp salt",
      "1 tbsp olive oil",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves"
    ],
    instructions: [
      "Mix flour, yeast, salt, water and oil, then knead for 10 minutes until smooth.",
      "Cover the dough and let it rise for about 1 hour.",
      "Preheat the oven to its highest temperature with a baking tray inside.",
      "Stretch the dough into rounds and spread a thin layer of tomato sauce.",
      "Top with torn mozzarella and bake for 10-12 minutes until the crust is golden.",
      "Finish with fresh basil and a drizzle of olive oil."
    ],
    nutrition: { calories: "480 kcal", protein: "21g", carbs: "68g", fat: "13g", fiber: "4g", sodium: "850mg" },
    tips: [
      "A very hot oven is the secret to a crisp crust",
      "Do not overload the pizza with sauce",
      "Pat the mozzarella dry so the pizza does not get soggy",
      "Add the basil after baking so it stays fresh"
    ]
  },

  // ---------- 5) Chicken Alfredo ----------
  {
    title: "Chicken Alfredo Pasta",
    description: "Tender chicken and fettuccine in a rich garlic parmesan cream sauce",
    image: "images/alfredo.jpg",
    rating: 4.6,
    reviews: 278,
    difficulty: "Easy",
    cuisine: "Italian-American",
    prepTime: "10 min",
    cookTime: "25 min",
    servings: "4 people",
    ingredients: [
      "350g fettuccine",
      "2 chicken breasts, sliced",
      "2 cups heavy cream",
      "1 cup grated Parmesan",
      "3 garlic cloves, minced",
      "2 tbsp butter",
      "Salt, pepper and parsley"
    ],
    instructions: [
      "Cook the fettuccine in salted water until al dente, then drain.",
      "Season the chicken and sear in a pan until golden and cooked through. Set aside.",
      "In the same pan melt the butter and saute the garlic for 30 seconds.",
      "Pour in the cream and simmer for 3-4 minutes, then stir in the Parmesan until smooth.",
      "Add the pasta and chicken and toss in the sauce.",
      "Garnish with parsley and serve right away."
    ],
    nutrition: { calories: "780 kcal", protein: "38g", carbs: "65g", fat: "42g", fiber: "3g", sodium: "720mg" },
    tips: [
      "Grate the Parmesan yourself so the sauce melts smoothly",
      "Keep the heat low once the cheese goes in",
      "Add a splash of pasta water if the sauce gets too thick",
      "Slice the chicken thin so it cooks fast and stays juicy"
    ]
  },

  // ---------- 6) Burger ----------
  {
    title: "Classic Beef Burger",
    description: "Juicy grilled beef patty with melted cheese and fresh toppings",
    image: "images/burger.jpg",
    rating: 4.7,
    reviews: 301,
    difficulty: "Easy",
    cuisine: "American",
    prepTime: "15 min",
    cookTime: "10 min",
    servings: "4 people",
    ingredients: [
      "600g ground beef (20% fat)",
      "4 burger buns",
      "4 slices cheddar cheese",
      "1 tomato, sliced",
      "Lettuce leaves",
      "1 red onion, sliced",
      "Pickles",
      "Ketchup and mayo",
      "Salt and black pepper"
    ],
    instructions: [
      "Divide the beef into 4 loosely shaped patties and press a small dimple in the middle.",
      "Season both sides generously with salt and pepper.",
      "Cook on a hot grill or skillet for 3-4 minutes per side.",
      "Add the cheese in the last minute and cover to melt.",
      "Toast the buns lightly on the cut side.",
      "Assemble with sauces, lettuce, tomato, onion and pickles."
    ],
    nutrition: { calories: "690 kcal", protein: "36g", carbs: "40g", fat: "42g", fiber: "3g", sodium: "910mg" },
    tips: [
      "Do not overwork the meat or the patty gets tough",
      "Season only right before cooking",
      "Let the patty rest for 2 minutes before assembling",
      "Never press the patty while it cooks"
    ]
  },

  // ---------- 7) Kofta ----------
  {
    title: "Grilled Beef Kofta",
    description: "Spiced minced beef skewers grilled to smoky perfection",
    image: "images/kofta.jpg",
    rating: 4.8,
    reviews: 223,
    difficulty: "Medium",
    cuisine: "Egyptian",
    prepTime: "20 min",
    cookTime: "15 min",
    servings: "5 people",
    ingredients: [
      "700g minced beef",
      "1 large onion, grated",
      "1/2 cup fresh parsley, chopped",
      "3 garlic cloves, minced",
      "1 tsp cumin",
      "1 tsp coriander",
      "1/2 tsp allspice",
      "Salt and black pepper"
    ],
    instructions: [
      "Squeeze the excess liquid out of the grated onion.",
      "Mix the beef with onion, parsley, garlic, spices and salt until well combined.",
      "Chill the mixture for 30 minutes.",
      "Shape the mixture around skewers into long, even fingers.",
      "Grill over medium-high heat for 10-15 minutes, turning often.",
      "Serve with pita, tahini salad and grilled tomatoes."
    ],
    nutrition: { calories: "420 kcal", protein: "34g", carbs: "6g", fat: "28g", fiber: "2g", sodium: "560mg" },
    tips: [
      "Use meat with some fat so the kofta stays juicy",
      "Wet your hands when shaping to stop the meat sticking",
      "Chilling the mix helps it hold on the skewers",
      "Do not move the skewers until they release naturally from the grill"
    ]
  },

  // ---------- 8) Chicken Fajitas ----------
  {
    title: "Sizzling Chicken Fajitas",
    description: "Marinated chicken with colorful peppers, served in warm tortillas",
    image: "images/fajitas.jpg",
    rating: 4.6,
    reviews: 164,
    difficulty: "Easy",
    cuisine: "Mexican",
    prepTime: "20 min",
    cookTime: "15 min",
    servings: "4 people",
    ingredients: [
      "600g chicken breast, sliced into strips",
      "2 bell peppers, sliced",
      "1 large onion, sliced",
      "2 tbsp olive oil",
      "1 tbsp fajita seasoning",
      "Juice of 1 lime",
      "8 flour tortillas",
      "Sour cream, salsa and guacamole to serve"
    ],
    instructions: [
      "Toss the chicken with oil, seasoning and lime juice and marinate for 15 minutes.",
      "Heat a skillet over high heat and cook the chicken for 5-6 minutes until browned. Remove.",
      "Cook the peppers and onion in the same pan until slightly charred but still crisp.",
      "Return the chicken to the pan and toss everything together.",
      "Warm the tortillas in a dry pan or the microwave.",
      "Fill the tortillas and top with sour cream, salsa and guacamole."
    ],
    nutrition: { calories: "450 kcal", protein: "36g", carbs: "42g", fat: "14g", fiber: "5g", sodium: "640mg" },
    tips: [
      "Use a very hot pan to get a good char instead of steaming",
      "Do not crowd the pan, cook in batches if needed",
      "Squeeze fresh lime over the top before serving",
      "Slice the vegetables evenly so they cook together"
    ]
  },

  // ---------- 9) Fattah ----------
  {
    title: "Egyptian Meat Fattah",
    description: "Layers of crispy bread, rice, tender meat and garlicky tomato sauce",
    image: "images/fattah.jpg",
    rating: 4.9,
    reviews: 198,
    difficulty: "Hard",
    cuisine: "Egyptian",
    prepTime: "30 min",
    cookTime: "120 min",
    servings: "6 people",
    ingredients: [
      "1kg beef or lamb on the bone",
      "2 cups rice",
      "3 pita breads, cut and toasted",
      "1 onion, 2 bay leaves and cardamom for the broth",
      "6 garlic cloves, minced",
      "1/2 cup white vinegar",
      "2 cups tomato sauce",
      "Ghee, salt and pepper"
    ],
    instructions: [
      "Boil the meat with onion, bay leaves, cardamom and salt for about 1.5 hours until tender.",
      "Keep the broth and cook the rice in some of it.",
      "Toast the pita pieces in the oven until crisp.",
      "Fry the garlic in ghee, add the vinegar, then the tomato sauce, and simmer for 10 minutes.",
      "Layer the toasted bread in a dish, drizzle with a little broth, and top with rice.",
      "Pour over the garlic tomato sauce and place the meat on top."
    ],
    nutrition: { calories: "740 kcal", protein: "42g", carbs: "78g", fat: "28g", fiber: "4g", sodium: "820mg" },
    tips: [
      "Slow cooking the meat gives the best broth and tenderness",
      "Do not soak the bread too early or it gets mushy",
      "Adjust the vinegar to your taste",
      "Serve right after assembling while the bread is still crisp"
    ]
  },

  // ---------- 10) Shawarma ----------
  {
    title: "Chicken Shawarma Wrap",
    description: "Spiced marinated chicken wrapped with garlic sauce and pickles",
    image: "images/shawarma.jpg",
    rating: 4.7,
    reviews: 267,
    difficulty: "Medium",
    cuisine: "Middle Eastern",
    prepTime: "30 min",
    cookTime: "20 min",
    servings: "4 people",
    ingredients: [
      "700g boneless chicken thighs",
      "1/2 cup plain yogurt",
      "4 garlic cloves, minced",
      "2 tbsp lemon juice",
      "1 tsp cumin, paprika and turmeric",
      "4 pita or saj breads",
      "Pickled cucumbers and tomatoes",
      "Garlic sauce (toum) or tahini"
    ],
    instructions: [
      "Mix yogurt, garlic, lemon juice and spices, add the chicken and marinate for at least 2 hours.",
      "Cook the chicken in a hot pan or grill for 6-8 minutes per side until charred and done.",
      "Rest the chicken for 5 minutes, then slice it thinly.",
      "Spread garlic sauce on the bread and add chicken, pickles and tomato.",
      "Roll tightly and toast the wrap in a dry pan for a minute on each side."
    ],
    nutrition: { calories: "540 kcal", protein: "40g", carbs: "45g", fat: "20g", fiber: "3g", sodium: "780mg" },
    tips: [
      "Use chicken thighs, they stay juicy and are full of flavor",
      "Overnight marinating gives the best result",
      "Slice the chicken against the grain",
      "Toast the wrap before serving for a crispy outside"
    ]
  }
];


function getRandomMeal() {
  const index = Math.floor(Math.random() * meals.length);
  return meals[index];
}

function renderMeal(meal) {
  document.getElementById("recipeTitle").innerHTML = meal.title;
  document.getElementById("recipeDescription").innerHTML = meal.description;
  document.getElementById("recipeRating").innerHTML = meal.rating;
  document.getElementById("recipeReviews").innerHTML = "(" + meal.reviews + " reviews)";
  document.getElementById("recipeDifficulty").innerHTML = meal.difficulty;
  document.getElementById("recipeCuisine").innerHTML = meal.cuisine;
  document.getElementById("prepTime").innerHTML = meal.prepTime;
  document.getElementById("cookTime").innerHTML = meal.cookTime;
  document.getElementById("servings").innerHTML = meal.servings;

  document.getElementById("recipeImage").src = meal.image;

  
   var ingredientsHTML = "";

  for (var i = 0; i < meal.ingredients.length; i++) {
    ingredientsHTML += `<li><span class="num">${i + 1}</span>${meal.ingredients[i]}</li>`;
  }

  document.getElementById("ingredientsList").innerHTML = ingredientsHTML;
  
  var instructionsHTML = "";

  for (var i = 0; i < meal.instructions.length; i++) {
    instructionsHTML += `
      <div class="step-item">
        <span class="step-num">${i + 1}</span>
        <p>${meal.instructions[i]}</p>
      </div>`;
  }

  document.getElementById("instructionsList").innerHTML = instructionsHTML;


  var tipsHTML = "";

  for (var i = 0; i < meal.tips.length; i++) {
    tipsHTML += `
      <div class="tip-item">
        <i class="fa-solid fa-circle-check"></i>${meal.tips[i]}
      </div>`;
  }

  document.getElementById("tipsList").innerHTML = tipsHTML;
  document.getElementById("calories").innerHTML = meal.nutrition.calories;
  document.getElementById("protein").innerHTML = meal.nutrition.protein;
  document.getElementById("carbs").innerHTML = meal.nutrition.carbs;
  document.getElementById("fat").innerHTML = meal.nutrition.fat;
  document.getElementById("fiber").innerHTML = meal.nutrition.fiber;
  document.getElementById("sodium").innerHTML = meal.nutrition.sodium;
}

renderMeal(getRandomMeal());

document.getElementById("tryAnotherBtn").addEventListener("click", function () {
  renderMeal(getRandomMeal());
});