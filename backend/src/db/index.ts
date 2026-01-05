import { Pool } from 'pg'
import { ENV } from '../config/env'
import { drizzle } from 'drizzle-orm/node-postgres'
import * as schema from './schema'

const { databaseUrl } = ENV

if (!databaseUrl) throw new Error('Missing DATABASE_URL environment variable')

// init PostgreSQL connection pool
const pool = new Pool({
  connectionString: databaseUrl,
  max: 10, // default is 10
})

// log when first connection is established
pool.on('connect', () => {
  console.log('Database Connected  ✅')
})

// log when an error occurs
pool.on('error', err => {
  console.log('Unexpected error on idle client', err)
  process.exit(-1)
})

export const db = drizzle({ client: pool, schema })

/* 👀 What is a Connection Pool?
A cache of database connections that are kept open and reused. */

/* 🤷‍♂️ Why use it?
✅ Opening/closing connections is slow. Instead of creating a new connection for each request, we reuse existing ones.

✅ Databases limit concurrent connections. A pool manages a fixed number of connections and shares them across requests. */
