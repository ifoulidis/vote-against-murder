import { TRPCError } from '@trpc/server'

import prisma from '$lib/prisma.server'
import { maybeNotifySlack } from '$lib/utility/utils.server'

import { upsertRunInputSchema } from '../../schemas'
import { externalApiProcedure } from '../context'

// The schema is a strict discriminated union
export const upsertRun = externalApiProcedure.input(upsertRunInputSchema).mutation(async opts => {
  const { ...data } = opts.input
  try {
    // If the start of the run wasn't registered, we have the start time anyway, since it's required in the schema
    // No further checks required, because the schema handles our cases
    await prisma.run.upsert({ update: data, create: data, where: { runToken: data.runToken } })

    // Send Slack notifications on first failure or first recovery after failure
    if (data.status === 'FAIL' || data.status === 'SUCCESS')
      await maybeNotifySlack(
        data.serviceId,
        data.runToken,
        data.status,
        data.errorMessage,
        data.otelUrl,
      )

    return { success: true }
  } catch (error) {
    console.error('upsertRun failed:', error)

    throw new TRPCError({
      code: 'INTERNAL_SERVER_ERROR',
      message: `An error occurred while upserting a run.`,
      cause: error,
    })
  }
})
