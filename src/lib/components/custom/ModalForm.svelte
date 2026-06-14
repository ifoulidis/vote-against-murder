<script lang="ts">
  import * as Dialog from '$lib/components/ui/dialog/index.js'
  import type { Snippet } from 'svelte'

  let {
    modalOpen = $bindable(),
    isTainted,
    title,
    editing,
    reset,
    children,
  }: {
    modalOpen: boolean
    isTainted: boolean
    title?: string
    editing?: boolean
    reset: () => void
    children?: Snippet
  } = $props()

  function getOpen() {
    return modalOpen
  }

  function setOpen() {
    if (isTainted && modalOpen) {
      const confirmClose = confirm('You have unsaved changes. Are you sure you want to leave?')
      if (confirmClose) {
        reset()
        modalOpen = false
        return
      }
    } else if (modalOpen) {
      reset()
      modalOpen = false
      return
    }
    modalOpen = true
    return
  }
</script>

<!-- Modal Form -->
<Dialog.Root bind:open={getOpen, setOpen}>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>{editing ? 'Edit' : 'Add'} a {title}</Dialog.Title>
    </Dialog.Header>
    {@render children?.()}
  </Dialog.Content></Dialog.Root
>
