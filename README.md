# Project Intricacies

See the style notes at `style_notes.md`

## Background

This is for monitoring all projects at Bearing.

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```bash
npm run dev

# Start the server and open the app in a new browser tab
npm run dev -- --open
```

Get a quick database GUI in dev by running `npm run db:gui`, which uses [Prisma Studio](https://www.prisma.io/studio)

## Migrate

`npx prisma migrate dev --name name_here`

If you need to force a model to sync again, stop the dev server and run `npx prisma generate` (if dev server isn't stopped then there's a locked file so it doesn't work).

## Building

To create a production version of your app:

```bash
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://kit.svelte.dev/docs/adapters) for your target environment.

# Bits UI Select Types Fix

- The Bits UI select component (used as the base for the Shadcn select) insists on using only strings as values, but Svelte actually allows other values too (https://svelte.dev/docs/svelte/bind#select-bind:value). I changed the type in the Node module, but vendoring may be better.
