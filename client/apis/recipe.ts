import request from 'superagent'
import {
  IngredientData,
  Method,
  NewRecipe,
  RecipeData,
} from '../../models/foodbank'

const rootURL = new URL(`/api/v1`, document.baseURI)

// GET requests //

export async function getAllRecipes() {
  const response = await request.get(`${rootURL}/recipe/`)
  return response.body as RecipeData[]
}

export async function getAllMyRecipes(userId: string) {
  const response = await request.get(`${rootURL}/recipe/u/${userId}`)
  return response.body as RecipeData[]
}

export async function getRecipeDetails(recipeName: string, recipeId: number) {
  const response = await request.get(
    `${rootURL}/recipe/${recipeName}/${recipeId}`,
  )
  return response.body as RecipeData
}

export async function getIngredientList(recipeId: number) {
  const response = await request.get(`${rootURL}/ingredients/${recipeId}`)
  return response.body as IngredientData[]
}

export async function getMethodList(recipeId: number) {
  const response = await request.get(`${rootURL}/method/${recipeId}`)
  return response.body as Method[]
}

export async function getAllIngredientData() {
  const response = await request.get(`${rootURL}/ingredients`)
  return response.body as IngredientData[]
}

// POST requests //

export async function addNewRecipe(newRecipe: NewRecipe) {
  const {
    name,
    description,
    imgUrl,
    portion,
    createdBy,
    ingredient,
    hidden,
    method,
  } = newRecipe
  const response = await request.post(`${rootURL}/recipe`).send({
    name: name,
    description: description,
    img_url: imgUrl,
    hidden: hidden,
    portion: portion,
    created_by: createdBy,
  })
  const { id } = response.body
  const newIngredient = ingredient.map((item) => {
    return { ...item, recipe_id: id } // Adding Retrieved ID into POST object
  })
  const newMethod = method.map((item) => {
    return { procedure: item, recipe_id: id } // Adding Retrieved ID into POST object
  })
  await request.post(`${rootURL}/ingredients/`).send(newIngredient)
  await request.post(`${rootURL}/method/`).send(newMethod)
  return { id: id, name: name }
}

// DELETE requests //

export async function deleteRecipe(id: number) {
  const res1 = await request.delete(`${rootURL}/method/${id}`)
  if (res1.status === 200) {
    console.log(res1.body)
    const res2 = await request.delete(`${rootURL}/ingredients/${id}`)
    if (res2.status === 200) {
      console.log(res2.body)
      const res3 = await request.delete(`${rootURL}/recipe/${id}`)
      if (res3.status === 200) {
        console.log(res3.body)
        return res3.status
      }
    }
  }
}
