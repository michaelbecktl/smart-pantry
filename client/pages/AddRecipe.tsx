import React, { useState } from 'react'
import { Ingredient } from '../../models/foodbank'
import { useAddRecipe, useAllIngredientsData } from '../hooks/api'
import { useAuth0 } from '@auth0/auth0-react'
import {
  Autocomplete,
  Input,
  MenuItem,
  Select,
  Switch,
  TextField,
} from '@mui/material'

function AddRecipe() {
  const { user } = useAuth0()
  const useIngredientData = useAllIngredientsData()

  const [formState, setFormState] = useState({
    // State for Form Information
    name: '',
    description: '',
    imgUrl: '',
    portion: 1,
    ingredient: '',
    hidden: false,
    amount: Number(''),
    metric: 'g',
    method: '',
  })
  const [errorMessage, setErrorMessage] = useState<string[]>([])

  const [ingredients, setIngredients] = useState<Ingredient[]>([]) // Memory for Ingredients Added
  const [method, setMethod] = useState<string[]>([]) // Memory for Methods Added

  const addMutation = useAddRecipe()

  if (!user?.sub || !useIngredientData.data) {
    return <p>Loading...</p>
  }

  const ingredientList = useIngredientData.data.map((item) => item.name).sort()

  // handleChange for text and number input //
  function handleChange(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    event: any,
  ) {
    const { id } = event.target
    let { value } = event.target
    if (Number(value) < 0) value = '0'
    setFormState({ ...formState, [id]: value })
  }

  // function ingredientExists() {
  //   if (formState.ingredient === '' || formState.amount === 0) return false
  //   else return true
  // }

  const ingredientExists = formState.ingredient === '' || formState.amount === 0
  const methodExists = formState.method === ''

  // Adding Ingredients into a Preview List
  function handleIngredient(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault()
    setIngredients([
      ...ingredients,
      {
        name: formState.ingredient,
        amount: Number(formState.amount),
        metric: formState.metric,
      },
    ])
    setFormState({ ...formState, ingredient: '', amount: Number('') })
  }

  // Adding Methods into a Preview List
  function handleMethod(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault()
    setMethod([...method, formState.method])
    setFormState({ ...formState, method: '' })
  }

  // Switch toggle for Privacy function
  const handleHidden = () =>
    setFormState({ ...formState, hidden: !formState.hidden })

  // Submits all entered information to the database
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const newRecipe = {
      name: formState.name,
      description: formState.description,
      imgUrl: formState.imgUrl,
      portion: formState.portion,
      hidden: formState.hidden,
      ingredient: ingredients,
      method: method,
      createdBy: user?.sub as string,
    }
    const errors: string[] = []
    if (newRecipe.name === '') {
      errors.push('Name field cannot be blank')
    }
    if (Number(newRecipe.portion) === 0) {
      errors.push('Yield cannot be 0')
    }
    if (ingredients.length === 0) {
      errors.push('Recipe must contain at least one ingredient')
    }
    setErrorMessage(errors)
    if (errorMessage.length === 0) addMutation.mutate(newRecipe)
  }

  return (
    <div className="addRecipeColumn">
      <div className="addRecipeRow">
        <form onSubmit={handleSubmit}>
          <div className="addRecipeComp">
            <span className="equal">
              <label htmlFor="name" className="equal">
                Recipe Name{' '}
              </label>
            </span>
            <TextField
              size="small"
              id="name"
              type="text"
              onChange={handleChange}
              value={formState.name}
              placeholder="Name of recipe"
              sx={{
                input: {
                  color: 'var(--text-color)',
                  bgcolor: 'var(--form-color)',
                  borderRadius: 1,
                },
              }}
            />
          </div>
          <div className="addRecipeComp">
            <span className="equal">
              <label htmlFor="portion" className="equal">
                Yield{' '}
              </label>
            </span>
            <Input
              sx={{
                width: 50,
                input: {
                  color: 'var(--text-color)',
                },
              }}
              id="portion"
              type="number"
              onChange={handleChange}
              value={formState.portion}
              placeholder="1"
            />
          </div>
          <div className="addRecipeComp">
            <span className="equal">
              <label htmlFor="description" className="equal">
                Description{' '}
              </label>
            </span>
            <TextField
              size="small"
              id="description"
              type="text"
              onChange={handleChange}
              value={formState.description}
              placeholder="Add a description"
              sx={{
                input: {
                  color: 'var(--text-color)',
                  bgcolor: 'var(--form-color)',
                  borderRadius: 1,
                },
              }}
            />
          </div>
          <div className="addRecipeComp">
            <span className="equal">
              <label htmlFor="imgUrl" className="equal">
                Image{' '}
              </label>
            </span>
            <TextField
              size="small"
              id="imgUrl"
              type="text"
              onChange={handleChange}
              value={formState.imgUrl}
              placeholder="Upload an image"
              sx={{
                input: {
                  color: 'var(--text-color)',
                  bgcolor: 'var(--form-color)',
                  borderRadius: 1,
                },
              }}
            />
          </div>
          <div className="addRecipeComp">
            <label htmlFor="ingredient">Add Ingredient</label>
          </div>
          <div className="addRecipeComp">
            <Autocomplete
              disablePortal
              options={ingredientList}
              sx={{ width: 300 }}
              onChange={(event, newValue) => {
                setFormState((prev) => ({
                  ...prev,
                  ingredient: newValue ?? '',
                }))
              }}
              value={formState.ingredient}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Ingredient"
                  id="ingredient"
                  size="small"
                  sx={{
                    input: {
                      color: 'var(--text-color)',
                      bgcolor: 'var(--form-color)',
                      borderRadius: 1,
                    },
                  }}
                />
              )}
            />
            <Input
              sx={{
                width: 50,
                input: {
                  color: 'var(--text-color)',
                  borderRadius: 1,
                },
              }}
              size="small"
              id="amount"
              type="number"
              onChange={handleChange}
              value={formState.amount}
              placeholder="Amount"
            />
            <Select
              variant="standard"
              name="metric"
              id="metric"
              onChange={handleChange}
              size="small"
              sx={{
                '& .MuiSelect-select': {
                  color: 'var(--text-color)',
                },
              }}
              defaultValue={'g'}
            >
              <MenuItem value="g">g</MenuItem>
              <MenuItem value="ml">ml</MenuItem>
            </Select>
            <button onClick={handleIngredient} disabled={ingredientExists}>
              Add
            </button>
          </div>
          <div className="addRecipeComp">
            <label className="equal" htmlFor="method">
              Add Method{' '}
            </label>
          </div>
          <div className="addRecipeComp">
            <TextField
              sx={{
                width: 500,
                input: {
                  color: 'var(--text-color)',
                  bgcolor: 'var(--form-color)',
                  borderRadius: 1,
                },
              }}
              size="small"
              id="method"
              type="text"
              onChange={handleChange}
              value={formState.method}
              placeholder="Add a method!"
            />
            <button onClick={handleMethod} disabled={methodExists}>
              Add
            </button>
          </div>
          <div className="addRecipeComp">
            <label htmlFor="hidden">Make this recipe private</label>
            <Switch
              onChange={handleHidden}
              id="hidden"
              checked={formState.hidden}
            />
          </div>
          <div className="addRecipeComp">
            <button type="submit">Submit</button>
          </div>
          <div>
            <ul className="error">
              {errorMessage.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          </div>
        </form>
      </div>
      <div className="addRecipeRow">
        <h1>Recipe Card Preview</h1>
        <p>
          {formState.hidden
            ? 'This recipe will only be visible to you'
            : 'This recipe will be visible to all users'}
        </p>
        <img
          src={formState.imgUrl}
          alt={formState.name}
          className="viewthumbnail"
        />
        <h2>{formState.name}</h2>
        <p>Yields: {formState.portion}</p>
        <p>{formState.description}</p>
        <h2>Ingredients</h2>
        {ingredients.length === 0 ? (
          <p>Ingredients will be displayed here</p>
        ) : (
          <ul>
            {ingredients.map((ingredient, index) => (
              <li key={index}>
                {ingredient.name} {ingredient.amount}
                {ingredient.metric}
              </li>
            ))}
          </ul>
        )}

        <h2>Method</h2>
        {method.length === 0 ? (
          <p>Method will be displayed here</p>
        ) : (
          <ul>
            {method.map((method, index) => (
              <li key={index}>{method}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default AddRecipe
