<script lang="ts">
  import { page } from '$app/state'
  import CircleXIcon from '@lucide/svelte/icons/circle-x'

  const errorOptions = [403, 404, 500] as const
  type errorOption = (typeof errorOptions)[number]

  const messages: Record<errorOption, [string, string]> = {
    403: ['Unauthorised', "You don't have access to this page."],
    404: ['Page not found', "You've followed a link that doesn't exist."],
    500: ['An error occurred', 'We hit an error processing your request.'],
  }

  function getErrorInfo() {
    const status = page.status as errorOption
    if (errorOptions.includes(status)) return messages[status]
    return messages[500]
  }

  let [header, description] = $derived.by(() => getErrorInfo())
</script>

<div class="mt-24 flex flex-col items-center justify-center">
  <CircleXIcon class="mb-2 h-16 w-16 fill-red-600 text-white" />
  <h1 class="text-center text-3xl font-bold text-red-600">{header}</h1>
  <p class="text-center text-balance">{description}</p>
</div>
