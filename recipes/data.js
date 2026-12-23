// Recipe box + weekly plans for thevernonfam.com/recipes/
//
// To add a recipe: add an entry to RECIPES (the key is its URL slug).
// Keep titles to 50 characters or fewer: phones show three lines, then cut the title off with "…".
// Put the main dish first.
// To plan a week: add an entry to WEEKS with the Monday date and a recipe slug per day.
// Optional "methods" (two or more) adds a cook-method switch to a recipe card. Each entry has a
// "key" (never change it once published, like a slug) and a "label", and may override "time",
// "ingredients" and "steps"; omitted fields use the recipe's own. The first method is the
// default, and Recipe Box tiles show the recipe's own time. Recipe Box search matches every
// method's ingredients. A single-entry list applies its overrides without showing a switch.
// Optional "source" credits where a recipe came from. Plain text only; the page handles escaping.
// Optional "nutrition" adds a collapsed Nutrition panel: per-serving "calories", "protein", "carbs",
// "fiber", "fat" (grams) and "sodium" (mg), plus "servings" and a "basis" line saying what's counted.

window.RECIPES = {
  "salsa-chicken-bowls": {
    title: "Slow Cooker Salsa Chicken Bowls",
    time: "10 min prep · 4–6 hours on low",
    tags: ["chicken", "slow cooker"],
    ingredients: [
      "2 lb chicken breast",
      "24 oz salsa",
      "½ tsp each garlic powder, cumin and chili powder",
      "Cooked rice",
      "Optional cheddar"
    ],
    steps: [
      "Place chicken, salsa and seasonings in slow cooker.",
      "Cook on low 4–6 hours until chicken reaches 165°F.",
      "Shred chicken, stir into salsa and serve over rice for family."
    ],
    note: "For your 4&2, measure chicken and approved vegetables separately. Check salsa and cheese allowances; no rice in your Lean & Green."
  },

  "turkey-cheeseburger-skillet": {
    title: "Cheesy Ground Turkey Cheeseburger Skillet",
    time: "25–30 minutes",
    tags: ["turkey", "skillet"],
    ingredients: [
      "2 lb 93% lean ground turkey",
      "1 onion, diced",
      "2 bags cauliflower rice (12 oz each)",
      "1 can diced tomatoes (14.5 oz), drained",
      "1 cup reduced-fat cheddar",
      "2 tbsp ketchup",
      "1 tsp garlic powder, ½ tsp salt, ½ tsp pepper",
      "About 2 lb potatoes, for wedges"
    ],
    steps: [
      "Cut potatoes into wedges and roast at 425°F for 30–35 minutes.",
      "Brown turkey and onion in a skillet until turkey reaches 165°F.",
      "Add cauliflower rice, tomatoes and seasonings; cook 6–8 minutes.",
      "Stir in ketchup, top with cheddar, cover until melted. Serve wedges separately."
    ],
    note: "Measure your cooked turkey and approved vegetables before adding ketchup and cheese. Count toppings according to your plan."
  },

  "mini-turkey-meatloaves": {
    title: "Mini Turkey Meatloaves & Mashed Potatoes",
    time: "45 minutes · makes enough for two nights",
    tags: ["turkey", "oven", "makes leftovers"],
    ingredients: [
      "3 lb 93% lean ground turkey",
      "1 onion, finely diced",
      "2 eggs",
      "¾ cup breadcrumbs",
      "½ cup tomato sauce",
      "1 tsp each garlic powder, Italian seasoning and salt",
      "½ tsp pepper",
      "¼ cup ketchup for glaze",
      "2 bags green beans (12 oz each)",
      "About 3 lb potatoes",
      "Milk and butter for mash"
    ],
    steps: [
      "Heat oven to 375°F.",
      "Mix turkey, onion, eggs, breadcrumbs, tomato sauce and seasonings; form about 16 small meatloaves.",
      "Top with ketchup and bake 25–35 minutes, until centers reach 165°F.",
      "Boil potatoes until tender; mash with milk and butter. Cook green beans.",
      "Refrigerate the second night's portions promptly."
    ],
    note: "Set aside plain seasoned turkey before adding breadcrumbs, eggs, tomato sauce or glaze. Measure your approved vegetables; potatoes are a family side."
  },

  "leftover-meatloaves": {
    title: "Leftover Mini Turkey Meatloaves",
    time: "10–20 minutes",
    tags: ["leftovers"],
    leftoversOf: "mini-turkey-meatloaves",
    ingredients: [
      "Reserved mini meatloaves",
      "Leftover green beans and mashed potatoes",
      "Splash of broth, optional"
    ],
    steps: [
      "Place meatloaves in a covered baking dish with a splash of broth.",
      "Reheat at 350°F for about 15–20 minutes until centers reach 165°F.",
      "Warm mashed potatoes and green beans and serve."
    ],
    note: "Use your separately portioned meatloaf and approved vegetables. Three pounds of turkey makes small servings for eight people across two nights."
  },

  "chicken-vegetable-soup": {
    title: "Homestyle Chicken & Vegetable Soup",
    time: "40–45 minutes · good made ahead",
    tags: ["chicken", "soup", "make ahead"],
    ingredients: [
      "2 lb chicken breast",
      "8 cups chicken broth",
      "4 carrots, sliced",
      "4 celery stalks, sliced",
      "1 onion, diced",
      "2 garlic cloves, minced",
      "1 tsp Italian seasoning",
      "½ tsp pepper; salt to taste",
      "12 oz egg noodles, cooked separately"
    ],
    steps: [
      "Combine broth, chicken, vegetables and seasonings in a large pot.",
      "Simmer gently 20–25 minutes, until chicken reaches 165°F.",
      "Shred chicken, return to pot and simmer 5–10 minutes until vegetables are tender.",
      "Cook noodles separately and add to family bowls.",
      "If prepared ahead, refrigerate promptly and reheat to 165°F."
    ],
    note: "Noodles are a family addition. Carrots do not count as approved Greens on the legacy 4&2; prepare your measured chicken with approved vegetables separately."
  },

  "slow-cooker-italian-chicken": {
    title: "Slow Cooker Italian Chicken & Noodles",
    time: "10 min prep · 4–6 hours on low",
    tags: ["chicken", "slow cooker"],
    ingredients: [
      "2 lb boneless, skinless chicken breast",
      "2 cans Italian-style diced tomatoes (14.5 oz each)",
      "½ cup chicken broth",
      "1 tsp Italian seasoning",
      "½ tsp garlic powder",
      "2 bags frozen green beans (12 oz each)",
      "12 oz egg noodles",
      "1–2 tbsp butter for family noodles"
    ],
    steps: [
      "Put the chicken, diced tomatoes, broth, Italian seasoning and garlic powder into the slow cooker.",
      "Cover and cook on low for 4–6 hours, until the chicken reaches 165°F.",
      "Shred the chicken with two forks and stir into the tomatoes.",
      "Cook the green beans separately until tender.",
      "Boil the egg noodles according to the package and toss with butter.",
      "Serve chicken with green beans and noodles on the side."
    ],
    note: "Measure your cooked chicken and green beans separately. Two pounds of chicken shared among eight people may not leave enough for a full Lean portion, so reserve yours before serving. Account for tomatoes, broth and seasonings under your plan."
  },

  "turkey-taco-bowls": {
    title: "Ground Turkey Taco Bowls",
    time: "20–25 minutes · one skillet",
    tags: ["turkey", "skillet"],
    ingredients: [
      "2 lb 93% lean ground turkey",
      "2 bell peppers, diced",
      "1 yellow onion, diced",
      "2 packets taco seasoning",
      "½ cup water, or as directed on the seasoning packets",
      "2 bags frozen cauliflower rice (12 oz each)",
      "1 bag shredded cheddar (8 oz)",
      "2 cups dry rice, cooked, for the family",
      "Cooking spray or a small amount of oil"
    ],
    steps: [
      "Cook the rice according to the package.",
      "In a large skillet, brown the ground turkey and onion for 8–10 minutes, until the turkey reaches 165°F.",
      "Add diced bell peppers and cook another 4–5 minutes.",
      "Stir in taco seasoning and water. Simmer 3–5 minutes.",
      "Cook the cauliflower rice separately according to the package.",
      "Let everyone build bowls with rice, turkey mixture and cheese. Use cauliflower rice for your bowl."
    ],
    note: "Reserve a measured portion of turkey and approved vegetables before adding the seasoning packets if their allowances are unknown. Measure cheese separately and keep rice out of your Lean & Green."
  },

  "turkey-sausage-potato-skillet": {
    title: "Turkey Sausage, Green Bean & Potato Skillet",
    time: "25–30 minutes · one skillet",
    tags: ["turkey", "skillet"],
    ingredients: [
      "2 packages turkey sausage",
      "2½–3 lb potatoes, diced into small cubes",
      "1 bag frozen green beans (12 oz)",
      "1 yellow onion, diced",
      "1 tbsp olive oil",
      "½ tsp garlic powder",
      "½ tsp black pepper",
      "Salt to taste"
    ],
    steps: [
      "Dice the potatoes into small, even pieces.",
      "Microwave them in a covered microwave-safe dish with a splash of water for 6–8 minutes, until nearly tender.",
      "Heat olive oil in a large skillet over medium-high heat.",
      "Add potatoes and onion. Cook 6–8 minutes until lightly browned.",
      "Slice the turkey sausage into rounds and add to the skillet.",
      "Add frozen green beans, garlic powder and pepper.",
      "Cover and cook 5–7 minutes, stirring occasionally, until the vegetables are tender and the sausage is heated through."
    ],
    note: "Keep potatoes out of your portion. Check the turkey sausage's nutrition label before counting it as your Lean protein. If it doesn't fit, use a separately measured approved protein with green beans and other approved cooked vegetables."
  },

  "turkey-vegetable-soup": {
    title: "Easy Turkey & Vegetable Soup",
    time: "35–40 minutes · one pot",
    tags: ["turkey", "soup"],
    ingredients: [
      "2 lb 93% lean ground turkey",
      "1 medium head green cabbage, chopped",
      "2 cans diced tomatoes (14.5 oz each)",
      "6 cups chicken broth",
      "1 tsp Italian seasoning",
      "½ tsp garlic powder",
      "½ tsp black pepper",
      "Salt to taste",
      "1 package dinner rolls for the family"
    ],
    steps: [
      "In a large soup pot, brown the ground turkey over medium-high heat until cooked through to 165°F.",
      "Add chopped cabbage, diced tomatoes, chicken broth and seasonings.",
      "Bring to a gentle boil.",
      "Reduce heat, cover and simmer for 20–25 minutes, until cabbage is tender.",
      "Taste and adjust seasonings.",
      "Serve with warm dinner rolls."
    ],
    note: "Measure the cooked turkey and vegetables before combining them so your portion is easy to track. Tomatoes, broth and seasonings must also be accounted for; don't assume one bowl equals a complete Lean & Green."
  },

  "chicken-parmesan-bake": {
    title: "Easy Chicken Parmesan Bake with Zucchini",
    time: "10 min prep · 35–40 minutes total",
    tags: ["chicken", "oven"],
    ingredients: [
      "2 lb boneless, skinless chicken breast",
      "1 jar marinara sauce (24 oz)",
      "1 bag shredded mozzarella (8 oz)",
      "3 medium zucchini, sliced",
      "1 box spaghetti (16 oz)",
      "1 tsp Italian seasoning",
      "½ tsp garlic powder",
      "Cooking spray or a little olive oil"
    ],
    steps: [
      "Preheat oven to 400°F.",
      "Lightly grease a 9×13-inch baking dish.",
      "Cut thick chicken breasts horizontally into thinner cutlets so they cook evenly.",
      "Arrange chicken in the dish and season with Italian seasoning and garlic powder.",
      "Spoon marinara over the chicken.",
      "Bake for 15–20 minutes, then sprinkle mozzarella over the top.",
      "Return to the oven for another 5–10 minutes, until chicken reaches 165°F and the cheese melts.",
      "Meanwhile, sauté or roast the zucchini until tender.",
      "Cook spaghetti according to the package and serve it alongside the chicken for the family."
    ],
    note: "Set aside your measured chicken and zucchini. Count marinara and mozzarella according to their labels and your plan guide; spaghetti is for the family."
  },

  "slow-cooker-ranch-chicken": {
    title: "Slow Cooker Ranch Chicken & Rice",
    time: "5 min prep · 4–6 hours on low",
    tags: ["chicken", "slow cooker"],
    ingredients: [
      "2 lb chicken breast",
      "1 packet ranch seasoning",
      "½ cup chicken broth",
      "1 bag frozen green beans",
      "Rice and butter for the family"
    ],
    steps: [
      "Put chicken, broth and ranch seasoning in the slow cooker.",
      "Cook on low for 4–6 hours, until chicken reaches 165°F.",
      "Shred the chicken.",
      "Cook the green beans and serve alongside.",
      "Make buttered rice for the family."
    ],
    note: "Measure your cooked chicken and green beans separately. Check the ranch packet’s label before counting it; rice is a family side."
  },

  "unstuffed-pepper-skillet": {
    title: "Ground Turkey Unstuffed Pepper Skillet",
    time: "25–30 minutes · one skillet",
    tags: ["turkey", "skillet"],
    ingredients: [
      "2 lb ground turkey",
      "2 bell peppers, diced",
      "1 onion, diced",
      "1 can diced tomatoes",
      "Garlic powder and Italian seasoning",
      "Shredded cheddar",
      "Rice for the family"
    ],
    steps: [
      "Brown the turkey with the diced onion.",
      "Add peppers, tomatoes and seasonings.",
      "Simmer 10–15 minutes until peppers are tender.",
      "Serve over rice with cheese for the family."
    ],
    note: "Reserve your measured turkey and peppers before serving. Count tomatoes and cheese under your plan; rice is for the family."
  },

  "beef-and-broccoli": {
    title: "Easy Beef & Broccoli Skillet",
    time: "20 minutes · one skillet",
    tags: ["beef", "skillet"],
    ingredients: [
      "2 lb lean beef strips",
      "2 bags frozen broccoli",
      "¼ cup low-sodium soy sauce",
      "Garlic powder",
      "½ cup water",
      "White rice for the family"
    ],
    steps: [
      "Brown the beef in a skillet.",
      "Add broccoli, soy sauce, garlic powder and water.",
      "Cover and cook until broccoli is tender and beef is cooked to your preference.",
      "Serve with rice for the family."
    ],
    note: "Measure your cooked beef and broccoli separately. Count the soy sauce under your plan; rice is a family side."
  },

  "turkey-cabbage-soup": {
    title: "Creamy Turkey & Cabbage Soup",
    time: "35 minutes · one pot",
    tags: ["turkey", "soup"],
    ingredients: [
      "2 lb ground turkey",
      "½–1 head cabbage, chopped",
      "1 can diced tomatoes",
      "6 cups chicken broth",
      "4 oz light cream cheese, softened",
      "Garlic powder and Italian seasoning",
      "Dinner rolls for the family"
    ],
    steps: [
      "Brown the turkey.",
      "Add cabbage, tomatoes, broth and seasonings.",
      "Simmer 20 minutes.",
      "Stir in the softened cream cheese until smooth.",
      "Serve with dinner rolls."
    ],
    note: "Measure your cooked turkey before adding the rest, then ladle and measure your cabbage from the soup. Count cream cheese, tomatoes and broth under your plan; rolls are for the family."
  },

  "garlic-parmesan-turkey-meatballs": {
    title: "Garlic Parmesan Turkey Meatballs & Pasta",
    time: "15 min prep · 18–22 minutes in the oven",
    tags: ["turkey", "oven"],
    ingredients: [
      "2 lb ground turkey",
      "1 egg",
      "¼ cup grated Parmesan",
      "Garlic powder and Italian seasoning",
      "½ cup chicken broth",
      "2 tbsp grated Parmesan for sauce",
      "1 bag green beans and a little olive oil, for roasting",
      "Pasta for the family"
    ],
    steps: [
      "Heat oven to 400°F.",
      "Mix turkey, egg, ¼ cup Parmesan and seasonings.",
      "Form into small meatballs.",
      "Toss green beans with a little oil on a second sheet pan.",
      "Bake meatballs and green beans together about 18–22 minutes, until meatballs reach 165°F and beans are tender.",
      "Meanwhile, cook pasta according to the package.",
      "Warm broth with the 2 tbsp Parmesan for sauce and spoon over meatballs.",
      "Serve with pasta and roasted green beans."
    ],
    note: "Measure your meatballs and green beans separately. Count the Parmesan under your plan; pasta is for the family."
  },

  "chicken-broccoli-rice-skillet": {
    title: "Creamy Chicken & Broccoli Rice Skillet",
    time: "45 minutes · one pot",
    tags: ["chicken", "skillet"],
    ingredients: [
      "2½ lb boneless, skinless chicken breasts, cut into bite-sized pieces",
      "2 cups uncooked long-grain white rice",
      "5 cups chicken broth",
      "2 bags (12 oz each) frozen broccoli florets",
      "1 medium onion, diced",
      "3 cloves garlic, minced",
      "1½ cups shredded cheddar",
      "½ cup plain Greek yogurt",
      "2 tbsp olive oil",
      "1 tsp paprika",
      "1 tsp Italian seasoning",
      "1 tsp salt, plus more to taste",
      "½ tsp black pepper",
      "Fresh fruit for serving"
    ],
    steps: [
      "Heat olive oil in a large, deep skillet or Dutch oven over medium-high heat.",
      "Season chicken with paprika, Italian seasoning, salt and pepper. Cook 5–6 minutes, stirring occasionally, until lightly browned. It doesn’t need to be cooked through yet.",
      "Add the onion and cook 3 minutes. Add garlic and stir 30 seconds.",
      "Stir in the uncooked rice and broth. Bring to a boil.",
      "Reduce heat to low, cover and simmer 15 minutes.",
      "Spread the frozen broccoli over the rice. Cover and cook another 8–10 minutes, until rice is tender and chicken reaches 165°F.",
      "Remove from heat and let stand, covered, 5 minutes.",
      "Stir in the cheddar. Let it cool slightly, then stir in the Greek yogurt until creamy. Add a splash of broth if it’s too thick.",
      "Serve with fresh fruit."
    ],
    note: "Use white rice: brown rice needs much longer and more liquid. Scoop your chicken and broccoli out before the cheese and yogurt go in if you want to measure them plain. Count cheddar and yogurt under your plan; rice and fruit are for the family."
  },

  "beef-black-bean-tacos": {
    title: "Beef & Black Bean Tacos with Mexican Rice",
    time: "35 minutes · taco bar",
    tags: ["beef", "skillet"],
    ingredients: [
      "2 lb lean ground beef",
      "2 cans (15 oz each) black beans, drained and rinsed",
      "2 packets taco seasoning",
      "¾ cup water",
      "16–20 small flour or corn tortillas",
      "2 cups shredded Mexican cheese",
      "1 head romaine, shredded",
      "3 tomatoes, diced",
      "1 cup salsa",
      "1 cup plain Greek yogurt or sour cream",
      "Rice: 2 cups uncooked long-grain white rice",
      "Rice: 1 tbsp olive oil",
      "Rice: 1 can (8 oz) tomato sauce",
      "Rice: 3½ cups chicken broth",
      "Rice: 1 tsp garlic powder and 1 tsp cumin"
    ],
    steps: [
      "Start the rice: heat olive oil in a saucepan, add the dry rice and stir 2 minutes.",
      "Add tomato sauce, broth, garlic powder and cumin. Bring to a boil.",
      "Cover, reduce heat to low and simmer 18–20 minutes, until the liquid is absorbed. Rest 5 minutes, then fluff.",
      "Meanwhile, brown the beef in a large skillet over medium-high heat, breaking it up, about 8–10 minutes. Drain excess grease.",
      "Add taco seasoning, water and black beans. Simmer 5 minutes, stirring occasionally.",
      "Warm tortillas according to the package.",
      "Set out the beef, tortillas, rice, cheese, lettuce, tomatoes, salsa and yogurt so everyone builds their own."
    ],
    note: "Make yours a taco bowl: beef, beans, lettuce, tomatoes, salsa and Greek yogurt with a moderate scoop of rice. Measure the beef and vegetables separately; tortillas are for the family."
  },

  "slow-cooker-pulled-pork": {
    title: "Slow Cooker Pulled Pork Sandwiches",
    time: "15 min prep · 8–10 hours on low",
    tags: ["pork", "slow cooker"],
    ingredients: [
      "4–5 lb boneless pork shoulder (Boston butt)",
      "1 large onion, sliced",
      "½ cup chicken broth",
      "1 cup barbecue sauce, plus more for serving",
      "Rub: 2 tbsp brown sugar",
      "Rub: 1 tbsp smoked paprika (regular works)",
      "Rub: 2 tsp garlic powder and 2 tsp onion powder",
      "Rub: 1½ tsp salt and 1 tsp black pepper",
      "8 hamburger buns",
      "Sides: 3 lb sweet potatoes",
      "Sides: 2 lb fresh or frozen green beans",
      "Sides: 3 tbsp olive oil, divided",
      "Sides: salt, pepper and garlic powder"
    ],
    steps: [
      "Put the sliced onion in the bottom of a 6-quart or larger slow cooker.",
      "Mix the rub ingredients and rub all over the pork.",
      "Set the pork on the onions and pour the broth around it.",
      "Cover and cook on low 8–10 hours, until very tender. It shreds easiest around 195–205°F.",
      "Move the pork to a cutting board and shred with two forks. Discard excess fat.",
      "Remove most of the cooking liquid, saving a little to keep the pork moist.",
      "Return the pork to the slow cooker, stir in barbecue sauce and enough saved liquid to keep it juicy, and heat through.",
      "About 40 minutes before dinner, heat the oven to 425°F.",
      "Cut sweet potatoes into wedges, toss with 2 tbsp oil, salt, pepper and garlic powder, and roast on a large sheet pan 25–35 minutes, turning halfway.",
      "Toss green beans with the last 1 tbsp oil, salt and pepper. Roast on a second pan 15–20 minutes, or steam until tender.",
      "Serve the pork on buns with the sweet potatoes and green beans."
    ],
    note: "Pull your portion of pork before the barbecue sauce goes in if you want it plain, and measure it with your green beans. Count barbecue sauce under your plan; buns and sweet potatoes are for the family. Busy Wednesday? Cook the pork Tuesday night, refrigerate promptly and reheat to 165°F."
  },

  "leftover-turkey-white-bean-chili": {
    title: "Leftover Turkey & White Bean Chili",
    time: "35 minutes · one pot",
    tags: ["turkey", "soup"],
    ingredients: [
      "3 cups cooked, shredded Thanksgiving turkey",
      "3 cans (15 oz each) cannellini or great northern beans, drained and rinsed",
      "1 medium onion, diced",
      "3 cloves garlic, minced",
      "2 cans (4 oz each) diced green chiles",
      "1 can (15 oz) corn, drained",
      "4 cups chicken broth",
      "1 tsp cumin, 1 tsp chili powder, 1 tsp oregano",
      "½ tsp paprika",
      "½ tsp salt, plus more to taste",
      "½ tsp black pepper",
      "4 oz cream cheese, softened",
      "1 tbsp olive oil",
      "Juice of 1 lime",
      "Cornbread, shredded cheese or avocado for serving"
    ],
    steps: [
      "Heat olive oil in a large pot over medium heat.",
      "Add the onion and cook 4–5 minutes, until softened.",
      "Add garlic, cumin, chili powder, oregano and paprika. Stir 30 seconds.",
      "Add beans, green chiles, corn, broth, salt and pepper.",
      "Bring to a gentle boil, then simmer uncovered 15 minutes.",
      "Scoop out about 1½ cups of beans and broth, mash with a fork, and stir back in to thicken.",
      "Stir in the turkey and simmer 5–10 minutes, until heated through to 165°F.",
      "Turn heat to low and stir in the cream cheese a little at a time until melted.",
      "Add lime juice, taste and adjust seasoning.",
      "Serve with cornbread, shredded cheese or avocado."
    ],
    note: "Measure your turkey before it goes in the pot. Count beans, corn and cream cheese under your plan; cornbread is for the family. Use Thanksgiving turkey that was refrigerated promptly and kept at 40°F or below; Friday is within the 3–4 day window for cooked turkey."
  },

  "sheet-pan-sausage-peppers-potatoes": {
    title: "Sheet Pan Italian Sausage, Peppers & Potatoes",
    time: "15 min prep · 40 minutes in the oven",
    tags: ["sausage", "oven"],
    ingredients: [
      "2½–3 lb Italian sausage links (chicken, turkey or pork)",
      "3 lb baby or Yukon gold potatoes",
      "4 bell peppers, assorted colors",
      "2 large onions",
      "2 lb broccoli florets",
      "4 tbsp olive oil",
      "2 tsp Italian seasoning",
      "1 tsp garlic powder",
      "1 tsp paprika",
      "1 tsp salt",
      "½ tsp black pepper",
      "Grated Parmesan (optional)"
    ],
    steps: [
      "Heat oven to 425°F. Line two large rimmed baking sheets with parchment.",
      "Cut potatoes into about ¾-inch pieces. Slice peppers into strips and onions into thick wedges.",
      "Cut the sausage links into 1-inch pieces, whether raw or fully cooked.",
      "Toss potatoes with 2 tbsp oil, half the seasonings, and half the salt and pepper. Spread across both pans and roast 15 minutes.",
      "Meanwhile, toss peppers, onions and broccoli with the rest of the oil, seasonings, salt and pepper.",
      "Remove the pans from the oven. Add the vegetables and sausage, spreading everything in a single layer.",
      "Roast 20–25 minutes more, stirring vegetables halfway. Raw sausage must reach 160°F for pork or 165°F for chicken or turkey.",
      "Give it a few more minutes if needed, until potatoes are fork-tender and vegetables are browned at the edges.",
      "Sprinkle with Parmesan, if using."
    ],
    note: "Use both pans; crowding one makes the vegetables steam instead of roast. Measure your sausage with the peppers and broccoli. Check the sausage label before counting it; potatoes are for the family."
  },

  "cabbage-casserole": {
    title: "Old-Fashioned Cabbage Casserole",
    time: "15 min prep · 30 minutes in the oven · serves 8",
    tags: ["side dish", "casserole", "oven", "thanksgiving"],
    ingredients: [
      "1 small head green cabbage",
      "1 medium Vidalia onion, chopped",
      "8 tbsp butter",
      "Salt and pepper",
      "1 can condensed cream of chicken or cream of mushroom soup (10 oz)",
      "⅓ cup mayonnaise",
      "Topping: 3 tbsp melted butter",
      "Topping: 1 cup shredded sharp cheddar",
      "Topping: 1 sleeve Ritz crackers (about 30), coarsely crushed"
    ],
    steps: [
      "Preheat oven to 350°F. Lightly grease a 2-quart casserole dish.",
      "Coarsely chop the cabbage. Melt butter in a large nonstick pan. Add cabbage and onion and cook 8–10 minutes, stirring often, until partially cooked down.",
      "Season to taste with salt and pepper.",
      "Transfer the cabbage mixture to the prepared dish.",
      "In a small bowl, stir together soup and mayonnaise. Spread over the cabbage.",
      "In another bowl, stir together melted butter, cheese and cracker crumbs. Sprinkle over the casserole.",
      "Bake 30 minutes, until the topping is browned."
    ]
  },

  "apple-orange-cranberry-sauce": {
    title: "Apple-Orange Cranberry Sauce",
    time: "15 min prep · 20 min cooking · plus 1 hour to cool · makes 3½–4 cups",
    tags: ["side dish", "make ahead", "thanksgiving"],
    source: "Adapted from Williams-Sonoma Kitchen Library, Thanksgiving & Christmas, by Chuck Williams (1993)",
    ingredients: [
      "½ orange",
      "2 cups water",
      "1 tart apple, such as Granny Smith, pippin or McIntosh",
      "3 cups fresh cranberries",
      "1¼ cups sugar",
      "½ tsp ground cinnamon",
      "¼ tsp ground cloves"
    ],
    steps: [
      "Squeeze the juice from the orange and set the juice aside. Remove and discard the membrane from inside the rind, and cut the rind into small dice.",
      "In a small saucepan over high heat, combine the rind and the water and bring to a boil. Cook 10 minutes, then drain and set aside.",
      "Peel, core and quarter the apple. Cut into ½-inch dice and place in a saucepan.",
      "Sort the cranberries, discarding any soft ones. Add to the apples with the orange juice, orange rind, sugar, cinnamon and cloves.",
      "Bring to a boil over high heat, then reduce the heat to low and partially cover the pan.",
      "Simmer gently, stirring occasionally, 10–15 minutes, until the sauce thickens, the apple is tender and the cranberries have burst.",
      "Transfer to a heatproof bowl and let cool 1 hour before serving. Or cover and refrigerate; bring to room temperature before serving.",
      "Transfer to a sauceboat and pass at the table."
    ]
  },

  "creamy-chicken-broccoli-pasta": {
    title: "Creamy Chicken & Broccoli Pasta",
    time: "30 minutes",
    tags: ["chicken", "pasta", "skillet"],
    ingredients: [
      "2½ lb chicken breast, diced",
      "2 lb broccoli florets",
      "24 oz whole-grain pasta",
      "3 cloves garlic, minced",
      "2 tbsp olive oil",
      "2 tbsp butter",
      "3 tbsp flour",
      "2 cups milk",
      "1 cup chicken broth",
      "1 cup grated Parmesan",
      "1 tsp Italian seasoning",
      "Salt and pepper"
    ],
    steps: [
      "Cook pasta according to package directions. Add broccoli to the pasta water during the last 3 minutes. Drain.",
      "Season chicken with Italian seasoning, salt and pepper.",
      "Heat olive oil in a large skillet. Cook chicken 7–10 minutes, until cooked through (165°F). Remove from skillet.",
      "Melt butter in the skillet and add garlic. Stir in flour and cook 1 minute.",
      "Gradually whisk in milk and broth. Simmer until thickened.",
      "Stir in Parmesan until melted.",
      "Add chicken, pasta and broccoli. Toss everything together and serve."
    ],
    note: "Set aside your chicken and broccoli before tossing with the sauce if you want to measure them plain. Count Parmesan under your plan; pasta is for the family."
  },

  "turkey-black-bean-burrito-bowls": {
    title: "Turkey & Black Bean Burrito Bowls",
    time: "25 minutes · build your own",
    tags: ["turkey", "skillet"],
    ingredients: [
      "1½ lb ground turkey",
      "2 cans black beans, drained",
      "1 can corn, drained",
      "2 cups uncooked rice",
      "2 packets taco seasoning",
      "¾ cup water",
      "Shredded Mexican cheese",
      "Butter lettuce",
      "Salsa",
      "Plain Greek yogurt",
      "Avocado, if available"
    ],
    steps: [
      "Cook rice according to package directions.",
      "Brown ground turkey in a large skillet until fully cooked (165°F).",
      "Add taco seasoning, water, black beans and corn.",
      "Simmer 5–8 minutes.",
      "Set out rice, turkey mixture, lettuce, cheese, salsa, yogurt and avocado.",
      "Everyone assembles their own bowl."
    ],
    note: "Build yours on lettuce with turkey, salsa and Greek yogurt. Count beans, corn, cheese and avocado under your plan; rice is for the family."
  },

  "slow-cooker-beef-stroganoff": {
    title: "Beef Stroganoff with Egg Noodles & Green Beans",
    time: "10 min prep · 7–8 hours on low or 4–5 hours on high",
    tags: ["beef", "slow cooker", "instant pot"],
    methods: [
      { key: "slow-cooker", label: "Slow cooker" },
      {
        key: "instant-pot",
        label: "Instant Pot",
        time: "35 min at high pressure · 15 min natural release",
        ingredients: [
          "3 lb beef stew meat",
          "16 oz sliced mushrooms",
          "1 large onion, diced",
          "3 cloves garlic, minced",
          "2 cups beef broth",
          "2 tbsp olive oil",
          "2 tbsp Worcestershire sauce",
          "1 tbsp Dijon mustard",
          "1 tsp paprika",
          "1 tsp salt",
          "½ tsp black pepper",
          "3 tbsp cornstarch",
          "¼ cup cold water",
          "1 cup sour cream or plain Greek yogurt",
          "24 oz egg noodles",
          "2 lb green beans"
        ],
        steps: [
          "Set the Instant Pot to Sauté. Add olive oil and brown the beef in batches. Remove and set aside.",
          "Add onions and mushrooms. Sauté 3–4 minutes. Add garlic and cook another minute.",
          "Pour in the beef broth, scraping the bottom thoroughly to prevent a burn warning.",
          "Return the beef to the pot. Add Worcestershire sauce, Dijon mustard, paprika, salt and pepper.",
          "Secure the lid and cook on high pressure for 35 minutes.",
          "Allow a 15-minute natural pressure release, then carefully release any remaining pressure.",
          "Meanwhile, cook the egg noodles separately and prepare the green beans.",
          "Set the Instant Pot back to Sauté. Mix cornstarch with cold water, stir into the beef mixture and simmer 2–3 minutes until thickened.",
          "Turn off the Instant Pot. Stir in the sour cream or Greek yogurt until creamy.",
          "Serve over egg noodles with green beans on the side."
        ]
      }
    ],
    ingredients: [
      "3 lb beef stew meat",
      "16 oz sliced mushrooms",
      "1 large onion, diced",
      "3 cloves garlic, minced",
      "2 cups beef broth",
      "2 tbsp Worcestershire sauce",
      "1 tbsp Dijon mustard",
      "1 tsp paprika",
      "1 tsp salt",
      "½ tsp black pepper",
      "3 tbsp cornstarch",
      "1 cup sour cream or plain Greek yogurt",
      "24 oz egg noodles",
      "2 lb green beans",
      "Butter, salt and pepper for the green beans"
    ],
    steps: [
      "Place beef, mushrooms, onion, garlic, broth, Worcestershire sauce, mustard and seasonings in the slow cooker.",
      "Cook on low 7–8 hours or high 4–5 hours, until beef is tender.",
      "Thirty minutes before dinner, mix cornstarch with ¼ cup cold water and stir into the slow cooker. Set to high and let the sauce thicken.",
      "Cook egg noodles according to package directions.",
      "Steam or sauté green beans and season with butter, salt and pepper.",
      "Turn off the slow cooker and stir in sour cream or Greek yogurt.",
      "Serve stroganoff over egg noodles with green beans on the side."
    ],
    note: "Use Greek yogurt rather than sour cream for a leaner sauce, and measure your beef with the mushrooms and green beans. Egg noodles are for the family."
  },

  "turkey-white-bean-chili": {
    title: "Turkey & White Bean Chili with Cornbread",
    time: "30–35 minutes · one pot plus cornbread",
    tags: ["turkey", "soup"],
    ingredients: [
      "1½ lb ground turkey",
      "3 cans white beans, drained",
      "1 can corn, drained",
      "2 cans diced green chiles",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "6 cups chicken broth",
      "2 tsp cumin",
      "1 tsp chili powder",
      "1 tsp oregano",
      "½ tsp paprika",
      "Salt and pepper",
      "½ cup plain Greek yogurt",
      "1 box cornbread mix, plus ingredients listed on the package"
    ],
    steps: [
      "Heat the oven and prepare cornbread according to package directions.",
      "Brown ground turkey and onion in a large soup pot until turkey is fully cooked (165°F).",
      "Add garlic and seasonings. Cook 1 minute.",
      "Add white beans, corn, green chiles and chicken broth.",
      "Bring to a boil, then reduce heat and simmer 20 minutes.",
      "Mash some of the beans against the side of the pot to thicken the chili.",
      "Remove from heat and stir in Greek yogurt.",
      "Serve with cornbread."
    ],
    note: "Count beans and corn under your plan; cornbread is for the family."
  },

  "honey-dijon-sheet-pan-chicken": {
    title: "Honey Dijon Sheet Pan Chicken",
    time: "40 minutes · two sheet pans",
    tags: ["chicken", "oven"],
    ingredients: [
      "2½ lb boneless chicken breasts or thighs",
      "3 lb sweet potatoes",
      "2 lb Brussels sprouts",
      "4 tbsp olive oil, divided",
      "3 tbsp Dijon mustard",
      "3 tbsp honey",
      "1 tbsp lemon juice or apple cider vinegar",
      "1 tsp garlic powder",
      "1 tsp paprika",
      "Salt and pepper"
    ],
    steps: [
      "Heat oven to 425°F.",
      "Cut sweet potatoes into ¾-inch cubes. Trim and halve Brussels sprouts.",
      "Toss sweet potatoes with 2 tbsp olive oil, paprika, salt and pepper.",
      "Spread sweet potatoes on a baking sheet and roast 15 minutes.",
      "Mix honey, Dijon mustard, lemon juice, 1 tbsp olive oil and garlic powder.",
      "Coat chicken with the honey Dijon mixture.",
      "Toss Brussels sprouts with the remaining 1 tbsp olive oil, salt and pepper.",
      "After 15 minutes, flip the sweet potatoes and add the Brussels sprouts. Place chicken on a separate baking sheet.",
      "Roast everything another 20–25 minutes, until vegetables are tender and chicken reaches 165°F. Thicker chicken breasts may take longer."
    ],
    note: "Set aside your chicken before coating if you want it plain. Measure it with the Brussels sprouts; count honey under your plan. Sweet potatoes are for the family."
  },

  "homemade-pizza-night": {
    title: "Homemade Pizza Night with Side Salad",
    time: "30–40 minutes · makes 3 large pizzas",
    tags: ["pizza", "oven"],
    ingredients: [
      "Pizza dough for 3 large pizzas",
      "1 jar pizza sauce",
      "4 cups shredded mozzarella",
      "1 package pepperoni",
      "Bell peppers",
      "Onion",
      "Any other toppings you like",
      "Salad: butter lettuce, cherry tomatoes and cucumber",
      "Salad dressing"
    ],
    steps: [
      "Heat oven according to the pizza dough package, generally 425–450°F.",
      "Divide and stretch dough onto lightly greased baking sheets or pizza pans.",
      "Spread pizza sauce over each crust.",
      "Sprinkle with mozzarella and add toppings.",
      "Bake according to dough instructions, generally 12–18 minutes, until the crust is golden and cheese is bubbling.",
      "Make a side salad with lettuce, tomatoes and cucumber while the pizzas bake.",
      "Let pizzas cool 5 minutes before slicing."
    ],
    note: "Pizza is for the family. Plan a lean protein for yourself, and fill up on the salad with a measured amount of dressing."
  },

  "leftover-buffet": {
    title: "Leftover Buffet",
    time: "Everyone chooses",
    tags: ["leftovers"],
    ingredients: [
      "The week’s remaining leftovers that are still within their safe storage window"
    ],
    steps: [
      "Pull out the week’s leftovers that are still within their safe storage period (about 3–4 days).",
      "Reheat each dish to 165°F.",
      "Set everything out and let everyone choose."
    ],
    note: "Pick a leftover that fits your plan, or measure your portions from a few dishes."
  },

  "creamy-chicken-enchilada-soup": {
    title: "Creamy Chicken Enchilada Soup",
    time: "About 25 minutes · serves 8",
    tags: ["chicken", "soup"],
    ingredients: [
      "8 cups chicken broth",
      "8 oz cream cheese, softened and cubed",
      "6 cups shredded rotisserie chicken",
      "2 cans black beans (15 oz each), drained and rinsed",
      "2 cups frozen corn",
      "1 can diced tomatoes (14.5 oz)",
      "2 tsp chili powder",
      "1 tsp ground cumin",
      "1 tsp garlic powder",
      "½ tsp smoked paprika",
      "Salt to taste",
      "2 avocados, sliced",
      "1 lime",
      "Chopped cilantro"
    ],
    steps: [
      "Bring the chicken broth to a gentle simmer in a large soup pot.",
      "Add the softened cream cheese and whisk until completely smooth.",
      "Add the shredded chicken, black beans, corn, tomatoes and seasonings.",
      "Simmer 10 minutes, stirring occasionally, until heated through (165°F). Season with salt.",
      "Serve topped with avocado, a squeeze of lime and cilantro."
    ],
    note: "Ladle and measure your chicken from the soup. Count cream cheese, beans, corn, tomatoes and avocado under your plan.",
    nutrition: {
      servings: 8, calories: 490, protein: 39, carbs: 30, fiber: 10, fat: 24, sodium: 1630,
      basis: "Estimated from the ingredients. Includes avocado. Assumes rotisserie chicken and regular broth; low-sodium broth brings sodium down to about 900 mg. Salt to taste not included."
    }
  },

  "turkey-taco-skillet": {
    title: "Turkey Taco Skillet with Brown Rice",
    time: "30–45 minutes · serves 8",
    tags: ["turkey", "skillet"],
    source: "Adapted from Chef Renée's Swap Book, page 24",
    ingredients: [
      "2 lb lean ground turkey",
      "2 tbsp olive oil",
      "1 onion, chopped",
      "2 bell peppers, chopped",
      "2 tsp chili powder",
      "2 tsp ground cumin",
      "1 tsp garlic powder",
      "1 tsp salt",
      "2 cans black beans (15 oz each), drained and rinsed",
      "2 cups frozen corn",
      "2 cups salsa",
      "2 cups shredded cheddar",
      "2 avocados, diced",
      "1 cup plain Greek yogurt",
      "2 cups dry brown rice",
      "Chopped cilantro"
    ],
    steps: [
      "Start the brown rice according to package directions.",
      "Heat the olive oil in a large skillet over medium-high heat.",
      "Add the turkey, onion and bell peppers. Cook until the turkey is browned and reaches 165°F.",
      "Stir in the chili powder, cumin, garlic powder and salt.",
      "Add the black beans, corn and salsa. Simmer 5 minutes.",
      "Sprinkle the cheddar over the mixture. Cover and cook another 2 minutes, until melted.",
      "Serve over brown rice with avocado, Greek yogurt and cilantro."
    ],
    note: "Scoop out your turkey and peppers before the beans, corn and cheese go in if you want to measure them plain. Count salsa, cheese, avocado and yogurt under your plan; rice is for the family.",
    nutrition: {
      servings: 8, calories: 720, protein: 42, carbs: 70, fiber: 13, fat: 30, sodium: 1150,
      basis: "Estimated from the ingredients. Includes brown rice, cheese, avocado and yogurt. Salsa is the biggest sodium source."
    }
  },

  "white-bean-chicken-alfredo": {
    title: "White Bean Chicken Alfredo with Broccoli",
    time: "About 25 minutes · serves 8",
    tags: ["chicken", "pasta"],
    source: "Adapted from Chef Renée's Swap Book, page 19",
    ingredients: [
      "1 lb whole-wheat pasta",
      "2 cans cannellini beans (15 oz each), drained and rinsed",
      "2 cups chicken broth",
      "4 cloves garlic",
      "1 cup grated Parmesan",
      "4 cups cooked shredded chicken",
      "1 lb frozen broccoli",
      "Salt and black pepper"
    ],
    steps: [
      "Cook the pasta according to package directions. Reserve 1 cup of pasta water before draining.",
      "Combine the white beans, chicken broth and garlic in a saucepan. Simmer 5 minutes.",
      "Blend the bean mixture until completely smooth, using an immersion blender or a blender suitable for hot liquids.",
      "Stir the Parmesan into the sauce and season with salt and pepper.",
      "Steam the broccoli according to package directions.",
      "Reheat the cooked chicken to 165°F.",
      "Combine the pasta, chicken, broccoli and sauce. Add a little reserved pasta water if the sauce is too thick."
    ],
    note: "Set aside your chicken and broccoli before tossing with the sauce if you want to measure them plain. Count the beans and Parmesan under your plan; pasta is for the family.",
    nutrition: {
      servings: 8, calories: 460, protein: 39, carbs: 57, fiber: 11, fat: 11, sodium: 870,
      basis: "Estimated from the ingredients. Includes pasta. Assumes rotisserie chicken and regular broth; salt to taste not included."
    }
  },

  "air-fryer-chicken-tenders": {
    title: "Crispy Air Fryer Chicken Tenders",
    time: "35–45 minutes, depending on air fryer capacity · serves 8",
    tags: ["chicken", "air fryer", "oven"],
    source: "Chicken from Chef Renée's Swap Book, page 29, scaled to eight with added sides",
    methods: [
      { key: "air-fryer", label: "Air fryer" },
      {
        key: "oven",
        label: "Oven",
        time: "About 45 minutes · serves 8",
        steps: [
          "Heat the oven to 425°F. Cut the sweet potatoes into bite-sized cubes and toss with olive oil, salt and pepper.",
          "Spread the sweet potatoes on a baking sheet and roast 25–30 minutes, flipping halfway through.",
          "Beat the eggs in a shallow bowl. In a separate bowl, combine almond flour, Parmesan, paprika, garlic powder and salt.",
          "Dip each tender into the egg, then press into the almond flour coating.",
          "Arrange the tenders on lightly greased baking sheets and spray lightly with olive oil.",
          "Bake at 425°F for 18–25 minutes, flipping halfway through, until the chicken reaches 165°F.",
          "Steam or microwave the green beans according to package directions. Season with salt, pepper and a little butter, if you like.",
          "Serve with ranch or your favorite dipping sauce."
        ]
      }
    ],
    ingredients: [
      "3 lb chicken tenders, or chicken breasts sliced into strips",
      "2 eggs",
      "2 cups almond flour",
      "1 cup grated Parmesan",
      "2 tsp paprika",
      "2 tsp garlic powder",
      "1 tsp salt",
      "Olive oil cooking spray",
      "3 lb sweet potatoes",
      "2 tbsp olive oil",
      "2 lb frozen green beans",
      "Salt and black pepper",
      "Butter, optional, for the green beans",
      "Ranch or other dipping sauce"
    ],
    steps: [
      "Heat the oven to 425°F. Cut the sweet potatoes into bite-sized cubes and toss with olive oil, salt and pepper.",
      "Spread the sweet potatoes on a baking sheet and roast 25–30 minutes, flipping halfway through.",
      "Beat the eggs in a shallow bowl. In a separate bowl, combine almond flour, Parmesan, paprika, garlic powder and salt.",
      "Dip each tender into the egg, then press into the almond flour coating.",
      "Arrange the tenders in a single layer in the air fryer basket and spray lightly with olive oil.",
      "Air fry at 400°F for 10–12 minutes, flipping halfway through, until the chicken reaches 165°F. Repeat in batches.",
      "Steam or microwave the green beans according to package directions. Season with salt, pepper and a little butter, if you like.",
      "Serve with ranch or your favorite dipping sauce."
    ],
    note: "Measure your chicken with the green beans. Count the almond flour coating, Parmesan and dipping sauce under your plan; sweet potatoes are for the family.",
    nutrition: {
      servings: 8, calories: 630, protein: 56, carbs: 49, fiber: 12, fat: 26, sodium: 680,
      basis: "Estimated from the ingredients. Includes sweet potatoes and green beans. Ranch and optional butter not included (2 tbsp ranch adds about 140 cal and 260 mg sodium)."
    }
  },

  "slow-cooker-smothered-chicken": {
    title: "Slow Cooker Smothered Chicken with Rice",
    time: "20 min prep · 5–6 hours on low or 3–4 hours on high · serves 8",
    tags: ["chicken", "slow cooker"],
    source: "Slow cooker adaptation of Chef Renée's Swap Book, page 22",
    ingredients: [
      "3 lb boneless, skinless chicken thighs, thawed",
      "2 large onions, sliced",
      "2 tbsp butter",
      "2 tsp paprika",
      "2 tsp garlic powder",
      "1 tsp salt",
      "1 tsp black pepper",
      "1 tsp dried thyme",
      "2 cups chicken broth",
      "3 tbsp cornstarch",
      "3 tbsp cold water",
      "2 cups dry brown rice",
      "1 lb frozen peas"
    ],
    steps: [
      "Season the chicken thighs with paprika, garlic powder, salt and pepper.",
      "Place the sliced onions in the bottom of the slow cooker and arrange the chicken over them.",
      "Add the butter, chicken broth and thyme.",
      "Cover and cook on low 5–6 hours or high 3–4 hours, until the chicken is tender and reaches 165°F.",
      "About 30 minutes before serving, mix the cornstarch and cold water in a small bowl.",
      "Stir the cornstarch mixture into the slow cooker. Set to high and let the gravy thicken.",
      "Prepare the brown rice according to package directions. Steam the peas and season to taste.",
      "Serve the chicken and onion gravy over the rice with peas on the side."
    ],
    note: "Measure your chicken before spooning on the gravy if you want it plain. Count butter and gravy under your plan; rice and peas are for the family.",
    nutrition: {
      servings: 8, calories: 480, protein: 41, carbs: 51, fiber: 5, fat: 12, sodium: 740,
      basis: "Estimated from the ingredients. Includes brown rice, peas and gravy. Assumes regular broth."
    }
  }
};

