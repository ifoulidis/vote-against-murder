import { z } from 'zod'

export const nonEmptyString = z.string().min(1).trim()

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'debug']).default('development'),
})

export type Env = z.infer<typeof envSchema>

function parseEnv(): Env {
  if (typeof process === 'undefined') {
    throw new Error('Environment variables can only be accessed on the server side')
  }

  try {
    return envSchema.parse(process.env)
  } catch (error) {
    if (error instanceof z.ZodError) {
      const missingVars = error.issues
        .filter(
          err => err.code === 'invalid_type' && 'received' in err && err.received === 'undefined',
        )
        .map(err => err.path.join('.'))

      const invalidVars = error.issues
        .filter(
          err =>
            err.code !== 'invalid_type' || !('received' in err) || err.received !== 'undefined',
        )
        .map(err => `${err.path.join('.')}: ${err.message}`)

      let errorMessage = 'Environment variable validation failed:\n'

      if (missingVars.length > 0) {
        errorMessage += `\nMissing required variables:\n${missingVars.map(v => `  - ${v}`).join('\n')}`
      }
      if (invalidVars.length > 0) {
        errorMessage += `\nInvalid values:\n${invalidVars.map(v => `  - ${v}`).join('\n')}`
      }
      throw new Error(errorMessage)
    }
    throw error
  }
}

export const env = typeof process !== 'undefined' ? parseEnv() : ({} as Env)
