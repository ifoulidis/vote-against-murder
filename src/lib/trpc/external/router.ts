import { externalTrpcApiContext } from './context'
import { upsertRun } from './queries/upsert-run'

export const externalRouter = externalTrpcApiContext.router({ upsertRun })

export const createCaller = externalTrpcApiContext.createCallerFactory(externalRouter)

export type ExternalRouter = typeof externalRouter
