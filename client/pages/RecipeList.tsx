import { Link } from 'react-router'
import { useAllRecipes } from '../hooks/api'
import * as fn from '../components/Functions.tsx'

function RecipeList() {
  const list = useAllRecipes()

  if (list.isPending) {
    return
  }
  if (list.isError) {
    return <p>Something went wrong...</p>
  }

  console.log(list.data)

  return (
    <>
      <br />
      <div>
        {list.data.map((recipe) => {
          return (
            // Displays each recipe in it's box
            <div key={recipe.name} className="recipeList">
              <div>
                <Link to={`/recipe/${recipe.name}/${recipe.id}`}>
                  <img
                    className="listthumbnail"
                    src={recipe.imgUrl}
                    alt={recipe.name}
                  />
                </Link>
              </div>
              <div>
                <Link to={`/recipe/${recipe.name}/${recipe.id}`}>
                  <h3>{fn.capitaliseEvery(recipe.name)}</h3>
                  <p>{recipe.description}</p>
                </Link>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}

export default RecipeList
