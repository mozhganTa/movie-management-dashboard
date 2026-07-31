# Movie Management Dashboard

A Persian, right-to-left dashboard for browsing, searching, and managing movie data.

## Features

- Browse and search a paginated movie catalog
- View movie details by ID
- Browse genres and filter movies by genre
- Create movies and upload poster images as Base64
- Responsive sidebar and dashboard layouts

## Tech stack

- Vue 3 and TypeScript
- Vite
- Vue Router
- Axios
- Tailwind CSS
- Phosphor Icons
- Vitest

## Development

```sh
npm install
npm run dev
```

## Validation

```sh
npm run type-check
npm run test:unit -- --run --pool=threads
npm run build
```

Set `VITE_API_BASE_URL` to override the default movie API base URL.
