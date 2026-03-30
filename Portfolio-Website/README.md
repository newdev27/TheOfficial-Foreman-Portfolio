# Foreman Portfolio Website 🎮

A modern, dark-themed portfolio website with neon green accents built with Next.js 15, React 19, Tailwind CSS, and Framer Motion.

## Features ✨

- 🏠 **Animated Header** - Fixed navigation with smooth scroll and mobile menu
- 🚀 **Hero Section** - Typing animation, floating particles, code block display
- 👤 **About Me** - Rotating visual element with stats cards
- 💻 **Technical Skills** - Colorful animated progress bars
- 📁 **Portfolio** - Project showcase with filter functionality
- 📧 **Contact Section** - Social links and contact form
- 🦶 **Footer** - Quick links and scroll-to-top button

## Tech Stack 🛠️

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: Custom components with Radix UI primitives

## Getting Started 🚀

### Prerequisites

- Node.js 18+ or Bun
- npm, yarn, or bun

### Installation

1. **Clone or extract this folder**

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   bun install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   bun dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## Building for Production 📦

```bash
npm run build
npm start
```

## Deploying to Vercel ▲

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

## Project Structure 📁

```
Portfolio-Website/
├── public/
│   ├── movement-system.png      # Movement System thumbnail
│   └── incremental-framework.png # Incremental Framework thumbnail
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles & animations
│   │   ├── layout.tsx           # Root layout
│   │   └── page.tsx             # Main portfolio page
│   ├── components/
│   │   └── ui/                  # UI components
│   └── lib/
│       └── utils.ts             # Utility functions
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

## Customization 🎨

### Colors
Main theme colors are defined in `globals.css`:
- **Primary/Neon Green**: `#39FF14`
- **Background**: `#0a0a0a`
- **Card**: `#111111`

### Skills
Edit the `skills` array in `src/app/page.tsx`:
```typescript
const skills = [
  { name: 'Lua Scripting', level: 95, icon: Code, color: '#39FF14' },
  { name: 'Game Development', level: 90, icon: Gamepad2, color: '#FF6B35' },
  // ... add more skills
]
```

### Projects
Edit the `projects` array in `src/app/page.tsx`:
```typescript
const projects = [
  {
    id: 1,
    title: 'Your Project',
    description: 'Project description...',
    image: '/your-image.png',
    tags: ['Tag1', 'Tag2'],
    category: 'Category',
    demoUrl: 'https://your-demo-url.com',
  },
  // ... add more projects
]
```

### Social Links
Edit the `socialLinks` array in the ContactSection component.

## License 📄

This project is open source and available under the MIT License.

---

Made with 💚 by Foreman
