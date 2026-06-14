<script lang="ts">
  import { superForm } from 'sveltekit-superforms'
  import { userUpsertSchema } from './schemas'
  import * as Table from '$lib/components/ui/table/index.js'
  import Button from '$lib/components/ui/button/button.svelte'
  import { Input } from '$lib/components/ui/input/index.js'
  import { Label } from '$lib/components/ui/label/index.js'
  import ModalForm from '$lib/components/custom/ModalForm.svelte'
  import type { PageData } from './$types'
  import { zod4Client } from 'sveltekit-superforms/adapters'
  import DeleteButton from '$lib/components/custom/DeleteButton.svelte'
  import { showAndLogErrorMessage } from '$lib/utility/utils'
  import { getContext } from 'svelte'
  import type { ErrorMessage, ModalShow } from '$lib/custom-types'
  import PageBase from '$lib/components/custom/PageBase.svelte'
  import TableBase from '$lib/components/custom/TableBase.svelte'

  type Props = {
    data: PageData
  }

  let { data }: Props = $props()

  let loading: boolean = $state(false)
  let isModalOpen = $state(false)
  const errorModalOpen = getContext<ModalShow>('showAlert')
  const errorMessage = getContext<ErrorMessage>('errorMessage')

  const { form, enhance, submitting, delayed, constraints, tainted, isTainted, reset } = superForm(
    data.form,
    {
      validators: zod4Client(userUpsertSchema),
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
            result.data?.error || 'Error updating user',
            JSON.stringify(result.data?.form),
          )
      },
    },
  )

  // Because submitting and delayed are Readable<boolean> type, cannot do direct assignment
  let busy = $derived($submitting || $delayed || loading ? true : false)

  let isValid = $derived(userUpsertSchema.safeParse($form).success)
  let editingRow = $derived($form.id)
</script>

<PageBase bind:isModalOpen name="Bearing Users">
  <TableBase headers={['Name', 'Email', 'Delete']}>
    {#each data.rows as row (row.id)}
      <Table.Row
        class="cursor-pointer"
        onclick={() => {
          const parsedRow = userUpsertSchema.safeParse(row)
          if (parsedRow.error) console.log(parsedRow.error)
          editingRow = row.id

          reset({
            data: parsedRow.data,
          })
          isModalOpen = true
        }}
        style={row.id == editingRow ? 'background-color: rgb(255,214,204)' : ''}
      >
        <Table.Cell>
          {row.name}
        </Table.Cell>
        <Table.Cell>
          {row.email}
        </Table.Cell>
        <Table.Cell class="text-center">
          <DeleteButton target="user" id={row.id} {loading} />
        </Table.Cell>
      </Table.Row>
    {/each}
  </TableBase>
</PageBase>

<ModalForm
  bind:modalOpen={isModalOpen}
  editing={!!editingRow}
  title="User"
  isTainted={isTainted($tainted)}
  {reset}
>
  <form method="POST" use:enhance action="?/upsertRow">
    <Input bind:value={$form.id} name="id" class="hidden"></Input>

    <Label for="email" class="my-2 block">Email</Label>
    <Input
      disabled={busy}
      id="email"
      name="email"
      bind:value={$form.email}
      {...$constraints.email}
    />

    <Label for="name" class="my-2 block">Name</Label>
    <Input disabled={busy} id="name" name="name" bind:value={$form.name} {...$constraints.name} />
    <!-- <div class="flex items-center space-x-2 mt-2">
      <Switch id="airplane-mode" name="hasAccess" bind:checked={$form.hasAccess} /><Label
        for="hasAccess"
        class="my-2 block">Has Access?</Label
      >
    </div> -->

    <div class="mt-4 flex w-full justify-end gap-2">
      <Button
        type="button"
        color="alternative"
        onclick={() => {
          reset()
          isModalOpen = false
        }}>Cancel</Button
      >
      <Button
        type="submit"
        disabled={!isValid || !isTainted($tainted)}
        aria-busy={loading}
        class="ml-auto"
      >
        <div>{editingRow ? 'Edit' : 'Add'}{busy ? 'ing...' : ''}</div>
      </Button>
    </div>
  </form>
</ModalForm>
