<script lang="ts">
  import { superForm } from 'sveltekit-superforms'
  import * as Table from '$lib/components/ui/table/index.js'
  import Button from '$lib/components/ui/button/button.svelte'
  import { Input } from '$lib/components/ui/input/index.js'
  import { Label } from '$lib/components/ui/label/index.js'
  import ModalForm from '$lib/components/custom/ModalForm.svelte'
  import Textarea from '$lib/components/ui/textarea/textarea.svelte'
  import type { PageData } from './$types'
  import { zod4Client } from 'sveltekit-superforms/adapters'
  import { serviceTypeOptions, serviceUpsertSchema } from './schemas'
  import DeleteButton from '$lib/components/custom/DeleteButton.svelte'
  import PageBase from '$lib/components/custom/PageBase.svelte'
  import TableBase from '$lib/components/custom/TableBase.svelte'
  import { getContext } from 'svelte'
  import type { ErrorMessage, ModalShow } from '$lib/custom-types'
  import { cn, showAndLogErrorMessage } from '$lib/utility/utils'
  import SelectGeneric from '$lib/components/custom/SelectGeneric.svelte'
  import { goto } from '$app/navigation'
  import { resolve } from '$app/paths'
  import { Pencil } from 'lucide-svelte'
  import { statusOptions } from '../projects/schemas'
  import { typeHumanReadable } from '$dashboard/schema'
  import Combobox from '$lib/components/custom/form-elements.svelte/Combobox.svelte'

  type Props = {
    data: PageData
  }

  let { data }: Props = $props()
  let loading = $state(false)
  let isModalOpen = $state(false)
  const errorModalOpen = getContext<ModalShow>('showAlert')
  const errorMessage = getContext<ErrorMessage>('errorMessage')

  const { form, enhance, submitting, delayed, constraints, tainted, isTainted, reset } = superForm(
    data.form,
    {
      validators: zod4Client(serviceUpsertSchema),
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
    },
  )

  let busy = $derived($submitting || $delayed || loading ? true : false)
  let isValid = $derived(serviceUpsertSchema.safeParse($form).success)
  let editingRow = $derived($form.id)
</script>

<PageBase name="Services" bind:isModalOpen>
  <TableBase
    headers={[
      'Name',
      'Type',
      'Max wait time',
      'Failure alert threshold',
      'Project',
      'Status',
      'ID',
      'Edit',
      'Delete',
    ]}
  >
    {#each data.rows as row (row.id)}
      <Table.Row
        class={['cursor-pointer', row.id === editingRow ? 'bg-brand-300' : '']}
        onclick={() => goto(resolve(`/runs-by-service/${row.id}`, {}))}
      >
        <Table.Cell>{row.name}</Table.Cell>
        <Table.Cell>
          <span class="text-xs rounded-full bg-gray-100 px-2 py-1"
            >{typeHumanReadable[row.type]}</span
          ></Table.Cell
        >
        <Table.Cell class="text-sm text-right">
          {row.maxWaitTime} min
        </Table.Cell>
        <Table.Cell class="text-sm text-right">
          {row.failureAlertThreshold}
        </Table.Cell>
        <Table.Cell>
          {data.projectNameLookup.get(row.projectId) ?? row.projectId}
        </Table.Cell>
        <Table.Cell
          class={cn('text-sm', row.status === 'ACTIVE' ? 'text-brand-300' : 'text-red-500')}
          >{row.status.toLowerCase()}</Table.Cell
        >
        <Table.Cell class="text-right">
          {row.id}
        </Table.Cell>
        <Table.Cell class="text-center">
          <Button
            onclick={e => {
              e.stopPropagation()
              const parsedRow = serviceUpsertSchema.safeParse(row)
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
        <Table.Cell class="text-center">
          <DeleteButton target="service" id={row.id} {loading} />
        </Table.Cell>
      </Table.Row>
    {/each}
  </TableBase>
</PageBase>

<ModalForm
  bind:modalOpen={isModalOpen}
  editing={!!editingRow}
  title="Service"
  isTainted={isTainted($tainted)}
  {reset}
>
  <form method="POST" use:enhance action="?/upsertService">
    <Input name="id" bind:value={$form.id} class="hidden" />
    <Input name="projectId" bind:value={$form.projectId} class="hidden" />

    <Label for="name" class="my-2 block">Service name</Label>
    <Input disabled={busy} id="name" name="name" bind:value={$form.name} {...$constraints.name} />

    <Label for="type" class="my-2 block">Service type</Label>
    <SelectGeneric options={serviceTypeOptions} id="type" bind:selected={$form.type} {busy} />

    <Label for="description" class="my-2 block">Description</Label>
    <Textarea
      disabled={busy}
      rows={4}
      id="description"
      name="description"
      bind:value={$form.description}
      {...$constraints.description}
    />

    <Label for="maxWaitTime" class="my-2 block">Max wait time (min)</Label>
    <Input
      disabled={busy}
      id="maxWaitTime"
      name="maxWaitTime"
      bind:value={$form.maxWaitTime}
      {...$constraints.maxWaitTime}
      type="number"
    />

    <Label for="failureAlertThreshold" class="my-2 block">Alert after N consecutive failures</Label>
    <Input
      disabled={busy}
      id="failureAlertThreshold"
      name="failureAlertThreshold"
      bind:value={$form.failureAlertThreshold}
      {...$constraints.failureAlertThreshold}
      type="number"
      min="1"
    />

    <Label class="my-2 block">Project</Label>
    <!-- projectIds are numbers, but select only accepts a string. We handle the conversion in onSubmit -->
    <Combobox
      field="projectId"
      uiField="project"
      bind:selected={$form.projectId}
      lookup={data.fullNameByProject}
      {busy}
      options={data.projectOptions}
    />

    <Label for="status" class="my-2 block">Status</Label>
    <SelectGeneric options={statusOptions} id="status" bind:selected={$form.status} {busy} />

    <div class="mt-4 flex w-full justify-end gap-2">
      <Button
        type="button"
        color="alternative"
        onclick={() => {
          reset()
          isModalOpen = false
        }}>Cancel</Button
      >

      <Button type="submit" disabled={!isValid || !isTainted($tainted)} aria-busy={loading}>
        <div>{editingRow ? 'Edit' : 'Add'}{busy ? 'ing...' : ''}</div>
      </Button>
    </div>
  </form>
</ModalForm>