// Newest week last. "start" is the Monday (YYYY-MM-DD). Everything but "start" and "days" is optional:
// - "list": the shopping list as { "Section": ["item", …] }, shown as a checklist. "onHand": staples to
//   check for. "shopping": a plain paragraph, shown instead when there is no list (or above it).
// - "tip": one tip or an array of them.
// - "away": nights with no dinner, as { thu: { title: "…", note: "…" } }. "awayAt" names the place.
window.WEEKS = [
  {
    start: "2026-10-26",
    days: {
      mon: "salsa-chicken-bowls",
      tue: "turkey-cheeseburger-skillet",
      wed: "mini-turkey-meatloaves",
      thu: "leftover-meatloaves",
      fri: "chicken-vegetable-soup"
    },
    shopping: "4 lb chicken, 5 lb ground turkey, plus broth and rice already on hand. Wednesday’s 3 lb meatloaf batch yields small portions for eight people across two nights. Family recipes are not automatically complete 4&2 Lean & Green meals."
  },
  {
    start: "2026-11-09",
    days: {
      mon: "slow-cooker-italian-chicken",
      tue: "turkey-taco-bowls",
      wed: "turkey-sausage-potato-skillet",
      thu: "turkey-vegetable-soup",
      fri: "chicken-parmesan-bake"
    },
    shopping: "All five dinners use the Aldi order: 4 lb chicken, 4 lb ground turkey and the turkey sausage on hand. Green beans: Monday uses two 12 oz bags and Wednesday one, so the three bags are fully used; you may need extra approved vegetables for your own measured servings. With eight people, the meat may not stretch to big portions or leftovers every night.",
    tip: "Chop Monday’s and Tuesday’s vegetables together, and slice Wednesday’s sausage ahead of time."
  },
  {
    start: "2026-11-16",
    days: {
      mon: "slow-cooker-ranch-chicken",
      tue: "unstuffed-pepper-skillet",
      wed: "beef-and-broccoli",
      thu: "turkey-cabbage-soup",
      fri: "garlic-parmesan-turkey-meatballs"
    },
    shopping: "2 lb chicken breast, 6 lb ground turkey and 2 lb lean beef strips. Green beans for Monday and Friday, 2 bags frozen broccoli, cabbage, 2 bell peppers, an onion, 2 cans diced tomatoes, chicken broth, light cream cheese, Parmesan, cheddar, an egg, ranch seasoning and soy sauce. Family sides: rice (Mon–Wed), dinner rolls and pasta."
  },
  {
    start: "2026-11-23",
    days: {
      mon: "chicken-broccoli-rice-skillet",
      tue: "beef-black-bean-tacos",
      wed: "slow-cooker-pulled-pork",
      fri: "leftover-turkey-white-bean-chili",
      sat: "sheet-pan-sausage-peppers-potatoes"
    },
    shopping: "No dinner Thursday: it’s Thanksgiving, and Friday uses 3 cups of the leftover turkey. Meat: 2½ lb chicken breast, 2 lb lean ground beef, 4–5 lb pork shoulder and 2½–3 lb Italian sausage. Produce: 5 onions, garlic, 4 bell peppers, romaine, 3 tomatoes, 3 lb sweet potatoes, 3 lb baby potatoes, 2 lb green beans, 2 lb broccoli florets, a lime and fruit. Plus 2 bags frozen broccoli, 4 cups white rice, about 13 cups chicken broth, 2 cans black beans, 3 cans white beans, 2 cans green chiles, a can of corn, an 8 oz can of tomato sauce, 1½ cups Greek yogurt, cheddar, Mexican cheese, 4 oz cream cheese, salsa, 2 taco seasoning packets, barbecue sauce, tortillas, 8 buns and cornbread. Optional: Parmesan and avocado.",
    tip: "Sunday: dice Monday’s onion, cut the chicken, wash Tuesday’s lettuce and tomatoes, and check the pork shoulder is thawed. Tuesday night: mix the pork rub and slice the slow-cooker onion. Friday: shred the leftover turkey and chop Saturday’s vegetables."
  },
  {
    start: "2026-12-07",
    days: {
      mon: "creamy-chicken-broccoli-pasta",
      tue: "turkey-black-bean-burrito-bowls",
      wed: "slow-cooker-beef-stroganoff",
      thu: "turkey-white-bean-chili",
      fri: "honey-dijon-sheet-pan-chicken",
      sat: "homemade-pizza-night",
      sun: "leftover-buffet"
    },
    shopping: "Meat: 5 lb chicken (2½ lb breast for Monday, 2½ lb breasts or thighs for Friday), 3 lb ground turkey, 3 lb beef stew meat and pepperoni. Produce: 2 lb broccoli florets, 2 lb green beans, 3 lb sweet potatoes, 2 lb Brussels sprouts, 16 oz sliced mushrooms, 3 onions, 1 head garlic, bell peppers, butter lettuce (Tuesday and Saturday), cherry tomatoes, cucumber, a lemon and avocado if available. Plus 24 oz whole-grain pasta, 24 oz egg noodles, 2 cups rice, 2 cans black beans, 3 cans white beans, 2 cans corn, 2 cans green chiles, 2 taco seasoning packets, salsa, about 7 cups chicken broth, 2 cups beef broth, 2 cups milk, Greek yogurt, sour cream (optional), Parmesan, Mexican cheese, 4 cups mozzarella, Worcestershire sauce, Dijon mustard, honey, cornstarch, a box of cornbread mix, pizza dough for 3 pizzas, a jar of pizza sauce and salad dressing. Pantry staples assumed on hand: butter (Monday’s sauce and Wednesday’s green beans), flour, olive oil, salt, pepper, Italian seasoning, cumin, chili powder, oregano, paprika and garlic powder.",
    tip: "Divide the ground turkey into two 1½ lb portions before cooking Tuesday. Move frozen meat to the fridge the day before, with extra time for big packages. Start Wednesday’s slow cooker in the morning if cooking on low, or switch the recipe to Instant Pot for a same-day version. Save leftover chicken and turkey for lunches, and put leftovers away within two hours of dinner. Freeze any leftovers that won’t be eaten within 3–4 days. Whoever cooks cleans up the kitchen!"
  },
  {
    start: "2026-12-21",
    days: {
      mon: "turkey-taco-skillet",
      tue: "white-bean-chicken-alfredo",
      wed: "air-fryer-chicken-tenders",
      sat: "slow-cooker-smothered-chicken",
      sun: "creamy-chicken-enchilada-soup"
    },
    awayAt: "DD and Papa’s",
    away: {
      thu: { title: "Christmas Eve at DD and Papa’s", note: "Before you leave: move Saturday’s chicken thighs to the fridge to thaw." },
      fri: { title: "Christmas Day at DD and Papa’s", note: "No cooking tonight." }
    },
    list: {
      "Meat": ["2 lb lean ground turkey", "3 lb chicken tenders", "3 lb boneless skinless chicken thighs", "Rotisserie or leftover chicken, 4 cups shredded for Tuesday", "Rotisserie or leftover chicken, 6 cups shredded for Sunday"],
      "Produce": ["3 onions", "2 bell peppers", "Garlic", "3 lb sweet potatoes", "4 avocados", "1 lime", "Cilantro"],
      "Frozen": ["4 cups corn", "1 lb broccoli", "2 lb green beans", "1 lb peas"],
      "Dairy and eggs": ["8 oz cream cheese", "2 cups shredded cheddar", "2 cups grated Parmesan", "1 cup plain Greek yogurt", "2 eggs"],
      "Shelf": ["4 cups dry brown rice", "1 lb whole-wheat pasta", "4 cans black beans", "2 cans cannellini beans", "1 can diced tomatoes", "12 cups chicken broth", "2 cups salsa", "2 cups almond flour", "Cornstarch", "Olive oil spray", "Ranch"]
    },
    onHand: "Olive oil, butter, salt, pepper, chili powder, cumin, garlic powder, paprika, smoked paprika and dried thyme.",
    tip: [
      "Buy rotisserie chicken close to when you need it: Monday for Tuesday’s Alfredo, and Saturday or Sunday for Sunday’s soup.",
      "Wednesday: start the sweet potatoes first, since the tenders cook in batches.",
      "Saturday’s chicken thighs need to be thawed before they go in the slow cooker: move them to the fridge Thursday morning before heading to DD and Papa’s."
    ]
  }
];
