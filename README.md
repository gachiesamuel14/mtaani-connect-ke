# Mtaani Connect - Kenya Dating App

Location-based online dating platform for people in Kenya.

## Core Idea
Users create profiles, share GPS location (with permission), and get matched with nearby people based on distance, county, interests, etc.

## Features
- User registration/login (integrate Supabase Auth or Netlify Identity)
- Profile setup with photos, bio, age, interests, tribe, religion
- GPS/location tracking and distance calculation
- Matching algorithm (nearby users + filters)
- Swipe / Like / Match UI
- Real-time chat (Supabase Realtime or Socket.io)
- Photo uploads (Cloudinary or Supabase Storage)
- Notifications
- Safety & report system
- Premium features via M-Pesa (Daraja API)

## Kenya Localization
- Counties: Nairobi, Mombasa, Kisumu, Kiambu, Nakuru, Eldoret, etc.
- Sheng language support
- M-Pesa payments
- Modes: Student, Professional, Church

## Tech Stack
- Frontend: Next.js (App Router) + Tailwind CSS
- Backend: Supabase (Postgres + PostGIS for geo queries, Auth, Realtime, Storage) recommended
- Hosting: Netlify (from this GitHub repo)
- Maps: Optional Google Maps or Leaflet

## Deploy to Netlify
1. Push this repo to GitHub (already done if you're viewing it).
2. Go to [Netlify](https://app.netlify.com) → Add new site → Import from Git → Select this repository.
3. Build command: `npm run build`
4. Publish directory: `.next` (Netlify auto-detects Next.js)
5. Deploy!

## Getting Started Locally
```bash
npm install
npm run dev
```

## Next Steps
- Set up Supabase project for real backend
- Implement auth
- Add PostGIS for real location matching
- Integrate M-Pesa
- Add chat with WebSockets

Built for Kenya. Karibu! 🇰🇪
