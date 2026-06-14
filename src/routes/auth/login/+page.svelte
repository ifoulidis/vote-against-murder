<script lang="ts">
  import Button from '$lib/components/ui/button/button.svelte'
  import Card from '$lib/components/ui/card/card.svelte'
</script>

<div class="flex min-h-screen justify-center">
  <Card class="m-auto min-w-md rounded-lg px-2 py-4 md:px-8">
    <h3 class="text-center text-xl font-semibold">Sign in to your account</h3>
    <p class="mb-2 text-center text-xs text-gray-600">Please login with your Google account.</p>

    <div class="flex flex-col gap-4">
      <form method="POST" action="/auth/login">
        <input type="hidden" name="csrfToken" />
        <Button type="submit" class="w-full">Sign in with Google</Button>
      </form>
    </div>
  </Card>
</div>
