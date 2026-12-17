import { Hono } from 'hono'
import bcrypt from 'bcryptjs'
import sql from '../db'

const auth = new Hono()

auth.post('/register', async (c) => {
  const { name, email, password } = await c.req.json()

  const [existing] = await sql`SELECT id FROM users WHERE email = ${email}`
  if (existing) return c.json({ error: 'Email already registered' }, 409)

  const passwordHash = await bcrypt.hash(password, 10)
  const [user] = await sql`
    INSERT INTO users (name, email, password_hash)
    VALUES (${name}, ${email}, ${passwordHash})
    RETURNING id, name, email, created_at
  `
  return c.json(user, 201)
})

export default auth
