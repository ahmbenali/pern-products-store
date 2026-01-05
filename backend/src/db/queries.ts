import { eq } from 'drizzle-orm'
import { db } from '.'
import {
  comments,
  NewComment,
  NewProduct,
  NewUser,
  products,
  users,
} from './schema'

//* USER QUERIES
// create user
const createUser = async (data: NewUser) => {
  const [user] = await db.insert(users).values(data).returning()

  return user
}

// get user by id
const getUserById = async (id: string) => {
  // return await db.select().from(users).where(eq(users.id, id)).limit(1)

  return db.query.users.findFirst({
    where: eq(users.id, id),
  })
}

// update user
const updateUser = async (id: string, data: Partial<NewUser>) => {
  // check if user exists
  const foundUser = await getUserById(id)

  if (!foundUser) throw new Error(`No user found with id: ${id}`)

  const [user] = await db
    .update(users)
    .set(data)
    .where(eq(users.id, id))
    .returning()

  return user
}

// upsertUser (create and update)
const upsertUser = async (data: NewUser) => {
  // const existingUser = await getUserById(data.id);
  // if (existingUser) return updateUser(data.id, data);

  // return createUser(data);

  const [user] = await db
    .insert(users)
    .values(data)
    .onConflictDoUpdate({
      target: users.id,
      set: data,
    })
    .returning()
  return user
}

//* PRODUCT QUERIES
// create product
const createProduct = async (data: NewProduct) => {
  const [product] = await db.insert(products).values(data).returning()

  return product
}

// fetch all products showing latest first by createdAt
const getAllProducts = async () => {
  return db.query.products.findMany({
    with: { user: true },
    orderBy: (products, { desc }) => [desc(products.createdAt)],
  })
}

// fetch a product by id showing comments by createdAt in descending order
const getProductById = async (id: string) => {
  return db.query.products.findFirst({
    where: eq(products.id, id),
    with: {
      user: true,
      comments: {
        with: { user: true },
        orderBy: (comments, { desc }) => [desc(comments.createdAt)],
      },
    },
  })
}

// get product by userId
const getProductsByUserId = async (userId: string) => {
  return db.query.products.findMany({
    where: eq(products.userId, userId),
    with: {
      user: true,
      comments: {
        with: { user: true },
        orderBy: (products, { desc }) => [desc(products.createdAt)],
      },
    },
  })
}

// update product
const updateProduct = async (id: string, data: Partial<NewProduct>) => {
  // check if product exists
  const foundProduct = await getProductById(id)

  if (!foundProduct) throw new Error(`No product found with id: ${id}`)

  const [product] = await db
    .update(products)
    .set(data)
    .where(eq(products.id, id))
    .returning()

  return product
}

// delete product
const deleteProduct = async (id: string) => {
  // check if product exists
  const foundProduct = await getProductById(id)

  if (!foundProduct)
    throw new Error(`No product found with id: ${id}`)

  const [product] = await db
    .delete(products)
    .where(eq(products.id, id))
    .returning()

  return product
}

//* COMMENT QUERIES
const createComment = async (data: NewComment) => {
  const [comment] = await db.insert(comments).values(data).returning()

  return comment
}

const deleteComment = async (id: string) => {
  const foundComment = await getCommentById(id)

  if (!foundComment) {
    throw new Error(`Comment with id ${id} not found`)
  }

  const [comment] = await db
    .delete(comments)
    .where(eq(comments.id, id))
    .returning()

  return comment
}

const getCommentById = async (id: string) => {
  return db.query.comments.findFirst({
    where: eq(comments.id, id),
    with: { user: true },
  })
}
// prettier-ignore
export {
  createUser,
  getUserById,
  updateUser,
  upsertUser,
  createProduct,
  getAllProducts,
  getProductById,
  getProductsByUserId,
  updateProduct,
  deleteProduct,
  createComment,
  deleteComment,
  getCommentById
}
