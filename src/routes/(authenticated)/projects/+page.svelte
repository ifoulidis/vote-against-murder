<script lang="ts">
  import { superForm } from 'sveltekit-superforms'
  import * as Table from '$lib/components/ui/table/index.js'
  import Button, { buttonVariants } from '$lib/components/ui/button/button.svelte'
  import { Input } from '$lib/components/ui/input/index.js'
  import { Label } from '$lib/components/ui/label/index.js'
  import * as Dialog from '$lib/components/ui/dialog/index.js'
  import ModalForm from '$lib/components/custom/ModalForm.svelte'
  import type { PageData } from './$types'
  import { zod4Client } from 'sveltekit-superforms/adapters'
  import { projectUpsertSchema, statusOptions } from './schemas'
  import DeleteButton from '$lib/components/custom/DeleteButton.svelte'
  import { getContext } from 'svelte'
  import type { ErrorMessage, ModalShow } from '$lib/custom-types'
  import PageBase from '$lib/components/custom/PageBase.svelte'
  import TableBase from '$lib/components/custom/TableBase.svelte'
  import { cn, showAndLogErrorMessage } from '$lib/utility/utils'
  import CopyToClipboard from '$lib/components/custom/CopyToClipboard.svelte'
  import RefreshApiKeyButton from '$lib/components/custom/RefreshApiKeyButton.svelte'
  import { Pencil } from 'lucide-svelte'
  import SelectGeneric from '$lib/components/custom/SelectGeneric.svelte'
  import Combobox from '$lib/components/custom/form-elements.svelte/Combobox.svelte'

  type Props = {
    data: PageData
  }

  let { data }: Props = $props()
  let clientOptions = $derived(data.clientOptions)
  let loading = $state(false)
  let isModalFormOpen = $state(false)
  let isApiKeyModalOpen = $state(false)
  let apiKey = $state('')
  const errorModalOpen = getContext<ModalShow>('showAlert')
  const errorMessage = getContext<ErrorMessage>('errorMessage')

  const { form, enhance, submitting, delayed, constraints, tainted, isTainted, reset } = superForm(
    data.form,
    {
      validators: zod4Client(projectUpsertSchema),
      taintedMessage: true,
      resetForm: true,
      onSubmit() {
        loading = true
      },
      onResult: async event => {
        loading = false
        isModalFormOpen = false
        const result = event.result
        if (result.type === 'success') {
          if (result.data?.apiKey) {
            apiKey = result.data.apiKey
            isApiKeyModalOpen = true
          }
          reset()
        } else if (result.type === 'failure')
          showAndLogErrorMessage(
            errorModalOpen,
            errorMessage,
            result.data?.error || 'Error updating service',
            JSON.stringify(result.data?.form),
          )
      },
    },
  )

  let busy = $derived($submitting || $delayed || loading ? true : false)
  let isValid = $derived(projectUpsertSchema.safeParse($form).success)
  let editingRow = $derived($form.id)
</script>

<PageBase name="Projects" bind:isModalOpen={isModalFormOpen}>
  <TableBase headers={['Name', 'Status', 'ID', 'Edit', 'Delete', 'API Key']}>
    {#each data.rows as row (row.id)}
      <Table.Row class={['cursor-pointer', row.id === editingRow ? 'bg-brand-300' : '']}>
        <Table.Cell>{row.name}</Table.Cell>
        <Table.Cell
          class={cn('text-sm', row.status === 'ACTIVE' ? 'text-brand-300' : 'text-red-500')}
          >{row.status.toLowerCase()}</Table.Cell
        >
        <Table.Cell class="text-right">{row.id}</Table.Cell>
        <Table.Cell>
          <Button
            onclick={e => {
              e.stopPropagation()
              const parsedRow = projectUpsertSchema.safeParse(row)
              if (parsedRow.error) console.log(parsedRow.error)
              editingRow = row.id

              reset({ data: parsedRow.data })
              isModalFormOpen = true
            }}
            variant="secondary"
          >
            <Pencil /></Button
          >
        </Table.Cell>
        <Table.Cell class="text-center"
          ><DeleteButton target="project" id={row.id} bind:loading /></Table.Cell
        >
        <Table.Cell class="text-center">
          <RefreshApiKeyButton id={row.id} bind:isApiKeyModalOpen bind:apiKey bind:loading />
        </Table.Cell>
      </Table.Row>
    {/each}
  </TableBase>
</PageBase>

<ModalForm
  bind:modalOpen={isModalFormOpen}
  editing={!!editingRow}
  title="Project"
  isTainted={isTainted($tainted)}
  {reset}
>
  <form method="POST" use:enhance action="?/upsertProject">
    <Input name="id" bind:value={$form.id} class="hidden" />
    <Input name="clientId" bind:value={$form.clientId} class="hidden" />

    <Label for="name" class="my-2 block">Project name</Label>
    <Input disabled={busy} id="name" name="name" bind:value={$form.name} {...$constraints.name} />

    <Label for="clientId" class="my-2 block">Client</Label>
    <Combobox
      field="clientId"
      uiField="client"
      options={clientOptions}
      lookup={data.clientNameLookup}
      bind:selected={$form.clientId}
      {busy}
    />

    <Label for="status" class="my-2 block">Status</Label>
    <SelectGeneric
      options={statusOptions}
      id="status"
      bind:selected={$form.status}
      busy={loading}
    />

    <div class="mt-4 flex w-full justify-end gap-2">
      <Button
        type="button"
        color="alternative"
        onclick={() => {
          reset()
          isModalFormOpen = false
        }}>Cancel</Button
      >

      <Button type="submit" disabled={!isValid || !isTainted($tainted)} aria-busy={loading}>
        <div>{editingRow ? 'Edit' : 'Add'}{busy ? 'ing...' : ''}</div>
      </Button>
    </div>
  </form>
</ModalForm>

<Dialog.Root bind:open={isApiKeyModalOpen}>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>API Key</Dialog.Title>
      <Dialog.Description class="space-y-3 mt-3">
        <p class="font-bold">Copy this API key now, as it will never be shown again.</p>
        <div class="w-full flex items-center pl-3 space-between border-input border-2 rounded-lg">
          <p class="mr-auto">{apiKey}</p>
          <CopyToClipboard text={apiKey} />
        </div>
      </Dialog.Description>
    </Dialog.Header>
    <Dialog.Footer>
      <Dialog.Close type="button" class={buttonVariants({ variant: 'outline' })}>
        Close
      </Dialog.Close>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>
