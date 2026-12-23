// This week's dinners and the recipe list, copied from thevernonfam.com/recipes on Dec 23, 2026.
const TENDER_STEPS = [
  "Heat the oven to 425°F. Cut the sweet potatoes into bite-sized cubes and toss with olive oil, salt and pepper.",
  "Spread the sweet potatoes on a baking sheet and roast 25–30 minutes, flipping halfway through.",
  "Beat the eggs in a shallow bowl. In a separate bowl, combine almond flour, Parmesan, paprika, garlic powder and salt.",
  "Dip each tender into the egg, then press into the almond flour coating.",
  "Arrange the tenders in a single layer in the air fryer basket and spray lightly with olive oil.",
  "Air fry at 400°F for 10–12 minutes, flipping halfway through, until the chicken reaches 165°F. Repeat in batches.",
  "Steam or microwave the green beans according to package directions. Season with salt, pepper and a little butter, if you like.",
  "Serve with ranch or your favorite dipping sauce."
];
const FULL = {
  "turkey-taco-skillet": {
    source: "Adapted from Chef Renée's Swap Book, page 24",
    ingredients: ["2 lb lean ground turkey","2 tbsp olive oil","1 onion, chopped","2 bell peppers, chopped","2 tsp chili powder","2 tsp ground cumin","1 tsp garlic powder","1 tsp salt","2 cans black beans (15 oz each), drained and rinsed","2 cups frozen corn","2 cups salsa","2 cups shredded cheddar","2 avocados, diced","1 cup plain Greek yogurt","2 cups dry brown rice","Chopped cilantro"],
    steps: ["Start the brown rice according to package directions.","Heat the olive oil in a large skillet over medium-high heat.","Add the turkey, onion and bell peppers. Cook until the turkey is browned and reaches 165°F.","Stir in the chili powder, cumin, garlic powder and salt.","Add the black beans, corn and salsa. Simmer 5 minutes.","Sprinkle the cheddar over the mixture. Cover and cook another 2 minutes, until melted.","Serve over brown rice with avocado, Greek yogurt and cilantro."],
    note: "Scoop out your turkey and peppers before the beans, corn and cheese go in if you want to measure them plain. Count salsa, cheese, avocado and yogurt under your plan; rice is for the family.",
    n: [720,42,70,13,30,1150], basis: "Estimated from the ingredients. Includes brown rice, cheese, avocado and yogurt. Salsa is the biggest sodium source."
  },
  "white-bean-chicken-alfredo": {
    source: "Adapted from Chef Renée's Swap Book, page 19",
    ingredients: ["1 lb whole-wheat pasta","2 cans cannellini beans (15 oz each), drained and rinsed","2 cups chicken broth","4 cloves garlic","1 cup grated Parmesan","4 cups cooked shredded chicken","1 lb frozen broccoli","Salt and black pepper"],
    steps: ["Cook the pasta according to package directions. Reserve 1 cup of pasta water before draining.","Combine the white beans, chicken broth and garlic in a saucepan. Simmer 5 minutes.","Blend the bean mixture until completely smooth, using an immersion blender or a blender suitable for hot liquids.","Stir the Parmesan into the sauce and season with salt and pepper.","Steam the broccoli according to package directions.","Reheat the cooked chicken to 165°F.","Combine the pasta, chicken, broccoli and sauce. Add a little reserved pasta water if the sauce is too thick."],
    note: "Set aside your chicken and broccoli before tossing with the sauce if you want to measure them plain. Count the beans and Parmesan under your plan; pasta is for the family.",
    n: [460,39,57,11,11,870], basis: "Estimated from the ingredients. Includes pasta. Assumes rotisserie chicken and regular broth; salt to taste not included."
  },
  "air-fryer-chicken-tenders": {
    source: "Chicken from Chef Renée's Swap Book, page 29, scaled to eight with added sides",
    ingredients: ["3 lb chicken tenders, or chicken breasts sliced into strips","2 eggs","2 cups almond flour","1 cup grated Parmesan","2 tsp paprika","2 tsp garlic powder","1 tsp salt","Olive oil cooking spray","3 lb sweet potatoes","2 tbsp olive oil","2 lb frozen green beans","Salt and black pepper","Butter, optional, for the green beans","Ranch or other dipping sauce"],
    steps: TENDER_STEPS,
    methods: [
      { label: "Air fryer" },
      { label: "Oven", time: "About 45 minutes · serves 8", steps: TENDER_STEPS.map((s, i) =>
        i === 4 ? "Arrange the tenders on lightly greased baking sheets and spray lightly with olive oil." :
        i === 5 ? "Bake at 425°F for 18–25 minutes, flipping halfway through, until the chicken reaches 165°F." : s) }
    ],
    note: "Measure your chicken with the green beans. Count the almond flour coating, Parmesan and dipping sauce under your plan; sweet potatoes are for the family.",
    n: [630,56,49,12,26,680], basis: "Estimated from the ingredients. Includes sweet potatoes and green beans. Ranch and optional butter not included (2 tbsp ranch adds about 140 cal and 260 mg sodium)."
  },
  "slow-cooker-smothered-chicken": {
    source: "Slow cooker adaptation of Chef Renée's Swap Book, page 22",
    ingredients: ["3 lb boneless, skinless chicken thighs, thawed","2 large onions, sliced","2 tbsp butter","2 tsp paprika","2 tsp garlic powder","1 tsp salt","1 tsp black pepper","1 tsp dried thyme","2 cups chicken broth","3 tbsp cornstarch","3 tbsp cold water","2 cups dry brown rice","1 lb frozen peas"],
    steps: ["Season the chicken thighs with paprika, garlic powder, salt and pepper.","Place the sliced onions in the bottom of the slow cooker and arrange the chicken over them.","Add the butter, chicken broth and thyme.","Cover and cook on low 5–6 hours or high 3–4 hours, until the chicken is tender and reaches 165°F.","About 30 minutes before serving, mix the cornstarch and cold water in a small bowl.","Stir the cornstarch mixture into the slow cooker. Set to high and let the gravy thicken.","Prepare the brown rice according to package directions. Steam the peas and season to taste.","Serve the chicken and onion gravy over the rice with peas on the side."],
    note: "Measure your chicken before spooning on the gravy if you want it plain. Count butter and gravy under your plan; rice and peas are for the family.",
    n: [480,41,51,5,12,740], basis: "Estimated from the ingredients. Includes brown rice, peas and gravy. Assumes regular broth."
  },
  "creamy-chicken-enchilada-soup": {
    ingredients: ["8 cups chicken broth","8 oz cream cheese, softened and cubed","6 cups shredded rotisserie chicken","2 cans black beans (15 oz each), drained and rinsed","2 cups frozen corn","1 can diced tomatoes (14.5 oz)","2 tsp chili powder","1 tsp ground cumin","1 tsp garlic powder","½ tsp smoked paprika","Salt to taste","2 avocados, sliced","1 lime","Chopped cilantro"],
    steps: ["Bring the chicken broth to a gentle simmer in a large soup pot.","Add the softened cream cheese and whisk until completely smooth.","Add the shredded chicken, black beans, corn, tomatoes and seasonings.","Simmer 10 minutes, stirring occasionally, until heated through (165°F). Season with salt.","Serve topped with avocado, a squeeze of lime and cilantro."],
    note: "Ladle and measure your chicken from the soup. Count cream cheese, beans, corn, tomatoes and avocado under your plan.",
    n: [490,39,30,10,24,1630], basis: "Estimated from the ingredients. Includes avocado. Assumes rotisserie chicken and regular broth; low-sodium broth brings sodium down to about 900 mg. Salt to taste not included."
  }
};
const BOX = `apple-orange-cranberry-sauce|Apple-Orange Cranberry Sauce|15 min prep · 20 min cooking · plus 1 hour to cool · makes 3½–4 cups|side dish,make ahead,thanksgiving
beef-black-bean-tacos|Beef & Black Bean Tacos with Mexican Rice|35 minutes · taco bar|beef,skillet
slow-cooker-beef-stroganoff|Beef Stroganoff with Egg Noodles & Green Beans|10 min prep · 7–8 hours on low or 4–5 hours on high|beef,slow cooker,instant pot
turkey-cheeseburger-skillet|Cheesy Ground Turkey Cheeseburger Skillet|25–30 minutes|turkey,skillet
creamy-chicken-broccoli-pasta|Creamy Chicken & Broccoli Pasta|30 minutes|chicken,pasta,skillet
chicken-broccoli-rice-skillet|Creamy Chicken & Broccoli Rice Skillet|45 minutes · one pot|chicken,skillet
creamy-chicken-enchilada-soup|Creamy Chicken Enchilada Soup|About 25 minutes · serves 8|chicken,soup
turkey-cabbage-soup|Creamy Turkey & Cabbage Soup|35 minutes · one pot|turkey,soup
air-fryer-chicken-tenders|Crispy Air Fryer Chicken Tenders with Roasted Sweet Potatoes & Green Beans|35–45 minutes, depending on air fryer capacity · serves 8|chicken,air fryer,oven
beef-and-broccoli|Easy Beef & Broccoli Skillet|20 minutes · one skillet|beef,skillet
chicken-parmesan-bake|Easy Chicken Parmesan Bake with Zucchini & Spaghetti|10 min prep · 35–40 minutes total|chicken,oven
turkey-vegetable-soup|Easy Turkey & Vegetable Soup|35–40 minutes · one pot|turkey,soup
garlic-parmesan-turkey-meatballs|Garlic Parmesan Turkey Meatballs with Pasta & Roasted Green Beans|15 min prep · 18–22 minutes in the oven|turkey,oven
turkey-taco-bowls|Ground Turkey Taco Bowls|20–25 minutes · one skillet|turkey,skillet
unstuffed-pepper-skillet|Ground Turkey Unstuffed Pepper Skillet|25–30 minutes · one skillet|turkey,skillet
homemade-pizza-night|Homemade Pizza Night with Side Salad|30–40 minutes · makes 3 large pizzas|pizza,oven
chicken-vegetable-soup|Homestyle Chicken & Vegetable Soup|40–45 minutes · good made ahead|chicken,soup,make ahead
honey-dijon-sheet-pan-chicken|Honey Dijon Sheet Pan Chicken with Sweet Potatoes & Brussels Sprouts|40 minutes · two sheet pans|chicken,oven
leftover-buffet|Leftover Buffet|Everyone chooses|leftovers
leftover-turkey-white-bean-chili|Leftover Turkey & White Bean Chili|35 minutes · one pot|turkey,soup
mini-turkey-meatloaves|Mini Turkey Meatloaves with Green Beans & Mashed Potatoes|45 minutes · makes enough for two nights|turkey,oven,makes leftovers
cabbage-casserole|Old-Fashioned Cabbage Casserole|15 min prep · 30 minutes in the oven · serves 8|side dish,casserole,oven,thanksgiving
sheet-pan-sausage-peppers-potatoes|Sheet Pan Italian Sausage, Peppers & Potatoes|15 min prep · 40 minutes in the oven|sausage,oven
slow-cooker-italian-chicken|Slow Cooker Italian Chicken with Green Beans & Buttered Noodles|10 min prep · 4–6 hours on low|chicken,slow cooker
slow-cooker-pulled-pork|Slow Cooker Pulled Pork Sandwiches with Sweet Potatoes & Green Beans|15 min prep · 8–10 hours on low|pork,slow cooker
slow-cooker-ranch-chicken|Slow Cooker Ranch Chicken with Green Beans & Buttered Rice|5 min prep · 4–6 hours on low|chicken,slow cooker
salsa-chicken-bowls|Slow Cooker Salsa Chicken Bowls|10 min prep · 4–6 hours on low|chicken,slow cooker
slow-cooker-smothered-chicken|Slow Cooker Southern Smothered Chicken with Rice & Peas|20 min prep · 5–6 hours on low or 3–4 hours on high · serves 8|chicken,slow cooker
turkey-black-bean-burrito-bowls|Turkey & Black Bean Burrito Bowls|25 minutes · build your own|turkey,skillet
turkey-white-bean-chili|Turkey & White Bean Chili with Cornbread|30–35 minutes · one pot plus cornbread|turkey,soup
turkey-sausage-potato-skillet|Turkey Sausage, Green Bean & Potato Skillet|25–30 minutes · one skillet|turkey,skillet
turkey-taco-skillet|Turkey Taco Skillet with Brown Rice|30–45 minutes · serves 8|turkey,skillet
white-bean-chicken-alfredo|White Bean Chicken Alfredo with Broccoli|About 25 minutes · serves 8|chicken,pasta`
  .split("\n").map(l => { const [slug, title, time, tags] = l.split("|"); return { slug, title, time, tags: tags.split(","), ...FULL[slug] }; });
