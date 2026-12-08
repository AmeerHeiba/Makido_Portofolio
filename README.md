# MAKIDO — Marketing & Advertising Agency + Graduates Portfolio Platform

Bilingual (**Arabic RTL / English LTR**) Graduates Portfolio Hub, Agency Services showcase, Course Booking platform, and Admin Dashboard built with **Next.js 16**, **Tailwind CSS**, **Drizzle ORM + Turso libSQL**, and **Cloudinary**.

## Official Brand Contact Wired Into the Platform
- **Instagram:** https://www.instagram.com/makido_agency/
- **Facebook:** https://www.facebook.com/profile.php?id=61596213402985
- **WhatsApp / Phone:** `+20 10 30718509`
- **Email:** `makidoagency@gmail.com`

## Local Development
```bash
npm install
npm run db:seed
npm run dev
```
- **Storefront:** http://localhost:3000
- **Graduates Directory:** http://localhost:3000/graduates
- **Admin Dashboard:** http://localhost:3000/admin (default dev password in `.env`: `makido-admin-2026`)

## Production Setup (Vercel + Turso DB + Cloudinary)
Add these environment variables in `.env` (or Vercel Project Settings -> Environment Variables):

```env
# Turso Cloud DB (libSQL)
TURSO_DATABASE_URL="libsql://your-makido-db-name.turso.io"
TURSO_AUTH_TOKEN="your-turso-auth-token"

# Cloudinary (Image & Video hosting)
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"
CLOUDINARY_UPLOAD_FOLDER="makido"

# Admin Dashboard Auth
ADMIN_PASSWORD="choose-a-strong-password"
ADMIN_SESSION_SECRET="long-random-hex-secret"
```

Then seed initial demo data into Turso (optional):
```bash
npm run db:seed
```
