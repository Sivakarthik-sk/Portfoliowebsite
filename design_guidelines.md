# Design Guidelines for Sivakarthik B's 3D Portfolio

## Design Approach: Custom Premium 3D-First Experience

This is a futuristic, world-class portfolio leveraging Three.js/WebGL as the primary design language. The site prioritizes immersive 3D interactions, scroll-driven camera animations, and premium visual effects over traditional web patterns.

**Core Principle:** Every major section is a 3D canvas with scroll-timeline-driven camera movements and object animations, creating a cinematic narrative experience.

---

## Visual Treatment

### 3D & Animation Standards
- **3D-First Design:** Hero and major sections use actual WebGL/Three.js canvases, not 2D illustrations
- **Scroll-Driven Cinematics:** ScrollTrigger-style timeline sequencing where scroll position controls 3D camera position and object animations
- **Mouse Interactions:** Advanced mouse-parallax, pointer-proximity reactions with depth/tilt/bloom effects
- **Custom Cursor:** Animated trailing particles or light streak that responds to all interactive elements
- **Visual Effects:** Layered parallax, depth-of-field blur (subtle), bloom/glow, soft shadows, HDR-style lighting
- **Particle Systems:** Reactive to hover, click, and scroll events

### Fallbacks & Accessibility
- Mobile/low-power: Graceful degradation to optimized 3D or animated SVG/2D
- Performance toggle: "Reduced Motion / Low Graphics" switch prominently available
- ARIA-friendly alternatives for all 3D content

---

## Typography

**Primary Font:** Modern sans-serif (Inter, Space Grotesk, or Outfit) via Google Fonts CDN  
**Accent Font:** Futuristic tech font for headings (Orbitron or Exo 2)

**Hierarchy:**
- Hero Headline: 4xl-6xl, bold, futuristic accent font
- Section Titles: 3xl-4xl, semibold
- Tagline: xl-2xl, regular, "Full-Stack Developer | AI & ML Specialist | Competitive Programmer"
- Body: base-lg, regular, high readability
- Micro-copy: sm, medium

**Treatment:** Use text shadows and glow effects for text over 3D scenes to ensure readability

---

## Layout System

**Spacing:** Tailwind units of 4, 6, 8, 12, 16, 24 (p-4, h-8, mt-12, gap-6)  
**Container:** max-w-7xl for content sections with full-width 3D canvases  
**Vertical Rhythm:** Generous spacing between 3D sections (py-24 to py-32) to allow scroll-driven transitions to breathe

**Grid Strategy:**
- Skills: 3-4 column grid (lg:grid-cols-4 md:grid-cols-2) of 3D cards/spheres
- Projects: 2-3 column showroom layout
- Competitions: Flexible grid/shelf arrangement for 3D trophies

---

## Section-by-Section Design Specifications

### 1. Hero (3D Scene)
- Full-screen WebGL scene (100vh)
- **3D Avatar:** Animated stylized profile (tech/futuristic, semi-realistic or isometric) as focal point with subtle idle animations (breathing, head tilt) and mouse-reactive movement
- Floating tech shapes orbiting around avatar (geometric primitives, code symbols)
- Scroll-driven camera zoom-out revealing more of the scene
- **CTAs:** "View Projects" (primary) / "Contact" (secondary) - animate into scene on page load with staggered entrance
- **Logo:** Minimal 3D monogram (S or SB) top-left with animated reveal
- **Fallback:** PNG/WebP avatar image with CSS parallax on low-power devices

### 2. About (3D Timeline)
- Camera travels along a 3D path/rail as user scrolls
- Floating milestone cards rotate into view at scroll waypoints
- Each card: year/event title, brief description, relevant icon
- Text overlays on semi-transparent panels for readability
- Subtle particle trails connecting timeline nodes

### 3. Skills (Interactive 3D Grid)
- Orbiting skill spheres or elevated 3D cards in grid formation
- **On Hover:** Expand/elevate, show proficiency bar (animated fill), tech stack icons, optional code snippet
- Categories: Frontend, Backend, AI/ML, Competitive Programming, Tools
- Smooth physics-based transitions between states
- Mobile: 2D card grid with micro-animations

