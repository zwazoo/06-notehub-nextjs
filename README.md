# NoteHub

A simple and efficient application for managing personal notes. NoteHub provides a clean interface for writing, browsing, and organizing notes, with keyword search and a detail view for every note.

## Features

- Browse a paginated list of notes
- Search notes by keyword (debounced)
- Create new notes with validation
- Delete notes
- View full details of a single note on a dedicated page
- Server-side rendering with prefetching and cache hydration via TanStack Query

## Tech Stack

- [Next.js](https://nextjs.org) (App Router) + React 19
- [TypeScript](https://www.typescriptlang.org/)
- [TanStack Query](https://tanstack.com/query) for data fetching and caching
- [Axios](https://axios-http.com/) for HTTP requests
- [Formik](https://formik.org/) + [Yup](https://github.com/jquense/yup) for forms and validation
- CSS Modules for styling

## Getting Started

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root based on `.env.example` and set your API token:

```bash
NEXT_PUBLIC_NOTEHUB_TOKEN=your_token_here
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — run the production build
- `npm run lint` — run ESLint
- `npm run format` — format the code with Prettier

## Routes

- `/` — home page with general information about the app
- `/notes` — list of notes with search and creation
- `/notes/[id]` — details of a single note

## Deployment

The app is ready to deploy on [Vercel](https://vercel.com/new). See the [Next.js deployment docs](https://nextjs.org/docs/app/building-your-application/deploying) for details.
