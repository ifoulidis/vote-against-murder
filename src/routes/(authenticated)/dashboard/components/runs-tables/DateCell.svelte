<script lang="ts">
  import Tooltip from '../Tooltip.svelte'
  import { format, formatDistance } from 'date-fns'
  import { Cell } from '$lib/components/ui/table'
  import { capitalizeFirstLetter } from '$lib/utility/utils'

  function getFormattedTime(date: Date) {
    return format(date, 'h:mm a')
  }

  function getDayAndMonth(date: Date) {
    return format(date, 'do MMM')
  }

  function getFormattedDateAndTime(date: Date) {
    return format(date, 'EEEE, d MMMM yyyy, h:mm a')
  }

  function getTimeAgo(date: Date) {
    return `${capitalizeFirstLetter(formatDistance(date, new Date(), { addSuffix: true }))}, ${getDayAndMonth(
      date,
    )}`
  }

  let {
    date,
    fallbackMessage,
    intervalAtTop,
  }: { date: Date | null; fallbackMessage: string; intervalAtTop?: boolean } = $props()
</script>

<Cell class="text-right">
  {#if date}
    <Tooltip hoverText={getFormattedDateAndTime(date)}>
      <div class="flex flex-col items-end">
        <span>{intervalAtTop ? getTimeAgo(date) : getFormattedTime(date)}</span>
        <span class="text-xs text-gray-500"
          >{intervalAtTop ? getFormattedTime(date) : getTimeAgo(date)}</span
        >
      </div>
    </Tooltip>
  {:else}
    {fallbackMessage}
  {/if}
</Cell>
