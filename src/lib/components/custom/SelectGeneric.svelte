<script lang="ts">
  import * as Select from '$lib/components/ui/select/index.js'
  type Props = {
    id: string
    options: {
      value: string
      name: string
    }[]
    triggerText?: string
    selected: string
    busy: boolean
  }

  let { id, options, triggerText, selected = $bindable(), busy }: Props = $props()
</script>

<!-- Type must be set for selected to be accepted as string -->
<Select.Root disabled={busy} name={id} type="single" bind:value={selected}>
  <Select.Trigger class="w-full">
    {options.find(({ value }) => value === selected)?.name ?? triggerText}
  </Select.Trigger>
  <Select.Content>
    {#each options as option (option.value)}
      <Select.Item value={option.value}>{option.name}</Select.Item>
    {/each}
  </Select.Content>
</Select.Root>
