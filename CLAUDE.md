# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
bun run dev      # Start dev server (Next.js)
bun run build    # Production build
bun run start    # Start production server
bun run lint     # Biome check (lint + format)
bun run lint:fix # Biome check with auto-fix
```

## Architecture

Next.js 16 blog/portfolio using App Router, TypeScript, Tailwind CSS 4, and MDX.

### Content System

Blog posts live in `content/posts/` as Markdown files with frontmatter (`title`, `date`, `excerpt`, `author`, `tags`). The `lib/posts.ts` module reads these files using `gray-matter` and provides `getAllPosts()`, `getPostBySlug()`, and `getPostSlugs()`. Blog post pages are statically generated via `generateStaticParams()` and rendered with `next-mdx-remote`.

### Routes

- `/` — Homepage (hero, marquee, recent posts)
- `/blog` — Blog listing with search/tag filtering sidebar
- `/blog/[slug]` — Individual post (statically generated)
- `/about` — About page
- `/contact` — Contact form (submits to Supabase edge function)

### Key Patterns

- **Client vs Server components**: Animation/interaction components (`ScrollReveal`, `SmoothScroll`, `Header`, `HeroGradient`, `Marquee`) are client components. Pages and layout are server components by default.
- **Animations**: Framer Motion for scroll-triggered reveals, Lenis for smooth scrolling, CSS keyframes for marquee.
- **Styling**: Tailwind-first with custom theme defined in `tailwind.config.ts` and global utilities/animations in `app/globals.css`. Dark theme with `#161616` background and `#DDF160` lime accent.
- **Fonts**: `Funnel_Display` (display) and `Mona_Sans` (body), loaded via `next/font/google` in `app/layout.tsx`.
- **Path alias**: `@/*` maps to project root.

### Backend

Contact form uses a Supabase edge function (`supabase/functions/contact-form/index.ts`, Deno runtime) that inserts into a `contact_messages` table. Supabase config is in `.env`.
