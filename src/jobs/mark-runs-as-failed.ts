import { differenceInMinutes } from 'date-fns'

import prisma from '$lib/prisma.server'
import { getDurationFromMilliseconds } from '$lib/utility/utils'
import { maybeNotifySlack } from '$lib/utility/utils.server'
import type { Run } from '$zod'

// Here, we guarantee the existence of maxWaitTime to avoid a separate type guard
function isRunExpired(run: {
  timeBegan: Date
  service: { maxWaitTime: number | null; name: string }
}): run is Run & { service: { maxWaitTime: number; name: string } } {
  const maxWaitTime = run.service.maxWaitTime
  return maxWaitTime !== null && differenceInMinutes(new Date(), run.timeBegan) > maxWaitTime
}

/*
  This function will mark any runs that have run for too long as failed.
  This is important, as a service may quit without notifying Mission Control.
  The service will easily override this if the run was just slower than it should be but succeeded.
 */
export async function markRunsAsFailed() {
  let failedServices: {
    serviceId: number
    name: string
    runToken: string
    maxWaitTime: number
  }[] = []
  // This is in a transaction so that it does not accidentally overwrite incoming updates about runs sent via the API
  await prisma.$transaction(async p => {
    const activeRuns = await p.run.findMany({
      where: { status: 'RUNNING' },
      include: { service: { select: { maxWaitTime: true, name: true } } },
    })

    // Max wait time is in minutes
    const runsInferredAsFailures = activeRuns.filter(isRunExpired)

    failedServices = runsInferredAsFailures.map(({ runToken, serviceId, service }) => ({
      serviceId,
      name: service.name,
      runToken,
      maxWaitTime: service.maxWaitTime,
    }))

    await p.run.updateMany({
      where: { id: { in: runsInferredAsFailures.map(({ id }) => id) } },
      data: { status: 'INFERRED_FAIL' },
    })
  })

  if (failedServices.length)
    for (const service of failedServices) {
      const maxWaitTimeFormatted = getDurationFromMilliseconds(service.maxWaitTime * 1000)
      // Send Slack notification if it is the first failure in a row
      await maybeNotifySlack(
        service.serviceId,
        service.runToken,
        'INFERRED_FAIL',
        `Run ran for over ${maxWaitTimeFormatted}. Failure inferred.`,
      )

      console.log(
        `Run for ${service.name} exceeded its max wait time (${maxWaitTimeFormatted}) and marked as failed`,
      )
    }
  else console.log('No runs found that have exceeded their max wait times.')
}
