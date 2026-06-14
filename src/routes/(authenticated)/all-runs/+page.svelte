<script lang="ts">
  import PagingButtons from '$lib/components/custom/PagingButtons.svelte'
  import type { PageData } from './$types'

  import RunsTable from './components/RunsTable.svelte'
  type Props = {
    data: PageData
  }

  let { data }: Props = $props()
  let runs = $derived(data.runs)
  let pagination = $derived(data.pagination)
</script>

<section class="mt-20 max-w-5xl mx-auto w-max">
  <h3 class="text-left text-2xl text-brand-500 mb-4">All Runs</h3>
  <RunsTable {runs} />
  <PagingButtons
    baseUrl="/all-runs"
    currentPage={pagination.page}
    count={pagination.runCount}
    size={pagination.size}
  />
</section>
