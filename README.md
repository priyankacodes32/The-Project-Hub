# Project Hub

```
main_dir/
├── frontend/
│   ├── client/          User-facing pages (HTML + JS), served at /
│   │   ├── js/          Shared browser scripts (escape-html.js)
│   │   ├── styles/      Tailwind entry (input.css)
│   │   └── css/         Built Tailwind output (generated, git-ignored)
│   ├── admin/           Admin dashboard, served at /admin
│   └── package.json     Tailwind CLI build scripts
├── server/              Node.js + Express API (/api)
│   ├── server.js        Entry point: serves frontend/ + mounts /api
│   ├── env.js           Loads main_dir/.env
<<<<<<< HEAD
│   ├── config.js        Database pool (Supabase Postgres, mysql2-style API)
│   ├── multer-config.js Upload handling
│   ├── routes/index.js  All API routes
│   ├── scripts/         create-admin.js + legacy MySQL setup scripts
=======
│   ├── config.js        Database pool (MySQL; Supabase next)
│   ├── multer-config.js Upload handling
│   ├── routes/index.js  All API routes
│   ├── scripts/         DB setup/migration scripts + create-admin.js
>>>>>>> origin/main
│   └── uploads/         User-uploaded files
├── .env                 All configuration (never commit)
├── .env.example         Template for .env
└── docs/                Older project docs (still describe the old layout)
```

## Setup

```bash
npm run install:all      # installs server/ and frontend/ dependencies
cp .env.example .env     # then fill in values (skip if .env exists)
npm run build:css        # builds Tailwind for client + admin
npm run seed:admin       # creates/updates the admin user from .env (writes to the DB)
npm run dev              # http://localhost:5000 (PORT in .env)
```

While editing styles: `npm --prefix frontend run watch:client` (or `watch:admin`).

## Notes

- **Port:** set `PORT` in `.env`. If the port is taken, the server exits with a message saying so.
- **Admin:** `ADMIN_*` values in `.env` are written to the `users` table with a bcrypt-hashed password by `npm run seed:admin`. Admins sign in on the normal login page.
- **Styling:** pages still use Bootstrap (CDN). Tailwind is built and ready; when converting a page, link `css/tailwind.css` (client) or `/admin/css/tailwind.css` (admin) and remove Bootstrap from that page.
<<<<<<< HEAD
- **Database (Supabase):** the server uses the Supabase Postgres database "The Project Hub". Set `SUPABASE_DB_HOST`, `SUPABASE_DB_USER` and `SUPABASE_DB_PASSWORD` in `.env` (Supabase dashboard > Connect > Direct > Session pooler), or a single `DATABASE_URL`. `server/config.js` keeps the old mysql2-style API (`getConnection`, `execute` with `?` placeholders, `insertId`, `ER_DUP_ENTRY`), so routes are unchanged.
- **Legacy scripts:** the table setup scripts in `server/scripts/` (except `create-admin.js`) are MySQL-only and no longer needed; the tables live in Supabase.
- **Uploads:** files in `server/uploads/` are still stored on the server's disk (and git-ignored), not in Supabase Storage.
=======
- **Supabase:** `SUPABASE_URL`, `SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY` are in `.env`, waiting to be filled in. The service-role key is server-only.
>>>>>>> origin/main
