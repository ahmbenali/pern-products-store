import express, { urlencoded } from 'express'
import { ENV } from './config/env'
import { clerkMiddleware } from '@clerk/express'
import cors from 'cors'

const {port, frontendUrl} = ENV

const app = express()

/* The clerkMiddleware() function checks the request's cookies and headers for a session JWT and, if found, attaches the Auth object to the request object -> req.auth */
app.use(clerkMiddleware())
app.use(cors({ origin: frontendUrl })) // enable only frontendUrl to make API-REQUESTS to backend
app.use(express.json()) // parse incoming JSON request bodies
app.use(urlencoded({ extended: true })) //  parse incoming URL-encoded request bodies (like form data)

app.get('/api/health', (_req, res) => {
  res.json({
    msg: 'PERN API build by Postgres, Drizzle Orm and Clerk Auth',
    endpoints: {
      users: '/api/users',
      products: '/api/products',
      comments: '/api/comments',
    },
  })
})

app.listen(port, () => {
  console.log('Server is running on port', port)
})
