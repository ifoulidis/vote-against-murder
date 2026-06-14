import { TRPCError, initTRPC } from '@trpc/server'
import { type FetchCreateContextFnOptions } from '@trpc/server/adapters/fetch'
import { createHash } from 'crypto'

import prisma from '$lib/prisma.server'

function throwUnauthorizedError(message: string): never {
  throw new TRPCError({
    code: 'UNAUTHORIZED',
    message,
  })
}

export function createExternalContext({ req, resHeaders }: FetchCreateContextFnOptions) {
  return { req, resHeaders }
}
export type ExternalContext = Awaited<ReturnType<typeof createExternalContext>>

const t = initTRPC.context<ExternalContext>().create()
export const externalTrpcApiContext = t

export const requireApiKey = externalTrpcApiContext.middleware(async ({ ctx, next }) => {
  const apiKey = ctx.req.headers.get('api-key')?.trim()

  if (!apiKey) throwUnauthorizedError('Missing API key (api-key header)')

  const hash = createHash('sha256').update(apiKey).digest('hex')

  const project = await prisma.project.findFirst({
    select: { id: true },
    where: { apiKey: hash },
  })

  if (!project) throwUnauthorizedError('Invalid API key')

  return next()
})

export const externalApiProcedure = t.procedure.use(requireApiKey)
