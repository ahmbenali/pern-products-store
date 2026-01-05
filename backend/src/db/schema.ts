import { relations } from 'drizzle-orm'
import { pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

const users = pgTable('users', {
  id: text('id').primaryKey(), // clerkId
  email: text('email').notNull().unique(),
  name: text('name'),
  imageUrl: text('image_url'),
  createdAt: timestamp('created_at', { mode: 'date' }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { mode: 'date' })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
})

const products = pgTable('products', {
  id: uuid('id').defaultRandom().primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  imageUrl: text('image_url'),
  userId: text('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at', { mode: 'date' }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { mode: 'date' })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
})

const comments = pgTable('comments', {
  id: uuid('id').defaultRandom().primaryKey(),
  content: text('content').notNull(),
  userId: text('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  productId: uuid('product_id')
    .notNull()
    .references(() => products.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at', { mode: 'date' }).notNull().defaultNow(),
})

// define the relationships
// every user can have many products and many comments

const usersRelations = relations(users, ({ many }) => ({
  products: many(products),
  comments: many(comments),
}))

// every product can have many comments but belongs to one user
const productsRelations = relations(products, ({ one, many }) => ({
  user: one(users, {
    fields: [products.userId], // foreign key column in this table
    references: [users.id], //  primary key column in the RELATED table
  }),
  comments: many(comments),
}))

// every comment belongs to one user and one product
const commentsRelations = relations(comments, ({ one }) => ({
  user: one(users, {
    fields: [comments.userId],
    references: [users.id],
  }),
  product: one(products, {
    fields: [comments.productId],
    references: [products.id],
  }),
}))

// types inferences
type User = typeof users.$inferSelect
type Product = typeof products.$inferSelect
type Comment = typeof comments.$inferSelect

type NewUser = typeof users.$inferInsert
type NewProduct = typeof products.$inferInsert
type NewComment = typeof comments.$inferInsert

export {
  users,
  products,
  comments
}
export {
  usersRelations,
  productsRelations,
  commentsRelations
}

export {
  User,
  NewUser,
  Product,
  NewProduct,
  Comment,
  NewComment,
}
