import { Ingredient } from '../../models/foodbank.ts'
import connection from './connection.ts'

export async function getIngredientsList(
  recipeId: number | string,
): Promise<Ingredient[]> {
  return connection('ingredients')
    .where('recipe_id', recipeId)
    .select(
      'recipe_id as recipeId',
      'ingredient_id as ingredientId',
      'name',
      'amount',
      'metric',
    )
}

export async function addIngredientList(ingredients: Ingredient[]) {
  return connection('ingredients').insert(ingredients)
}

export async function getAllIngredientsData() {
  return connection('ingredient_data').select()
}

export async function deleteIngredients(id: number) {
  return await connection('ingredients').where('recipe_id', id).delete()
}
