import { Hono } from 'hono'
import sql from '../db'
import { requireAuth } from '../middleware/auth'

const me = new Hono()

me.get('/', requireAuth, async (c) => {
  const payload = c.get('jwtPayload')
  const userId = payload.sub

  const [user] = await sql`
    SELECT id, name, email, created_at
    FROM users
    WHERE id = ${userId}
  `

  if (!user) {
    return c.json({ error: 'User not found' }, 404)
  }

  return c.json(user)
})

export default me
