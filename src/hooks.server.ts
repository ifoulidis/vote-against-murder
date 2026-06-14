import { type Handle, redirect } from '@sveltejs/kit'
import { sequence } from '@sveltejs/kit/hooks'
import { fetchRequestHandler } from '@trpc/server/adapters/fetch'

import '$jobs/cron-jobs.ts'
import { createExternalContext } from '$lib/trpc/external/context'
import { externalRouter } from '$lib/trpc/external/router'
import { createContext } from '$lib/trpc/internal/context'
import { router } from '$lib/trpc/internal/router'

import { handle as authHandle } from './auth'

const authGuards: Handle = async ({ event, resolve }) => {
  // External API handles its own auth
  if (event.url.pathname.startsWith(externalEndpoint)) return await resolve(event)

  const session = await event.locals.auth()
  const email = session?.user?.email

  // Allow sign out
  if (event.url.pathname === '/auth/signout') return await resolve(event)

  // If no user then redirect to auth
  if (!email && !event.url.pathname.startsWith('/auth')) {
    console.log('No email found, redirecting to the auth page')
    redirect(303, '/auth/login')
  }

  // If there's a user but they're on the login page then redirect to the homepage
  if (email && event.url.pathname === '/auth/login') redirect(303, '/dashboard')

  if (event.url.pathname === '/') redirect(302, '/dashboard')

  return resolve(event)
}

const internalEndpoint = '/trpc'
const externalEndpoint = '/api/trpc'

const configureInternalTrpc: Handle = ({ event, resolve }) => {
  if (event.url.pathname.startsWith(internalEndpoint)) {
    return fetchRequestHandler({
      endpoint: 'trpc/',
      req: event.request,
      router,
      createContext: () => createContext(event),
    })
  }

  return resolve(event)
}

const configureExternalTrpc: Handle = ({ event, resolve }) => {
  if (event.url.pathname.startsWith(externalEndpoint)) {
    return fetchRequestHandler({
      endpoint: 'api/trpc',
      req: event.request,
      router: externalRouter,
      createContext: createExternalContext,
    })
  }

  return resolve(event)
}

export const handle = sequence(authHandle, authGuards, configureInternalTrpc, configureExternalTrpc)
