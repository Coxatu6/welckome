# MDX.so Clone - Editable Text Version

A pixel-perfect clone of the MDX.so website with fully editable text content. Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Exact Visual Replica**: Perfectly matches the design and layout of mdx.so
- **Fully Editable Text**: All text content can be easily modified through a single configuration file
- **Modern Tech Stack**: Built with Next.js 14, TypeScript, and Tailwind CSS
- **Smooth Animations**: Implemented with Framer Motion for fluid transitions
- **Responsive Design**: Works seamlessly on all device sizes
- **Gradient Effects**: Beautiful gradient text and backgrounds
- **Code Highlighting**: Syntax highlighting for code examples

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn package manager

## 🛠️ Installation

1. Clone this repository:
   ```bash
   git clone <your-repo-url>
   cd <project-folder>
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## ✏️ Editing Content

All website text is centralized in a single file for easy editing:

**Location:** `src/content/site-content.ts`

### How to Edit Text:

1. Open `src/content/site-content.ts`
2. Find the section you want to modify
3. Change the text values
4. Save the file - changes will appear immediately (hot reload)

### Content Structure:

```typescript
export const siteContent = {
  nav: {
    logo: "MDX",           // Navigation logo text
    links: [...],          // Navigation menu items
    cta: {...}            // Call-to-action button
  },
  hero: {
    badge: "...",         // Hero section badge
    title: "...",         // Main title
    titleHighlight: "...", // Highlighted part of title
    description: "...",    // Hero description
    cta: {...}            // Hero buttons
  },
  features: {
    title: "...",         // Features section title
    subtitle: "...",      // Features subtitle
    items: [...]          // Feature cards
  },
  codeExample: {
    title: "...",         // Code example section title
    mdxCode: "...",       // Example code snippet
    // ...
  },
  footer: {
    links: {...},         // Footer links
    copyright: "..."      // Copyright text
  }
}
```

## 🎨 Customization

### Colors
Edit the gradient colors in `src/app/globals.css`:
- Gradient text colors
- Background gradients
- Button gradients

### Animations
Modify animation settings in:
- `tailwind.config.ts` - for CSS animations
- Component files - for Framer Motion animations

### Icons
The features section uses Lucide React icons. To change icons:
1. Import new icons from `lucide-react` in `src/components/Features.tsx`
2. Update the `iconMap` object
3. Reference the new icon name in `site-content.ts`

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles
├── components/
│   ├── Navigation.tsx  # Top navigation bar
│   ├── Hero.tsx       # Hero section
│   ├── Features.tsx   # Features cards section
│   ├── CodeExample.tsx # Code showcase section
│   └── Footer.tsx     # Footer section
├── content/
│   └── site-content.ts # All editable text content
└── lib/
    └── utils.ts       # Utility functions
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with default settings

### Build for Production
```bash
npm run build
npm run start
```

## 🔧 Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **React Syntax Highlighter** - Code highlighting

## 📝 Notes

- The site is optimized for modern browsers
- All animations are GPU-accelerated for smooth performance
- The design is fully responsive from mobile to desktop
- Text content changes are instant with hot reload in development

## 🤝 Support

If you encounter any issues or need help with customization, please open an issue in the repository.

## 📄 License

This project is open source and available under the MIT License.