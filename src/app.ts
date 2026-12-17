import 'dotenv/config'
import { Hono } from 'hono'
import { logger } from 'hono/logger'
import health from './routes/health'
import auth from './routes/auth'

const app = new Hono()

app.use(logger())
app.route('/health', health)
app.route('/auth', auth)

export default app
