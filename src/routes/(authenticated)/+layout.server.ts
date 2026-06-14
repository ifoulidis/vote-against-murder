import { redirect } from '@sveltejs/kit'

import type { LayoutServerLoad } from '../$types'

export const load: LayoutServerLoad = async ({ locals }) => {
  const session = await locals.auth()
  if (!session) redirect(303, '/auth/login')

  if (!session.user?.hasAccess) redirect(303, '/auth/access-denied')

  return { session, user: locals.user }
}
