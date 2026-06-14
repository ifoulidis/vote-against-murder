import type { RequestEvent } from '@sveltejs/kit'
import { initTRPC } from '@trpc/server'

// import { type FetchCreateContextFnOptions } from '@trpc/server/adapters/fetch'

export async function createContext(event: RequestEvent) {
  const session = await event.locals.auth()
  return { event, user: session?.user ?? null }
}

export type Context = Awaited<ReturnType<typeof createContext>>

const t = initTRPC.context<Context>().create()
export const trpcApiContext = t

export const apiProcedure = t.procedure
