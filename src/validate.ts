import { zValidator } from '@hono/zod-validator'
import type { ZodType } from 'zod'

export const validate = <T extends ZodType>(
  target: 'json' | 'param' | 'query',
  schema: T
) =>
  zValidator(target, schema, (result, c) => {
    if (!result.success) {
      return c.json(
        {
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid input',
            details: result.error.issues
          }
        },
        400
      )
    }
  })
