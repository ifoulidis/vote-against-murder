<script lang="ts">
  import { signOut } from '@auth/sveltekit/client'
  import { page } from '$app/stores'
  import Button from '$lib/components/ui/button/button.svelte'
  import { AlertTriangle } from 'lucide-svelte'

  let userEmail = $derived($page.data.session?.user?.email)

  function handleSignOut() {
    signOut({ callbackUrl: '/' })
  }
</script>

<svelte:head>
  <title>Access Denied</title>
</svelte:head>

<div class="flex min-h-screen items-center justify-center bg-gray-50">
  <div class="flex flex-col gap-4 text-center">
    <AlertTriangle color="red" size={50} class="mx-auto" />

    <h2 class="text-center text-3xl font-extrabold text-gray-900">Access Denied</h2>

    <p class="text-sm text-gray-600">
      Your account ({userEmail}) doesn't have access to this application.
    </p>

    <p class="text-sm text-gray-600">Please contact your system administrator to request access.</p>
    <Button onclick={handleSignOut} class="mx-auto">Sign Out</Button>
  </div>
</div>
