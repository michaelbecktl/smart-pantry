import { useParams } from 'react-router'
import { useAuth0 } from '@auth0/auth0-react'
import {
  useDeleteRecipe,
  useRecipeDetails,
  useRecipeIngredients,
  useRecipeMethod,
} from '../hooks/api'
import RecipeGuide from '../components/RecipeGuide'
import { useState } from 'react'
import RecipeCost from '../components/RecipeCost'

function RecipeView() {
  const [tab, setTab] = useState('RecipeGuide')
  const deleteRecipe = useDeleteRecipe()
  const params = useParams()
  const name = params.name as string
  const id = Number(params.id)

  const user = useAuth0().user
  // const user = { // This is to test if the recipe is hidden and if it will display when accessed by non-creator
  //   sub: 'FailTest',
  // }

  const recipe = useRecipeDetails(name, id)
  const ingredients = useRecipeIngredients(id)
  const method = useRecipeMethod(id)

  if (recipe.isPending || ingredients.isPending || method.isPending) {
    return
  }
  if (recipe.isError || ingredients.isError || method.isError) {
    return <p>Something went wrong...</p>
  }
  if (recipe.data.hidden === true && user?.sub !== recipe.data.createdBy) {
    return <p>This recipe is hidden.</p>
  }

  let content
  switch (tab) {
    case 'RecipeGuide':
      content = <RecipeGuide data={recipe.data} />
      break
    case 'CostGuide':
      content = <RecipeCost data={recipe.data} />
      break
    default:
      content = <RecipeGuide data={recipe.data} />
  }

  const handleRecipe = () => setTab('RecipeGuide')
  const handleCost = () => setTab('CostGuide')
  const handleDelete = (id: number) => deleteRecipe.mutate(id)

  return (
    <>
      <br />
      <div className="addRecipeColumn">
        <div className="addRecipeRow">
          <h2>{recipe.data.name}</h2>
          <p>Yields: {recipe.data.portion}</p>
          <p>{recipe.data.description}</p>
          <div className="editDelete">
            <button>Edit</button>
            <button className="delete" onClick={() => handleDelete(id)}>
              Delete
            </button>
          </div>
        </div>

        <div className="addRecipeRow">
          <img
            src={recipe.data.imgUrl}
            alt={recipe.data.name}
            className="viewthumbnail"
          />
        </div>
      </div>
      <div className="recipeCard">
        <button
          onClick={handleRecipe}
          className={tab === 'RecipeGuide' ? 'tabSelected' : 'tab'}
        >
          Recipe
        </button>
        <button
          onClick={handleCost}
          className={tab === 'CostGuide' ? 'tabSelected' : 'tab'}
        >
          Costing
        </button>
      </div>
      <div className="tableWrapper">{content}</div>
      <br />
    </>
  )
}

export default RecipeView
