<script lang="ts">
  import * as Tooltip from '$lib/components/ui/tooltip/index.js'
  import type { Snippet } from 'svelte'
  type Props = {
    children: Snippet
    hoverText: string
    maxWidth?: string
  }

  let { children, hoverText, maxWidth }: Props = $props()
</script>

<Tooltip.Provider>
  <Tooltip.Root>
    <Tooltip.Trigger class="max-w-[{maxWidth}] truncate cursor-pointer"
      >{@render children()}</Tooltip.Trigger
    >
    <Tooltip.Content>
      <p>{hoverText}</p>
    </Tooltip.Content>
  </Tooltip.Root>
</Tooltip.Provider>
