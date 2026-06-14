<script lang="ts">
  import Button from '$lib/components/ui/button/button.svelte'
  import { ClipboardCheck, Clipboard } from 'lucide-svelte'

  type Props = {
    text: string
  }
  type copyOrSuccessOptions = readonly ['copy', 'success']

  let { text }: Props = $props()
  let copyOrSuccess: copyOrSuccessOptions[number] = $state('copy')

  async function copy() {
    navigator.clipboard.writeText(text)
    copyOrSuccess = 'success'
    setTimeout(() => (copyOrSuccess = 'copy'), 2000)
  }
</script>

<Button variant="ghost" onclick={async () => copy()}>
  {#if copyOrSuccess === 'copy'}
    <Clipboard />
  {:else}
    <ClipboardCheck class="text-green-500" />
  {/if}
</Button>
