<script lang="ts">
  import * as Dialog from '$lib/components/ui/dialog/index.js'
  import { buttonVariants } from '$lib/components/ui/button/index.js'
  import type { Client, Project } from '$zod'

  export type Details =
    | {
        type: 'project'
        info: Project
      }
    | {
        type: 'client'
        info: Client
      }

  let {
    open = $bindable(),
    details,
  }: {
    open: boolean
    details: Details | null
  } = $props()
</script>

{#if details}
  <Dialog.Root bind:open>
    <Dialog.Content class="max-w-md">
      <Dialog.Header>
        <Dialog.Title>
          {#if details.type === 'client'}
            {details.info.name}
          {:else if details.type === 'project'}
            {details.info.name}
          {/if}
        </Dialog.Title>
      </Dialog.Header>

      <div class="space-y-2 mt-4">
        {#if details.type === 'client'}
          <p><strong>Company Name:</strong> {details.info.name}</p>
          <!-- TODO: add a link to the company page -->
        {:else if details.type === 'project'}
          <p><strong>Name:</strong> {details.info.name}</p>
          <p><strong>Status:</strong> {details.info.status}</p>
          <!-- TODO: add a link to the projects page -->
        {/if}
      </div>

      <Dialog.Footer class="mt-4">
        <Dialog.Close class={buttonVariants({ variant: 'outline' })}>Close</Dialog.Close>
      </Dialog.Footer>
    </Dialog.Content>
  </Dialog.Root>
{/if}
