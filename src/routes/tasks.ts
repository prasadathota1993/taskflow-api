import { Hono } from 'hono'
import sql from '../db'
import { requireAuth } from '../middleware/auth'
import { z } from 'zod'
import { validate } from '../validate'

const tasks = new Hono()

// Validation schemas

const projectIdSchema = z.object({
  projectId: z.coerce.number().int().positive()
})

const taskIdSchema = z.object({
  id: z.coerce.number().int().positive()
})

const createTaskSchema = z.object({
  title: z.string().trim().min(1, 'Task title is required').max(200)
})

const updateTaskSchema = z.object({
  title: z.string().trim().min(1, 'Task title is required').max(200),
  status: z.enum(['todo', 'in_progress', 'done']),
  due_date: z.iso.date().nullable().optional()
})

const taskQuerySchema = z.object({
  status: z.enum(['todo', 'in_progress', 'done']).optional(),
  sort: z.enum(['created_at', 'due_date', 'title']).optional(),
  page: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().positive().max(100).optional()
})

tasks.use('/projects/:projectId/tasks', requireAuth)
tasks.use('/tasks/*', requireAuth)


tasks.get(
  '/projects/:projectId/tasks',
  validate('param', projectIdSchema),
  validate('query', taskQuerySchema),
  async (c) => {
  const userId = c.get('jwtPayload').sub
  const { projectId } = c.req.valid('param')

  const [project] = await sql`
    SELECT id FROM projects
    WHERE id = ${projectId}
      AND owner_id = ${userId}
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

  const { status, sort: requestedSort, page: requestedPage, limit: requestedLimit } =
    c.req.valid('query')

  const allowedSorts = ['created_at', 'due_date', 'title']

  const sort = allowedSorts.includes(requestedSort ?? '')
    ? requestedSort!
    : 'created_at'

    const page = requestedPage ?? 1
    const limit = requestedLimit ?? 10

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



tasks.post(
  '/projects/:projectId/tasks',
  validate('param', projectIdSchema),
  validate('json', createTaskSchema),
  async (c) => {
  const userId = c.get('jwtPayload').sub
  const { projectId } = c.req.valid('param')

  const [project] = await sql`
    SELECT id FROM projects
    WHERE id = ${projectId}
      AND owner_id = ${userId}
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

  const body = c.req.valid('json')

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

tasks.get(
  '/tasks/:id',
  validate('param', taskIdSchema),
  async (c) => {
  const userId = c.get('jwtPayload').sub
 const { id } = c.req.valid('param')

  const [task] = await sql`
    SELECT t.*
    FROM tasks t
    JOIN projects p ON p.id = t.project_id
    WHERE t.id = ${id}
      AND p.owner_id = ${userId}
  `

  if (!task) {
    return c.json(
      {
        error: {
          code: 'NOT_FOUND',
          message: 'Task not found',
          details: []
        }
      },
      404
    )
  }

  return c.json(task)
})

//update
tasks.put(
  '/tasks/:id',
  validate('param', taskIdSchema),
  validate('json', updateTaskSchema),
  async (c) => {
  const userId = c.get('jwtPayload').sub
  const { id } = c.req.valid('param')
  const body = c.req.valid('json')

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
    return c.json(
      {
        error: {
          code: 'NOT_FOUND',
          message: 'Task not found',
          details: []
        }
      },
      404
    )
  }

  return c.json(task)
})


tasks.delete(
  '/tasks/:id',
  validate('param', taskIdSchema),
  async (c) => {
  const userId = c.get('jwtPayload').sub
  const { id } = c.req.valid('param')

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
    return c.json(
      {
        error: {
          code: 'NOT_FOUND',
          message: 'Task not found',
          details: []
        }
      },
      404
    )
  }

  return c.json({
    message: 'Task deleted successfully'
  })
})


export default tasks
