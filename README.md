# IEDC RIT — Innovation & Entrepreneurship Development Centre Website

Premium, futuristic, and fully animated landing page for **IEDC RIT Kottayam** — the Innovation and Entrepreneurship Development Centre at Rajiv Gandhi Institute of Technology, Kottayam, supported by Kerala Startup Mission (KSUM).

## 🚀 Live Preview

> Deploy to Vercel: https://vercel.com/new (see deployment section below)

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| **Next.js 16** (App Router) | React Framework |
| **TypeScript** | Type Safety |
| **Tailwind CSS v4** | Styling (CSS-first config) |
| **Framer Motion** | Animations & transitions |
| **Lucide React** | Icon library |
| **canvas-confetti** | Confetti on form submit |
| **clsx + tailwind-merge** | Conditional class utilities |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css        # Design tokens, Tailwind @theme, animations
│   ├── layout.tsx         # Root layout with SEO metadata
│   ├── page.tsx           # Main page assembling all sections
│   └── not-found.tsx      # Custom 404 page
├── components/
│   ├── sections/          # Full-page sections (Hero, About, Events, etc.)
│   ├── ui/                # Reusable components (Button, Card, Logo, Marquee)
│   └── effects/           # Visual effects (CursorGlow, Loader, Particles)
├── data/                  # TypeScript data files (events, team, projects, etc.)
└── lib/
    └── utils.ts           # cn() Tailwind class merge utility
```

---

## 🧑‍💻 Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗 Build

```bash
npm run build
npm run start
```

---

## ☁️ Deploy to Vercel (Recommended)

### Option 1 — Vercel Dashboard (Easiest)
1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — just click **Deploy**.
4. Your site will be live at `https://your-project.vercel.app`.

### Option 2 — Vercel CLI
```bash
npm i -g vercel
vercel login
vercel --prod
```

### Custom Domain
In Vercel Dashboard → Project Settings → Domains → add `iedc.rit.ac.in` and configure the DNS records as instructed.

---

## 🔌 Backend Integration (Forms)

Both the **Join IEDC Form** and **Contact Form** currently use a simulated async delay with success feedback and confetti. To connect a real backend, open the relevant file and replace the `await new Promise(...)` placeholder with:

**Resend (Email API via Next.js API route):**
```ts
const res = await fetch("/api/join", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(formData),
});
```

**Supabase:**
```ts
const { error } = await supabase.from("recruits").insert([formData]);
```

**Firebase Firestore:**
```ts
await addDoc(collection(db, "recruits"), formData);
```

---

## ✏️ Updating Content

All site content is managed through TypeScript data files in `src/data/`:

| File | Content |
|------|---------|
| `events.ts` | Workshop, hackathon, and competition listings |
| `team.ts` | Executive committee and department leads |
| `projects.ts` | Incubated startup and prototype showcases |
| `achievements.ts` | Timeline milestones and awards |
| `gallery.ts` | Event photo gallery with categories and captions |

---

## 📜 License

© 2026 IEDC RIT. All rights reserved. Built by the IEDC Tech Team.
