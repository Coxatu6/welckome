export const siteContent = {
  nav: {
    logo: "MDX",
    links: [
      { label: "Docs", href: "#docs" },
      { label: "Blog", href: "#blog" },
      { label: "Showcase", href: "#showcase" },
    ],
    cta: {
      label: "Get Started",
      href: "#get-started"
    }
  },
  hero: {
    badge: "Introducing MDX v3.0",
    title: "Markdown for the",
    titleHighlight: "component era",
    description: "MDX lets you use JSX in your markdown content. You can import components, such as interactive charts or alerts, and embed them within your content.",
    cta: {
      primary: {
        label: "Get Started",
        href: "#get-started"
      },
      secondary: {
        label: "View on GitHub",
        href: "https://github.com/mdx-js/mdx"
      }
    }
  },
  features: {
    title: "Why MDX?",
    subtitle: "Powerful features for modern documentation",
    items: [
      {
        icon: "Code",
        title: "JSX in Markdown",
        description: "Write JSX directly in your markdown files. Import and use React components seamlessly."
      },
      {
        icon: "Zap",
        title: "Lightning Fast",
        description: "Blazing fast compilation and runtime performance. Optimized for modern web applications."
      },
      {
        icon: "Package",
        title: "Component-Driven",
        description: "Build interactive documents with reusable components. Create rich, engaging content."
      },
      {
        icon: "Palette",
        title: "Fully Customizable",
        description: "Style your content with CSS-in-JS, Tailwind, or any styling solution you prefer."
      },
      {
        icon: "Shield",
        title: "Type Safe",
        description: "Full TypeScript support with type checking for your MDX content and components."
      },
      {
        icon: "Globe",
        title: "Framework Agnostic",
        description: "Works with Next.js, Gatsby, Vite, and many other frameworks out of the box."
      }
    ]
  },
  codeExample: {
    title: "See it in action",
    subtitle: "MDX combines the best of markdown and React",
    mdxCode: `import {Chart} from './snowfall.js'
export const year = 2023

# Last year's snowfall

In {year}, the snowfall was above average.
It was followed by a warm spring which caused
flooding conditions in many of the nearby rivers.

<Chart year={year} color="#fcb32c" />`,
    outputTitle: "Output",
    outputDescription: "Your markdown content is transformed into a fully interactive React component."
  },
  footer: {
    tagline: "MDX - Markdown for the component era",
    links: {
      product: [
        { label: "Features", href: "#features" },
        { label: "Documentation", href: "#docs" },
        { label: "Playground", href: "#playground" },
        { label: "Blog", href: "#blog" }
      ],
      resources: [
        { label: "Getting Started", href: "#getting-started" },
        { label: "API Reference", href: "#api" },
        { label: "Examples", href: "#examples" },
        { label: "Guides", href: "#guides" }
      ],
      company: [
        { label: "About", href: "#about" },
        { label: "GitHub", href: "https://github.com/mdx-js/mdx" },
        { label: "Twitter", href: "https://twitter.com/mdx_js" },
        { label: "Discord", href: "#discord" }
      ]
    },
    copyright: "© 2024 MDX. All rights reserved."
  }
}