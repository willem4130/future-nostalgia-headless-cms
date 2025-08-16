import express from 'express'
import payload from 'payload'
import cors from 'cors'
import dotenv from 'dotenv'
import config from './payload.config.js'

dotenv.config()

const app = express()

// CORS configuration
app.use(cors({
  origin: [
    'http://localhost:3000',
    'http://localhost:3001', 
    'http://localhost:3002',
    'http://localhost:3005',
  ],
  credentials: true,
}))

// Initialize Payload
const start = async () => {
  try {
    // Initialize Payload
    await payload.init({
      config,
      express: app,
      onInit: async () => {
        payload.logger.info(`Payload Admin URL: ${payload.getAdminURL()}`)
      },
    })

    // Add your own express routes here

    // API Routes for frontend
    app.get('/api/hero', async (req, res) => {
      try {
        const hero = await payload.find({
          collection: 'hero',
          limit: 1,
        })
        res.json(hero.docs[0] || {})
      } catch (error) {
        res.status(500).json({ error: error.message })
      }
    })

    app.get('/api/tours', async (req, res) => {
      try {
        const tours = await payload.find({
          collection: 'tours',
          sort: 'date',
        })
        res.json(tours.docs)
      } catch (error) {
        res.status(500).json({ error: error.message })
      }
    })

    app.get('/api/gallery', async (req, res) => {
      try {
        const gallery = await payload.find({
          collection: 'gallery',
          depth: 1, // Include media relations
        })
        res.json(gallery.docs)
      } catch (error) {
        res.status(500).json({ error: error.message })
      }
    })

    app.get('/api/bio', async (req, res) => {
      try {
        const bio = await payload.find({
          collection: 'bio',
          limit: 1,
          depth: 1, // Include media relations
        })
        res.json(bio.docs[0] || {})
      } catch (error) {
        res.status(500).json({ error: error.message })
      }
    })

    // The admin routes are handled by Payload automatically

    const PORT = process.env.PORT || 3005

    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`)
      console.log(`Admin panel: http://localhost:${PORT}/admin`)
    })
  } catch (error) {
    console.error('Error starting server:', error)
    process.exit(1)
  }
}

start().catch((error) => {
  console.error('Failed to start server:', error)
  process.exit(1)
})