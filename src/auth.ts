import { SvelteKitAuth } from '@auth/sveltekit'
import Google from '@auth/sveltekit/providers/google'

import { AUTH_SECRET, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } from '$env/static/private'
import prisma from '$lib/prisma.server'

export const globalAdmins: string[] = [
  'sam@usebearing.com',
  'jesse@usebearing.com',
  'isaiahemails@gmail.com',
  'ethan@usebearing.com',
]

function isGlobalAdmin(email: string): boolean {
  return globalAdmins.includes(email.toLowerCase())
}

export const { handle, signIn, signOut } = SvelteKitAuth({
  providers: [
    Google({
      clientId: GOOGLE_CLIENT_ID,
      clientSecret: GOOGLE_CLIENT_SECRET,
      authorization: { params: { prompt: 'select_account' } },
    }),
  ],
  trustHost: true,
  secret: AUTH_SECRET,
  callbacks: {
    async redirect({ baseUrl }) {
      return `${baseUrl}/dashboard`
    },
    async session({ session }) {
      if (!session.user.email) return session

      const email = session.user.email.toLowerCase()

      try {
        const shouldBeGlobalAdmin = isGlobalAdmin(email)
        const shouldHaveAccess = shouldBeGlobalAdmin

        const user = await prisma.user.upsert({
          where: { email },
          create: {
            email,
            name: session.user.name,
            hasAccess: shouldHaveAccess,
          },
          update: {
            name: session.user.name,
            ...(shouldHaveAccess && { hasAccess: true }),
          },
        })

        // Set session properties based on database user
        session.user.isGlobalAdmin = shouldBeGlobalAdmin
        session.user.hasAccess = shouldHaveAccess || user.hasAccess
      } catch (error) {
        console.error(`Error handling user session for ${email}:`, error)

        // Fallback: set conservative access permissions
        session.user.isGlobalAdmin = false
        session.user.hasAccess = false
      }

      return session
    },
  },
})
