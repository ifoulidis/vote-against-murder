import type { Client, Project, RunStatusType, Service, ServiceTypeType, StatusType } from '$zod'

export type ServiceDetails = {
  service: { name: string; type: ServiceTypeType }
  project: { id: number; name: string }
  client: { id: number; name: string }
}

export type RunWithDetails = {
  serviceDetails: ServiceDetails
  id: number
  status: RunStatusType
  timeBegan: Date
  timeEnded: Date | null
  otelUrl: string | null
  serviceId: number
}

export const failedRunStatuses = ['FAIL', 'INFERRED_FAIL'] as const satisfies RunStatusType[]

export type ServicesWithRelations = (Service & {
  project: Project & {
    client: Client | null
  }
})[]

export const typeHumanReadable: Record<ServiceTypeType, string> = {
  PIPELINE: 'Pipeline',
  WEB_APP: 'Web application',
  STANDALONE_INTEGRATION: 'Standalone integration',
}

export const statusHumanReadable: Record<StatusType, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
}
