<script lang="ts">
  import type { PageData } from './$types'
  import * as Table from '$lib/components/ui/table/index.js'
  import FailedRunsTable from './components/runs-tables/FailedRunsTable.svelte'
  import ClientAndProjectModal, { type Details } from './components/ClientAndProjectModal.svelte'

  import { setContext } from 'svelte'
  import { SvelteMap } from 'svelte/reactivity'
  import TableBase from '$lib/components/custom/TableBase.svelte'
  import DateCell from './components/runs-tables/DateCell.svelte'
  import { plural } from '@bearing-agency/utilities'
  import { resolve } from '$app/paths'
  import { goto } from '$app/navigation'
  import ServiceDetailsCell from './components/runs-tables/ServiceDetailsCell.svelte'

  type Props = {
    data: PageData
  }

  let { data }: Props = $props()
  let clientProjectModalOpen = $state(false)
  let clientOrProjectDetails: Details | null = $state(null)

  let unresolvedFailedRuns = $derived(data.unresolvedFailedRuns)
  let lastSuccesses = $derived(new SvelteMap(data.lastSuccesses))
  let servicesWithRecentRunInfo = $derived(data.servicesWithRecentRunInfo)

  function openProjectModal(id: number) {
    const project = data.projects.find(p => p.id === id)
    if (!project) return
    clientOrProjectDetails = { type: 'project', info: project }
    clientProjectModalOpen = true
  }
  setContext('openProjectModal', openProjectModal)
  function openClientModal(id: number) {
    const client = data.clients.find(p => p.id === id)
    if (!client) return
    clientOrProjectDetails = { type: 'client', info: client }
    clientProjectModalOpen = true
  }
  setContext('openClientModal', openClientModal)
</script>

<svelte:head>
  <title>Dashboard - Mission Control</title>
</svelte:head>

<!-- TODO: make a grid on large enough screens of fails, along with running and succeeded counts for the current day -->
<!-- Runs of a pipeline or other service that have failed and not succeeded since -->
<section class="mt-15 max-w-5xl mx-auto w-max">
  {#if unresolvedFailedRuns.at(0)}
    <h3 class="text-left text-2xl text-red-700 mb-4">Fails</h3>
    <FailedRunsTable runs={unresolvedFailedRuns} {lastSuccesses} />
  {/if}
</section>

<section class="mt-20 max-w-5xl mx-auto w-max">
  <h3 class="text-left text-2xl text-brand-500 mb-4">Runs by Service</h3>
  <TableBase headers={['Name', 'Last Success', 'Average Run time']}>
    <!-- Only the last 10 runs are included in the run info here -->
    {#each servicesWithRecentRunInfo as service (service.id)}
      <Table.Row
        class="cursor-pointer"
        onclick={() => goto(resolve(`/runs-by-service/${service.id}`, {}))}
      >
        <ServiceDetailsCell
          serviceDetails={{
            service: { name: service.name, type: service.type },
            project: service.project,
            client: service.project.client,
          }}
        />
        {#if service.recentRunCount > 0}
          <DateCell
            date={service.lastSuccess?.timeEnded ?? null}
            fallbackMessage="No success in last {plural('run', service.recentRunCount)}"
          />
        {:else}
          <Table.Cell class="text-sm text-muted-foreground text-right">No runs yet</Table.Cell>
        {/if}

        <Table.Cell class="text-right">
          {service.averageRunTime}
        </Table.Cell>
      </Table.Row>
    {/each}
  </TableBase>
</section>

<ClientAndProjectModal open={clientProjectModalOpen} details={clientOrProjectDetails} />
