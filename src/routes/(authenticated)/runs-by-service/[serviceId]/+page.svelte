<script lang="ts">
  import type { PageData } from '../[serviceId]/$types'
  import * as Table from '$lib/components/ui/table/index'
  import RunStatusIcon from '$lib/components/custom/RunStatusIcon.svelte'
  import DateCell from '$dashboard/components/runs-tables/DateCell.svelte'
  import TableBase from '$lib/components/custom/TableBase.svelte'
  import Button from '$lib/components/ui/button/button.svelte'
  import { ChevronLeft } from 'lucide-svelte'
  import PagingButtons from '$lib/components/custom/PagingButtons.svelte'
  type Props = {
    data: PageData
  }

  let { data }: Props = $props()
  let pagination = $derived(data.pagination)
  let runs = $derived(data.runs)
  let serviceName = $derived(data.service.name)
  let projectName = $derived(data.service.project.name)
  let clientName = $derived(data.service.project.client.name)
</script>

<section class="mt-20 max-w-5xl mx-auto w-max space-y-4">
  {#if pagination.runCount === 0}
    <div class="w-max flex flex-col justify-center">
      <h2 class="text-left text-2xl md:text-3xl text-brand-500 mb-4">
        No runs for this service yet
      </h2>
      <Button onclick={() => history.back()} variant="link" class="text-lg  text-brand-400"
        ><ChevronLeft /> Go back</Button
      >
    </div>
  {:else}
    <div class="space-y-0">
      <h3 class="text-left text-2xl">
        Runs for <span class="font-semibold">{serviceName} </span>
        {projectName === serviceName ? '' : `- ${projectName}`}
      </h3>
      <h4 class="text-xl text-muted-foreground">{clientName}</h4>
    </div>
    <TableBase headers={['Run Status', 'Time Began', 'Time Ended', 'Error']}>
      {#each runs as run (run.id)}
        <Table.Row>
          <Table.Cell>
            <RunStatusIcon status={run.status} />
          </Table.Cell>
          <!-- Using flex on the cell directly breaks the layout -->
          <DateCell date={run.timeBegan} fallbackMessage="N/A" />

          <DateCell date={run.timeEnded} fallbackMessage="N/A" />
          <Table.Cell class="truncate">
            {run.errorMessage}
          </Table.Cell>
        </Table.Row>
      {/each}
    </TableBase>
    <PagingButtons
      baseUrl={`/runs-by-service/${data.service.id}`}
      currentPage={pagination.page}
      count={pagination.runCount}
      size={pagination.size}
    />
  {/if}
</section>
