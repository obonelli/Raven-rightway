# Raven Rightway — Frontend

Modern **Next.js 14 + TypeScript + Tailwind CSS** application for Rightway.

## 🚀 Setup

```bash
git clone https://github.com/SmartdevsMX/raven-frontend.git
cd raven-frontend
yarn install
```

Create `.env.local`:
```
NEXT_PUBLIC_API_BASE_URL=https://api.ravenrightway.com
```

## 🧩 Scripts

| Command | Description |
|----------|--------------|
| `yarn dev` | Start development server |
| `yarn build` | Build for production |
| `yarn start` | Run production build |
| `yarn lint` | Run ESLint |

## 🌐 API Config

`lib/api.ts` uses:
```ts
baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000"
```

## 📦 Structure

```
app/          # Next.js routes
components/   # Reusable UI
lib/api.ts    # Axios client
public/       # Static assets
```

## 🚀 Deploy

Deploy easily on **Vercel** — env vars required.
