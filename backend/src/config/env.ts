import 'dotenv/config'

// import dotenv from 'dotenv'
// dotenv.config({})

const {
  PORT,
  NODE_ENV,
  DATABASE_URL,
  FRONTEND_URL,
  CLERK_PUBLISHABLE_KEY,
  CLERK_SECRET_KEY,
} = process.env

export const ENV = {
  port: PORT,
  nodeEnv: NODE_ENV,
  databaseUrl: DATABASE_URL,
  frontendUrl: FRONTEND_URL,
  clerkPublishableKey: CLERK_PUBLISHABLE_KEY,
  clerkSecretKey: CLERK_SECRET_KEY,
}
