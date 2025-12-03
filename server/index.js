import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'

import wordsRouter from './routes/words.js'
import Word from './models/Word.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

app.use('/api/words', wordsRouter)

app.get('/api/test', async (req, res) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1

    let stats = null
    if (isDbConnected) {
      const totalWords = await Word.countDocuments()
      const favoriteWords = await Word.countDocuments({ isFavorite: true })
      const categories = await Word.distinct('category')

      stats = {
        totalWords,
        favoriteWords,
        categories: categories.length
      }
    }

    res.json({
      api: true,
      database: isDbConnected,
      stats
    })
  } catch (error) {
    res.status(500).json({
      api: true,
      database: false,
      error: 'Failed to query database'
    })
  }
})

app.get('/', (req, res) => {
  res.json({ status: 'ok' })
})

async function start() {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/multilingual-vocabulary'
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    })

    console.log('Connected to MongoDB')

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error('Failed to start server:', error)
    process.exit(1)
  }
}

start()
