# Astro + Builder.io + Lit Application

A modern web application showcasing the integration of Astro, Builder.io, and Lit 3 web components. This project features two landing pages with reusable components that can be managed through Builder.io's visual editor.

## 🚀 Features

- **Astro Framework**: Lightning-fast static site generation with modern architecture
- **Builder.io Integration**: Visual CMS for managing content without code changes
- **Lit 3 Web Components**: Simple, fast web components with reactive properties
- **Responsive Design**: Mobile-friendly components and layouts
- **Two Landing Pages**: Fully functional example pages

## 📦 Components

All components are built with Lit 3 and can be visually edited in Builder.io:

### Hero Component (`hero-component`)
A customizable hero section with:
- Title and subtitle
- Call-to-action button with link
- Optional background image
- Gradient background

### Video Player (`video-player`)
A feature-rich video player with:
- Video file support (mp4, webm, ogg)
- Poster image
- Custom controls
- Autoplay, loop, and muted options
- Responsive design

### Header Component (`header-component`)
A sticky header with:
- Site name/logo
- Navigation links
- Mobile-responsive menu
- Customizable styling

### Footer Component (`footer-component`)
A comprehensive footer with:
- Company information
- Footer links
- Social media links
- Copyright text

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- A Builder.io account (free tier available)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Cms-test-builder
```

2. Install dependencies:
```bash
npm install
```

3. Configure Builder.io:
   - Sign up for a free account at [Builder.io](https://www.builder.io/)
   - Get your API key from the Builder.io dashboard
   - Create a `.env` file in the project root:
```bash
cp .env.example .env
```
   - Add your Builder.io API key to `.env`:
```
PUBLIC_BUILDER_API_KEY=your_api_key_here
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser to `http://localhost:4321`

## 🎨 Using Builder.io Visual Editor

### Setting Up Your Components in Builder.io

1. **Create a New Model**:
   - Go to your Builder.io dashboard
   - Create a new "Page" model if you haven't already

2. **Register Components**:
   - The components are automatically registered via `src/lib/builder-registry.ts`
   - Import this file in your pages to enable Builder.io integration

3. **Create Content**:
   - In Builder.io, create a new page entry
   - Set the URL path (e.g., `/` for home page or `/page2`)
   - Drag and drop components from the left panel:
     - Hero
     - Video Player
     - Header
     - Footer

4. **Customize Components**:
   - Click on any component in the visual editor
   - Adjust properties in the right panel:
     - **Hero**: Change title, subtitle, button text, background image
     - **Video Player**: Upload video, set poster image, configure playback options
     - **Header**: Edit site name, add logo, customize navigation links
     - **Footer**: Update company info, add footer links, social media links

5. **Publish**:
   - Click "Publish" in Builder.io
   - Your changes will be live immediately without redeploying

### Component Properties

#### Hero Component
- `title` (string): Main heading text
- `subtitle` (string): Supporting text
- `buttonText` (string): CTA button label
- `buttonLink` (string): CTA button URL
- `backgroundImage` (file): Optional background image

#### Video Player
- `videoUrl` (file): Video file (required)
- `posterUrl` (file): Thumbnail image
- `title` (string): Video title
- `autoplay` (boolean): Auto-play video
- `controls` (boolean): Show video controls
- `loop` (boolean): Loop video
- `muted` (boolean): Mute audio

#### Header
- `siteName` (string): Site name/brand
- `logo` (file): Optional logo image
- `navLinks` (array): Navigation menu items
  - `text`: Link label
  - `url`: Link destination

#### Footer
- `companyName` (string): Company/site name
- `copyrightText` (string): Copyright notice
- `links` (array): Footer links
  - `text`: Link label
  - `url`: Link destination
- `socialLinks` (array): Social media links
  - `platform`: Social platform name
  - `url`: Profile URL

## 📁 Project Structure

```
/
├── public/              # Static assets
├── src/
│   ├── components/      # Lit 3 web components
│   │   ├── hero-component.ts
│   │   ├── video-player.ts
│   │   ├── header-component.ts
│   │   └── footer-component.ts
│   ├── layouts/         # Astro layouts
│   │   └── BaseLayout.astro
│   ├── lib/             # Utilities
│   │   ├── builder.ts
│   │   └── builder-registry.ts
│   ├── pages/           # Landing pages
│   │   ├── index.astro  # Home page
│   │   └── page2.astro  # Second page
│   └── env.d.ts
├── astro.config.mjs     # Astro configuration
├── package.json
├── tsconfig.json
└── README.md
```

## 🔧 Development

### Available Commands

| Command | Action |
|---------|--------|
| `npm run dev` | Start development server at `localhost:4321` |
| `npm run build` | Build production site to `./dist/` |
| `npm run preview` | Preview production build locally |
| `npm run astro` | Run Astro CLI commands |

### Adding New Components

1. Create a new Lit component in `src/components/`:
```typescript
import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('my-component')
export class MyComponent extends LitElement {
  @property({ type: String }) myProp = 'default';

  static styles = css`/* styles */`;

  render() {
    return html`<div>${this.myProp}</div>`;
  }
}
```

2. Register it with Builder.io in `src/lib/builder-registry.ts`:
```typescript
registerComponents([
  {
    component: 'my-component',
    name: 'My Component',
    inputs: [
      {
        name: 'myProp',
        type: 'string',
        defaultValue: 'default',
      },
    ],
  },
]);
```

3. Import and use in your pages:
```astro
---
import '../components/my-component';
---

<my-component client:load myProp="value" />
```

## 🚢 Deployment

### Build for Production

```bash
npm run build
```

This generates a static site in the `./dist/` directory ready for deployment.

### Deploy to Vercel, Netlify, or Cloudflare Pages

The built site can be deployed to any static hosting provider. Follow their respective deployment guides for Astro projects.

## 📚 Learn More

- [Astro Documentation](https://docs.astro.build)
- [Builder.io Documentation](https://www.builder.io/c/docs/intro)
- [Lit Documentation](https://lit.dev/docs/)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this project for your own purposes.
