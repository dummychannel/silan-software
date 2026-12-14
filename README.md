# Silan Software — Next.js + TypeScript Website

Enterprise software engineering, Agentic AI & RAG systems, and high-throughput fintech rails showcase for **Silan Software Pvt. Ltd.**

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploying to Cloudflare Pages

This project is configured with Next.js static export (`output: "export"` in `next.config.ts`), `wrangler.toml`, and `public/_headers`.

### Option 1: Cloudflare Pages Git Integration
- **Framework preset**: `Next.js (Static HTML Export)`
- **Build command**: `npm run build`
- **Build output directory**: `out`
- **Node version environment variable**: `NODE_VERSION=20` (recommended)

### Option 2: Direct CLI Deploy with Wrangler
```bash
npm run build
npx wrangler pages deploy out --project-name=silan-software
```
