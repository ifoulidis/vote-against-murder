import { TRPCError } from '@trpc/server'
import z from 'zod'

import prisma from '$lib/prisma.server'
import { createApiKey } from '$lib/utility/utils.server'

import { apiProcedure } from '../context'

export const refreshApiKey = apiProcedure
  .input(z.object({ projectId: z.number() }))
  .mutation(async opts => {
    const { projectId } = opts.input

    const isAdmin = opts.ctx.user?.isGlobalAdmin
    if (!isAdmin)
      throw new TRPCError({
        code: 'UNAUTHORIZED',
        message: 'You do not have permission to perform this action.',
      })

    try {
      const { key, hash } = createApiKey()
      await prisma.project.update({ data: { apiKey: hash }, where: { id: projectId } })

      return { success: true, apiKey: key }
    } catch (error) {
      console.error(`Refreshing the API key for project ${projectId} failed:`, error)

      throw new TRPCError({
        code: 'INTERNAL_SERVER_ERROR',
        message: `An error occurred while refreshing the API key for project ${projectId}`,
        cause: error,
      })
    }
  })
