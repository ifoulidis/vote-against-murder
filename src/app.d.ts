import '@auth/sveltekit'

declare global {
  namespace App {
    // eslint-disable-next-line @typescript-eslint/consistent-type-definitions
    interface Locals {
      user?: {
        id: string
        email: string
        name: string
        hasAccess: boolean
        isGlobalAdmin: boolean
      }
      auth: any
    }
  }
}

declare module '@auth/sveltekit' {
  // eslint-disable-next-line @typescript-eslint/consistent-type-definitions
  interface Session {
    user?: {
      id?: string
      name?: string | null
      email?: string | null
      image?: string | null
      hasAccess?: boolean
      isGlobalAdmin?: boolean
    }
  }
}

export {}
