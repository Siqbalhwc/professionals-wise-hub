# Professionals Wise Hub

Website for Professionals Wise Hub: bookkeeping, Excel, Power BI and database support for businesses in Canada, the USA and Europe, plus tutoring and study material for university students.

Tagline: **Expertise. Solutions. Knowledge.**

## Decisions
- Brand: Professionals Wise Hub
- Preferred domain: professionalswisehub.com (registration not yet verified)
- Initial email: Gmail
- Resources: free at launch; paid resources can be added later
- Administration: one administrator initially
- Audience: business clients and university students equally

## Stack
- Frontend: Next.js (App Router), TypeScript, plain CSS
- Backend: FastAPI (Python)
- Database, login and file storage: Supabase
- Source control: GitHub
- Frontend hosting: Vercel (planned). Backend hosting: a Python host such as Render or Railway (to be selected)
- Domain: bought at Cloudflare, pointed at the hosts above

## What is built (phase 1)
- Public home page: services, Study Hub, process, contact form, footer, SEO basics (page title and description, keywords, Open Graph, structured data, sitemap.xml, robots.txt)
- Admin portal at `/admin`: sign in, edit phone, WhatsApp, email, working hours and LinkedIn, Instagram, Facebook and YouTube links, and read enquiries from the contact form
- Database: tables and security rules in `database/migrations/001_initial_schema.sql`
- FastAPI: `/health`, `/settings`, `/inquiries`

## What is built (phase 2)
- Admin **Blog posts**: paste an article, click "Analyse my text and suggest SEO" and it fills in keywords, SEO title, meta description, summary and web address, with a checklist and a Preview. Save as draft or publish.
- Admin **Study resources**: add PDFs, images, videos (upload or YouTube link), pasted notes and links. Files go to Supabase Storage (50 MB per file on the free plan).
- Public pages: `/blog`, `/blog/<slug>`, `/study`, and the partner page `/partners/one-accounts`. The sitemap lists every published article.
- Front-page partner band for OneAccounts by Siqbal. Partner details are in `frontend/lib/partner.ts`.
- Admin "Forgot password" and `/admin/reset`.

## Updating the database for phase 2
Run `database/migrations/002_content.sql` in the Supabase SQL Editor (once). It also contains the permission lines that fixed the "Could not save" problem.

For "Forgot password" emails, open Supabase, Authentication, URL Configuration and add your site address followed by `/admin/reset` (for example `https://professionals-wise-hub.vercel.app/admin/reset`) to the Redirect URLs.

## What is built (focus update)
- The site now leads with four services: data entry, bookkeeping cleanup and fixes, monthly bookkeeping (full or partial) and accounting software setup. Each has its own page at `/services/<name>` with FAQs and search-engine data.
- Software strip: QuickBooks Online, Xero, Odoo, Sage, Zoho Books, OneAccounts and Excel.
- "Who we help" section and a "Get a quote" form that records country, service and software.
- Service wording lives in `frontend/lib/services.ts`. Edit it there.
- The Study Hub and tutoring stay on the site, lower on the home page.

## What comes next
- Per-article images inside text through the media library, and article categories pages
- Payment for paid resources, email notifications for new enquiries, Cloudflare Turnstile spam protection

## Project layout
- `frontend/` Next.js website and admin portal
- `backend/` FastAPI application
- `database/migrations/` SQL tables and security rules
- `docs/` notes

## Prerequisites
- Node.js 20.9 or newer, with npm
- Python 3.11 or newer
- Git
- A Supabase project (you already have one)

## 1. Set up the database (once)
1. In Supabase open **SQL Editor**, then **New query**.
2. Paste the whole contents of `database/migrations/001_initial_schema.sql` and click **Run**.
3. It creates the tables and makes the user `5b44afd4-f02f-4740-9267-5ec2150df102` (shahid.iqb1983@gmail.com) the administrator. If you ever create a different admin login, change that ID in the file first.

## 2. Run the website on your computer
In PowerShell:
```powershell
cd frontend
Copy-Item .env.local.example .env.local
notepad .env.local
```
In Notepad, replace `PASTE_YOUR_ANON_PUBLIC_KEY_HERE` with your anon public key (Supabase: Project Settings, API), save, then:
```powershell
npm install
npm run dev
```
Open http://localhost:3000 for the site and http://localhost:3000/admin to sign in.

## 3. Run the API (optional in phase 1)
The contact form works without it and writes straight to Supabase. To send it through FastAPI instead, set `NEXT_PUBLIC_API_BASE_URL=http://localhost:8000` in `frontend/.env.local`, then in a second PowerShell window:
```powershell
cd backend
py -3 -m venv .venv
.\.venv\Scripts\Activate.ps1
Copy-Item .env.example .env
notepad .env
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
Health check: http://localhost:8000/health. API docs: http://localhost:8000/docs.

## 4. Put it online
1. Push this project to GitHub (see below).
2. On vercel.com choose **Add New, Project**, pick the repo, and set **Root Directory** to `frontend`.
3. Add the environment variables from `frontend/.env.local.example` in Vercel (Settings, Environment Variables). Set `NEXT_PUBLIC_SITE_URL` to your real address.
4. After you buy the domain at Cloudflare, add it in Vercel (Settings, Domains) and create the DNS records Vercel shows you in Cloudflare. Set the records to **DNS only** (grey cloud) at first.
5. In Supabase, Authentication, URL Configuration: set the Site URL to your live address.

## GitHub
Never upload `.env`, `.env.local` or any file holding a secret. The `.gitignore` already blocks them when you use Git. If you use the web upload page, upload the folders and files from the zip but not `.env` files.

## Security notes
- Only the Supabase anon key is used in the website and API. It is public by design. Row-level security in the database decides who can read or change what.
- Never put the Supabase `service_role` key or the database password in any file in this project or in a chat.
- Visitors can send an enquiry but cannot read any. Only the admin can read enquiries or change site settings.
- The contact form has a hidden trap field against simple bots. For stronger protection add Cloudflare Turnstile later.
- No public sign-up page exists. Create admin users only in the Supabase dashboard.

## Content and claims
Avoid claims of licensed tax, audit, or regulated accounting services in countries where the business does not hold the required authorization. The footer already states that licensed tax, audit and legal services are not provided.
