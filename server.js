const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || '*'
}))
app.use(express.json())

// Routes

// Health check
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Backend is running!',
    timestamp: new Date().toISOString()
  })
})

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  })
})

// Get all tasks
app.get('/api/tasks', (req, res) => {
  res.json({
    success: true,
    tasks: [
      { id: 1, text: 'Setup EC2 instance', done: true },
      { id: 2, text: 'Deploy Node.js backend', done: true },
      { id: 3, text: 'Connect to Amplify frontend', done: false },
      { id: 4, text: 'Go live!', done: false }
    ]
  })
})

// Create a task
app.post('/api/tasks', (req, res) => {
  const { text } = req.body
  if (!text) {
    return res.status(400).json({ success: false, message: 'Task text is required' })
  }
  res.status(201).json({
    success: true,
    task: { id: Date.now(), text, done: false }
  })
})

// Get server info
app.get('/api/info', (req, res) => {
  res.json({
    success: true,
    info: {
      node_version: process.version,
      platform: process.platform,
      environment: process.env.NODE_ENV || 'development'
    }
  })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' })
})

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`)
  console.log(`🌐 Health check: http://localhost:${PORT}/api/health`)
})
