import { fail, superValidate } from 'sveltekit-superforms'
import { zod4 } from 'sveltekit-superforms/adapters'

import prisma from '$lib/prisma.server'
import { checkLoggedIn } from '$lib/utility/utils.server'

import type { Actions, PageServerLoad } from './$types'
import { serviceUpsertSchema } from './schemas'

export const load = (async ({ locals }) => {
  await checkLoggedIn(locals)
  const rows = await prisma.service.findMany({
    orderBy: { name: 'asc' },
  })

  // For the Select element
  const projects = await prisma.project.findMany({
    include: { client: { select: { name: true } } },
    orderBy: { name: 'asc' },
  })
  const projectOptions = projects.map(({ id, name, client }) => ({
    value: id.toString(),
    name: `${name} - ${client.name}`,
    keywords: [name, client.name],
  }))
  // To display the names of selected projects
  const projectNameLookup = new Map(projects.map(({ id, name }) => [id.toString(), name] as const))
  const fullNameByProject = new Map(
    projects.map(({ id, name, client }) => [id.toString(), `${name} - ${client.name}`] as const),
  )

  return {
    form: await superValidate(zod4(serviceUpsertSchema)),
    rows: rows.map(({ projectId, ...data }) => ({ projectId: projectId.toString(), ...data })),
    projectOptions,
    projectNameLookup,
    fullNameByProject,
  }
}) satisfies PageServerLoad

export const actions: Actions = {
  upsertService: async event => {
    await checkLoggedIn(event.locals)
    const { request } = event

    const form = await superValidate(request, zod4(serviceUpsertSchema))

    if (!form.valid) {
      console.log('Form is invalid', form, form.data)
      return fail(400, { form })
    }

    const { id, projectId, ...data } = form.data

    if (id) {
      // Update existing service
      await prisma.service.update({
        where: { id },
        data: { ...data, projectId: Number(projectId) },
      })
    } else {
      // Create new service
      await prisma.service.create({
        data: { ...data, projectId: Number(projectId) },
      })
    }

    return {
      form,
      success: true,
      message: 'Row updated successfully',
    }
  },
}
