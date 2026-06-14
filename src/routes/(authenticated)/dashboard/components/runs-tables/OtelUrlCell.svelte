<script lang="ts">
  import { Cell } from '$lib/components/ui/table'

  let { url }: { url: string | null } = $props()
</script>

<Cell>
  {#if url}
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      class="text-brand-500 hover:text-brand-600 text-sm underline"
    >
      View trace
    </a>
  {:else}
    <span class="text-muted-foreground text-sm">--</span>
  {/if}
</Cell>
