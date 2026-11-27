# Flankhub

Interactive world map app (React + Vite). Data and admin auth use Firebase (Firestore + Authentication).

## Local development

```bash
npm install
npm run dev
```

Create `.env.local` with your Firebase `VITE_*` variables (see `src/firebase.js`).

## Deploy on Vercel

1. Import [tehseenullah92/flankhub](https://github.com/tehseenullah92/flankhub) in the Vercel dashboard.
2. Framework preset: **Vite** (or use the repo’s `vercel.json`).
3. Add the same `VITE_FIREBASE_*` environment variables for **Production** (and Preview if needed), then redeploy.
4. In Firebase Console → Authentication → Authorized domains, add your Vercel domain (e.g. `flankhub.vercel.app` and `flankhub.com`).

## Deploy on Kinsta

Use a **Static Site**: build command `npm run build`, output `dist`, and the same `VITE_FIREBASE_*` build env vars.