import { isNotNullish } from '@bearing-agency/utilities'

import prisma from '$lib/prisma.server'
import { buildMapByKey, getDurationFromMilliseconds, sum } from '$lib/utility/utils'
import { checkLoggedIn } from '$lib/utility/utils.server'

import type { PageServerLoad } from './$types'
import { getUnresolvedFailedRuns } from './utils/server/functions.server'

export const load = (async event => {
  await checkLoggedIn(event.locals)

  const projects = await prisma.project.findMany()
  const clients = await prisma.client.findMany()

  const projectLookup = buildMapByKey(projects, 'id')
  const clientLookup = buildMapByKey(clients, 'id')

  /* Get runs for services that have failed and not succeeded since then (unresolvedFailedRuns):
      1. Get the most recent run for each service
      2. Filter down to failed runs
     Get when a service that is currently failing last succeeded (lastSuccessForFailedServices)
  */
  // TODO: make sure inferredFail is up to date according to the service.waitBetweenRuns, once Sam approves
  // Get the most recent run from each service if it failed.
  const { unresolvedFailedRuns, lastSuccessForFailedServices } = await getUnresolvedFailedRuns(
    projectLookup,
    clientLookup,
  )
  // This is for displaying how the latest runs have gone for each service.
  const allServicesWithLatestRuns = await prisma.service.findMany({
    include: {
      runs: { take: 10, orderBy: { timeBegan: 'desc' } },
      project: { select: { id: true, name: true, client: { select: { name: true, id: true } } } },
    },
    where: {
      project: { status: 'ACTIVE' },
      status: 'ACTIVE',
    },
  })

  const servicesWithRecentRunInfo = allServicesWithLatestRuns.map(({ runs, ...data }) => {
    const lastSuccess = runs.find(r => r.status === 'SUCCESS') ?? null
    // getTime gives time in milliseconds
    const runTimes = runs
      .map(r => (r.timeEnded ? r.timeEnded.getTime() - r.timeBegan.getTime() : null))
      .filter(isNotNullish)
    const averageRunTime: string = runTimes.length
      ? getDurationFromMilliseconds(sum(runTimes) / runTimes.length)
      : 'N/A'
    const recentRunCount = runs.length
    return { ...data, averageRunTime, lastSuccess, recentRunCount }
  })

  return {
    unresolvedFailedRuns,
    lastSuccesses: new Map(lastSuccessForFailedServices.map(run => [run.serviceId, run] as const)),
    clients,
    projects,
    servicesWithRecentRunInfo,
  }
}) satisfies PageServerLoad
