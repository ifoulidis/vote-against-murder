<script lang="ts">
  import { goto } from '$app/navigation'
  import { resolve } from '$app/paths'
  import * as Pagination from '$lib/components/ui/pagination/index.js'
  type Props = {
    baseUrl: string
    currentPage: number
    count: number
    size: number
  }

  let { baseUrl, currentPage, count, size }: Props = $props()
</script>

<div class="flex justify-center">
  <Pagination.Root
    {count}
    page={currentPage}
    perPage={size}
    siblingCount={2}
    onPageChange={p => goto(resolve(`${baseUrl}?page=${p}&size=${size}`, {}))}
  >
    {#snippet children({ pages, currentPage })}
      <Pagination.Content>
        <Pagination.Item>
          <Pagination.Previous />
        </Pagination.Item>
        {#each pages as page (page.key)}
          {#if page.type === 'ellipsis'}
            <Pagination.Item>
              <Pagination.Ellipsis />
            </Pagination.Item>
          {:else}
            <Pagination.Item>
              <Pagination.Link
                href="?page={page}&size={size}"
                {page}
                isActive={currentPage === page.value}
              >
                {page.value}
              </Pagination.Link>
            </Pagination.Item>
          {/if}
        {/each}
        <Pagination.Item>
          <Pagination.Ellipsis />
        </Pagination.Item>
        <Pagination.Item>
          <Pagination.Next />
        </Pagination.Item>
      </Pagination.Content>
    {/snippet}
  </Pagination.Root>
</div>
