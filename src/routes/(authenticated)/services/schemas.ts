import z from 'zod'

import { typeHumanReadable } from '$dashboard/schema'
import { createOptionsFromLookup } from '$lib/utility/utils'
import { ServiceSchema } from '$zod'

export const serviceUpsertSchema = ServiceSchema.extend({
  id: z.number().optional(),
  projectId: z.string(),
  failureAlertThreshold: z.number().int().min(1).default(1),
}).omit({
  createdAt: true,
  updatedAt: true,
})

export const serviceTypeOptions = createOptionsFromLookup(typeHumanReadable)
