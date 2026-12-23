import 'dotenv/config'
import { Hono } from 'hono'
import { logger } from 'hono/logger'
import health from './routes/health'
import auth from './routes/auth'
import me from './routes/me'
import projects from './routes/projects'
import tasks from './routes/tasks'

const app = new Hono()

app.use(logger())
app.route('/health', health)
app.route('/auth', auth)
app.route('/me', me)
app.route('/projects', projects)
app.route('/', tasks)

export default app
