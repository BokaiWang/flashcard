# React + TypeScript + Vite

## API and deployment settings

- Frontend: set `VITE_API_BASE_URL` before building, including the `/api` prefix (for example, `https://api.example.com/api`). Without it, Vite dev uses `http://localhost:4000/api` and production builds use the same-origin path `/api`. If the frontend host does not proxy that path to the backend, set the full backend URL.
- Backend: set `FRONTEND_ORIGINS` to the exact frontend origin, or a comma-separated list (for example, `https://app.example.com,https://staging.example.com`). This list controls both credentialed CORS and trusted session origins. It is required when `NODE_ENV=production` and defaults to `http://localhost:5173` otherwise.
- Session cookies: use HTTPS in deployment and either serve both apps from one origin or use same-site domains such as `app.example.com` and `api.example.com`. CORS configuration alone does not make cookies work across unrelated sites.

Copy `.env.example` and `backend/.env.example` to their respective `.env` files for local overrides. Keep backend secrets out of frontend variables. Rebuild the frontend when `VITE_API_BASE_URL` changes.

The backend stores sign-in sessions in PostgreSQL. From `backend/`, generate the Prisma client and apply migrations before starting the backend. Use the target environment's `DATABASE_URL`.

```sh
bun --bun run prisma generate --config prisma7.config.ts
bun --bun run prisma migrate deploy --config prisma7.config.ts
```

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
