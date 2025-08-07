import { Router } from 'express'

import * as db from '../db/ingredients.ts'

const router = Router()

// -------- GET -------- //

router.get('/', async (req, res) => {
  try {
    const response = await db.getAllIngredientsData()
    if (response == undefined) {
      res.status(404)
    } else {
      res.json(response)
    }
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Something went wrong' })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id
    const response = await db.getIngredientsList(id)
    if (response == undefined) {
      res.status(404)
    } else {
      res.json(response)
    }
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Something went wrong' })
  }
})

// -------- POST -------- //
router.post('/', async (req, res) => {
  try {
    const response = await db.addIngredientList(req.body)
    res.status(200).json(response)
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Something went wrong' })
  }
})

// -------- DELETE -------- //
router.delete('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    const response = await db.deleteIngredients(id)
    res.status(200).json(`${response} ingredient(s) deleted`)
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Error deleting ingredient(s)' })
  }
})

export default router
