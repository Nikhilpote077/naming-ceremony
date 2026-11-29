# Naming Ceremony Invitation

Next.js 14 + Tailwind CSS + Framer Motion + Lucide.

## Run
    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start

## Customise
Edit `lib/invitation.js` only: names, date (drives the countdown and scratch card), venue, timeline, photo (`/public`), volume.

## Notes
- Music is generated live in the browser (Web Audio): original, royalty-free, no audio file. It starts when the guest taps "Open Invitation" and can be toggled top-right.
- No RSVP, login, or guest registration by design.
- Deploy to Vercel or Netlify; share the URL on WhatsApp.
