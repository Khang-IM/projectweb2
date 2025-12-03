import express from 'express'
import Word from '../models/Word.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const words = await Word.find().sort({ createdAt: -1 })
    res.json(words)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch words' })
  }
})

router.post('/', async (req, res) => {
  try {
    const word = new Word(req.body)
    const saved = await word.save()
    res.status(201).json(saved)
  } catch (error) {
    res.status(400).json({ message: 'Failed to create word', errors: error.errors })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const updated = await Word.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    })

    if (!updated) {
      return res.status(404).json({ message: 'Word not found' })
    }

    res.json(updated)
  } catch (error) {
    res.status(400).json({ message: 'Failed to update word', errors: error.errors })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Word.findByIdAndDelete(req.params.id)

    if (!deleted) {
      return res.status(404).json({ message: 'Word not found' })
    }

    res.json({ message: 'Word deleted' })
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete word' })
  }
})

router.patch('/:id/favorite', async (req, res) => {
  try {
    const word = await Word.findById(req.params.id)

    if (!word) {
      return res.status(404).json({ message: 'Word not found' })
    }

    word.isFavorite = !word.isFavorite
    const saved = await word.save()

    res.json(saved)
  } catch (error) {
    res.status(500).json({ message: 'Failed to toggle favorite' })
  }
})

export default router

