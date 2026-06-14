<script lang="ts">
  import { CirclePlus } from 'lucide-svelte'
  import Button from '$lib/components/ui/button/button.svelte'

  let props = $props()
</script>

<Button {...props} variant="ghost" class="text-brand-400 hover:text-brand-400 hover:bg-brand-100 ">
  <!-- shadcn's button overrides the size prop, and this works fine -->
  <CirclePlus class="size-6" />
</Button>
