import z from 'zod'

import { statusHumanReadable } from '$dashboard/schema'
import { createOptionsFromLookup } from '$lib/utility/utils'
import { ProjectSchema } from '$zod'

export const projectUpsertSchema = ProjectSchema.extend({
  id: z.number().optional(),
  clientId: z.string(),
}).omit({
  createdAt: true,
  updatedAt: true,
  apiKey: true,
})

export const statusOptions = createOptionsFromLookup(statusHumanReadable)
