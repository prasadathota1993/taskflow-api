import { Hono } from 'hono'
import bcrypt from 'bcryptjs'
import sql from '../db'
import { sign } from 'hono/jwt'
import { z } from 'zod'
import { validate } from '../validate'

const auth = new Hono()

const registerSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(1)
})

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
})

auth.post('/register', validate('json', registerSchema), async (c) => {
  const { name, email, password } = c.req.valid('json')

  const [existing] = await sql`SELECT id FROM users WHERE email = ${email}`
  if (existing) {
    return c.json(
      {
        error: {
          code: 'CONFLICT',
          message: 'Email already registered',
          details: []
        }
      },
      409
    )
  }

  const passwordHash = await bcrypt.hash(password, 10)
  const [user] = await sql`
    INSERT INTO users (name, email, password_hash)
    VALUES (${name}, ${email}, ${passwordHash})
    RETURNING id, name, email, created_at
  `
  return c.json(user, 201)
})

auth.post('/login', validate('json', loginSchema), async (c) => {
  const { email, password } = c.req.valid('json')

  const [user] = await sql`
    SELECT * FROM users WHERE email = ${email}
  `

  const ok = user && (await bcrypt.compare(password, user.password_hash))

  if (!ok) {
    return c.json(
      {
        error: {
          code: 'UNAUTHORIZED',
          message: 'Invalid email or password',
          details: []
        }
      },
      401
    )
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
