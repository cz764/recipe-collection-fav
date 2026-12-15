import type { Recipe } from './recipe';

export const exampleRecipes: Recipe[] = [
  {
    id: '1',
    name: 'Sourdough',
    slug: 'sourdough',
    description:
      'European style sourdough that does not require a starter. Instead, we develop the flavor by using "Poolish". Perfect slice can be used to make sandwich, or just spread some butter!',
    tags: ['vegetarian', 'bread', 'dough'],
    source: 'https://youtu.be/5mehXzl7yHA?si=8y-2iZecgYxvN1kM',
    language: 'en',
    totalTime: 120,
    yieldServings: 5,
    equipments: ['oven', 'mixing bowl', 'scale', 'bread basket'],
    cuisine: 'unknown',
    creditTo: 'Brian Lagerstrom',
    meal: 'breakfast',
    type: ['bakery'],
    ingredients: [
      { name: 'bread flour', amount: 100, unit: 'g' },
      { name: 'water', amount: 100, unit: 'g' },
      { name: 'warm water', amount: 187, unit: 'g' },
      { name: 'yeast', amount: 1, unit: 'tsp' },
      { name: 'bread flour', amount: 233, unit: 'g' },
      { name: 'whole wheat flour', amount: 33, unit: 'g' },
      { name: 'almond flour or oats(Optional)', amount: 30, unit: 'g' },
      { name: 'salt', amount: 1, unit: 'tsp' },
    ],
    pictureUrl: '/exampleRecipes/Sourdough.jpg',
    steps: {
      prep: [
        'Mix 100g water and 100g flour together',
        'Let it sit for more than 4 hours',
      ],
      steps: [
        {
          detail: 'In a mixing bowl, add 187g warm water. Sprinkle the yeast.',
        },
        { detail: 'Add poolish we made above, swirl a little to loosen it.' },
        {
          detail:
            'Add 233g bread flour, 33g whole wheat flour, optional almond flour or oats. Add 6.7g salt.',
        },
        {
          detail: 'Mix to a shaggy dough.',
        },
        {
          detail:
            'Set 30min timer to let the dough sit. Then shape and layer the gluten. Let sit for another 30min.',
        },
        {
          detail:
            'Shape and layer the gluten again. This round can be done the day before. Then put the dough to fridge until you are ready to bake it.',
        },
        {
          detail:
            'Flour the bread basket, shape and pinch the dough, gently drop the dough to bread basket, cover with cloth, let sit for 1hr.',
        },
        {
          detail: 'Preheat the oven to 500F, put the dutch oven in, for 45min.',
        },
        {
          detail:
            'Line a parchment paper, gently drop the dough to the parchment paper, lift it to put in the preheated dutch oven. Scorch the dough.',
        },
        { detail: 'Drop temperature to 485F, bake with lid on for 18min.' },
        { detail: 'Remove lid, bake another 25min.' },
        {
          detail:
            'Remove from the oven, put on baking cooling rack. You should be able to hear the bread still sizzling. That means success!',
        },
      ],
    },
  },
  {
    id: '2',
    name: 'Mexican Cheese Cornbread Biscuits',
    slug: 'mexican-cheese-cornbread-biscuits',
    description:
      'I watched a video from Mike G on Youtube about this $50 budget meal prepping, this Mexican cheese cornbread caught my eye. It looks easy to make and delicious. It is between a dinner roll and biscuit. ',
    tags: ['bread'],
    source: 'https://www.youtube.com/watch?v=3Bhd6NcqVJI',
    language: 'en',
    totalTime: 50,
    yieldServings: 4,
    equipments: ['oven', '9 inch cast iron pan'],
    cuisine: 'mexican',
    meal: 'dinner',
    type: ['bakery', 'side dish'],
    creditTo: 'LifebyMikeG',
    ingredients: [
      { name: 'sour cream', amount: 1, unit: 'cup' },
      { name: 'eggs', amount: 2 },
      { name: 'sugar', amount: '1/4', unit: 'cup' },
      { name: 'butter or oil', amount: 2, unit: 'tsp' },
      { name: 'corn kennel canned or frozen', amount: 1, unit: 'cup' },
      { name: 'corn juice or water', amount: '1/4', unit: 'cup' },
      { name: 'masa harina', amount: '2/3', unit: 'cup' },
      { name: 'baking soda', amount: '1/2', unit: 'tsp' },
      { name: 'baking powder', amount: 1, unit: 'tsp' },
      { name: 'salt', amount: 1, unit: 'tsp' },
      { name: 'shredded monterey jack cheese', amount: '1/2', unit: 'cup' },
      { name: 'finely diced jalapeno', amount: 1, unit: 'tsp' },
    ],
    pictureUrl: '/exampleRecipes/MexicanCornbread.png',
    steps: {
      prep: [],
      steps: [
        {
          detail:
            'To a large mixing bowl, add the sour cream, eggs, sugar, oil, corn, and the juice, mix well.',
        },
        {
          detail:
            'Add the masa harina, baking powder, baking soda, and salt. Whisk until combined.',
        },
        {
          detail:
            'Fold in the shredded cheese and the diced jalapeno. Let the batter sit for 5 - 10 mins to allow baking powder and soda to activate.',
        },
        {
          detail:
            'Preheat the cast iron pan on medium heat. Add butter, it should bubble but not burn.',
        },
        {
          detail:
            'Using a 1/2 cup ice cream scoop(optional), add the batter one scoop at a time until the pan is full or the batter is gone.',
        },
        {
          detail:
            'Place in the oven and bake at 400F for 30 - 40min, until golden brown and the interior reaches 210F.',
        },
        { detail: 'Let cool slightly and then remove from the pan.' },
      ],
    },
  },
  {
    id: '3',
    name: 'Chocolate Guinness Cake',
    slug: 'chocolate-guinness-cake',
    description:
      "This is recipe inspired from New York Times, I had this cake at my mother-in-law's home once, and immediately fall in love with the flavor. Personally I prefer the cake without the topping, so I put it as optional.",
    tags: ['cake'],
    source: 'https://cooking.nytimes.com/recipes/1875-chocolate-guinness-cake',
    language: 'en',
    totalTime: 90,
    yieldServings: 12,
    equipments: ['mixing bowl', 'baking sheet', '9-inch cake pan', 'oven'],
    cuisine: 'american',
    creditTo: 'Nigella Lawson(recipe), Rebecca Firth(picture)',
    meal: 'dessert',
    type: ['bakery'],
    ingredients: [
      { name: 'Guinness stout', amount: 1, unit: 'bottle' },
      { name: 'unsalted butter', amount: 1, unit: 'stick' },
      { name: 'unsweetened cocoa', amount: '3/4', unit: 'cup' },
      { name: 'superfine sugar', amount: '1 1/2', unit: 'cups' },
      { name: 'buttermilk', amount: '3/4', unit: 'cup' },
      { name: 'greek yogurt', amount: 2, unit: 'tbsp' },
      { name: 'large eggs', amount: 2 },
      { name: 'vanilla extract', amount: 1, unit: 'tbsp' },
      { name: 'all-purpose flour', amount: 2, unit: 'cups' },
      { name: 'baking soda', amount: '2 1/2', unit: 'tsp' },
      { name: 'salt', amount: '1', unit: 'pinch' },
    ],
    pictureUrl: '/exampleRecipes/GuinnesCake.webp',
    steps: {
      prep: [
        'Preheat oven to 350°F (180°C)',
        'Butter a 9-inch springform pan and line with parchment paper.',
      ],
      steps: [
        {
          detail:
            'For the cake: In a large saucepan, pour Guinness and bring to a boil. Reduce it to one cup. Then combine Guinness and butter. Place over medium-low heat until butter melts, then remove from heat.',
        },
        {
          detail: 'Add cocoa and superfine sugar, and whisk to blend.',
        },
        {
          detail:
            'In a small bowl, combine buttermilk, eggs and vanilla; mix well. Add to Guinness mixture.',
        },
        {
          detail:
            'Add flour and baking soda, a pinch of salt, and whisk again until smooth.',
        },
        {
          detail:
            'Pour batter into buttered pan, bake until risen and firm, about 45min or longer. Place pan on a wire rack and cool completely.',
        },
        {
          detail:
            'Optional topping: mix 1 1/4 cups of confectioner sugar, and 8 ounces room temperature cream cheese, until smooth. Add 1/2 cup heavy cream, mix until smooth and spreadable.Remove cake from pan, place on a cake stand. Ice top of cake only, so that it resembles a frothy pint of Guinness.',
        },
      ],
    },
  },
  {
    id: '4',
    name: 'Japanese Milk Bread',
    slug: 'japanese-milk-bread',
    description:
      "I had this bread ordered from a bakery in San francisco while I stayed at my friend's house, it blow my mind of how airy and fluffy the milk bread texture can be. After I come back home, I still remembered it. I've tried bake this tangzhong bread myself by following this King Authur blog post, the result is awesome. And plus it saves a lot money since I remember it cost a fortune from the bakery my friend ordered from. The end result is same! The secrete is tangzhong(汤种).",
    tags: ['bread', 'dough'],
    source:
      'https://www.kingarthurbaking.com/recipes/japanese-milk-bread-recipe',
    language: 'en',
    totalTime: 180,
    yieldServings: 12,
    equipments: ['large mixing bowl', 'oven', 'sauce pan'],
    cuisine: 'japanese',
    creditTo: 'Charlotte Rutledge',
    meal: 'breakfast',
    type: ['bakery'],
    ingredients: [
      { name: 'For tangzhong: water', amount: 43, unit: 'g' },
      { name: 'milk', amount: 43, unit: 'g' },
      { name: 'bread flour', amount: 14, unit: 'g' },
      { name: 'For Dough: bread flour', amount: 300, unit: 'g' },
      { name: 'granulated sugar', amount: 50, unit: 'g' },
      { name: 'salt', amount: 1, unit: 'tsp' },
      { name: 'yeast', amount: 1, unit: 'tbsp' },
      { name: 'milk', amount: 113, unit: 'g' },
      { name: 'unsalted butter, melted', amount: 57, unit: 'g' },
      { name: 'egg', amount: 1 },
    ],
    pictureUrl: '/exampleRecipes/japanese-milk-bread.avif',
    steps: {
      prep: [
        'Make tangzhong: combine all tangzhong ingredients in a small saucepan, whisk until no lumps remain.',
        'Place the sauce pan over medium heat, cook and whisk, turn heat to low when seeing the liquid form lines.',
        'Keep cooking a few min until it thickens to a loose paste, leave heat to cool to lukewarm.',
      ],
      steps: [
        {
          detail: 'Mix liquid ingredients together, add sugar and yeast.',
        },
        {
          detail:
            'Add flour and salt, mix to form a dough. Let rest for 15min.',
        },
        { detail: 'Knead until elastic, about 10 min.' },
        {
          detail:
            'Leave the dough to a greased bowl, first proof for 1hr, or cover and put into fridge.',
        },
        {
          detail:
            'When you are ready to work on the dough, bring the dough out, you need to wait 20min for the dough to warm up if left in fridge.',
        },
        {
          detail:
            'Shape the dough: cut to 3 pieces, make them into 3 balls. Grab 1 ball, use rolling pin to roll flat to rectangular shape. Remember to push the rolling pin all the way out. Then fold both of the long ends in, roll it from the top short ends, pinching it down.',
        },
        {
          detail:
            'Repeat to all 3 balls, let rest for 5min. Then repeat this step one more time.',
        },
        {
          detail:
            'Place all shaped 3 balls in a lightly greased loaf pan, cover and let rise for 45min. Until 80-90% of the pan height.',
        },
        { detail: 'Towards the end of rising time, preheat oven to 350F.' },
        { detail: 'Brush the top of loaf with milk, bake the for 30 - 35min.' },
        { detail: 'Remove from oven, let cool in rack. Enjoy!' },
      ],
    },
  },
  {
    id: '5',
    name: 'Wholewheat Loaf Bread',
    slug: 'wholewheat-loaf-bread',
    description:
      'A healthy and hearty version of sandwich loaf bread, made with 100% whole wheat.',
    tags: ['vegetarian', 'bread', 'dough'],
    source:
      'https://merryboosters.com/brown-bread-recipe-whole-wheat-bread-recipe/',
    creditTo: 'Bincy Chris',
    language: 'en',
    totalTime: 120,
    yieldServings: 12,
    equipments: ['oven', 'large mixing bowl', 'spatula'],
    cuisine: 'unknown',
    meal: 'breakfast',
    type: ['bakery'],
    ingredients: [
      { name: 'whole wheat flour', amount: 357, unit: 'g' },
      { name: 'lukewarm water', amount: 1, unit: 'cup' },
      { name: 'honey', amount: 2, unit: 'tbsp' },
      { name: 'salt', amount: 1, unit: 'tsp' },
      { name: 'unsalted butter room temperature', amount: 3, unit: 'tbsp' },
      { name: 'yeast', amount: '1/ 1/2', unit: 'tsp' },
    ],
    pictureUrl: '/exampleRecipes/whole-wheat-loaf-bread.webp',
    steps: {
      prep: [],
      steps: [
        { detail: 'Combine water, honey, salt, yeast. Whisk together.' },
        {
          detail:
            'Add room temperature butter, then add whole wheat flour. Mix to a shaggy dough.',
        },
        {
          detail:
            'Transfer the dough into a flat surface, knead until elastic, about 10min.',
        },
        {
          detail:
            'Put the dough in a lightly greased bowl, to do first proof until double in size. You can also leave it in fridge overnight if you are not ready to work with the dough.',
        },
        {
          detail:
            'Shape the dough to loaf size. Could follow other instructions from web. Put the dough in loaf pan.',
        },
        {
          detail: 'Let the dough rise for 45min, for second proof.',
        },
        {
          detail:
            'In the end of rising, preheat oven to 350F. Bake the loaf for 32 - 36min.',
        },
        {
          detail:
            'Cover the top with aluminum foil at ~25min mark to prevent over browning.',
        },
        {
          detail: 'Bring the loaf out of oven, let cool on rack. Enjoy!',
        },
      ],
    },
  },
  {
    id: '6',
    name: 'Egg Bites with Bacon & Gruyère',
    slug: 'egg-bites-with-bacon-gruyere',
    description:
      'If you like the sous vide egg bites from Starbucks, you’ll love this copycat version—no sous vide equipment required!',
    tags: ['high-protein'],
    source:
      'https://www.onceuponachef.com/recipes/bacon-gruyere-egg-bites.html',
    language: 'en',
    totalTime: 35,
    yieldServings: 12,
    equipments: ['blender', 'pot', 'muffin pan', 'oven'],
    cuisine: 'modern',
    creditTo: 'Jennifer Segal',
    meal: 'breakfast',
    type: ['appetizer', 'entree'],
    ingredients: [
      { name: 'bacon slices', amount: 4 },
      { name: 'large eggs', amount: 6 },
      { name: 'cottage cheese(can sub yogurt)', amount: 300, unit: 'g' },
      { name: 'Gruyère cheese', amount: 150, unit: 'g' },
      { name: 'corn starch', amount: 2, unit: 'tbsp' },
      { name: 'salt', amount: '1/4', unit: 'tsp' },
      { name: 'black pepper', amount: '1/8', unit: 'tsp' },
      { name: 'hot saucer(optional)', amount: '1/2', unit: 'tsp' },
    ],
    pictureUrl: '/exampleRecipes/bacon-gruyere-egg-bites.webp',
    steps: {
      prep: [
        'Boil a kettle of water',
        'Preheat oven to 300F',
        'Place a 9x13 inch baking dish on the lower rack and fill it halfway with boiling water',
        'Butter the muffin pan',
        'Cut bacon to small pieces',
      ],
      steps: [
        { detail: 'Cook bacon in skillet until crisp' },
        {
          detail:
            'In a blender, combine eggs, cottage cheese, Gruyère, cornstarch, salt, pepper, and hot sauce',
        },
        { detail: 'Blend to completely smooth, about 30 seconds' },
        {
          detail:
            'Pour the mixture evenly into the prepared muffin pan, filling 3/4 full. Sprinkle bacon over each muffin',
        },
        { detail: 'Bake on middle rack for 20-25mins, until the eggs are set' },
        {
          detail:
            'Remove from oven and let rest in the pan for 5mins, carefully remove from the pan, serve',
        },
      ],
    },
  },
  {
    id: '7',
    name: 'Baozi (包子) Chinese dumpling',
    slug: 'baozi-chinese-dumpling',
    description:
      "You've probably tried steamed soup dumplings(Xiao long bao), they were very popular in chinatown. This Baozi is slightly different, rather than Shanghai cuisine, Baozi is more of a northern food, though everyone have their own grandma's Baozi recipe, this is one that brings the most Chinese flavor. ** The ingredients for filling are not carefully measured, you can go with your instinct! **",
    tags: ['dough', 'high-protein'],
    source: 'https://www.youtube.com/watch?v=sfDFiH-eY-A',
    language: 'en',
    totalTime: 120,
    yieldServings: 12,
    equipments: ['steamer', 'pot', 'mixing bowl', 'rolling pin'],
    cuisine: 'chinese',
    creditTo: 'Amanda Tastes',
    meal: 'breakfast',
    type: ['appetizer', 'entree'],
    ingredients: [
      { name: 'filling: minced pork', amount: 350, unit: 'g' },
      { name: 'large egg', amount: 1 },
      { name: 'soy sauce', amount: 1, unit: 'tbsp' },
      { name: 'white pepper powder', amount: 1, unit: 'tsp' },
      { name: 'sugar', amount: 1, unit: 'tsp' },
      { name: 'salt', amount: 1, unit: 'tsp' },
      { name: 'shaoxing wine', amount: 1, unit: 'tbsp' },
      { name: 'ginger', amount: 'some, around 1tsp to 1tbsp' },
      { name: 'scallion', amount: 'some around 1tbsp to 1/4 cup' },
      { name: 'dough wrap: AP flour', amount: 500, unit: 'g' },
      { name: 'yeast', amount: '1', unit: 'tsp' },
      { name: 'sugar', amount: '1', unit: 'tsp' },
      { name: 'water', amount: 270, unit: 'g' },
    ],
    pictureUrl: '/exampleRecipes/chinese-dumpling.jpg',
    steps: {
      prep: [
        'Mince ginger',
        'Finely dice scallion',
        'Lay steamer rack with some parchment paper or steamer paper to prevent sticking',
      ],
      steps: [
        {
          detail:
            'Mix minced pork with soy sauce, shaoxing wine, white pepper powder, egg, sugar, salt, and ginger. Mix until fully combined, add 1 tbsp of water at a time, during the mixing process, add about 3 times, keep mixing, until the minced pork is juicy, soft and easy to work with. Divide them to 12 meat balls.',
        },
        {
          detail:
            'Optional: pour some sesame oil to finely dices scallion, so it will be coated, no need to add too much. Add the scallion to the pork mixture.',
        },
        {
          detail:
            'For dough: mixing sugar with water, add yeast. Add the mixture to flour and salt. Start kneading the dough, until it is smooth and elastic. ',
        },
        {
          detail:
            'Proofing the dough for 1 or 2 hours, depending on room temperature. The dough should be doubled, when pressing it will not bounce back too quickly.',
        },
        {
          detail:
            'Knead the dough again, to remove extra gas, knead until elastic, no need to over knead.',
        },
        {
          detail:
            'Divide the dough to 2 parts, roll each part to long sticks about 1 inch thick, equally divide each stick to 6 parts.',
        },
        {
          detail:
            'Pick up one part, press it flat, use rolling pin to roll edges and rotate at the same time, until the part stretches to a taco sized flat bread.',
        },
        {
          detail:
            "Pick 1 ball of minced pork, put it in the center of the flat dough, lift and pinch to seal it. If you don't know what to do, watch the video in the reference at 5:28 timestamp.",
        },
        {
          detail:
            'One Baozi is finished, put them in the steamer, make sure each Baozi have some room with each other. Keep working the rest of the batches. ',
        },
        {
          detail:
            'Prepare warm water in bottom of steamer, put the Baozi steamer rack on top, proof for another 10 - 15min.',
        },
        {
          detail:
            'Turn on heat, when water start to boil and you see steaming coming up, cook with medium to high heat for 15min.',
        },
        {
          detail:
            'Turn off the heat, wait for 5 to 10min before open it, resist the temptation to open it as it will deflate the Baozi!',
        },
        {
          detail: 'Lift the steamer lid, and enjoy!!',
        },
      ],
    },
  },
  {
    id: '8',
    name: 'Shanghai style Borscht(罗宋汤)',
    slug: 'shanghai-style-borscht',
    description:
      "This is my grandpa's recipe of this comforting warm soup that always heal my soul.",
    tags: ['high-protein'],
    source: '',
    language: 'en',
    totalTime: 90,
    yieldServings: 8,
    equipments: ['large sauce pan'],
    cuisine: 'chinese',
    creditTo: '',
    meal: 'dinner',
    type: ['soup', 'entree'],
    ingredients: [
      { name: 'tomato', amount: 3 },
      { name: 'potato', amount: 1 },
      { name: 'cabbage', amount: 300, unit: 'g' },
      { name: 'beef cubes for stew', amount: 250, unit: 'g' },
      { name: 'carrots', amount: 1 },
      { name: 'onion', amount: 1 },
      { name: 'garlic', amount: 2, unit: 'cloves' },
      { name: 'curry powder', amount: 1, unit: 'tsp' },
      { name: 'star anise', amount: 2 },
      { name: 'bay leaves', amount: 2 },
      { name: 'ginger', amount: 2, unit: 'slices' },
      { name: 'soy sauce', amount: 2, unit: 'tsp' },
      { name: 'shaoxing wine', amount: 2, unit: 'tsp' },
    ],
    pictureUrl: '/exampleRecipes/Shanghai-Borscht.jpg',
    steps: {
      prep: [
        'Slice tomato to cubes',
        'Peel potato and slice to cubes',
        'Mince onion and garlic',
        'Peel carrots and slice to soup cubes',
        'Wash cabbage and slice them to bite size pieces',
      ],
      steps: [
        {
          detail:
            'Beef stew & broth(can sub with store bought, then skip this step): blanch beef cubes, then in add them to good amount of hot water, add ginger, star anise and bay leaves, bring to a boil, reduce to low heat, cook for 1hr.',
        },
        {
          detail:
            'In a large sauce pan on medium heat, add some oil, then add onion and garlic, cook for 1min for aromatics.',
        },
        {
          detail:
            'Add curry powder, stir and bring up the curry powder flavor.',
        },
        {
          detail: 'Add potato, carrots, stir and cook 1min.',
        },
        {
          detail:
            'Add tomato, stir and cook 1min. Then add shaoxing wine and soy sauce.',
        },
        {
          detail:
            'Remove ginger, star anise and bay leaves from the beef stew, pour the beef stew to the cooking ingredients.',
        },
        {
          detail: 'Add cabbage, salt to taste.',
        },
        {
          detail:
            'Bring the whole thing to a boil, then reduce heat to low, simmer for 30min so all flavor come together.',
        },
        {
          detail: 'Optional serve cilantro on top. Enjoy!',
        },
      ],
    },
  },
  {
    id: '9',
    name: 'Margherita Pizza',
    slug: 'margherita-pizza',
    description:
      'A delicious Neapolitan style margherita pizza recipe, from Pizza Academy Foundation, we got it from a pizza making class.',
    tags: ['vegetarian', 'bread', 'dough'],
    source: 'https://kestepizzago.com/pages/about-us',
    language: 'en',
    totalTime: 120,
    yieldServings: 4,
    equipments: ['oven', 'pizza stone or sheet pan'],
    cuisine: 'italian',
    creditTo: 'Pizza Academy Foundation',
    meal: 'dinner',
    type: ['appetizer', 'entree'],
    ingredients: [
      { name: 'water', amount: 396, unit: 'g' },
      { name: 'Caputo flour', amount: 667, unit: 'g' },
      { name: 'dry yeast', amount: 2, unit: 'tsp' },
      { name: 'sugar', amount: 1, unit: 'tsp' },
      { name: 'olive oil', amount: 6, unit: 'g' },
      { name: 'salt', amount: 1, unit: 'tbsp' },
    ],
    pictureUrl: '/exampleRecipes/margherita-pizza.jpg',
    steps: {
      prep: ['Dissolve the dry yeast in water', 'Add sugar and olive oil'],
      steps: [
        { detail: 'Add the Caputo flour and salt to combined water.' },
        {
          detail: 'Mix to form a shaggy dough. Knead for 13min until elastic.',
        },
        {
          detail:
            'Rest the dough in room temperature for around 2 hours. Or you can put it inside fridge if not ready to handle it yet.',
        },
        {
          detail: 'Leave the dough in fridge for up to 3 days.',
        },
        {
          detail:
            'When you are ready, split the dough to 3 - 4 portions, each weight around 340g. (One pizza)',
        },
        {
          detail: 'Leave in room temperature to warm up before you shape it.',
        },
        {
          detail:
            'Preheat oven to 500 or 550 F, if you have pizza stone, put it inside to preheat together.',
        },
        {
          detail:
            'Shape and stretch the dough to pizza size, about 10 inch round, apply a good amount of tomato sauce on top, 2 tbsp as a reference.',
        },
        {
          detail:
            'Transfer the pizza to oven and cook for 5min. Then bring it out to add toppings.',
        },
        {
          detail:
            'Add your desired toppings, i.e. high water content fresh mozzarella, olive oil, basil. Other examples like mushrooms, zucchini, pepperoni. Remember, less is more.',
        },
        {
          detail:
            'Put the pizza back to oven to finish cooking, if using sheet pan, cook for 8 ~ 10min. If using pizza stone, cook for 5 ~ 7 min.',
        },
        {
          detail: 'Enjoy!',
        },
      ],
    },
  },
  {
    id: '10',
    name: 'Kulolo',
    slug: 'kulolo',
    description:
      'A traditional Hawaiian desert that is made of 3 simple ingredients, main ingredient is Taro.',
    tags: ['vegetarian'],
    source: 'https://onohawaiianrecipes.com/recipes/kulolo/',
    language: 'en',
    totalTime: 180,
    yieldServings: 8,
    equipments: ['oven or steamer or pressure cooker'],
    cuisine: 'american',
    creditTo: 'Tani Nakamitsu',
    meal: 'snack',
    type: ['appetizer'],
    ingredients: [
      { name: 'grated raw taro', amount: 2, unit: 'cups' },
      { name: 'coconut milk', amount: '1/2', unit: 'cup' },
      { name: 'sugar(adjust to taste)', amount: '1/2', unit: 'cup' },
      { name: 'ti leaves(optional)', amount: 4 },
    ],
    pictureUrl: '/exampleRecipes/hawaiian-kulolo.webp',
    steps: {
      prep: ['Line 6-inch pan with foil or parchment paper'],
      steps: [
        { detail: 'Combine raw taro, coconut milk, and sugar, mix well.' },
        {
          detail: 'Pour into prepared pan and cover with ti leaves or foil.',
        },
        {
          detail:
            'Cover the entire pan tightly with foil to prevent any moisture fromm dripping on it during cooking.',
        },
        {
          detail: 'Steam: 5 - 6 hours.',
        },
        {
          detail: 'Pressure cook: 150min.',
        },
        {
          detail:
            'Oven: 300 F for 1 ~2 hour until set and darkened. You need to add more liquid if using oven.',
        },
        {
          detail: 'Cool completely, then cut into bite size, enjoy!',
        },
      ],
    },
  },
  {
    id: '11',
    name: 'Whole Foods Cornbread',
    slug: 'whole-foods-cornbread',
    description:
      "Golden delicious and moist cornbread inspired from whole foods's.",
    tags: ['vegetarian', 'bread'],
    source: 'https://www.wholefoodsmarket.com/recipes/buttermilk-cornbread',
    language: 'en',
    totalTime: 35,
    yieldServings: 8,
    equipments: ['oven', '8 inch baking pan'],
    cuisine: 'american',
    creditTo: 'Whole Foods',
    meal: 'snack',
    type: ['appetizer', 'side dish', 'bakery'],
    ingredients: [
      { name: 'unsalted butter', amount: 4, unit: 'tbsp' },
      { name: 'pastry flour', amount: '1/2', unit: 'cup' },
      { name: 'whole wheat flour', amount: '1/2', unit: 'cup' },
      { name: 'baking soda', amount: '1/2', unit: 'tsp' },
      { name: 'baking powder', amount: '1 1/2', unit: 'tsp' },
      { name: 'salt', amount: 1, unit: 'tsp' },
      { name: 'yellow cornmeal', amount: '3/4', unit: 'cup' },
      { name: 'buttermilk', amount: 1, unit: 'cup' },
      { name: 'eggs', amount: 2 },
      { name: 'honey', amount: 1, unit: 'tbsp' },
    ],
    pictureUrl: '/exampleRecipes/whole-foods-cornbread.webp',
    steps: {
      prep: [
        'Use extra butter to butter the baking pan, so that it can be non stick.',
        'Melt the 4 tablespoon butter in a sauce pan.',
        'Preheat the oven to 350F.',
      ],
      steps: [
        {
          detail:
            'Sift together flour, baking soda, baking powder, salt and cornmeal in a bowl. Set aside.',
        },
        {
          detail: 'In a small bowl, whisk buttermilk with eggs and honey.',
        },
        {
          detail: 'Whisk in melted butter.',
        },
        {
          detail: 'Mix wet ingredients with the dry until just combined.',
        },
        {
          detail: 'Pour batter into the pan. Bake 30min until golden. Enjoy!',
        },
      ],
    },
  },
  {
    id: '12',
    name: 'Thai crab stir-fry(Poo pad pong karee)',
    slug: 'thai-crab-stir-fry',
    description:
      'A rich, savory Thai stir-fry that combines delicate texture of egg and crab, with yellow curry rich flavor.',
    tags: ['vegetarian', 'high-protein', 'one-pot'],
    source: 'https://hungryinthailand.com/thai-crab-curry-recipe/',
    language: 'en',
    totalTime: 30,
    yieldServings: 4,
    equipments: ['wok'],
    cuisine: 'thai',
    creditTo: 'Praew',
    meal: 'dinner',
    type: ['entree'],
    ingredients: [
      {
        name: 'crab',
        amount: 'good amount, can use canned or shell-on or soft-shell',
      },
      { name: 'eggs', amount: 2 },
      { name: 'Thai chilli sauce(nam prik pao)', amount: 'good amount' },
      { name: 'garlic', amount: 2, unit: 'clove' },
      { name: 'chinese celery or other greens', amount: 'good amount' },
      { name: 'onion', amount: '1/2' },
      { name: 'Thai yellow curry powder or paste', amount: 'good amount' },
      { name: 'soy sauce', amount: 'good amount' },
      { name: 'sugar', amount: 'small amount' },
      { name: '(optional) coconut milk', amount: 100, unit: 'ml' },
    ],
    pictureUrl: '/exampleRecipes/yellow-curry-crab.webp',
    steps: {
      prep: [
        'Mince garlic, chop celery to 1 - 2 inch stem',
        'Make sauce, in a mixing bowl, whisk eggs, coconut milk(optional), sugar, Thai chili paste, soy sauce',
      ],
      steps: [
        {
          detail:
            'Place the wok over medium to high heat, when it is hot, pour in oil, swirl the wok so oil can coat the cooking surface.',
        },
        {
          detail:
            'Pour in a little more oil, add garlic and Thai yellow curry paste, turn heat to low. Stir fry about 10s until fragrant.',
        },
        {
          detail: 'Add crab and onions, turn heat to medium-high, stir-fry.',
        },
        {
          detail:
            'Cover the wok with lid, adjust to low heat, allow the mixture to simmer for 3 min, until crab is fully cooked.',
        },
        {
          detail:
            'Uncover the wok, adjust heat to medium, pour in the egg sauce we made, stir-fry, until the eggs are set.',
        },
        {
          detail:
            'Stir in celery and stir-fry for a few seconds until cooked. Remove the wok from heat. Serve and enjoy!',
        },
      ],
    },
  },
];
