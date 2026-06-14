<script lang="ts">
  import Cell from '$lib/components/ui/table/table-cell.svelte'
  import { type ServiceDetails, typeHumanReadable } from '$dashboard/schema'
  import { Button } from '$lib/components/ui/button'

  type Props = {
    serviceDetails: ServiceDetails
  }
  let { serviceDetails }: Props = $props()
  let project = $derived(serviceDetails.project)
  let client = $derived(serviceDetails.client)
  let service = $derived(serviceDetails.service)

  // TODO: uncomment if the modals become useful
  // let openProjectModal = getContext<(id: number) => void>('openProjectModal')
  // let openClientModal = getContext<(id: number) => void>('openClientModal')
</script>

<Cell>
  <div class="flex flex-col space-y-1">
    <p class="text-lg">
      {service.name}
    </p>
    <p class="text-xs text-muted-foreground">
      {typeHumanReadable[service.type]}
    </p>
    <div class="flex gap-3 justify-start">
      <!-- Client details -->
      <Button variant="ghost" class="max-w-max text-xs py-1 px-0 text-muted-foreground h-min">
        {client.name}
      </Button>
      {#if project.name !== service.name}
        <!-- Project details -->
        <Button variant="ghost" class="max-w-max text-xs py-1 px-0 text-muted-foreground h-min">
          {project.name}
        </Button>
      {/if}
    </div>
  </div>
</Cell>
