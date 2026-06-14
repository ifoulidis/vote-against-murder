import { fail, superValidate } from 'sveltekit-superforms'
import { zod4 } from 'sveltekit-superforms/adapters'

import prisma from '$lib/prisma.server'
import { checkLoggedIn, createApiKey } from '$lib/utility/utils.server'

import type { Actions, PageServerLoad } from './$types'
import { projectUpsertSchema } from './schemas'

export const load = (async ({ locals }) => {
  await checkLoggedIn(locals)

  const rows = await prisma.project.findMany({
    omit: { apiKey: true }, // This should always remain hidden
    orderBy: { name: 'asc' },
  })

  const clients = await prisma.client.findMany({ orderBy: { name: 'asc' } })
  const clientOptions = clients.map(({ id, name }) => ({
    value: id.toString(),
    name,
  }))
  const clientNameLookup = new Map(
    clients.map(({ id, name }): [string, string] => [id.toString(), name]),
  ) // explicit return type needed to prove it is tuple

  return {
    form: await superValidate(zod4(projectUpsertSchema)),
    // Get around shadcn not supporting number select elements
    rows: rows.map(({ clientId, ...data }) => ({ ...data, clientId: clientId.toString() })),
    clientOptions,
    clientNameLookup,
  }
}) satisfies PageServerLoad

export const actions: Actions = {
  upsertProject: async event => {
    await checkLoggedIn(event.locals)
    const { request } = event

    const form = await superValidate(request, zod4(projectUpsertSchema))

    if (!form.valid) {
      console.log('Form is invalid', form, form.data)
      return fail(400, { form })
    }

    let currentApiKey

    const { id, clientId, ...data } = form.data
    if (id) {
      await prisma.project.update({ where: { id }, data: { ...data, clientId: Number(clientId) } })
    } else {
      const { key, hash } = createApiKey()
      currentApiKey = key
      await prisma.project.create({
        data: { ...data, clientId: Number(clientId), apiKey: hash },
      })
    }

    return {
      form,
      apiKey: currentApiKey,
      success: true,
      message: 'Row updated successfully',
    }
  },
}
