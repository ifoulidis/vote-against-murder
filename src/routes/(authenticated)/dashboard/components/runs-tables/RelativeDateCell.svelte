<script lang="ts">
  import { Cell } from '$lib/components/ui/table'
  import { getDurationFromMilliseconds } from '$lib/utility/utils'

  function getInterval(date: Date) {
    const durationMilliseconds = new Date().getTime() - date.getTime()
    return getDurationFromMilliseconds(durationMilliseconds)
  }

  let { date, fallbackMessage }: { date: Date | null; fallbackMessage: string } = $props()
  let downTime = $derived(date ? getInterval(date) : null)
</script>

<Cell class="text-right leading-tight text-red-600">
  {#if downTime}
    <div class="font-medium">
      {downTime}
    </div>
  {:else}
    {fallbackMessage}
  {/if}
</Cell>
