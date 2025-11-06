# Getting Started - Your Netflix Portfolio

## 🎉 Congratulations!

Your Netflix-style portfolio is now complete! This is an exact structural replica of **sumanthsamala.com**.

---

## 🚀 Quick Start

### **1. View Your Portfolio**
The dev server is already running at:
```
http://localhost:5173/
```

### **2. Test the Flow**
1. Visit the site - see "ISHAAN ARCHIT" logo
2. Click anywhere - watch the zoom animation
3. You'll be taken to "Who's Watching?"
4. Click any profile (Recruiter, Developer, Stalker, or Adventurer)
5. Explore the profile page and navigate to sections

---

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── logo.svg                    # Your logo (replace with real image)
│   └── avatars/
│       ├── recruiter.svg           # Profile avatars (replace these)
│       ├── developer.svg
│       ├── stalker.svg
│       └── adventurer.svg
├── src/
│   ├── App.tsx                     # Complete routing setup
│   ├── NetflixTitle.tsx            # Intro animation
│   ├── NetflixTitle.css
│   ├── Layout.tsx                  # Wrapper with NavBar
│   ├── Layout.css
│   ├── browse/
│   │   ├── browse.tsx              # Profile selection ("Who's Watching?")
│   │   └── browse.css
│   ├── components/
│   │   ├── NavBar.tsx              # Sticky navigation
│   │   └── NavBar.css
│   ├── profilePage/
│   │   ├── ProfilePage.tsx         # Profile landing page
│   │   └── ProfilePage.css
│   └── pages/
│       ├── WorkPermit.tsx          # 11 placeholder pages
│       ├── WorkExperience.tsx      # (Add your content here!)
│       ├── Recommendations.tsx
│       ├── Skills.tsx
│       ├── Projects.tsx
│       ├── ContactMe.tsx
│       ├── Music.tsx
│       ├── Reading.tsx
│       ├── Blogs.tsx
│       ├── Certifications.tsx
│       ├── PlacesVisited.tsx
│       └── PageStyles.css
```

---

## ✏️ How to Add Your Content

### **Step 1: Replace Assets**

#### **Logo**
Replace `public/logo.svg` with your own logo:
```bash
# Using curl (if you have a URL)
curl -o public/logo.svg https://your-logo-url.com/logo.svg

# Or copy from local file
cp /path/to/your/logo.png public/logo.png
```

Then update `src/NetflixTitle.tsx` line 21:
```tsx
<img src="/logo.png" alt="Ishaan Archit Logo" />
```

#### **Profile Avatars**
Replace the 4 avatar files in `public/avatars/`:
```bash
cp /path/to/recruiter.png public/avatars/recruiter.png
cp /path/to/developer.png public/avatars/developer.png
cp /path/to/stalker.png public/avatars/stalker.png
cp /path/to/adventurer.png public/avatars/adventurer.png
```

### **Step 2: Add Content to Pages**

Each page in `src/pages/` has placeholder content with helpful comments.

#### **Example: Adding Work Experience**

Edit `src/pages/WorkExperience.tsx`:

```tsx
import "./PageStyles.css";

const workExperience = [
  {
    company: "Tech Corp",
    position: "Senior Developer",
    dates: "2022 - Present",
    description: "Leading development of...",
    technologies: ["React", "Node.js", "AWS"],
  },
  // Add more...
];

