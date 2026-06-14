import { error } from '@sveltejs/kit'

import prisma from '$lib/prisma.server'
import { checkLoggedIn } from '$lib/utility/utils.server'

import type { PageServerLoad } from '../$types'

export const load = (async ({ url, locals, params }) => {
  await checkLoggedIn(locals)
  // Get current page and size from the URL search parameters
  const serviceId = Number(params.serviceId)
  if (!serviceId)
    error(400, {
      message:
        'This page lists the runs for a specific service. You cannot access it without a serviceId in the URL.',
    })

  const runCount = await prisma.run.count({ where: { serviceId } })
  const service = await prisma.service.findUnique({
    where: { id: serviceId },
    include: {
      project: { select: { name: true, client: { select: { name: true } } } },
    },
  })

  // Help the user out by specifying if the service exists at all
  if (!service) error(400, { message: `A service with ID ${serviceId} does not exist` })

  const page = Number(url.searchParams.get('page') ?? 1)
  const size = Number(url.searchParams.get('size') ?? 10)
  const paginationArgs = { take: size, skip: page > 1 ? (page - 1) * size : 0 }

  const runs = await prisma.run.findMany({
    include: { service: true },
    where: { serviceId },
    orderBy: { timeBegan: 'desc' },
    ...paginationArgs,
  })

  return {
    runs,
    service,
    pagination: { runCount, page, size },
  }
}) satisfies PageServerLoad
