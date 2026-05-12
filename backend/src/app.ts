import express from 'express'
import cors from 'cors'

import subjectRoutes from './routes/subject.routes'
import { errorHandler } from './middleware/errorHandler'

const app = express()

app.use(cors())
app.use(express.json())

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/subjects', subjectRoutes)

// [เพิ่ม] Error handler ต้องอยู่ท้ายสุด
app.use(errorHandler)

export default app