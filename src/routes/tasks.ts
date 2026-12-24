import { Hono } from 'hono'
import sql from '../db'
import { requireAuth } from '../middleware/auth'

const tasks = new Hono()

tasks.use('/projects/:projectId/tasks', requireAuth)
tasks.use('/tasks/*', requireAuth)


tasks.get('/projects/:projectId/tasks', async (c) => {
  const userId = c.get('jwtPayload').sub
  const projectId = Number(c.req.param('projectId'))

  const [project] = await sql`
    SELECT id FROM projects
    WHERE id = ${projectId}
      AND owner_id = ${userId}
  `

  if (!project) {
    return c.json({ error: 'Project not found' }, 404)
  }

  const status = c.req.query('status')

  const allowedSorts = ['created_at', 'due_date', 'title']
  const requestedSort = c.req.query('sort')


  const sort = allowedSorts.includes(requestedSort ?? '')
    ? requestedSort!
    : 'created_at'

  const page = Math.max(1, Number(c.req.query('page') ?? 1))
  const limit = Math.min(100, Math.max(1, Number(c.req.query('limit') ?? 10)))

  const offset = (page - 1) * limit

  const projectTasks = await sql`
    SELECT * FROM tasks
    WHERE project_id = ${projectId}
      AND (${status ?? null}::text IS NULL OR status = ${status ?? null})
    ORDER BY ${sql(sort)}
    LIMIT ${limit}
    OFFSET ${offset}
  `

  return c.json(projectTasks)
})



tasks.post('/projects/:projectId/tasks', async (c) => {
  const userId = c.get('jwtPayload').sub
  const projectId = Number(c.req.param('projectId'))

  const [project] = await sql`
    SELECT id FROM projects
    WHERE id = ${projectId}
      AND owner_id = ${userId}
  `

  if (!project) {
    return c.json({ error: 'Project not found' }, 404)
  }

  const body = await c.req.json()

  const [task] = await sql`
    INSERT INTO tasks (project_id, title)
    VALUES (${projectId}, ${body.title})
    RETURNING *
  `

  return c.json(task, 201)
})

//Get all tasks
tasks.get('/tasks/mine', async (c) => {
  const userId = c.get('jwtPayload').sub

  const myTasks = await sql`
    SELECT t.*, p.name AS project_name
    FROM tasks t
    JOIN projects p ON p.id = t.project_id
    WHERE p.owner_id = ${userId}
    ORDER BY t.due_date NULLS LAST
  `

  return c.json(myTasks)
})

//Get by Id

tasks.get('/tasks/:id', async (c) => {
  const userId = c.get('jwtPayload').sub
  const id = Number(c.req.param('id'))

  const [task] = await sql`
    SELECT t.*
    FROM tasks t
    JOIN projects p ON p.id = t.project_id
    WHERE t.id = ${id}
      AND p.owner_id = ${userId}
  `

  if (!task) {
    return c.json({ error: 'Task not found' }, 404)
  }

  return c.json(task)
})

//update
tasks.put('/tasks/:id', async (c) => {
  const userId = c.get('jwtPayload').sub
  const id = Number(c.req.param('id'))
  const body = await c.req.json()

  const [task] = await sql`
    UPDATE tasks
    SET
      title = ${body.title},
      status = ${body.status},
      due_date = ${body.due_date ?? null}
    WHERE id = ${id}
      AND project_id IN (
        SELECT id FROM projects
        WHERE owner_id = ${userId}
      )
    RETURNING *
  `

  if (!task) {
    return c.json({ error: 'Task not found' }, 404)
  }

  return c.json(task)
})


tasks.delete('/tasks/:id', async (c) => {
  const userId = c.get('jwtPayload').sub
  const id = Number(c.req.param('id'))

  const [task] = await sql`
    DELETE FROM tasks
    WHERE id = ${id}
      AND project_id IN (
        SELECT id FROM projects
        WHERE owner_id = ${userId}
      )
    RETURNING *
  `

  if (!task) {
    return c.json({ error: 'Task not found' }, 404)
  }

  return c.json({
    message: 'Task deleted successfully'
  })
})


export default tasks
