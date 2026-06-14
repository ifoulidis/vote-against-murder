import type { Client, Project } from '@prisma/client'

import prisma from '$lib/prisma.server'
import { addDetailsToRuns } from '$lib/utility/utils.server'

import { failedRunStatuses } from '../../schema'

type ProjectLookup = Map<number, Project>

type ClientLookup = Map<number, Client>

export async function getUnresolvedFailedRuns(
  projectLookup: ProjectLookup,
  clientLookup: ClientLookup,
) {
  return await prisma.$transaction(async p => {
    // Get the most recent run for each service
    const mostRecentRunsByService = await p.service.findMany({
      include: {
        runs: {
          take: 1,
          orderBy: { timeBegan: 'desc' },
        },
      },
      where: {
        project: { status: 'ACTIVE' },
      },
    })

    // Filter to only unresolved failed runs and pivot from services with a run each to the runs with their services
    const unresolvedFailedRunsRaw = mostRecentRunsByService.flatMap(({ runs, ...service }) => {
      return runs
        .filter(run => failedRunStatuses.includes(run.status))
        .map(run => ({
          service,
          ...run,
        }))
    })

    // Enrich with project and client info
    const unresolvedFailedRuns = addDetailsToRuns(
      unresolvedFailedRunsRaw,
      projectLookup,
      clientLookup,
    )

    // Get the last successful run for each service that currently has a failed run
    const lastSuccessForFailedServicesQuery = await p.service.findMany({
      include: {
        runs: {
          take: 1,
          orderBy: { timeBegan: 'desc' },
          where: { status: 'SUCCESS' },
        },
      },
      where: {
        id: { in: unresolvedFailedRuns.map(({ serviceId }) => serviceId) },
      },
    })
    const lastSuccessForFailedServices = lastSuccessForFailedServicesQuery.flatMap(
      ({ runs, ...service }) => runs.map(run => ({ ...run, service })),
    )
    return { unresolvedFailedRuns, lastSuccessForFailedServices }
  })
}
