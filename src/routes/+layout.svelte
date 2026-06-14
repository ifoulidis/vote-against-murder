<script lang="ts">
  import '../app.css'
  import MainMenu from '$lib/components/custom/MainMenu.svelte'

  import { setContext } from 'svelte'
  import ErrorModal from '$lib/components/custom/ErrorModal.svelte'

  type Props = {
    children?: import('svelte').Snippet
  }

  let { children }: Props = $props()
  // These must be declared as objects, because reassignment would break the reactivity using Context (but mutating properties works)
  // https://svelte.dev/docs/svelte/context
  let showAlert = $state({ show: false })
  let errorMessage = $state({ message: '', details: '' })
  setContext('showAlert', showAlert)
  setContext('errorMessage', errorMessage)
</script>

<MainMenu />

<main class="bg-[#f7f3ed] p-10 mt-20">
  {@render children?.()}
</main>

{#if showAlert}
  <ErrorModal />
{/if}
