<script lang="ts">
  import { cn, type WithElementRef } from '$lib/utility/utils.js'
  import type { HTMLAttributes } from 'svelte/elements'

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLTableRowElement>> = $props()
</script>

<!-- Changed the CSS class to prevent stick cells from becoming see-through -->
<tr
  bind:this={ref}
  data-slot="table-row"
  class={cn(
    'hover:[&,&>svelte-css-wrapper]:[&>th,td]:bg-muted data-[state=selected]:bg-muted text-base border-b transition-colors',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</tr>
