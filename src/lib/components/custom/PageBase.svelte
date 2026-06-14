<script lang="ts">
  import type { Snippet } from 'svelte'
  import AddButton from './AddButton.svelte'

  type Props = {
    isModalOpen: boolean
    children: Snippet
    name: string
  }

  let { isModalOpen = $bindable(), name, children }: Props = $props()
</script>

<div class="max-w-7xl w-max flex-col items-start justify-start mx-auto">
  <div class="mb-5 flex w-full justify-between">
    <div>
      <h1 class="text-3xl font-medium">{name}</h1>
    </div>
    <div>
      <AddButton onclick={() => (isModalOpen = true)} />
    </div>
  </div>
  {@render children()}
</div>
