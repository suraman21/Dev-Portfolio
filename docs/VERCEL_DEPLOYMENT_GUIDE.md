# Deploying Dev-Portfolio on Vercel (with post-deploy editing)

This portfolio is a Next.js 15 app. It deploys to Vercel with zero config, and the
built-in **Admin Panel** lets you edit your personal details, projects, images,
services, about copy and contact inbox **after** deployment — no code changes needed.

There are two storage options for the Admin Panel on Vercel:

| Mode | When | Edits persist for all visitors? |
| --- | --- | --- |
| **Vercel Blob** (recommended) | `BLOB_READ_WRITE_TOKEN` is set | ✅ Yes — durable, no redeploy |
| Local preview | No Blob token | ⚠️ Temporary (serverless memory) |

---

## 1. Import the repository

1. Push this repo to GitHub (already done if you're reading this on GitHub).
2. Go to <https://vercel.com/new> → **Import** your `Dev-Portfolio` repository.
3. Vercel auto-detects **Next.js**. Keep the defaults:
   - Build command: `next build`
   - Install command: `npm install`
   - Output: handled automatically (do **not** enable static export).
4. Click **Deploy**. You'll get a URL like `https://your-portfolio.vercel.app`.

> The app uses server API routes (`/api/cms`, `/api/admin/*`), so it must run as a
> normal Next.js app on Vercel — not a static export. The included `vercel.json`
> already sets this up.

## 2. Set your Admin login (required)

In Vercel → your project → **Settings → Environment Variables**, add:

| Name | Value |
| --- | --- |
| `ADMIN_EMAIL` | the email you'll sign in with |
| `ADMIN_PASSWORD` | a strong password |
| `ADMIN_SESSION_SECRET` | a long random string (optional but recommended) |

Then **Redeploy** (Deployments → ⋯ → Redeploy) so the variables take effect.

> ⚠️ Change these from the defaults (`admin@sura.dev` / `admin1234`) before sharing
> your site. The login page no longer shows or pre-fills default credentials.

## 3. Connect a Blob store (recommended — makes edits permanent)

1. In Vercel → your project → **Storage** tab → **Create Database / Store** → **Blob**.
2. Name it (e.g. `portfolio-cms`) and **connect it to this project**.
3. Vercel automatically adds the `BLOB_READ_WRITE_TOKEN` environment variable.
4. **Redeploy** once.

Now open `https://your-portfolio.vercel.app/app` and sign in. The header badge will
read **"Vercel Blob Live"**. Every change you save — personal details, projects,
uploaded images, services, about, testimonials — is written to your Blob store and
served to **every visitor instantly**, with no redeploy.

- Uploaded images are stored in Blob and served from their Blob URLs.
- Contact-form submissions land in the Admin **Inbox** (stored in Blob).
- Use **Database → Download JSON Backup** anytime to export your content.

### Public vs. private Blob stores — both work

The app auto-detects your store's access mode, so **either type works**:

- **Public store** — uploaded images are served directly from their public Blob URLs.
- **Private store** — images are served through a same-origin `/api/media/...`
  proxy (read server-side with your token), so visitors still see them while the
  blob itself stays private. CMS content and inbox messages are always read
  server-side, so they stay private regardless.

If you ever see *"Cannot use public access on a private store"*, make sure you've
deployed this version (it auto-falls back to private access). You can also force
the mode with the `BLOB_ACCESS=private` (or `public`) environment variable.

## 4. Edit your content

Open `/app` (the Admin Panel). Tabs:

- **Profile** — name, role, location, email, socials, portrait, hero stats.
- **Home** — hero copy, selected-work copy, closing CTA.
- **About** — bio, services, experience, skills.
- **Projects** — add/edit/reorder projects, upload cover & gallery images, pick
  themes, set the live URL, featured/published flags.
- **Testimonials** — add real client quotes (the home section stays hidden until
  you add at least one).
- **Contact & Footer** — contact copy, budget options, footer.
- **Inbox** — read/manage contact messages.
- **Database** — export MySQL `.sql` / JSON backup, reset to defaults.

Click **Save All Changes** to publish. With Blob connected, changes are live
immediately for everyone.

### Adding a real screenshot for a project
Projects → edit a project → **Media** → upload a clean screenshot (PNG/WebP/JPG).
Set the frame style, focal point and surface tone to taste. (The NOR International
Hotel project ships with a branded placeholder cover — upload its real screenshot
here when ready.)

## 5. Custom domain (optional)

Vercel → project → **Settings → Domains** → add your domain and follow the DNS
instructions.

---

## Local development

```bash
npm install
cp .env.example .env.local   # then edit ADMIN_EMAIL / ADMIN_PASSWORD
npm run dev                  # http://localhost:3000
```

Without `BLOB_READ_WRITE_TOKEN`, local edits are written to `data/cms-store.json`
and uploads to `public/uploads/` (filesystem preview mode). This is great for
development; on Vercel use Blob for durability.

## Alternative: cPanel + PHP/MySQL

The repo also ships a full PHP 8.2 + MySQL 8 backend (`php-backend/`) and a static
cPanel build (`npm run build:cpanel`). Set `PHP_API_URL` to use it instead of Blob.
See `docs/CPANEL_DEPLOYMENT_GUIDE.md`. On Vercel, leave `PHP_API_URL` empty.

## Troubleshooting

- **"Local Preview" badge on Vercel** → Blob isn't connected. Add the Blob store
  (step 3) and redeploy. Without it, edits won't persist across visitors.
- **Can't sign in** → check `ADMIN_EMAIL` / `ADMIN_PASSWORD` env vars and redeploy.
- **Changes not showing** → hard-refresh; with Blob, saves are immediate. Use
  **Database → Reset** only if you want to restore the shipped defaults.
- **Images 404 after upload** → confirm Blob is connected; uploads need Blob on
  Vercel's read-only filesystem.
