import prisma from '$lib/prisma.server'
import { buildMapByKey } from '$lib/utility/utils'
import { addDetailsToRuns, checkLoggedIn } from '$lib/utility/utils.server'

import type { PageServerLoad } from './$types'

export const load = (async event => {
  const { url, locals } = event
  await checkLoggedIn(locals)

  const runCount = await prisma.run.count()
  // Get current page and size from the URL search parameters
  const page = Number(url.searchParams.get('page') ?? 1)
  const size = Number(url.searchParams.get('size') ?? 10)
  const paginationArgs = { take: size, skip: page > 1 ? (page - 1) * size : 0 }

  const projects = await prisma.project.findMany()
  const clients = await prisma.client.findMany()

  const projectLookup = buildMapByKey(projects, 'id')
  const clientLookup = buildMapByKey(clients, 'id')

  // This is the list of recent runs
  const paginatedRuns = await prisma.run.findMany({
    include: { service: true },
    orderBy: { timeBegan: 'desc' },
    ...paginationArgs,
  })

  return {
    runs: addDetailsToRuns(paginatedRuns, projectLookup, clientLookup),
    clients,
    projects,
    pagination: { runCount, page, size },
  }
}) satisfies PageServerLoad
