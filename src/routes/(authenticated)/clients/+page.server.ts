import { fail, superValidate } from 'sveltekit-superforms'
import { zod4 } from 'sveltekit-superforms/adapters'

import prisma from '$lib/prisma.server'
import { checkLoggedIn } from '$lib/utility/utils.server'

import type { Actions, PageServerLoad } from './$types'
import { clientUpsertSchema } from './schemas'

export const load = (async ({ locals }) => {
  await checkLoggedIn(locals)

  const rows = await prisma.client.findMany({
    orderBy: { name: 'desc' },
  })

  return {
    form: await superValidate(zod4(clientUpsertSchema)),
    rows,
  }
}) satisfies PageServerLoad

export const actions: Actions = {
  upsertRow: async event => {
    await checkLoggedIn(event.locals)
    const { request } = event

    const form = await superValidate(request, zod4(clientUpsertSchema))

    if (!form.valid) {
      console.log('Form is invalid', form, form.data)
      return fail(400, { form })
    }

    console.log(form.data)

    const { id, ...data } = form.data
    if (id) {
      await prisma.client.update({ where: { id }, data })
    } else {
      await prisma.client.create({ data })
    }

    return {
      form,
      success: true,
      message: 'Row updated successfully',
    }
  },
}
