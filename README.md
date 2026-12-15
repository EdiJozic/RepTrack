# RepTrack

Mobile-first full-stack fitness tracking application built with Vue 3, Express and MySQL.

## Setup

1. Copy `backend/.env.example` to `backend/.env` and configure MySQL.
2. Run `database/schema.sql` and `database/seeds.sql` in MySQL.
3. Install and start the backend:
   - `cd backend`
   - `npm install`
   - `npm run dev`
4. Install and start the frontend:
   - `cd frontend`
   - `npm install`
   - `npm run dev`

## Production deployment

The app uses Netlify for the frontend and Railway for the API and MySQL database.

### Railway

1. Create a Railway project and add a MySQL service.
2. Add the GitHub repository as another service and set its root directory to `/backend`.
3. Set the start command to `npm start`.
4. Configure the backend variables using Railway's MySQL service references (replace `MySQL`
   with the exact name of the database service if it differs):
   - `DB_HOST` = `${{MySQL.MYSQLHOST}}`
   - `DB_PORT` = `${{MySQL.MYSQLPORT}}`
   - `DB_USER` = `${{MySQL.MYSQLUSER}}`
   - `DB_PASSWORD` = `${{MySQL.MYSQLPASSWORD}}`
   - `DB_NAME` = `reptrack`
   - `FRONTEND_URL` = the Netlify site URL
   - `JWT_SECRET` = a newly generated, private secret
5. Connect to the Railway MySQL service and run `database/schema.sql`, then `database/seeds.sql`.
   The schema creates the `reptrack` database. Ensure the MySQL account used to import it
   has permission to create databases.
6. Generate a public domain for the backend. Its health endpoint is `/api/health`.

### Netlify

1. Import the GitHub repository as a new Netlify site. The root `netlify.toml` configures
   the frontend build and Vue Router fallback.
2. Add the environment variable `VITE_API_URL` with the Railway backend URL ending in `/api`,
   for example `https://your-api-domain.up.railway.app/api`.
3. Trigger a deploy. After the first deploy, update Railway's `FRONTEND_URL` to the exact
   Netlify site URL and redeploy the backend if needed.

Do not commit `.env` files or paste database passwords or JWT secrets into GitHub.

