# Reconfiguration Guide — Fresh Setup

This guide assumes you're starting your deployment over. It folds in two real
issues found while debugging the previous deployment — neither was a code
bug, both were configuration/environment issues:

1. The MongoDB connection string was missing the database name (`/portfolio`)
2. Windows blocked the DNS SRV lookup `mongodb+srv://` needs (`querySrv ECONNREFUSED`)

A full code review (controllers, models, middleware, CORS, CSP, auth flow)
turned up nothing else broken — the codebase itself needs no changes.

---

## 1. MongoDB Atlas

1. Create/open your cluster at https://cloud.mongodb.com
2. **Database Access** → create a database user, note the username & password
3. **Network Access** → Add IP Address → **Allow Access from Anywhere** (`0.0.0.0/0`)
   (You can restrict this later to Render's IPs once everything works.)
4. Cluster → **Connect** → **Drivers** → copy the connection string. It looks like:
   ```
   mongodb+srv://<user>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority
   ```
5. **Add the database name manually** — Atlas's copy button often omits it.
   Insert `portfolio` right after `.net/` and before the `?`:
   ```
   mongodb+srv://<user>:<password>@<cluster>.mongodb.net/portfolio?retryWrites=true&w=majority
   ```
   This is the exact piece that was missing last time. Triple-check it's there.

---

## 2. Backend → Render

1. Push `Back-end/` to a GitHub repo
2. Render → New → Web Service → connect the repo
3. Start command: `node src/server.js`
4. Environment tab → add:
   ```
   PORT=5000
   NODE_ENV=production
   MONGODB_URI=<the full string from step 1, WITH /portfolio in it>
   JWT_SECRET=<openssl rand -base64 64>
   JWT_EXPIRES_IN=1d
   FRONTEND_URL=<your Vercel URL, no trailing slash>
   ```
5. Deploy. Check the Render logs for `MongoDB connected` — if you instead see
   a connection error, re-check the URI for the database name and the Atlas
   Network Access allowlist.

---

## 3. Seed the admin account

Render's free tier has no Shell access, so seed from your own machine instead,
pointing explicitly at the Atlas URI (overriding anything in a local `.env`):

```bash
MONGODB_URI="<same full URI as Render>" ADMIN_EMAIL="you@example.com" ADMIN_PASSWORD="YourStrongPass1" node src/seed.js
```

**If this fails with `querySrv ECONNREFUSED` on Windows** (DNS SRV lookup
blocked — this happened last time), do ONE of:
- Switch your network adapter's DNS to `8.8.8.8` / `1.1.1.1`, then
  `ipconfig /flushdns`, and retry — fixes it for most people, or
- In Atlas → Connect → Drivers, use the **non-SRV / standard connection
  string** (lists hosts directly, e.g. `mongodb://...:27017,...:27017,...`)
  for this local seeding step only. Keep the `mongodb+srv://` version on
  Render — Render's own network doesn't have this DNS issue.

You should see `✓ Admin created: you@example.com`. If it says "already
exists", check Atlas → Browse Collections → `portfolio` → `admins` before
re-seeding.

---

## 4. Verify the backend directly (before touching the frontend)

```bash
curl -i -X POST https://<your-render-service>.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"you@example.com","password":"YourStrongPass1"}'
```
Expect `200` and a `Set-Cookie` header. Don't move to Step 5 until this works.

---

## 5. Frontend → Vercel

1. Push `Front-end/` to a GitHub repo, import into Vercel
2. Environment variable: `VITE_API_URL=/api`
3. Build command `npm run build`, output directory `dist`
4. `vercel.json` already handles the `/api/*` rewrite proxy to Render —
   **update the `destination` URL in `vercel.json` to your actual Render
   service URL** if it differs from what's currently in the file
   (`portfolio-backend-gp0y.onrender.com`), and update the `connect-src` in
   its CSP block to match too.
5. Deploy, then test the real login page.

---

## 6. Production checklist (from the original DEPLOYMENT.md, still accurate)

- [ ] `NODE_ENV=production` on Render
- [ ] `JWT_SECRET` ≥ 32 chars
- [ ] `FRONTEND_URL` matches the deployed Vercel URL exactly, no trailing slash
- [ ] `MONGODB_URI` includes `/portfolio` and is identical on Render and in
      whatever you used to seed
- [ ] Atlas Network Access allows Render's traffic
- [ ] Admin exists in Atlas with a `$2a$`/`$2b$` bcrypt-hashed password
- [ ] `robots.txt` still disallows `/admin`
