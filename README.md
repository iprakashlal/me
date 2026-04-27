# Personal Portfolio with CMS - Next.js Edition

A modern, fully-responsive portfolio website built with Next.js 16, React 18, and Tailwind CSS, featuring a complete CMS dashboard for content management.

## Features

- **Modern Portfolio**: Beautiful, animated portfolio page with 3D effects
- **CMS Dashboard**: Easy-to-use content management system at `/cms`
- **Responsive Design**: Mobile-first design that works on all devices
- **Content Management**:
  - Profile settings (name, title, bio, email)
  - Projects management (add, edit, delete projects)
  - Skills management (main skills with scores)
  - Sub-skills management
- **Smooth Animations**: 3D transforms, smooth section transitions
- **Real-time Updates**: Changes in CMS are immediately reflected
- **Asset Management**: Images and documents stored in `/public` folder

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.4
- **State Management**: React Hooks
- **Icons**: Lucide React
- **Font**: Quicksand (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
project/
├── app/
│   ├── api/
│   │   └── content/       # API route for content management
│   ├── cms/               # CMS dashboard page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Main portfolio page
│   └── globals.css        # Global styles
├── components/
│   ├── cms/               # CMS management components
│   │   ├── CMSDashboard.tsx
│   │   ├── ProfileManager.tsx
│   │   ├── ProjectsManager.tsx
│   │   └── SkillsManager.tsx
│   ├── Navbar.tsx
│   ├── HeroSection.tsx
│   ├── ProjectsSection.tsx
│   ├── SkillsSection.tsx
│   ├── ContactSection.tsx
│   └── ...
├── data/
│   └── content.json       # Content data file
├── public/
│   ├── images/            # Portfolio images
│   └── docs/              # Resume, VCF, etc.
└── package.json
```

## Using the CMS

1. Navigate to `http://localhost:3000/cms`
2. Use the sidebar to select what you want to edit:
   - **Profile Settings**: Edit your name, title, bio, and email
   - **Projects**: Add, edit, or delete projects with tech stacks
   - **Main Skills**: Manage your main skills with proficiency scores
   - **Sub Skills**: Manage sub-skills/additional expertise

### Content Data Structure

Content is stored in `/data/content.json` with the following structure:

```json
{
  "profile": {
    "name": "Your Name",
    "title": "Your Title",
    "bio": "Your bio...",
    "email": "your@email.com",
    "profileImage": "/images/profile.jpg",
    "resumePdf": "/docs/resume.pdf",
    "vcfFile": "/docs/contact.vcf"
  },
  "projects": [...],
  "skills": [...],
  "subSkills": [...]
}
```

## API Routes

### GET `/api/content`
Retrieves all content data.

**Response**:
```json
{
  "profile": {...},
  "projects": [...],
  "skills": [...],
  "subSkills": [...]
}
```

### PUT `/api/content`
Updates content data. Send partial or complete data object to update.

**Request Body**:
```json
{
  "profile": {...},
  "projects": [...],
  "skills": [...],
  "subSkills": [...]
}
```

## Portfolio Features

### Sections

1. **Hero Section**: Large animated header with 3D parallax effects
2. **Projects Section**: Expandable project cards with tech stack details
3. **Skills Section**: Circular progress indicators for main skills, bars for sub-skills
4. **Contact Section**: Contact information with 3D card effect

### Interactions

- **3D Parallax**: Hero and contact sections respond to mouse movement
- **Smooth Transitions**: Sections slide in and out smoothly
- **Expandable Cards**: Project cards expand to show full details
- **Comment Box**: Built-in comment section via commentbox.io

## Customization

### Colors
Colors are defined in `tailwind.config.js`:
```javascript
colors: {
  primary: '#0097A7',
  'primary-dark': '#006064',
  secondary: '#292f54',
  accent: '#c3c3c3',
  surface: '#f8f0ee',
  'surface-light': '#fbfbfb',
  background: '#ecf0f1',
}
```

### Fonts
The project uses Quicksand font from Google Fonts. Change in `globals.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&display=swap');
```

### Images
Replace images in `/public/images/`:
- `prakash_lal.jpg` - Profile picture
- `codeGraphic.png` - Background graphic
- `animated-comment-icon.gif` - Comment button icon
- `prakash_lal.svg` - QR code for contact
- `tabBG.png` - Section background

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Configure environment variables if needed
4. Deploy automatically on every push

### Other Platforms

```bash
# Build
npm run build

# Start
npm start
```

## Performance Tips

- Images are served from `/public` for optimal performance
- CSS is optimized via Tailwind CSS
- Next.js automatic code splitting
- Use `npm run build` to check production bundle size

## Troubleshooting

### Content not updating in CMS?
- Make sure the dev server is running
- Check browser console for API errors
- Verify `/data/content.json` file exists and is readable

### Styles not showing?
- Clear browser cache
- Restart dev server with `npm run dev`
- Check that Tailwind CSS is properly configured

### 3D effects not working?
- Ensure browser supports CSS 3D transforms
- Check that JavaScript is enabled
- Test in a modern browser (Chrome, Firefox, Safari)

## Environment Variables

Currently, no environment variables are required for local development. The app uses file-based storage for content.

## License

MIT - Feel free to use this as your personal portfolio template.

## Support

For issues or questions:
1. Check the [Next.js documentation](https://nextjs.org/docs)
2. Review [Tailwind CSS docs](https://tailwindcss.com/docs)
3. Check React hooks documentation

---

Built with by Prakash Lal | Powered by Next.js & Tailwind CSS
