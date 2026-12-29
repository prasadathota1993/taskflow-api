import { Hono } from 'hono'
import sql from '../db'
import { requireAuth } from '../middleware/auth'
import { z } from 'zod'
import { validate } from '../validate'

const projects = new Hono()


const projectIdSchema = z.object({
  id: z.coerce.number().int().positive()
})

const projectSchema = z.object({
  name: z.string().trim().min(1, 'Project name is required')
})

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
projects.get('/:id', validate('param', projectIdSchema), async (c) => {
  const userId = c.get('jwtPayload').sub
  const { id } = c.req.valid('param')

  const [project] = await sql`
    SELECT * FROM projects WHERE id = ${id} AND owner_id = ${userId}
  `

  if (!project) {
    return c.json(
      {
        error: {
          code: 'NOT_FOUND',
          message: 'Project not found',
          details: []
        }
      },
      404
    )
  }
  return c.json(project)
})

//add the data

projects.post('/', validate('json', projectSchema), async (c) => {
  const userId = c.get('jwtPayload').sub
  const body = c.req.valid('json')

  const [project] = await sql`
    INSERT INTO projects (name, owner_id)
    VALUES (${body.name}, ${userId})
    RETURNING *
  `

  return c.json(project, 201)
})

//update the data

projects.put(
  '/:id',
  validate('param', projectIdSchema),
  validate('json', projectSchema),
  async (c) => {
    const userId = c.get('jwtPayload').sub
    const { id } = c.req.valid('param')
    const body = c.req.valid('json')

  const [project] = await sql`
    UPDATE projects
    SET name = ${body.name}
    WHERE id = ${id} AND owner_id = ${userId}
    RETURNING *
  `

  if (!project) {
    return c.json(
      {
        error: {
          code: 'NOT_FOUND',
          message: 'Project not found',
          details: []
        }
      },
      404
    )
  }

  return c.json(project)
})

//delete the data

projects.delete('/:id', validate('param', projectIdSchema), async (c) => {
  const userId = c.get('jwtPayload').sub
  const { id } = c.req.valid('param')

  const [project] = await sql`
    DELETE FROM projects
    WHERE id = ${id} AND owner_id = ${userId}
    RETURNING *
  `

  if (!project) {
    return c.json(
      {
        error: {
          code: 'NOT_FOUND',
          message: 'Project not found',
          details: []
        }
      },
      404
    )
  }


  return c.json({ message: 'Project deleted successfully' })
})

export default projects
