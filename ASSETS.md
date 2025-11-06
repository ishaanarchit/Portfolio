# Adding Images & Docs (Headless methods)

Your site serves static assets from `/public`. Place thumbnails under `/public/thumbs`, cert logos under `/public/certs`, and PDFs under `/public/docs`.

## Method 1 — Download from a public URL (curl/wget)
```bash
curl -L "https://example.com/mythumb.png" -o public/thumbs/mythumb.png
```

## Method 2 — Base64 paste (useful when you only have clipboard)
Generate base64 from your machine, then paste:
```bash
cat > public/thumbs/mythumb.b64 << 'EOF'
<PASTE_BASE64_HERE>
EOF
base64 -d public/thumbs/mythumb.b64 > public/thumbs/mythumb.png
rm public/thumbs/mythumb.b64
```

## Method 3 — GitHub Web upload then pull
1) On GitHub repo page, open `/public/thumbs` and drag-drop images.
2) Back in terminal:
```bash
git pull origin main
```

## Method 4 — VirtualBox Shared Folder (host ↔ VM)
1) In VirtualBox, add a Shared Folder (e.g., name: `Shared`, auto-mount).
2) It appears under `/media/sf_Shared` (or similar).
3) Copy files into the project:
```bash
cp /media/sf_Shared/*.png public/thumbs/
```

> Big files: consider Git LFS (`git lfs install` then `git lfs track "*.png"`).

## Current Placeholder Images
The project currently uses SVG placeholders. Replace them with actual images using one of the methods above:
- `/public/thumbs/class-announcer.svg` → `.png` or `.jpg`
- `/public/thumbs/air-india-ea.svg` → `.png` or `.jpg`
- `/public/certs/csm.svg` → `.png` or `.jpg`
- `/public/certs/capm.svg` → `.png` or `.jpg`
- `/public/certs/harvard-cs50-python.svg` → `.png` or `.jpg`
- `/public/certs/google-data-analytics.svg` → `.png` or `.jpg`

After adding real images, update the file extensions in `src/data/projects.json` and `src/data/certifications.json`.
