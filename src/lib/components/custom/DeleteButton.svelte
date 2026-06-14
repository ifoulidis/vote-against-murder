<script lang="ts">
  import { invalidateAll } from '$app/navigation'
  import Button from '$lib/components/ui/button/button.svelte'
  import type { ErrorMessage, ModalShow } from '$lib/custom-types'
  import { useTRPC } from '$lib/trpc/internal/client.svelte'
  import type { DeleteRowOption } from '$lib/trpc/schemas'
  import { TRPCClientError } from '@trpc/client'
  import { Trash } from 'lucide-svelte'
  import { getContext } from 'svelte'
  import * as AlertDialog from '$lib/components/ui/alert-dialog/index.js'
  import { showAndLogErrorMessage } from '$lib/utility/utils'

  type Props = {
    loading: boolean
    id: number
    target: DeleteRowOption
  }

  let { id, loading = $bindable(), target }: Props = $props()

  let openConfirm = $state(false)
  const open = getContext<ModalShow>('showAlert')
  const errorMessage = getContext<ErrorMessage>('errorMessage')

  async function deleteRowTrpc(target: DeleteRowOption, id: number) {
    openConfirm = false
    loading = true
    try {
      const trpc = useTRPC()
      const response = await trpc.deleteRow.mutate({ target, id })
      if (response.success) await invalidateAll()
    } catch (error) {
      if (error instanceof TRPCClientError) {
        showAndLogErrorMessage(open, errorMessage, error.message, error.data.code)
      }
      console.log(JSON.stringify(error))
    }
    loading = false
    return
  }
</script>

<AlertDialog.Root bind:open={openConfirm}>
  <Button
    size="icon"
    aria-busy={loading}
    variant="destructive"
    onclick={async event => {
      event.stopPropagation()
      openConfirm = true
    }}><Trash /></Button
  >
  <AlertDialog.Content>
    <AlertDialog.Header>
      <AlertDialog.Title>Are you absolutely sure?</AlertDialog.Title>
      <AlertDialog.Description>
        This action cannot be undone. This will permanently delete this record and any associated
        records that rely on it.
      </AlertDialog.Description>
    </AlertDialog.Header>
    <AlertDialog.Footer>
      <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
      <AlertDialog.Action
        onclick={async event => {
          event.stopPropagation()
          await deleteRowTrpc(target, id)
        }}
        class="bg-red-800 text-white hover:bg-red-800 hover:text-white">Continue</AlertDialog.Action
      >
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>
