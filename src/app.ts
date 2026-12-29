import { HTTPException } from 'hono/http-exception'
import 'dotenv/config'
import { Hono } from 'hono'
import { logger } from 'hono/logger'
import health from './routes/health'
import auth from './routes/auth'
import me from './routes/me'
import projects from './routes/projects'
import tasks from './routes/tasks'

const app = new Hono()

app.onError((err, c) => {
  console.error(err)

  if (err instanceof HTTPException && err.status === 401) {
    return c.json(
      {
        error: {
          code: 'UNAUTHORIZED',
          message: 'Authentication required',
          details: []
        }
      },
      401
    )
  }

  return c.json(
    {
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Internal Server Error',
        details: []
      }
    },
    500
  )
})

app.use(logger())
app.route('/health', health)
app.route('/auth', auth)
app.route('/me', me)
app.route('/projects', projects)
app.route('/', tasks)

export default app
