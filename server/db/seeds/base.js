export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('user').del()
  // Inserts seed entries
  await knex('user').insert({
    id: 1,
    auth_id: 'auth0|68460dacafed1e95b1f4ce71',
    username: 'adminSP',
    email: 'michaelbeck1206@gmail.com',
  })

  await knex('recipe').del()
  await knex('recipe').insert([
    {
      id: 1,
      created_by: 'testUser',
      name: 'Linguine alle Vongole',
      description:
        'Classic pasta dish with a light white wine sauce and fresh clams.',
      img_url:
        'https://britishop.com/storage/imgcache/linguine-with-clams__1000x600xauto.jpg',
      portion: 2,
      hidden: false,
    },
    {
      id: 2,
      created_by: 'auth0|68460dacafed1e95b1f4ce71',
      name: 'Five-Spiced Duck Salad',
      description:
        'Chinese-style roast duck salad that comes with a kick of chilli balanced with a plethora of fresh herbs that bring out a refreshing asian-influenced salad.',
      img_url: '/images/ducksalad.png',
      portion: 5,
      hidden: false,
    },
    {
      id: 3,
      created_by: 'auth0|68460dacafed1e95b1f4ce71',
      name: 'Honey Soy Drummets',
      description:
        'Sweet and sticky honey soy chicken drummets, classic favourite finger-food in a bar menu.',
      img_url: '/images/honeydrum.png',
      portion: 1,
      hidden: false,
    },
    {
      id: 4,
      created_by: 'auth0|68460dacafed1e95b1f4ce71',
      name: 'Cumin-Spiced Grilled Chicken Thigh',
      description:
        'Served with grilled leeks, creamy polenta, potato crisps and grapes.',
      img_url: '/images/spicedchicken.png',
      portion: 1,
      hidden: true,
    },
    {
      id: 5,
      created_by: 'auth0|68460dacafed1e95b1f4ce71',
      name: 'Raw Portobello Summer Salad',
      description:
        'Soy-marinated raw portobello mushrooms, courgettes and beetroot dressed with pesto. Topped with a toasted walnut oat crumble.',
      img_url: '/images/rawsalad.png',
      portion: 1,
      hidden: false,
    },
  ])

  await knex('method').del()
  await knex('method').insert([
    {
      recipe_id: 1,
      step: 1,
      procedure:
        'Boil your linguine in hot water until al dente, strain and set aside.',
    },
    {
      recipe_id: 1,
      step: 2,
      procedure:
        'Wash the clams in cold water, rinse often to get rid of sand and grit.',
    },
    {
      recipe_id: 1,
      step: 3,
      procedure:
        'Saute garlics,chilli flakes, and cherry tomatoes in olive oil until fragrant.',
    },
    {
      recipe_id: 1,
      step: 4,
      procedure:
        'Add in the clams, give them a light stir then pour in the white wine.',
    },
    {
      recipe_id: 1,
      step: 5,
      procedure:
        'Lightly season before closing the pan with a lid, allowing the clams to steam in the white wine broth.',
    },
    {
      recipe_id: 1,
      step: 6,
      procedure: 'Once the clams are cooked, add in the linguine and season.',
    },
    {
      recipe_id: 1,
      step: 7,
      procedure: 'Finish with chopped parsley, and serve.',
    },
    {
      recipe_id: 2,
      step: 1,
      procedure:
        'Slice the cucumbers, then pickle them in fish sauce, lime juice, rice vinegar and sugar. Leave them in the fridge overnight.',
    },
    {
      recipe_id: 2,
      step: 2,
      procedure:
        'Marinate the duck in five spice and salt, then roast in the oven at 180°C for 45 minutes or until cooked. (Alternatively, leave the duck in the fridge uncovered overnight to dry out, resulting in crispier skin)',
    },
    {
      recipe_id: 2,
      step: 3,
      procedure:
        'Slice the cabbage, chilli, and duck. Mix all the ingredients according to portion size. Top with fried shallots to finish.',
    },
  ])
  await knex('ingredients').del()
  await knex('ingredients').insert([
    {
      recipe_id: 1,
      ingredient_id: 1,
      name: 'Linguine',
      amount: 200,
      metric: 'g',
    },
    {
      recipe_id: 1,
      ingredient_id: 2,
      name: 'White Wine',
      amount: 100,
      metric: 'ml',
    },
    { recipe_id: 1, ingredient_id: 3, name: 'Clams', amount: 500, metric: 'g' },
    { recipe_id: 1, ingredient_id: 4, name: 'Garlic', amount: 30, metric: 'g' },
    {
      recipe_id: 1,
      ingredient_id: 5,
      name: 'English Parsley',
      amount: 5,
      metric: 'g',
    },
    {
      recipe_id: 1,
      ingredient_id: 6,
      name: 'Chilli Flakes',
      amount: 10,
      metric: 'g',
    },
    {
      recipe_id: 1,
      ingredient_id: 7,
      name: 'Cherry Tomatoes',
      amount: 100,
      metric: 'g',
    },
    {
      recipe_id: 1,
      ingredient_id: 8,
      name: 'Olive Oil',
      amount: 50,
      metric: 'ml',
    },
    {
      recipe_id: 2,
      ingredient_id: 1,
      name: 'Duck Whole Fresh',
      amount: 2100,
      metric: 'g',
    },
    {
      recipe_id: 2,
      ingredient_id: 2,
      name: 'Five-Spice Powder',
      amount: 10,
      metric: 'g',
    },
    {
      recipe_id: 2,
      ingredient_id: 3,
      name: 'Fish Sauce',
      amount: 100,
      metric: 'ml',
    },
    {
      recipe_id: 2,
      ingredient_id: 4,
      name: 'Lime Juice',
      amount: 100,
      metric: 'ml',
    },
    {
      recipe_id: 2,
      ingredient_id: 5,
      name: 'Rice Vinegar',
      amount: 80,
      metric: 'g',
    },
    {
      recipe_id: 2,
      ingredient_id: 6,
      name: 'Sugar',
      amount: 100,
      metric: 'g',
    },
    {
      recipe_id: 2,
      ingredient_id: 7,
      name: 'Fresh Coriander',
      amount: 20,
      metric: 'g',
    },
    {
      recipe_id: 2,
      ingredient_id: 8,
      name: 'Fresh Mint',
      amount: 20,
      metric: 'g',
    },
    {
      recipe_id: 2,
      ingredient_id: 9,
      name: 'Fresh Chilli',
      amount: 50,
      metric: 'g',
    },
    {
      recipe_id: 2,
      ingredient_id: 10,
      name: 'Wong Bok',
      amount: 1500,
      metric: 'g',
    },
    {
      recipe_id: 2,
      ingredient_id: 11,
      name: 'Fried Shallots',
      amount: 50,
      metric: 'g',
    },
  ])
  await knex('ingredient_data').del()
  await knex('ingredient_data').insert([
    {
      name: 'Linguine',
      data_cost: 4.9,
    },
    {
      name: 'White Wine',
      data_cost: 26.53,
    },
    { name: 'Clams', data_cost: 9.9 },
    { name: 'Garlic', data_cost: 8.9 },
    {
      name: 'English Parsley',
      data_cost: 266.6,
    },
    {
      name: 'Chilli Flakes',
      data_cost: 90.0,
    },
    {
      name: 'Cherry Tomatoes',
      data_cost: 19.0,
    },
    {
      name: 'Olive Oil',
      data_cost: 19.9,
    },
    {
      name: 'Duck Whole Fresh',
      data_cost: 12.99,
    },
    {
      name: 'Five-Spice Powder',
      data_cost: 47.25,
    },
    {
      name: 'Fresh Coriander',
      data_cost: 50.0,
    },
    {
      name: 'Cucumber Telegraph',
      data_cost: 14.3,
    },
    {
      name: 'Fish Sauce',
      data_cost: 11.12,
    },
    {
      name: 'Lime Juice',
      data_cost: 20.04,
    },
    {
      name: 'Rice Vinegar',
      data_cost: 7.1,
    },
    {
      name: 'Sugar',
      data_cost: 2.1,
    },
    {
      name: 'Fresh Chilli',
      data_cost: 79.8,
    },
    {
      name: 'Fresh Mint',
      data_cost: 266.6,
    },
    {
      name: 'Fried Shallots',
      data_cost: 40.9,
    },
    {
      name: 'Wong Bok',
      data_cost: 6.99,
    },
    {
      name: 'Fresh Strawberries',
      data_cost: 18.0,
    },
    {
      name: 'Plain Flour (Pams)',
      data_cost: 1.29,
    },
    {
      name: 'Vanilla Essence (Pams',
      data_cost: 15.84,
    },
    {
      name: 'Vanilla Extract (Heilala)',
      data_cost: 55.84,
    },
    {
      name: 'Mascarpone Cheese (Tatua)',
      data_cost: 16.4,
    },
    {
      name: 'Fresh Cream (Anchor Pure)',
      data_cost: 8.4,
    },
    {
      name: 'Butter',
      data_cost: 15.98,
    },
    {
      name: 'Eggs',
      data_cost: 13.32,
    },
    {
      name: 'Cream Cheese (Meadow Fresh)',
      data_cost: 18.4,
    },
  ])
}
