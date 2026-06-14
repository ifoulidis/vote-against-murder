import { trpcApiContext } from './context'
import { deleteRow } from './queries/delete-row'
import { refreshApiKey } from './queries/generate-new-api-key'

export const router = trpcApiContext.router({ deleteRow, refreshApiKey })

export const createCaller = trpcApiContext.createCallerFactory(router)

export type Router = typeof router
