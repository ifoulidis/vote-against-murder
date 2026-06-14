<script lang="ts">
  import * as Table from '$lib/components/ui/table/index.js'
  import type { Snippet } from 'svelte'

  type Props = {
    headers: string[]
    children?: Snippet
  }

  let { headers, children }: Props = $props()
</script>

<Table.Root>
  <Table.Header>
    <Table.Row>
      {#each headers as header, index (`${header}-${index}`)}
        <Table.Head>{header}</Table.Head>
      {/each}
    </Table.Row>
  </Table.Header>
  <Table.Body class="max-h-80 w-full overflow-auto border-b-2 border-gray-200">
    {#if children}
      {@render children()}
    {/if}
  </Table.Body>
</Table.Root>
