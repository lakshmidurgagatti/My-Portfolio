# Lakshmi Durga Gatti — Portfolio

Next.js + Tailwind portfolio site.

## Where to add LinkedIn, Gmail, and phone

Open **`app/data/profile.ts`** — it is the only file that needs editing.

```ts
email: "gattilakshmidurga20@gmail.com",
phone: "+91-8519972487",
linkedin: "", // paste the LinkedIn URL here, e.g. "https://linkedin.com/in/your-handle"
```

- `email` and `phone` show in the "Get in touch" button (Hero) and the copy chips at the bottom (Contact).
- `linkedin` is hidden automatically until you fill it in — once set, a LinkedIn button appears in the hero and a link appears in the footer.

After editing, commit and push — Vercel redeploys automatically.

## Local development

```bash
npm install
npm run dev
```

## Deploy

Push this repo to GitHub, then import it in Vercel (New Project → import repo). No extra configuration needed — Vercel detects Next.js automatically.
