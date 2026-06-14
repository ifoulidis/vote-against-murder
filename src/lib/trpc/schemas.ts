import z from 'zod'

const datetimeField = z.iso.datetime({ offset: true }) // currently, there is a bug. No offsets are acutally allowed; use UTC for now, but hopefully, this will be patched
const noErrorMessage = z.undefined("Shouldn't be an error message while the service is running")

// We coerce to numbers because envs are strings, and some of these will be envs in the services
const baseRunFields = {
  runToken: z.uuidv4(),
  serviceId: z.coerce.number(),
  timeBegan: datetimeField,
  otelUrl: z.url().optional(),
}

export const upsertRunInputSchema = z.discriminatedUnion('status', [
  // RUNNING: no timeEnded
  z
    .object({
      ...baseRunFields,
      status: z.literal('RUNNING'),
      timeEnded: z.undefined("Shouldn't be timeEnded when service is still in RUNNING status"),
      errorMessage: noErrorMessage,
    })
    .strict(),

  // SUCCESS: timeEnded required
  z
    .object({
      ...baseRunFields,
      status: z.literal('SUCCESS'),
      timeEnded: datetimeField,
      errorMessage: noErrorMessage,
    })
    .strict(),

  // FAIL: timeEnded required, errorMessage allowed
  z.object({
    ...baseRunFields,
    status: z.literal('FAIL'),
    timeEnded: datetimeField,
    errorMessage: z.string().optional(),
  }),
])

const deleteRowOptions = ['client', 'project', 'service', 'user', 'run'] as const

export const deleteRowInput = z.object({
  target: z.enum(deleteRowOptions),
  id: z.number().nonnegative(),
})

export type DeleteRowOption = (typeof deleteRowOptions)[number]