const WEEK = [
  ["mon","Mon","Monday",21,"turkey-taco-skillet"],
  ["tue","Tue","Tuesday",22,"white-bean-chicken-alfredo"],
  ["wed","Wed","Wednesday",23,"air-fryer-chicken-tenders"],
  ["thu","Thu","Thursday",24,null,"Christmas Eve at DD and Papa’s","Before you leave: move Saturday’s chicken thighs to the fridge to thaw."],
  ["fri","Fri","Friday",25,null,"Christmas Day at DD and Papa’s","No cooking tonight."],
  ["sat","Sat","Saturday",26,"slow-cooker-smothered-chicken"],
  ["sun","Sun","Sunday",27,"creamy-chicken-enchilada-soup"]
].map(([id, short, name, date, slug, away, todo]) => ({ id, short, name, date, slug, away, todo }));
const SHOP = {
  "Meat": ["2 lb lean ground turkey","3 lb chicken tenders","3 lb boneless skinless chicken thighs","Rotisserie chicken, 4 cups shredded for Tuesday","Rotisserie chicken, 6 cups shredded for Sunday"],
  "Produce": ["3 onions","2 bell peppers","Garlic","3 lb sweet potatoes","4 avocados","1 lime","Cilantro"],
  "Frozen": ["4 cups corn","1 lb broccoli","2 lb green beans","1 lb peas"],
  "Dairy and eggs": ["8 oz cream cheese","2 cups shredded cheddar","2 cups grated Parmesan","1 cup plain Greek yogurt","2 eggs"],
  "Shelf": ["4 cups dry brown rice","1 lb whole-wheat pasta","4 cans black beans","2 cans cannellini beans","1 can diced tomatoes","12 cups chicken broth","2 cups salsa","2 cups almond flour","Cornstarch","Olive oil spray","Ranch"]
};
const STAPLES = "Olive oil, butter, salt, pepper, chili powder, cumin, garlic powder, paprika, smoked paprika and dried thyme.";
const TIPS = ["Buy rotisserie chicken close to when you need it: Monday for Tuesday’s Alfredo, and Saturday or Sunday for Sunday’s soup.","Wednesday: start the sweet potatoes first, since the tenders cook in batches.","Thursday morning: move Saturday’s chicken thighs to the fridge before heading to DD and Papa’s."];