const WorkExperience = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Work Experience</h1>
        <p className="page-subtitle">Professional Journey</p>
      </div>
      <div className="page-content">
        {workExperience.map((job, index) => (
          <div key={index} className="placeholder-box">
            <h2>{job.position} at {job.company}</h2>
            <p>{job.dates}</p>
            <p>{job.description}</p>
            <ul className="placeholder-list">
              {job.technologies.map((tech, i) => (
                <li key={i}>{tech}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkExperience;
```

#### **Example: Adding Projects**

Edit `src/pages/Projects.tsx`:

```tsx
import "./PageStyles.css";

const projects = [
  {
    name: "Portfolio Website",
    description: "Netflix-style portfolio",
    tech: ["React", "TypeScript", "Vite"],
    demo: "https://your-demo.com",
    repo: "https://github.com/yourname/project",
    image: "/projects/portfolio.png",
  },
  // Add more...
];

const Projects = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Projects</h1>
        <p className="page-subtitle">Portfolio of Work</p>
      </div>
      <div className="page-content">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
          {projects.map((project, index) => (
            <div key={index} className="placeholder-box">
              <img src={project.image} alt={project.name} style={{ width: '100%', borderRadius: '8px' }} />
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <a href={project.demo} target="_blank" rel="noopener noreferrer"
                   style={{ color: '#E50914' }}>
                  Live Demo
                </a>
                <a href={project.repo} target="_blank" rel="noopener noreferrer"
                   style={{ color: '#E50914' }}>
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
```

### **Step 3: Use Existing JSON Data (Optional)**

If you have `src/data/projects.json` or `src/data/certifications.json`:

```tsx
import projectsData from "../data/projects.json";

const Projects = () => {
  return (
    <div className="page-container">
      {/* ... */}
      {projectsData.map((project) => (
        // Render project data
      ))}
    </div>
  );
};
```

---

## 🎨 Customizing Styles

### **Change Colors**

Edit any `.css` file to update colors:

```css
/* Replace Netflix red with your brand color */
--netflix-red: #E50914;  /* Change to your color */

/* Update profile colors */
--recruiter: #0071eb;     /* Blue */
--developer: #E50914;     /* Red */
--stalker: #5500d9;       /* Purple */
--adventurer: #00c9a7;    /* Green */
```

### **Update Fonts**

Edit `index.html` to add Google Fonts:
```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font&display=swap" rel="stylesheet">
```

Then update CSS:
```css
font-family: 'Your Font', sans-serif;
```

---

## 🔧 Common Tasks

### **Add a New Section**

1. Create new page component:
```tsx
// src/pages/NewSection.tsx
import "./PageStyles.css";

const NewSection = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>New Section</h1>
      </div>
      <div className="page-content">
        {/* Your content */}
      </div>
    </div>
  );
};

export default NewSection;
```

2. Add route in `src/App.tsx`:
```tsx
import NewSection from "./pages/NewSection";

// In Routes:
<Route
  path="/new-section"
  element={
    <Layout>
      <NewSection />
    </Layout>
  }
/>
```

3. Add link in `src/components/NavBar.tsx`:
```tsx
const navLinks = [
  // ... existing links
  { path: "/new-section", label: "New Section" },
];
```

### **Add Background GIFs to Profiles**

1. Add GIF files:
```bash
mkdir -p public/backgrounds
cp /path/to/recruiter.gif public/backgrounds/recruiter-bg.gif
cp /path/to/developer.gif public/backgrounds/developer-bg.gif
cp /path/to/stalker.gif public/backgrounds/stalker-bg.gif
cp /path/to/adventurer.gif public/backgrounds/adventurer-bg.gif
```

2. Update `src/browse/browse.css`:
```css
.profile-card:hover .profile-avatar {
  background-image: url('/backgrounds/recruiter-bg.gif');
  background-size: cover;
  background-position: center;
}
```

---

## 📦 Building for Production

```bash
# Build the project
npm run build

# Preview the build
npm run preview
```

The build output will be in the `dist/` directory.

### **Deploy to Vercel/Netlify**

1. Push code to GitHub
2. Connect to Vercel or Netlify
3. Set build command: `npm run build`
4. Set output directory: `dist`

---

## 🐛 Troubleshooting

### **Issue: Images not loading**
- Make sure files are in `public/` directory
- Check file paths (should start with `/`)
- Check file extensions match

### **Issue: Routing not working after build**
- Make sure you're using React Router
- Configure your hosting for SPA routing

### **Issue: Styles not applying**
- Check CSS file imports
- Make sure component imports CSS file
- Clear browser cache

---

## 📚 Resources

### **React Router**
- [React Router Docs](https://reactrouter.com/)

### **Framer Motion** (for animations)
- [Framer Motion Docs](https://www.framer.com/motion/)

### **React Icons**
- [React Icons](https://react-icons.github.io/react-icons/)

### **Tailwind CSS v4**
- [Tailwind v4 Docs](https://tailwindcss.com/)

---

## 📝 Next Steps

1. ✅ Review the site at http://localhost:5173/
2. ⬜ Replace logo and avatar placeholders
3. ⬜ Add content to all 11 pages
4. ⬜ Customize colors and fonts
5. ⬜ Add real images/GIFs
6. ⬜ Test on mobile devices
7. ⬜ Deploy to production

---

## 💡 Tips

- **Start simple**: Add content to one page at a time
- **Use existing JSON**: If you have data files, import them
- **Test frequently**: Check the site after each change
- **Responsive design**: Test on different screen sizes
- **Keyboard navigation**: Make sure Tab key works everywhere

---

## 🎊 You're All Set!

Your Netflix-style portfolio is ready to customize. Start adding your content and make it yours!

**Questions?** Check `IMPLEMENTATION_STATUS.md` for full details.

**Dev Server:** http://localhost:5173/

---

**Happy coding! 🚀**
