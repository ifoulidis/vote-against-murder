<script lang="ts">
  import type { RunWithDetails } from '$dashboard/schema'
  import * as Table from '$lib/components/ui/table/index'
  import ServiceDetailsCell from './ServiceDetailsCell.svelte'
  import DateCell from './DateCell.svelte'
  import type { Run } from '$zod'
  import RelativeDateCell from './RelativeDateCell.svelte'
  import OtelUrlCell from './OtelUrlCell.svelte'
  import type { SvelteMap } from 'svelte/reactivity'

  type Props = {
    runs: RunWithDetails[]
    lastSuccesses: SvelteMap<number, Run>
  }

  let { runs, lastSuccesses }: Props = $props()
</script>

<Table.Root>
  <Table.Header class="border-b-2 border-red-600">
    <Table.Row>
      <Table.Head class="w-[25%] px-4 py-2 text-left">Service</Table.Head>
      <Table.Head class="w-[25%] px-4 py-2 text-left">Down time</Table.Head>
      <Table.Head class="w-[25%] px-4 py-2 text-left">Down since</Table.Head>
      <Table.Head class="w-[15%] px-4 py-2 text-left">Run attempted</Table.Head>
      <Table.Head class="w-[10%] px-4 py-2 text-left">OTEL</Table.Head>
    </Table.Row>
  </Table.Header>

  <Table.Body class="border-b-2 border-red-600">
    {#each runs as run (run.id)}
      <Table.Row>
        <ServiceDetailsCell serviceDetails={run.serviceDetails} />

        <RelativeDateCell
          date={lastSuccesses.get(run.serviceId)?.timeEnded ?? null}
          fallbackMessage="All time"
        />
        <DateCell
          date={lastSuccesses.get(run.serviceId)?.timeEnded ?? null}
          fallbackMessage="N/A"
        />
        <DateCell date={run.timeBegan} fallbackMessage="N/A" />
        <OtelUrlCell url={run.otelUrl} />
      </Table.Row>
    {/each}
  </Table.Body>
</Table.Root>
