import 'dotenv/config'
import { readdirSync, readFileSync } from 'node:fs'
import postgres from 'postgres'

const sql = postgres(process.env.DATABASE_URL as string)

await sql`
  CREATE TABLE IF NOT EXISTS migrations (
    name TEXT PRIMARY KEY,
    run_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )
`

const files = readdirSync('migrations').filter((f) => f.endsWith('.sql')).sort()

for (const file of files) {
  const [done] = await sql`SELECT 1 FROM migrations WHERE name = ${file}`
  if (done) continue
  await sql.begin(async (tx) => {
    await tx.unsafe(readFileSync(`migrations/${file}`, 'utf8'))
    await tx`INSERT INTO migrations (name) VALUES (${file})`
  })
  console.log(`Ran ${file}`)
}

await sql.end()
