<script lang="ts">
  import CheckIcon from '@lucide/svelte/icons/check'
  import ChevronsUpDownIcon from '@lucide/svelte/icons/chevrons-up-down'
  import { tick } from 'svelte'
  import * as Command from '$lib/components/ui/command/index.js'
  import * as Popover from '$lib/components/ui/popover/index.js'
  import { Button } from '$lib/components/ui/button/index.js'
  import { cn } from '$lib/utility/utils'

  // TODO: make value generic
  type Props = {
    uiField: string
    field: string
    options: {
      value: string
      name: string
      keywords?: string[]
    }[]
    lookup: Map<string, string>
    selected: string
    busy: boolean
  }

  let { uiField, field, options, selected = $bindable(), lookup, busy }: Props = $props()

  let open = $state(false)

  let triggerRef = $state<HTMLButtonElement | null>(null)

  function handleSelect(optionValue: string) {
    selected = optionValue
    closeAndFocusTrigger()
  }

  // We want to refocus the trigger button when the user selects
  // an item from the list so users can continue navigating the
  // rest of the form with the keyboard.
  function closeAndFocusTrigger() {
    open = false
    tick().then(() => {
      triggerRef?.focus()
    })
  }
</script>

<Popover.Root bind:open>
  <Popover.Trigger bind:ref={triggerRef} id={field}>
    {#snippet child({ props })}
      <Button
        {...props}
        variant="outline"
        class="w-full justify-between"
        role="combobox"
        aria-expanded={open}
      >
        {lookup.get(selected) || `Select a ${uiField}...`}
        <ChevronsUpDownIcon class="opacity-50" />
      </Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Content class="p-0" align="start">
    <Command.Root>
      <Command.Input placeholder={`Search ${uiField}s...`} disabled={busy} />
      <Command.List>
        <Command.Empty>No {uiField} found.</Command.Empty>
        <Command.Group>
          {#each options as option (option.value)}
            <Command.Item
              disabled={busy}
              // This array is used for filtering (searching)
              keywords={option.keywords?.length ? option.keywords : [option.name]}
              value={option.value}
              onSelect={() => handleSelect(option.value)}
            >
              <!-- This method of displaying the check avoids jumping in the UI -->
              <CheckIcon class={cn(selected !== option.name && 'text-transparent')} />
              {option.name}
            </Command.Item>
          {/each}
        </Command.Group>
      </Command.List>
    </Command.Root>
  </Popover.Content>
</Popover.Root>