### 4. Projects (3D Showroom/Gallery)
- Each project as interactive 3D panel or mini-scene in gallery space
- Camera pans through gallery on scroll
- **Featured Projects:**
  - Earthquake Prediction System (JavaFX + USGS API)
  - Animated HTML Form (validation, FX)
  - Full-Stack Blog Platform (CRUD, auth)
  - OLabs AI Enhancements (hackathon)
  - GPT-OSS Hackathon Projects
  - ICSRF 2025 Social Hackathon
  - Buildathon Projects
  - IEEE Conference Submission (ML/AI paper)
  - ML/AI Demos: image classification, NLP sentiment, recommendation, time-series forecasting
  - Competitive Programming highlights

**Project Card:** Thumbnail/preview, title, tech stack badges, 1-2 sentence description  
**Click → Modal:** Detailed case study, larger demo GIF/video, tech stack breakdown, GitHub link, downloadable PDF, keyboard-navigable close (Esc)

### 5. Competitions & Hackathons (3D Trophy Shelf)
- Visual shelf/stage with 3D trophies or floating badges
- Each badge represents: Buildathon, ICSRF 2025, GPT-OSS Hackathon, IEEE presentations, university ML competitions
- **On Hover/Click:** Badge expands with popover showing event name, role, outcome, date
- Highlight ML/AI-focused achievements with special glow

### 6. Publications & Talks (if applicable)
- Animated paper cards linking to IEEE abstracts or slides
- Floating in 3D space with tilt on hover

### 7. Contact (Interactive Node Graph)
- Animated node graph connecting contact methods
- **Nodes:** Email (sivakarthikbtech@gmail.com), GitHub (sivakarthik-sk), optionally LinkedIn
- Nodes animate/pulse on hover with connecting lines
- **Contact Form:** Inline with micro-interactions (field focus effects, validation feedback animations), blurred background panel
- Subtle particle effects around form

### 8. Footer
- 3D wave or animated footer bar
- Copyright text, "Back to Top" button with smooth camera reset to hero
- Social links with hover glow

---

## Component Library

### Buttons
- **Primary:** Elevated with subtle glow/bloom, hover lift with scale, glass-morphism background if over 3D scene
- **Secondary:** Outlined with animated border, hover fill
- **Ghost:** Transparent with hover background fade-in
- All buttons: smooth transitions (300ms), accessible focus states

### Cards
- Glass-morphism panels with backdrop blur for text content over 3D
- 3D cards: Physical depth with shadow and hover lift/rotate effects
- Rounded corners (rounded-xl to rounded-2xl)

### Modals
- Smooth scale-fade entrance from project card
- Blurred backdrop (backdrop-blur-lg)
- Close button (top-right) + Esc key support
- Scroll-lock when open

### Forms
- Floating labels or animated placeholder-to-label transition
- Validation feedback: inline icon + message with color feedback
- Focus: glow border effect matching site theme

### Navigation
- Fixed top nav with glass-morphism background when scrolled
- Smooth scroll-to-section with 3D camera transitions
- Mobile: Slide-in drawer with animated hamburger icon

---

## Images

**3D Avatar:** Primary hero element - stylized tech/futuristic character (GLB model + PNG fallback). Can be semi-realistic or isometric geometric design. Should have rigged animations for idle state.

**Project Thumbnails/Demos:** Each project requires screenshot or demo GIF showing UI in action. These appear on project cards and enlarge in modals.

**Background Elements:** Abstract tech textures, particle fields, and geometric patterns procedurally generated via shaders - no static background images.

**No traditional hero background image** - hero is a live 3D WebGL scene.

---

## Performance & Optimization

- Lazy-load 3D assets with LODs (Level of Detail)
- Use compressed GLTF/GLB models
- Optimize images: WebP/AVIF formats
- Reduced Motion mode: disable 3D, use 2D parallax and fade animations
- Mobile: lighter 3D scenes or 2D alternatives
- CDN-hosted Three.js, GSAP libraries

---

## Accessibility Standards

- Semantic HTML5 throughout
- ARIA roles for 3D sections describing content
- Keyboard navigation for all modals, forms, project cards
- Focus visible states with high contrast
- Readable text contrast ratios (WCAG AA minimum)
- Alt text for fallback images
- Skip-to-content link

---

## Tone & Content Style

**Voice:** Confident, technical, concise  
**Headlines:** Short, punchy (4-8 words)  
**Project Summaries:** 1-2 sentences on cards, detailed case studies in modals  
**Technical Details:** Specific tech stack, measurable outcomes, links to demos/repos