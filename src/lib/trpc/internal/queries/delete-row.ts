import { TRPCError } from '@trpc/server'

import prisma from '$lib/prisma.server'

import { deleteRowInput } from '../../schemas'
import { apiProcedure } from '../context'

// The schema is a strict discriminated union
export const deleteRow = apiProcedure.input(deleteRowInput).mutation(async opts => {
  const { id, target } = opts.input

  const isAdmin = opts.ctx.user?.isGlobalAdmin
  if (!isAdmin)
    throw new TRPCError({
      code: 'UNAUTHORIZED',
      message: 'You do not have permission to perform this action.',
    })
  try {
    if (target === 'project') {
      await prisma.project.delete({ where: { id } })
      return { success: true }
    }

    switch (target) {
      case 'client':
        await prisma.client.delete({ where: { id } })
        break
      case 'run':
        await prisma.run.delete({ where: { id } })
        break
      case 'service':
        await prisma.service.delete({ where: { id } })
        break
      case 'user':
        await prisma.user.delete({ where: { id } })
        break
    }

    return { success: true }
  } catch (error) {
    console.error(`Deleting ${target} failed:`, error)

    throw new TRPCError({
      code: 'INTERNAL_SERVER_ERROR',
      message: `An error occurred while deleting ${target} ${id}`,
      cause: error,
    })
  }
})
