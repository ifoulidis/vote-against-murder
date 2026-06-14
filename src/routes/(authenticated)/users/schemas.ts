import z from 'zod'

export const userUpsertSchema = z.object({
  id: z.number().optional(),
  name: z.string().nonempty(),
  email: z.email(),
  hasAccess: z.boolean().default(true),
})
