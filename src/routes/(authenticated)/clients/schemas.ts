import z from 'zod'

import { ClientSchema } from '$zod'

export const clientUpsertSchema = ClientSchema.extend({
  id: z.number().optional(),
  name: z.string().nonempty(),
}).omit({
  createdAt: true,
  updatedAt: true,
})
