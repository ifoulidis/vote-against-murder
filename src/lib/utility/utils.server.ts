import type { Client, Project, Run, RunStatus, Service } from '@prisma/client'
import { redirect } from '@sveltejs/kit'
import { createHash } from 'crypto'

import { type FailedStatus, failedStatuses } from '$lib/custom-types'
import prisma from '$lib/prisma.server'

import { postToSupportChannel } from './slack.server'

export async function checkLoggedIn(locals: App.Locals) {
  const session = await locals.auth()
  if (!session) redirect(303, '/auth/login')

  if (!session.user?.hasAccess) redirect(303, '/auth/access-denied')
}

export function createApiKey() {
  const key = `sk_${crypto.randomUUID()}`
  const hash = createHash('sha256').update(key).digest('hex')
  return { key, hash }
}

// Provide the metadata related to a service's run
type RunsWithService = ({ service: Service } & Run)[]
type ProjectLookup = Map<number, Project>
type ClientLookup = Map<number, Client>

export function addDetailsToRuns(
  runs: RunsWithService,
  projectLookup: ProjectLookup,
  clientLookup: ClientLookup,
) {
  return runs.map(({ service, ...run }) => {
    const project = projectLookup.get(service.projectId)
    if (!project) throw new Error('Lookup failure getting project for service')
    const client = clientLookup.get(project.clientId)
    if (!client) throw new Error('Lookup failure getting client for project')
    return {
      ...run,
      serviceDetails: {
        service,
        project,
        client,
      },
    }
  })
}



export async function maybeNotifySlack(
  serviceId: number,
  currentRunToken: string,
  status: Exclude<RunStatus, 'RUNNING'>,
  errorMessage?: string,
  otelUrl?: string,
) {
  const service = await prisma.service.findUnique({
    where: { id: serviceId },
    include: { project: { include: { client: true } } },
  })
  if (!service) return

  const threshold = service.failureAlertThreshold

  const precedingRuns = await prisma.run.findMany({
    where: {
      serviceId,
      runToken: { not: currentRunToken },
      status: { not: 'RUNNING' },
    },
    orderBy: { timeBegan: 'desc' },
    take: threshold,
  })

  let prevFailureStreak = 0
  for (const run of precedingRuns) {
    if (!isFailedStatus(run.status)) break
    prevFailureStreak++
  }

  const currentIsFailure = isFailedStatus(status)
  const isThresholdHit = currentIsFailure && prevFailureStreak === threshold - 1
  const isRecovery = status === 'SUCCESS' && prevFailureStreak >= threshold

  if (!isThresholdHit && !isRecovery) return

  const buildSlackLink = (url: string, label: string) => `<${url}|${label}>`

  const label = `*${service.project.client.name} - ${service.name}*`
  const runsLink = buildSlackLink(`https://missioncontrol.usebearing.com/runs-by-service/${serviceId}`, "View runs")
  const otelLink = otelUrl ? ` | ${buildSlackLink(otelUrl, "View trace")}` : ''
  const links = `${runsLink}${otelLink}`

  if (isThresholdHit) {
    const message = errorMessage
      ? `🚨 ${label} is failing\n${links}\n${errorMessage}`
      : `🚨 ${label} is failing\n${links}`
    await postToSupportChannel(message)
  } else await postToSupportChannel(`✅ ${label} is back online\n${links}`)
}

function isFailedStatus(status: string): status is FailedStatus {
  return failedStatuses.includes(status)
}
