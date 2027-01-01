# Abah Moses Portfolio

Portfolio website with a public site and an owner-only admin area at `/admin`.

Built with Next.js, Tailwind CSS, shadcn/ui, NextAuth, Prisma and Postgres.

## Setup

1. Install dependencies with `npm install`. This also generates the Prisma client.
2. Copy `.env.example` to `.env` and fill it in (see below).
3. Create the database tables: `npm run db:migrate`
4. Create the owner account: `npm run owner:set`
5. Start the site with `npm run dev` and open http://localhost:3000

The public pages work without a database. Only `/login` and `/admin` need one.

## Environment settings

| Setting | Purpose |
| --- | --- |
| `NEXT_PUBLIC_APP_NAME` | Site name |
| `NEXT_PUBLIC_APP_DESCRIPTION` | Site description |
| `NEXT_PUBLIC_SERVER_URL` | Public address of the site |
| `AUTH_SECRET` | Encrypts admin sessions. At least 32 characters |
| `RATE_LIMIT_SECRET` | Key for hashing visitor addresses. At least 32 characters, different from `AUTH_SECRET` |
| `DATABASE_URL` | Neon **pooled** connection, used by the site and `owner:set` |
| `DIRECT_URL` | Neon **direct** connection, used for migrations |

Generate each secret with `openssl rand -base64 32`. Use different secrets and databases for production and everything else.

## Owner account

There is one account and no sign-up page. `npm run owner:set` creates it or replaces its email, name and password. It shows which database it will change and asks before saving.

- **Forgotten password or lost device:** run it again. This signs the owner out everywhere.
- **"Too many attempts":** 5 failed sign-ins from one address block it until 15 minutes have passed.

Sessions end after 24 hours without use, and 7 days after signing in.

## Deploying to Vercel

1. Add a Neon database from the Vercel Marketplace, with a separate database or branch for previews.
2. Set all the settings above for Production and Preview. The integration may name the two connections differently, so check which is pooled and which is direct.
3. With `DIRECT_URL` pointing at production, run `npm run db:deploy`. Builds never run migrations.
4. With `DATABASE_URL` pointing at production, run `npm run owner:set`.
5. Deploy.

To run a production build locally (`npm run build`, `npm start`), also set `AUTH_TRUST_HOST=true`.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | ESLint |
| `npm run db:migrate` | Create and apply migrations in development |
| `npm run db:deploy` | Apply existing migrations, for production |
| `npm run owner:set` | Create or reset the owner |

Keep `prisma` and the `@prisma/*` packages on version 7. Version 8 is not compatible with this setup.
