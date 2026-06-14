import { fail, superValidate } from 'sveltekit-superforms'
import { zod4 } from 'sveltekit-superforms/adapters'

import prisma from '$lib/prisma.server'
import { checkLoggedIn } from '$lib/utility/utils.server'

import type { Actions, PageServerLoad } from './$types'
import { userUpsertSchema } from './schemas'

export const load = (async ({ locals }) => {
  await checkLoggedIn(locals)

  const rows = await prisma.user.findMany({
    orderBy: { name: 'asc' },
  })

  return {
    form: await superValidate(zod4(userUpsertSchema)),
    rows,
  }
}) satisfies PageServerLoad

export const actions: Actions = {
  upsertRow: async event => {
    await checkLoggedIn(event.locals)
    const { request } = event

    const form = await superValidate(request, zod4(userUpsertSchema))

    if (!form.valid) {
      console.log('Form is invalid', form, form.data)
      return fail(400, { form })
    }

    const { id, ...data } = form.data
    if (id) {
      await prisma.user.update({ where: { id }, data })
    } else {
      await prisma.user.create({ data })
    }

    return {
      form,
      success: true,
      message: 'Row updated successfully',
    }
  },
}
