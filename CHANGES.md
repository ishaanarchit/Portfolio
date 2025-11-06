# Key File Changes and Diffs

## Configuration Files

### postcss.config.js
```diff
+ export default {
+   plugins: {
+     '@tailwindcss/postcss': {},
+   },
+ }
```

### tailwind.config.js
```diff
+ export default {
+   content: [
+     "./index.html",
+     "./src/**/*.{js,ts,jsx,tsx}",
+   ],
+   theme: {
+     extend: {},
+   },
+   plugins: [],
+ }
```

### src/index.css (replaced default styles - Tailwind v4 syntax)
```diff
- /* Default Vite styles removed */
+ @import "tailwindcss";
```

## Main Application

### src/App.tsx (complete rewrite)
```diff
- import { useState } from 'react'
- import reactLogo from './assets/react.svg'
- import viteLogo from '/vite.svg'
- import './App.css'
-
- function App() {
-   const [count, setCount] = useState(0)
-   return (/* default Vite template */)
- }

+ import ProjectsGrid from "./components/ProjectsGrid";
+ import CertsGrid from "./components/CertsGrid";
+ import me from "./data/me.json";
+
+ export default function App() {
+   return (
+     <main className="min-h-screen text-white bg-black">
+       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
+         {/* Hero Section */}
+         <section className="py-20 text-center">
+           <h1 className="text-4xl md:text-6xl font-bold mb-4">{me.name}</h1>
+           <p className="text-xl md:text-2xl text-neutral-300 mb-6">{me.title}</p>
+           <div className="flex justify-center gap-6 text-neutral-400">
+             <a href={`mailto:${me.email}`}>Email</a>
+             <a href={me.social.github}>GitHub</a>
+             <a href={me.social.linkedin}>LinkedIn</a>
+             <a href={me.social.x}>X</a>
+           </div>
+         </section>
+
+         {/* Projects Section */}
+         <ProjectsGrid />
+
+         {/* Certifications Section */}
+         <CertsGrid />
+
+         {/* Footer */}
+         <footer className="py-8 text-center text-neutral-500 text-sm">
+           <p>&copy; {new Date().getFullYear()} {me.name}</p>
+         </footer>
+       </div>
+     </main>
+   );
+ }
```

## New Files Added

### src/data/me.json (NEW)
```json
{
  "name": "Ishaan Archit",
  "title": "Full-Stack & AI-curious PM Student",
  "email": "hi@ishaanarchit.com",
  "location": "Boston, MA",
  "social": {
    "github": "https://github.com/<MY_GH>",
    "linkedin": "https://www.linkedin.com/in/<MY_LINKEDIN>/",
    "x": "https://x.com/<MY_X>"
  }
}
```

### src/data/projects.json (NEW)
```json
[
  {
    "title": "Class Announcer",
    "tagline": "Next.js + Vercel Postgres + Resend",
    "stack": ["Next.js","TypeScript","Tailwind","Prisma","Postgres"],
    "links": {
      "demo": "https://ishaan-classannouncer.vercel.app/",
      "repo": "https://github.com/<MY_GH>/class-announcer"
    },
    "thumbnail": "/thumbs/class-announcer.svg"
  }
]
```

### src/data/certifications.json (NEW)
```json
[
  {
    "issuer": "Scrum Alliance",
    "title": "Certified ScrumMaster® (CSM)",
    "issued": "Mar 2025",
    "expires": "Mar 2027",
    "credentialId": "D205582",
    "image": "/certs/csm.svg",
    "url": "https://www.scrumalliance.org/"
  }
]
```

### src/lib/data.ts (NEW)
```typescript
export async function loadJson<T = unknown>(path: string): Promise<T> {
  const mod = await import(/* @vite-ignore */ path);
  return (mod.default ?? mod) as T;
}
```

### src/components/ProjectsGrid.tsx (NEW)
```typescript
import projects from "../data/projects.json";

type Project = {
  title: string;
  tagline: string;
  stack: string[];
  links: { demo?: string; repo?: string };
  thumbnail: string;
};

export default function ProjectsGrid() {
  return (
    <section id="projects" className="py-12">
      <h2 className="text-2xl md:text-3xl font-semibold mb-6">Projects</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {(projects as Project[]).map((p) => (
          <article key={p.title} className="rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800 hover:border-neutral-700 transition">
            <a href={p.links.demo || p.links.repo || "#"}>
              <img src={p.thumbnail} alt={p.title} className="w-full aspect-video object-cover" />
            </a>
            <div className="p-4">
              <h3 className="text-lg font-medium">{p.title}</h3>
              <p className="text-neutral-300 text-sm mt-2">{p.tagline}</p>
              <ul className="flex flex-wrap gap-2 mt-3">
                {p.stack.map((s) => (
                  <li key={s} className="px-2 py-1 text-xs rounded bg-neutral-800">{s}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
```

### src/components/CertsGrid.tsx (NEW)
```typescript
import certs from "../data/certifications.json";

type Cert = {
  issuer: string;
  title: string;
  issued?: string;
  expires?: string;
  credentialId?: string;
  image: string;
  url?: string;
};

export default function CertsGrid() {
  return (
    <section id="certifications" className="py-12">
      <h2 className="text-2xl md:text-3xl font-semibold mb-6">Certifications</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {(certs as Cert[]).map((c) => (
          <article key={c.title} className="rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800 hover:border-neutral-700 transition">
            <a href={c.url || "#"}>
              <img src={c.image} alt={c.title} className="w-full aspect-video object-contain bg-black" />
            </a>
            <div className="p-4">
              <h3 className="text-lg font-medium">{c.title}</h3>
              <p className="text-neutral-300 text-sm mt-1">{c.issuer}</p>
              <p className="text-neutral-400 text-xs mt-1">
                {c.issued ? `Issued: ${c.issued}` : ""}
                {c.expires ? ` • Expires: ${c.expires}` : ""}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
```

## Package Updates

### package.json
```diff
  "devDependencies": {
-   "@vitejs/plugin-react": "^5.1.0",
+   "@vitejs/plugin-react": "^4.x.x",
+   "@tailwindcss/postcss": "latest",
+   "autoprefixer": "latest",
+   "tailwindcss": "latest",
-   "vite": "^7.2.0"
+   "vite": "^5.4.21"
  }
```

## Commands Run

```bash
# Project setup
npm create vite@latest . -- --template react-ts
npm install
npm install -D tailwindcss postcss autoprefixer @tailwindcss/postcss
npm install -D vite@5 @vitejs/plugin-react@4

# Directory creation
mkdir -p src/data src/lib src/components public/thumbs public/certs public/docs

# Development
npm run dev      # Runs at http://localhost:5173/

# Production
npm run build    # Creates optimized dist/ folder
```

## Four Methods to Add Images (Terminal-Only)

See **ASSETS.md** for detailed instructions on:
1. **curl/wget** - Download from URL
2. **Base64 paste** - Paste base64-encoded image
3. **GitHub Web upload** - Upload via GitHub UI, then git pull
4. **VirtualBox Shared Folder** - Copy from host machine

## Summary

✅ **Created:** Netflix-style portfolio with dark theme
✅ **Data:** Local JSON files (no CMS needed)
✅ **Sections:** Projects, Certifications, Hero, Footer
✅ **Responsive:** Mobile-first, 1/2/3 column grids
✅ **Assets:** SVG placeholders with 4 replacement methods
✅ **Production:** Builds successfully with Vite 5
✅ **Documentation:** BUILD_STEPS.md and ASSETS.md
