# Karan Soni - Portfolio Website

A modern, animated portfolio website built with Next.js 16, React 19, TypeScript, and Tailwind CSS.

## Features

✨ **Animated Hero Section** with photo
📊 **Experience Timeline** with smooth animations
💪 **Skills & Expertise** showcase
📝 **Blog Section** with individual blog post pages
📧 **Contact Form** with resume download
🎨 **Responsive Design** - works on all devices
⚡ **Fast Performance** - optimized with Next.js

## Getting Started

### Prerequisites

- Node.js 20+ installed
- npm or yarn package manager

### Installation

1. Clone the repository

```bash
cd karan-portfolio
```

2. Install dependencies

```bash
npm install
```

3. Run the development server

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Important: Replace Placeholder Files

Before deploying, replace these placeholder files with actual content:

### 1. Profile Photo

- **File**: `/public/karan-photo.svg` (currently a placeholder SVG)
- Replace with Karan's professional headshot: rename your photo to `karan-photo.jpg` or `karan-photo.png`
- Update the path in `app/components/Hero.tsx` line 79 to match your file extension
- Recommended size: 800x800px or larger (square)
- Format: JPG, PNG, or WebP

### 2. Resume PDF

- **File**: `/public/resume.pdf`
- Replace with Karan's actual resume in PDF format

### 3. Blog Images (Optional)

- `/public/blog-fintech.jpg`
- `/public/blog-product.jpg`
- `/public/blog-ml.jpg`
- `/public/blog-psychology.jpg`
- `/public/blog-platform.jpg`
- Recommended size: 1200x630px
- Currently using gradient backgrounds with emojis as fallback

## Customization

### Update Contact Information

Edit the following files to update contact details:

- `app/components/Hero.tsx` - Hero section
- `app/components/Contact.tsx` - Contact section
- `app/components/Footer.tsx` - Footer

### Modify Blog Content

Blog posts are stored in `app/data/blogs.ts`. You can:

- Edit existing blog posts
- Add new blog posts
- Change categories and tags

### Change Colors/Theme

The color scheme uses Tailwind CSS classes. Main colors:

- Primary: Blue-600 (`bg-blue-600`)
- Secondary: Purple-600 (`bg-purple-600`)
- Accent: Blue-50, Purple-50

Update these in component files to change the theme.

## Project Structure

```
karan-portfolio/
├── app/
│   ├── blog/[id]/          # Dynamic blog post pages
│   ├── components/         # React components
│   │   ├── Header.tsx      # Navigation header
│   │   ├── Hero.tsx        # Hero section with photo
│   │   ├── Experience.tsx  # Work experience timeline
│   │   ├── Skills.tsx      # Skills showcase
│   │   ├── Blogs.tsx       # Blog listing
│   │   ├── Contact.tsx     # Contact form
│   │   └── Footer.tsx      # Footer
│   ├── data/
│   │   └── blogs.ts        # Blog content
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── public/                 # Static assets
│   ├── karan-photo.svg     # Profile photo (REPLACE with .jpg/.png)
│   ├── resume.pdf          # Resume PDF (REPLACE)
│   └── blog-*.jpg          # Blog images (OPTIONAL)
└── package.json
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Next.js and deploy

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Import your repository
4. Build command: `npm run build`
5. Publish directory: `.next`

## Technologies Used

- **Next.js 16** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling
- **Geist Font** - Typography

## Features in Detail

### Hero Section

- Animated entrance
- Profile photo with gradient backdrop
- Call-to-action buttons
- Social media links

### Experience Section

- Timeline design with smooth scroll animations
- Company cards with hover effects
- Achievement highlights
- Intersection Observer for scroll-triggered animations

### Skills Section

- Categorized skill display
- Icon-based visual design
- Hover animations
- Responsive grid layout

### Blog Section

- Card-based blog listing
- Category badges
- Read time estimates
- Click to navigate to full blog post

### Blog Post Pages

- Dynamic routing (`/blog/[id]`)
- Full markdown-style content
- Related articles
- Share buttons
- Back navigation

### Contact Section

- Functional contact form
- Contact information display
- Resume download button
- Social links

## Blog Content

The portfolio includes 5 detailed blog posts based on Karan's experience:

1. **Scaling Fintech Lending** - StashFin experience
2. **0-to-1 Product Launches** - Longwalks case study
3. **ML in Product Management** - Practical ML applications
4. **Behavioral Psychology in Product Design** - Gamification & retention
5. **Platform Thinking** - API-led product development

Each blog post includes:

- Real metrics and results
- Practical frameworks
- Code examples (where relevant)
- Key learnings
- Actionable insights

## License

This project is private and proprietary.

## Support

For any questions or issues, contact:

- Email: Karan7117@gmail.com
- LinkedIn: linkedin.com/in/karansas

---

Built with ❤️ using Next.js
