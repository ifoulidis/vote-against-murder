<script lang="ts">
  import * as AlertDialog from '$lib/components/ui/alert-dialog/index.js'
  import { getContext } from 'svelte'
  import CircleAlert from '@lucide/svelte/icons/circle-alert'

  const open = getContext<Record<'show', boolean>>('showAlert')
  const errorMessage = getContext<{ message: string; details: string }>('errorMessage')
</script>

<AlertDialog.Root bind:open={open.show}>
  <AlertDialog.Content class="border-red-600 border-l-6">
    <AlertDialog.Header>
      <AlertDialog.Title class="text-destructive flex gap-2 text-2xl align-baseline"
        ><CircleAlert size={28} /> Error</AlertDialog.Title
      >
    </AlertDialog.Header>
    <AlertDialog.Description class="overflow-scroll text-lg line-clamp-3">
      {errorMessage.message}
    </AlertDialog.Description>

    <AlertDialog.Description class="overflow-auto h-20">
      Details: {errorMessage.details}
    </AlertDialog.Description>

    <AlertDialog.Footer>
      <AlertDialog.Cancel class="hover:bg-background">Continue</AlertDialog.Cancel>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>
