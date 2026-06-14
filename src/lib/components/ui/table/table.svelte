<script lang="ts">
  import type { HTMLTableAttributes } from 'svelte/elements'
  import { cn, type WithElementRef } from '$lib/utility/utils.js'
  import { fade } from 'svelte/transition'

  interface TableProps extends WithElementRef<HTMLTableAttributes> {
    noWrapper?: boolean
  }
  let {
    ref = $bindable(null),
    class: className,
    noWrapper,
    children,
    ...restProps
  }: TableProps = $props()
</script>

{#snippet table()}
  <table
    bind:this={ref}
    data-slot="table"
    class={cn(
      'w-max caption-top mx-auto max-w-5xl overflow-hidden rounded-lg bg-[#fdfcf8] text-lg',
      className,
    )}
    transition:fade={{ duration: 180 }}
    {...restProps}
  >
    {@render children?.()}
  </table>
{/snippet}

{#if noWrapper}
  {@render table()}
{:else}
  <div data-slot="table-container" class="relative overflow-x-auto">
    {@render table()}
  </div>
{/if}
