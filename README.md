Student/coaching portal (S.S. Classes) – Next.js, role-based auth (student, teacher, semi-admin, super admin), real CRUD for students/teachers/semi-admins when connected to Supabase.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Database (Supabase) – optional

Without a database, the app runs in demo mode (localStorage + in-memory users). To enable real add/remove for students, teachers, and semi-admins:

1. Create a project at [Supabase](https://supabase.com).
2. In Supabase **SQL Editor**, run `supabase/schema.sql`, then `scripts/seed-super-admin.sql` (creates admin/admin123).
3. Copy `.env.local.example` to `.env.local` and set:
   - `NEXT_PUBLIC_SUPABASE_URL` = your project URL
   - `SUPABASE_SERVICE_ROLE_KEY` = Service role key (Project Settings > API)
   - `JWT_SECRET` = any long random string (e.g. `openssl rand -base64 32`)

## Push to GitHub

1. **GitHub par naya repo banao**
   - [github.com/new](https://github.com/new) kholo
   - Repository name daalo (e.g. `ss-classes` ya `coaching-portal`)
   - Public choose karo, "Add a README" **mat** select karo (project me already hai)
   - **Create repository** click karo

2. **Project folder me terminal kholo** (e.g. `D:\cur\naman\web`)

3. **Pehli baar Git setup (agar abhi tak nahi kiya):**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - S.S. Classes portal"
   ```

4. **GitHub repo se connect karo** (apna repo URL use karo):
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   ```

5. **Push karo:**
   ```bash
   git branch -M main
   git push -u origin main
   ```
   - Agar GitHub pe login nahi hai to browser me login / signup poochega
   - 2FA on hai to password ki jagah **Personal Access Token** use karo

**Note:** `.env.local` aur `CREDENTIALS.md` automatically ignore hote hain – GitHub par nahi jayenge.

## Deploy on Netlify

1. Connect the repo; build command: `npm run build`, publish directory: `.next` (or use Netlify’s Next.js preset).
2. In Site settings > Environment variables, add `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `JWT_SECRET`.
3. Redeploy. Login and CRUD will use the database.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new). Set the same env vars in the Vercel project for database support.
