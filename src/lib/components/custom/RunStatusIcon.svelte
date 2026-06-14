<script lang="ts">
  import { runStatusUiConfig } from '$dashboard/utils/client/run-status-ui'
  import type { RunStatusType } from '$zod'

  let { status }: { status: RunStatusType } = $props()

  let config = $derived(runStatusUiConfig[status])
</script>

<div class="flex items-center gap-2">
  <config.icon class={`h-4 w-4 ${config.class}`} />
  <span>{config.label}</span>
</div>
