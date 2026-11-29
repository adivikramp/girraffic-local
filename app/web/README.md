# girraffic - web

Marketing site + in-browser banner template editor for girraffic. Built with
Next.js 16, Tailwind CSS v4, and shadcn/ui.

## Features

- **Landing page** - hero, explore grid (templates shown as social-media posts),
  and a waitlist form.
- **Template editor** - 15 customizable banner templates. Live preview in three
  formats (landscape / square / story), full per-element editing (text + color),
  background/brand colors, and PNG/JPEG export.

## Prerequisites

- Node.js 18+
- npm

## Setup

```bash
npm install
```

## Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Checks

```bash
npm run typecheck       # tsc --noEmit
npm run biome:lint-fix  # format + lint
```

## How templates work

Each template lives in `public/templates/<id>/` as a static `<id>.html` + a
`metadata.json` describing its editable fields and color targets. A shared
`public/templates/runtime.js` runs inside the preview iframe and applies edits
via `postMessage`. Add a template by dropping in those two files and registering
it in `src/features/templates/templates.constants.ts`.

## Stack

- **Framework** - Next.js 16 (App Router), React 19
- **Styling** - Tailwind CSS v4
- **UI** - shadcn/ui, Radix UI, Lucide React
- **Animation** - Motion
- **State** - Zustand
- **Forms** - React Hook Form + Zod
- **Data Fetching** - TanStack Query
- **Image export** - html-to-image
- **Utilities** - clsx, tailwind-merge, date-fns, sonner
