<script lang="ts">
  import Button from '$lib/components/ui/button/button.svelte'
  import type { ErrorMessage, ModalShow } from '$lib/custom-types'
  import { useTRPC } from '$lib/trpc/internal/client.svelte'
  import { TRPCClientError } from '@trpc/client'
  import { RefreshCcw } from 'lucide-svelte'
  import { getContext } from 'svelte'
  import * as AlertDialog from '$lib/components/ui/alert-dialog/index.js'
  import { showAndLogErrorMessage } from '$lib/utility/utils'

  type Props = {
    loading: boolean
    id: number
    apiKey: string
    isApiKeyModalOpen: boolean
  }

  let {
    id,
    loading = $bindable(),
    apiKey = $bindable(),
    isApiKeyModalOpen = $bindable(),
  }: Props = $props()

  let openConfirm = $state(false)
  const errorModalOpen = getContext<ModalShow>('showAlert')
  const errorMessage = getContext<ErrorMessage>('errorMessage')

  async function refreshApiKey(projectId: number) {
    loading = true
    openConfirm = false
    try {
      const trpc = useTRPC()
      const response = await trpc.refreshApiKey.mutate({ projectId })
      if (response.success) {
        console.log('success')
        apiKey = response.apiKey
        isApiKeyModalOpen = true
      }
    } catch (error) {
      if (error instanceof TRPCClientError) {
        showAndLogErrorMessage(errorModalOpen, errorMessage, error.message, error.data.code)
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
    variant="secondary"
    onclick={async event => {
      event.stopPropagation()
      openConfirm = true
    }}><RefreshCcw /></Button
  >
  <AlertDialog.Content>
    <AlertDialog.Header>
      <AlertDialog.Title>Are you absolutely sure?</AlertDialog.Title>
      <AlertDialog.Description>
        Your current API key will become invalid. This action cannot be undone.
      </AlertDialog.Description>
    </AlertDialog.Header>
    <AlertDialog.Footer>
      <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
      <AlertDialog.Action
        onclick={async event => {
          event.stopPropagation()
          await refreshApiKey(id)
        }}
        class="text-white bg-amber-400 hover:bg-amber-500 shadow-xs hover:text-white"
        >Continue</AlertDialog.Action
      >
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>
