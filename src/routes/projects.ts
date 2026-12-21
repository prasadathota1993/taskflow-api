import { Hono } from 'hono'
import sql from '../db'
import { requireAuth } from '../middleware/auth'

const projects = new Hono()
projects.use('*', requireAuth)

//get the all data
projects.get('/', async (c) => {
  const userId = c.get('jwtPayload').sub

  const userProjects = await sql`
    SELECT * FROM projects WHERE owner_id = ${userId}
    ORDER BY id
  `

  return c.json(userProjects)
})

//get data by using id
projects.get('/:id', async (c) => {
  const userId = c.get('jwtPayload').sub
  const id = Number(c.req.param('id'))

  const [project] = await sql`
    SELECT * FROM projects WHERE id = ${id} AND owner_id = ${userId}
  `

  if (!project) return c.json({ error: 'Project not found' }, 404)

  return c.json(project)
})

//add the data

projects.post('/', async (c) => {
  const userId = c.get('jwtPayload').sub
  const body = await c.req.json()

  const [project] = await sql`
    INSERT INTO projects (name, owner_id)
    VALUES (${body.name}, ${userId})
    RETURNING *
  `

  return c.json(project, 201)
})

//update the data

projects.put('/:id', async (c) => {
  const userId = c.get('jwtPayload').sub
  const id = Number(c.req.param('id'))
  const body = await c.req.json()

  const [project] = await sql`
    UPDATE projects
    SET name = ${body.name}
    WHERE id = ${id} AND owner_id = ${userId}
    RETURNING *
  `

  if (!project) return c.json({ error: 'Project not found' }, 404)

  return c.json(project)
})

//delete the data

projects.delete('/:id', async (c) => {
  const userId = c.get('jwtPayload').sub
  const id = Number(c.req.param('id'))

  const [project] = await sql`
    DELETE FROM projects
    WHERE id = ${id} AND owner_id = ${userId}
    RETURNING *
  `

  if (!project) return c.json({ error: 'Project not found' }, 404)

  return c.json({ message: 'Project deleted successfully' })
})

export default projects
