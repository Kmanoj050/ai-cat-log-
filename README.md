# AI Tools Hub

A modern, fully-featured directory of AI-powered tools built with Next.js 15, TypeScript, and Tailwind CSS.

## Overview

AI Tools Hub is a comprehensive catalog of 20+ AI tools across 6 categories, featuring advanced search, filtering, and multiple browsing methods. Built as part of the SDE Intern Assessment.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Deployment**: Vercel
- **Linting**: ESLint
- **Formatting**: Prettier (configured)

## Features

### Core Features
- Home page with hero section and featured tools
- Comprehensive tools listing with real-time search and filters
- Dynamic tool detail pages with full information
- Category-based browsing (6 categories)
- Curated collections (Top Rated, Most Popular, Free Tools, Premium Picks)
- Responsive design with dark mode support
- SEO-optimized with metadata and sitemap

### Advanced Features
- Real-time search across tool names, descriptions, and categories
- Multi-criteria filtering (category, pricing, verified status)
- Sort options (rating, reviews, name, featured)
- Related tools suggestions on detail pages
- Mobile-friendly navigation with sheet drawer
- Loading states and error handling
- Static site generation for optimal performance

## Dataset

**Source**: AI Tools Catalog (20 tools)

The dataset includes popular AI tools across multiple categories:
- Writing & Content (6 tools): ChatGPT, Jasper, Grammarly, etc.
- Image & Video (6 tools): Midjourney, Runway ML, Synthesia, etc.
- Developer Tools (1 tool): GitHub Copilot
- Productivity (5 tools): Notion AI, Zapier, Otter.ai, etc.
- Audio & Music (2 tools): ElevenLabs, Murf AI
- Research & Data (1 tool): Perplexity AI

Each tool includes:
- Name, description, and detailed information
- Category and subcategory
- Pricing model (Free, Premium, Paid, Enterprise)
- Features and use cases
- Rating and review count
- Verification status
- Official website URL

## Different Page Permutations

The site creates multiple views of the same dataset:

1. **Home Page**: Featured tools showcase
2. **All Tools**: Complete catalog with search/filters
3. **Category Pages**: Tools filtered by category (6 variations)
4. **Collection Pages**: 
   - Top Rated Tools (sorted by rating)
   - Most Popular (sorted by review count)
   - Free Tools (filtered by pricing)
   - Premium Picks (filtered by paid tools)
5. **Tool Detail Pages**: Individual pages for each tool (20 pages)

## Project Structure

```
├── app/
│   ├── page.tsx                 # Home page
│   ├── tools/
│   │   ├── page.tsx            # Tools listing
│   │   └── [slug]/
│   │       └── page.tsx        # Tool detail pages
│   ├── categories/
│   │   └── page.tsx            # Categories overview
│   ├── category/
│   │   └── [slug]/
│   │       └── page.tsx        # Category detail pages
│   ├── collections/
│   │   └── page.tsx            # Collections overview
│   ├── collection/
│   │   └── [slug]/
│   │       └── page.tsx        # Collection detail pages
│   ├── sitemap.ts              # Dynamic sitemap
│   └── robots.ts               # Robots.txt
├── components/
│   ├── site-header.tsx         # Global navigation
│   ├── site-footer.tsx         # Footer
│   ├── tool-card.tsx           # Tool card component
│   └── theme-toggle.tsx        # Dark mode toggle
├── lib/
│   ├── types.ts                # TypeScript interfaces
│   ├── data/
│   │   ├── tools.ts           # Tools dataset
│   │   └── categories.ts      # Categories dataset
│   └── utils/
│       └── filters.ts         # Filtering and sorting logic
```

## Design Inspiration

The design was inspired by modern SaaS and directory sites:
- Vercel's template marketplace
- AI SDK documentation
- OpenAI platform
- v0 interface

Design principles:
- Clean, minimal aesthetic with dark mode as default
- Monochromatic color scheme with accent colors
- Clear typography hierarchy
- Card-based layouts for content
- Smooth transitions and hover states
- Mobile-first responsive design

## AI Tools Used

This project was built with assistance from AI tools, demonstrating their practical application:

1. **v0 by Vercel**: Generated initial component structure and layout designs
2. **Claude/ChatGPT**: Used for code generation, debugging, and optimization
3. **GitHub Copilot**: Assisted with code completion and pattern repetition

### Example AI Prompts Used

1. "Create a TypeScript interface for an AI tool with properties like name, description, category, pricing, and features"
2. "Build a Next.js page with search and filter functionality for an AI tools directory"
3. "Generate a dataset of 20 realistic AI tools with ratings, reviews, and descriptions"
4. "Create a responsive card component for displaying AI tool information with shadcn/ui"
5. "Implement a dynamic sitemap generator for Next.js App Router with tools and category pages"
6. "Design a dark mode color scheme for a modern AI tools directory using Tailwind CSS"
7. "Build a filtering utility function that handles search, category, pricing, and sorting"
8. "Create SEO-optimized metadata for dynamic tool detail pages"
9. "Generate a hero section with gradient background and call-to-action buttons"
10. "Build a mobile-friendly filter drawer using shadcn Sheet component"
11. "Create category cards with icons and hover effects"
12. "Implement related tools suggestions based on category"
13. "Design a tool detail page with features list and use cases"
14. "Build a collections system for curating tools by different criteria"
15. "Create loading states and skeleton screens for async pages"
16. "Generate a footer with multiple columns and social links"
17. "Build a theme toggle that persists user preference"
18. "Create breadcrumb navigation with back buttons"
19. "Implement badge components with dynamic colors based on pricing"
20. "Design not-found pages with helpful navigation options"
21. "Create a stats section showing tool count and categories"
22. "Build a responsive grid layout that adapts to screen size"
23. "Generate a comprehensive README with project documentation"

## Future Improvements (with 2 more days)

1. **Enhanced Features**:
   - User authentication and favorites system
   - Tool comparison functionality
   - User reviews and ratings
   - Advanced filters (free trial, integrations, API availability)
   - Tool submissions from community

2. **Performance**:
   - Image optimization with Next.js Image
   - Lazy loading for tool cards
   - Search indexing with Algolia or similar
   - Better caching strategies

3. **Content**:
   - Expand to 100+ tools
   - Add more detailed tool information
   - Include pricing details and plans
   - Add screenshots and demos
   - Create blog section with AI news

4. **UX Improvements**:
   - Keyboard shortcuts for search
   - Infinite scroll on listing page
   - Advanced sort options
   - Save search preferences
   - Share and embed tool cards

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Run linting
npm run lint
```

## Deployment

This project is optimized for Vercel deployment:

1. Push to GitHub
2. Import project in Vercel
3. Deploy automatically

The site uses static generation for all pages, ensuring fast load times and optimal SEO.

## License

Built for educational purposes as part of the SDE Intern Assessment.

## Data Sources

- Tool information compiled from official websites
- Ratings and review counts are simulated for demonstration
- Categories and descriptions are original content
- No real user data is collected or stored
