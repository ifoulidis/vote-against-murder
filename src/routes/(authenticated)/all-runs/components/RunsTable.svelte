<script lang="ts">
  import { type RunWithDetails } from '$dashboard/schema'
  import * as Table from '$lib/components/ui/table/index'
  import RunStatusIcon from '$lib/components/custom/RunStatusIcon.svelte'
  import ServiceDetailsCell from '$dashboard/components/runs-tables/ServiceDetailsCell.svelte'
  import DateCell from '$dashboard/components/runs-tables/DateCell.svelte'
  import OtelUrlCell from '$dashboard/components/runs-tables/OtelUrlCell.svelte'

  type Props = {
    runs: RunWithDetails[]
  }

  let { runs }: Props = $props()
</script>

<Table.Root>
  <Table.Header class="border-b-2 border-brand-500">
    <Table.Row>
      <Table.Head class="w-[15%] px-4 py-2 text-left">Run Status</Table.Head>
      <Table.Head class="w-[35%] px-4 py-2 text-left">Project Details</Table.Head>
      <Table.Head class="w-[20%] px-4 py-2 text-left">Time Began</Table.Head>
      <Table.Head class="w-[20%] px-4 py-2 text-left">Time Ended</Table.Head>
      <Table.Head class="w-[10%] px-4 py-2 text-left">OTEL</Table.Head>
    </Table.Row>
  </Table.Header>

  <Table.Body>
    {#each runs as run (run.id)}
      <Table.Row>
        <Table.Cell>
          <RunStatusIcon status={run.status} />
        </Table.Cell>
        <ServiceDetailsCell serviceDetails={run.serviceDetails} />

        <!-- Using flex on the cell directly breaks the layout -->
        <DateCell date={run.timeBegan} fallbackMessage="N/A" />

        <DateCell date={run.timeEnded} fallbackMessage="N/A" />
        <OtelUrlCell url={run.otelUrl} />
      </Table.Row>
    {/each}
  </Table.Body>
</Table.Root>
