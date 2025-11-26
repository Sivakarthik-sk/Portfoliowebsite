# Sivakarthik B - 3D Portfolio

## Overview

A futuristic, world-class 3D portfolio website for Sivakarthik B, a Full-Stack Developer, AI & ML Specialist, and Competitive Programmer. This immersive portfolio leverages Three.js/React Three Fiber for stunning 3D experiences, with scroll-driven cinematics, advanced animations, and premium visual effects. The site showcases education, experience, skills, projects, achievements, and provides an interactive contact system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript, built using Vite for optimal development experience and production builds.

**3D Rendering Engine**: 
- **React Three Fiber** (@react-three/fiber) - React renderer for Three.js
- **Drei** (@react-three/drei) - Helper components and abstractions for R3F (OrbitControls, Float, Sphere, etc.)
- **Post-processing** (@react-three/postprocessing) - Visual effects layer for bloom, depth-of-field, and advanced rendering

**Animation System**:
- **Framer Motion** - Handles all 2D animations, scroll-driven timelines, and page transitions
- **GSAP with React** (@gsap/react) - Advanced timeline sequencing and scroll-triggered animations
- Scroll-driven camera movements synchronized with page scroll position
- Mouse parallax and pointer-proximity reactions throughout

**UI Component Library**:
- **Radix UI** - Headless, accessible component primitives (dialogs, dropdowns, tooltips, etc.)
- **Tailwind CSS** - Utility-first styling with custom design system
- **shadcn/ui** - Pre-built components following the "New York" style variant
- Custom theme system supporting light/dark modes with CSS variables

**State Management**:
- **TanStack Query** (React Query v5) - Server state management, data fetching, and caching
- React hooks for local component state

**Routing**: 
- **Wouter** - Lightweight client-side routing

**Design Philosophy**:
- 3D-first approach with WebGL canvases as primary visual language
- Scroll timeline-driven 3D camera and object animations creating cinematic narrative
- Advanced cursor system with animated particle trails
- Performance toggles for reduced motion/low graphics modes
- Mobile-responsive with graceful degradation for low-power devices

### Backend Architecture

**Runtime**: Node.js with Express.js

**API Design**: RESTful API with JSON communication
- POST `/api/contact` - Submit contact form messages
- GET `/api/contact` - Retrieve contact messages (admin)

**Development vs Production**:
- **Development mode** (`index-dev.ts`) - Vite dev server integration with HMR
- **Production mode** (`index-prod.ts`) - Serves pre-built static assets from dist/public

**Request Handling**:
- Express middleware for JSON parsing with raw body capture
- Request/response logging with timestamps
- Error handling with status code preservation

### Data Storage

**Database**: PostgreSQL via Neon serverless

**ORM**: Drizzle ORM with type-safe schema definitions
- Connection pooling through @neondatabase/serverless
- WebSocket-based connectivity for serverless environments

**Schema Design**:
- `users` table - User authentication (currently unused but available for future admin features)
- `contact_messages` table - Stores contact form submissions with name, email, message, timestamp

**Migrations**: Drizzle Kit for schema management and migrations to `./migrations` directory

**Storage Layer**: 
- Abstracted storage interface (IStorage) allowing future implementation swaps
- DatabaseStorage class implementing contact message CRUD operations
- UUID-based primary keys for all entities

### External Dependencies

**CDN Resources**:
- Google Fonts: Inter (primary sans-serif), Space Grotesk (serif), Orbitron (futuristic/monospace)

**Third-Party APIs**:
- USGS API integration mentioned for earthquake prediction project (not in current codebase)

**Development Tools**:
- Replit-specific plugins for runtime error handling, cartographer, and dev banner
- TypeScript for type safety across client, server, and shared code

**Build Pipeline**:
- Vite for frontend bundling with React plugin
- esbuild for server-side production builds
- PostCSS with Tailwind CSS and Autoprefixer

**Key Libraries**:
- `class-variance-authority` + `clsx` - Component variant management and className utilities
- `zod` + `drizzle-zod` - Runtime validation and type inference from database schema
- `nanoid` - Unique ID generation for cache busting
- `ws` - WebSocket support for Neon serverless database

**Environment Variables**:
- `DATABASE_URL` - PostgreSQL connection string (required)
- `NODE_ENV` - Environment mode (development/production)