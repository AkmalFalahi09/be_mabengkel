import express from 'express'
import { publicRouter } from './router/public'
import { ErrorMiddleware } from './middleware/errorMiddleware'
import { privateRouter } from './router/private'
import cors from 'cors'

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors({ origin: '*' }))

// Menggunakan awalan '/api' untuk router publik dan privat
app.use('/api', publicRouter)
app.use('/api', privateRouter)

app.use(ErrorMiddleware)

app.listen(5000, () => console.log('Server running on port 5000'))