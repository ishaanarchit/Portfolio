# Netflix-Style Portfolio - Build Steps

## Project Overview
A modern, Netflix-style portfolio built with React + TypeScript + Vite + Tailwind CSS, featuring local JSON data for Projects and Certifications.

## Complete Build Steps

### 1. Project Initialization
```bash
# Initialize Vite project with React + TypeScript
npm create vite@latest . -- --template react-ts

# Install dependencies
npm install

# Install Tailwind CSS (compatible with Node 18)
npm install -D tailwindcss@latest postcss autoprefixer @tailwindcss/postcss

# Downgrade Vite to v5 for Node 18 compatibility
npm install -D vite@5 @vitejs/plugin-react@4
```

### 2. Directory Structure
```bash
mkdir -p src/data src/lib src/components public/thumbs public/certs public/docs
```

**Directory Purpose:**
- `src/data/` - JSON data files for content
- `src/lib/` - Utility functions (data loader)
- `src/components/` - React components
- `public/thumbs/` - Project thumbnail images
- `public/certs/` - Certification logos/images
- `public/docs/` - PDFs and documentation

### 3. Configuration Files

**tailwind.config.js**
```javascript
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {} },
  plugins: [],
}
```

**postcss.config.js**
```javascript
export default {
  plugins: { '@tailwindcss/postcss': {} },
}
```

**src/index.css** (Tailwind v4 syntax)
```css
@import "tailwindcss";
```

### 4. Data Layer (JSON Files)

**src/data/me.json** - Personal information
```json
{
  "name": "Ishaan Archit",
  "title": "Full-Stack & AI-curious PM Student",
  "email": "hi@ishaanarchit.com",
  "location": "Boston, MA",
  "social": { "github": "...", "linkedin": "...", "x": "..." }
}
```

**src/data/projects.json** - Project portfolio
```json
[
  {
    "title": "Project Name",
    "tagline": "Short description",
    "stack": ["Tech1", "Tech2"],
    "links": { "demo": "https://...", "repo": "https://..." },
    "thumbnail": "/thumbs/project.svg",
    "cover": "/thumbs/project-cover.svg"
  }
]
```

**src/data/certifications.json** - Certifications
```json
[
  {
    "issuer": "Organization",
    "title": "Certification Name",
    "issued": "Month Year",
    "expires": "Month Year",
    "credentialId": "ID",
    "image": "/certs/cert.svg",
    "url": "https://credential-url"
  }
]
```

### 5. Components Architecture

**src/lib/data.ts** - Data loader utility
```typescript
export async function loadJson<T = unknown>(path: string): Promise<T> {
  const mod = await import(/* @vite-ignore */ path);
  return (mod.default ?? mod) as T;
}
```

**src/components/ProjectsGrid.tsx**
- Displays project cards in responsive grid
- Clickable thumbnails linking to demo/repo
- Tech stack badges
- Hover effects for interactivity

**src/components/CertsGrid.tsx**
- Displays certification cards
- Clickable cert images linking to credentials
- Shows issuer, dates, and credential IDs
- Dark theme with borders

**src/App.tsx**
- Main application component
- Hero section with personal info
- Integrates ProjectsGrid and CertsGrid
- Footer with copyright

### 6. Styling Architecture
- **Color Scheme:** Black background (`bg-black`) with white text
- **Component Cards:** `bg-neutral-900` with `border-neutral-800`
- **Hover States:** `hover:border-neutral-700`
- **Typography:** Responsive font sizes (text-2xl to text-6xl)
- **Grid Layout:** 1 column mobile, 2 columns tablet, 3 columns desktop
- **Spacing:** Consistent padding (py-12, p-4) throughout

### 7. Asset Management
Created SVG placeholders for all images:
```bash
# Example: Creating placeholder SVG
cat > public/thumbs/project.svg << 'EOF'
<svg width="1200" height="675" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="675" fill="#1a1a1a"/>
  <text x="600" y="337.5" font-family="Arial" font-size="48"
        fill="#ffffff" text-anchor="middle">Project Name</text>
</svg>
EOF
```

See **ASSETS.md** for 4 methods to add real images in terminal-only workflow.

### 8. Development & Production

**Start Dev Server:**
```bash
npm run dev
# Server runs at http://localhost:5173/
```

**Build for Production:**
```bash
npm run build
# Output in dist/ folder
```

**Preview Production Build:**
```bash
npm run preview
```

## Key Features Implemented

1. ✅ **Local JSON Data Layer** - No CMS required
2. ✅ **Projects Section** - With thumbnails, demos, repos, tech stacks
3. ✅ **Certifications Section** - With images and credential links
4. ✅ **Responsive Design** - Mobile-first, Netflix-style cards
5. ✅ **Dark Theme** - Black background, neutral grays
6. ✅ **Terminal-Only Workflow** - 4 documented methods for assets
7. ✅ **TypeScript** - Type-safe component props
8. ✅ **Production Ready** - Optimized build with Vite

## Maintenance

### Adding New Projects
1. Open `src/data/projects.json`
2. Add new project object to array
3. Add thumbnail to `public/thumbs/`
4. Update JSON to reference new thumbnail

### Adding New Certifications
1. Open `src/data/certifications.json`
2. Add new cert object to array
3. Add cert image to `public/certs/`
4. Update JSON to reference new image

### Updating Personal Info
Edit `src/data/me.json` with new information

## Dependencies
- **vite@5** - Build tool (Node 18 compatible)
- **react@18** - UI library
- **typescript** - Type safety
- **tailwindcss** - Utility-first CSS
- **@tailwindcss/postcss** - Tailwind PostCSS plugin

## Troubleshooting

**Node version errors:**
- Project uses Vite 5 for Node 18 compatibility
- For Node 20+, can upgrade to Vite 7

**Build errors:**
- Ensure `@tailwindcss/postcss` is installed
- Check PostCSS config uses `'@tailwindcss/postcss'`

**Image not displaying:**
- Verify file exists in `public/` folder
- Check JSON references correct path (e.g., `/thumbs/file.svg`)
- Public folder paths must start with `/`

## Next Steps
1. Replace SVG placeholders with real images (see ASSETS.md)
2. Update social media links in `src/data/me.json`
3. Add more projects and certifications
4. Customize colors in `tailwind.config.js`
5. Add animations/transitions for polish
6. Deploy to Vercel/Netlify
