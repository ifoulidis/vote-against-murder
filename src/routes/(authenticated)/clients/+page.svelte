<script lang="ts">
  import { superForm } from 'sveltekit-superforms'
  import Button from '$lib/components/ui/button/button.svelte'
  import { clientUpsertSchema } from './schemas'
  import * as Table from '$lib/components/ui/table/index.js'
  import { Input } from '$lib/components/ui/input/index.js'
  import { Label } from '$lib/components/ui/label/index.js'
  import ModalForm from '$lib/components/custom/ModalForm.svelte'
  import type { PageData } from './$types'
  import { zod4Client } from 'sveltekit-superforms/adapters'
  import DeleteButton from '$lib/components/custom/DeleteButton.svelte'
  import TableBase from '$lib/components/custom/TableBase.svelte'
  import PageBase from '$lib/components/custom/PageBase.svelte'
  import { getContext } from 'svelte'
  import type { ErrorMessage, ModalShow } from '$lib/custom-types'
  import { showAndLogErrorMessage } from '$lib/utility/utils'
  import { Pencil } from 'lucide-svelte'

  type Props = {
    data: PageData
  }

  let { data }: Props = $props()

  let loading: boolean = $state(false)
  let isModalOpen = $state(false)
  const errorModalOpen = getContext<ModalShow>('showAlert')
  const errorMessage = getContext<ErrorMessage>('errorMessage')
  const { form, enhance, submitting, delayed, errors, constraints, tainted, isTainted, reset } =
    superForm(data.form, {
      validators: zod4Client(clientUpsertSchema),
      taintedMessage: true,
      resetForm: true,
      onSubmit() {
        loading = true
      },
      onResult: async event => {
        loading = false
        isModalOpen = false
        const result = event.result
        if (result.type === 'success') reset()
        else if (result.type === 'failure')
          showAndLogErrorMessage(
            errorModalOpen,
            errorMessage,
            result.data?.error || 'Error updating service',
            JSON.stringify(result.data?.form),
          )
      },
    })

  // Because submitting and delayed are Readable<boolean> type, cannot do direct assignment
  let busy = $derived($submitting || $delayed || loading ? true : false)

  let isValid = $derived(clientUpsertSchema.safeParse($form).success)
  let editingRow = $derived($form.id)
</script>

<PageBase bind:isModalOpen name="Clients">
  <TableBase headers={['Name', 'Contact', 'Edit', 'Delete']}>
    {#each data.rows as row (row.id)}
      <Table.Row class={row.id === editingRow ? 'bg-brand-300' : ''}>
        <Table.Cell>
          {row.name}
        </Table.Cell>
        <Table.Cell>
          <a
            href="mailto:{row.contactEmail}"
            onclick={e => e.stopPropagation()}
            class="text-brand-400"
          >
            {row.contactName}</a
          >
        </Table.Cell>
        <Table.Cell class="text-center">
          <Button
            onclick={e => {
              e.stopPropagation()
              const parsedRow = clientUpsertSchema.safeParse(row)
              if (parsedRow.error) console.log(parsedRow.error)
              editingRow = row.id
              reset({
                data: {
                  ...parsedRow.data,
                },
              })
              isModalOpen = true
            }}
            variant="secondary"
          >
            <Pencil /></Button
          >
        </Table.Cell>
        <Table.Cell>
          <DeleteButton target="client" id={row.id} {loading} />
        </Table.Cell>
      </Table.Row>
    {/each}
  </TableBase>
</PageBase>

<ModalForm
  bind:modalOpen={isModalOpen}
  editing={!!editingRow}
  title="Client"
  isTainted={isTainted($tainted)}
  {reset}
>
  <form method="POST" use:enhance action="?/upsertRow">
    <Input bind:value={$form.id} name="id" class="hidden" />

    <Label for="name" class="my-2 block">Company Name</Label>
    <Input
      disabled={busy}
      id="name"
      name="name"
      aria-invalid={$errors.name ? 'true' : undefined}
      bind:value={$form.name}
      {...$constraints.name}
    />

    <Label for="contactName" class="my-2 block">Contact Name</Label>
    <Input
      disabled={busy}
      id="contactName"
      name="contactName"
      aria-invalid={$errors.contactName ? 'true' : undefined}
      bind:value={$form.contactName}
      {...$constraints.contactName}
    />

    <Label for="contactEmail" class="my-2 block">Contact Email</Label>
    <Input
      disabled={busy}
      id="contactEmail"
      name="contactEmail"
      aria-invalid={$errors.contactEmail ? 'true' : undefined}
      bind:value={$form.contactEmail}
      {...$constraints.contactEmail}
    />

    <div class="mt-4 flex w-full justify-end gap-2">
      <Button
        type="button"
        color="alternative"
        onclick={() => {
          reset()
          isModalOpen = false
        }}>Cancel</Button
      >
      <Button type="submit" disabled={!isValid} aria-busy={loading} class="ml-auto">
        <div>{editingRow ? 'Edit' : 'Add'}{busy ? 'ing...' : ''}</div>
      </Button>
    </div>
  </form>
</ModalForm>
