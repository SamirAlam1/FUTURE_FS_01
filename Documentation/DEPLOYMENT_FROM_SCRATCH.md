# Production Deployment from Scratch

This project uses MongoDB Atlas, a Render web service, and Vercel.

## 1. MongoDB Atlas

1. Create an Atlas project and cluster.
2. Create a database user and use a password that has no URL-reserved characters, or URL-encode it.
3. Add `0.0.0.0/0` for initial deployment, or Render's specific egress addresses if your plan supports them.
4. Copy the driver URI and insert the database name before the query:
   `mongodb+srv://USER:PASSWORD@HOST/portfolio?retryWrites=true&w=majority`

## 2. Render backend

Create a Render Web Service from the repository or the `Back-end` subdirectory.

- Runtime: Node
- Root directory: `Back-end` (if the repository root contains this folder)
- Build command: `npm install`
- Start command: `node src/server.js`

Set these environment variables:

- `NODE_ENV=production`
- `MONGODB_URI=<Atlas URI including /portfolio>`
- `JWT_SECRET=<random string of at least 32 characters>`
- `JWT_EXPIRES_IN=1d`
- `FRONTEND_URL=https://<your-vercel-project>.vercel.app`
- `ADMIN_EMAIL=<admin email>`
- `ADMIN_PASSWORD=<strong admin password>`

`FRONTEND_URL` may be a comma-separated allowlist with no trailing slashes. Render must be redeployed after changing CORS variables.

Create the initial admin once. Atlas/Render Shell availability depends on your plan; alternatively run from a machine that can resolve the Atlas host:

```powershell
$env:MONGODB_URI="<Atlas URI>"
$env:ADMIN_EMAIL="<admin email>"
$env:ADMIN_PASSWORD="<strong password>"
cd Back-end
node src/seed.js
```

Verify `/health` and login against the Render URL (login is `/api/auth/login`). Do not commit `.env` or credentials.

## 3. Vercel frontend

Import the repository or `Front-end` directory and set:

- Framework preset: Vite
- Root directory: `Front-end`
- Build command: `npm run build`
- Output directory: `dist`
- `VITE_API_URL=/api`

The `/api/*` rewrite in `Front-end/vercel.json` must point to the deployed Render URL. Replace the existing Render hostname in both the rewrite destination and CSP `connect-src` with your URL. Redeploy after changing it.

If using direct cross-origin API calls instead, set `VITE_API_URL=https://<render-service>.onrender.com/api`, set `FRONTEND_URL` to the Vercel origin, and configure CORS/CSP accordingly. The recommended same-origin `/api` proxy avoids exposing the backend URL to browser code.

## 4. Cookie/login verification

For cross-origin direct API calls, production cookies require `Secure` and `SameSite=None`; the backend is configured that way under `NODE_ENV=production`. Third-party cookie policies in browsers can block cross-site admin sessions, so the Vercel `/api` proxy is preferred.

After deployment:

1. Open the Vercel `/admin/login` page.
2. Log in using the seeded account.
3. Confirm `/admin/profile-resume` saves Profile and Resume.
4. Add at least one of each CMS item and confirm the public page fetches it.
5. Remove or change the Vercel/backend hostnames everywhere they appear.
6. Add custom domains to `FRONTEND_URL` and update Vercel as needed.

## 5. Empty-state behavior

Public sections show no static fallback content. An empty database collection or failed API request therefore renders an empty state/loading error rather than default/sample portfolio items. Content must be created in the Admin Panel.
