// src/lib/trpc/client.svelte.ts
import { createTRPCClient, httpBatchLink } from '@trpc/client'

import { browser } from '$app/environment'
import { page } from '$app/state'

import type { Router } from './router'

export function useTRPC() {
  return createTRPCClient<Router>({
    links: [
      httpBatchLink({
        url: browser ? '/trpc' : `${page.url.origin}/trpc`,
      }),
    ],
  })
}
