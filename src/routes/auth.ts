import { Hono } from 'hono'
import bcrypt from 'bcryptjs'
import sql from '../db'
import { sign } from 'hono/jwt'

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

auth.post('/login', async (c) => {
  const { email, password } = await c.req.json()

  const [user] = await sql`
    SELECT * FROM users WHERE email = ${email}
  `

  const ok = user && (await bcrypt.compare(password, user.password_hash))

  if (!ok) {
    return c.json({ error: 'Invalid email or password' }, 401)
  }

  const token = await sign(
    {
      sub: String(user.id),
      exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24,
    },
    process.env.JWT_SECRET as string,
    'HS256'
  )

  return c.json({ token })
})

export default auth
