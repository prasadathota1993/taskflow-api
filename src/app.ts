import 'dotenv/config'
import { Hono } from 'hono'
import { logger } from 'hono/logger'
import health from './routes/health'
import auth from './routes/auth'
import me from './routes/me'
const app = new Hono()

app.use(logger())
app.route('/health', health)
app.route('/auth', auth)
app.route('/me', me)

export default app
