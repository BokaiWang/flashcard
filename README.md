# Flashcard

The Vite app lives in `frontend/` and the NestJS API in `backend/`. Both are Bun workspaces and share the root `bun.lock`.

## Local development

Use Node.js 24 (24.15 or newer) and Bun 1.4.2. Run these commands from the repository root after configuring the local environment variables below.

```sh
bun install --frozen-lockfile
bun run --cwd backend db:generate
bun run dev:all
```

Use `bun run dev` for the frontend alone, `bun run dev:backend` for the API alone, and `bun run build:all` to build both apps. Run backend commands from the root with `bun run --cwd backend`, such as `bun run --cwd backend test`.

## API and deployment settings

- Frontend: set `VITE_API_BASE_URL` before building, including the `/api` prefix (for example, `https://api.example.com/api`). Without it, Vite dev uses `http://localhost:4000/api` and production builds use the same-origin path `/api`. If the frontend host does not proxy that path to the backend, set the full backend URL.
- Backend: set `FRONTEND_ORIGINS` to the exact frontend origin, or a comma-separated list (for example, `https://app.example.com,https://staging.example.com`). This list controls both credentialed CORS and trusted session origins. It is required when `NODE_ENV=production` and defaults to `http://localhost:5173` otherwise.
- Session cookies: use HTTPS in deployment and either serve both apps from one origin or use same-site domains such as `app.example.com` and `api.example.com`. CORS configuration alone does not make cookies work across unrelated sites.

Copy `frontend/.env.example` to `frontend/.env` and `backend/.env.example` to `backend/.env` for local overrides. Keep backend secrets out of frontend variables. Rebuild the frontend when `VITE_API_BASE_URL` changes.

For separate Vercel projects, set the frontend project's Root Directory to `frontend` and the backend project's Root Directory to `backend`. Vercel detects Bun from the root `bun.lock`. Remove the Yarn-specific `ENABLE_EXPERIMENTAL_COREPACK` setting and any Yarn install or build command overrides. The frontend project uses `bun run build` and `dist`, both relative to `frontend/`. Its SPA routing is in `frontend/vercel.json`.

The backend stores sign-in sessions in PostgreSQL. Generate the Prisma client and apply migrations before starting the backend. Set `DATABASE_URL` for the target environment before running migrations.

```sh
bun run --cwd backend db:generate
bun run --cwd backend db:migrate:deploy
```

## Google sign-in

1. Use a **Web application** OAuth client in Google Auth Platform. Add `http://localhost:4000/api/auth/oidc/google/callback` under **Authorized redirect URIs** for local development. If your Google app is in Testing, add the account you’ll sign in with under **Audience → Test users**.
2. Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in `backend/.env`. The API defaults to the local callback above. Keep the downloaded client JSON and the client secret out of Git and the frontend.
3. Apply the Prisma migrations to your development database. Set `VITE_GOOGLE_SIGN_IN_ENABLED=true` in `frontend/.env.local`, restart both apps, then select **Continue with Google** on the sign-in or sign-up page.
4. For Vercel with the existing `/api` rewrite, register `https://<frontend-host>/api/auth/oidc/google/callback` with Google and set `GOOGLE_CALLBACK_URL` to that exact URL in the backend Vercel project, alongside the Google credentials. In the frontend Vercel project, leave `VITE_API_BASE_URL` unset to use the same-origin rewrite, and set `VITE_GOOGLE_SIGN_IN_ENABLED=true` before rebuilding. Keep the first `FRONTEND_ORIGINS` entry set to the public frontend origin. The login route and Google callback must use the same host so the browser retains the sign-in cookie.

Google sign-in uses the existing Kotoba Deck session. For a first sign-in, Google must verify and host the email through Gmail or Google Workspace. An existing Kotoba Deck account is linked only if its matching email is already verified. Subsequent sign-ins use the Google account’s stable identifier.
