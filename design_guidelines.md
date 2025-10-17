# Portfolio Design Guidelines: Siddheshwar Singh Negi

## Design Approach

**Selected Approach:** Reference-Based with Linear + Stripe Inspiration  
**Rationale:** Professional developer portfolios require sophisticated visual design that demonstrates technical taste while maintaining credibility. Drawing from Linear's clean precision and Stripe's refined elegance creates a modern, recruiter-friendly aesthetic that stands out in competitive hiring markets.

**Core Principles:**
- Technical Sophistication: Design reflects engineering excellence
- Visual Clarity: Information hierarchy guides recruiters efficiently
- Modern Minimalism: Clean, purposeful elements without clutter
- Subtle Motion: Animations enhance, never distract

---

## Core Design Elements

### A. Color Palette

**Dark Mode Foundation:**
- Background Primary: 11 15 26 (deep ink base)
- Background Secondary: 15 18 38 (elevated surfaces)
- Background Tertiary: 20 24 44 (cards, containers)

**Brand Colors:**
- Primary Purple: 259 79 66 (vibrant indigo for CTAs, accents)
- Secondary Cyan: 195 100 50 (tech accent, links, highlights)
- Accent Magenta: 330 100 67 (sparingly for key callouts)

**Text Hierarchy:**
- Heading: 220 20 95 (near-white for maximum contrast)
- Body: 220 15 70 (comfortable reading gray)
- Muted: 220 15 50 (secondary information)
- Accent Text: 195 100 60 (interactive elements)

**Semantic Colors:**
- Success: 142 76 60 (project highlights, achievements)
- Border: 259 79 66 with 15% opacity (subtle dividers)
- Glow Effects: Primary/Secondary colors at 20-30% opacity for depth

### B. Typography

**Font Families:**
- Headings: 'Space Grotesk' (600, 700 weights) - Technical, modern
- Body/UI: 'Inter' (400, 500, 600, 700 weights) - Clean, highly readable
- Code/Technical: 'JetBrains Mono' (optional, for code snippets)

**Type Scale:**
- Hero Headline: text-6xl md:text-7xl (60-72px) - Bold, commanding presence
- Section Titles: text-4xl md:text-5xl (36-48px) - Clear hierarchy
- Card Titles: text-xl md:text-2xl (20-24px) - Prominent but balanced
- Body Text: text-base md:text-lg (16-18px) - Comfortable reading
- Small Text: text-sm (14px) - Metadata, captions
- Micro Text: text-xs (12px) - Timestamps, labels

**Text Styling:**
- Gradient Headings: from-[259 79 66] to-[195 100 50] (purple to cyan)
- Link Hover: Smooth transition from muted to cyan
- Code Inline: Monospace with subtle background highlight

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Component Padding: p-6 to p-8 (cards, containers)
- Section Padding: py-16 md:py-24 (vertical spacing between sections)
- Element Margins: gap-4, gap-6, gap-8 (flex/grid gaps)
- Container Max-Width: max-w-6xl (1152px) for content, max-w-7xl (1280px) for full sections

**Grid Structure:**
- Hero: Single column center-aligned with optional side image
- Content: max-w-6xl centered with generous horizontal padding (px-6)
- Cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 (responsive breakpoints)
- Projects: Alternating layouts or bento-box style masonry

**Responsive Breakpoints:**
- Mobile: Base styles (< 768px) - Single column, stacked
- Tablet: md: (768px+) - Two columns where appropriate
- Desktop: lg: (1024px+) - Three columns, full layout
- Wide: xl: (1280px+) - Enhanced spacing, larger type

### D. Component Library

**Navigation:**
- Fixed header with blur backdrop (backdrop-blur-xl)
- Height: h-16 md:h-20 with smooth shadow on scroll
- Links: Smooth color transition on hover (cyan accent)
- Mobile: Slide-down menu with backdrop overlay
- CTA Button: Gradient background from purple to cyan, rounded-xl, subtle scale on hover

**Hero Section:**
- Profile Image: Rounded-3xl with gradient border glow effect
- Gradient Overlay: Radial gradients at strategic positions (opacity 20-40%)
- Animated Metric Carousel: Rotating stats with smooth fade transitions
- CTA Group: Primary gradient button + secondary outlined buttons
- Background: Subtle animated gradient orbs (blur-[120px]) for depth

**Cards (Projects, Experience, Skills):**
- Background: bg-[20 24 44]/80 with backdrop-blur-sm
- Border: border border-[259 79 66]/20 (subtle purple outline)
- Padding: p-6 md:p-8 for comfortable content spacing
- Hover State: Scale to 1.02, enhanced border glow, smooth transition
- Shadow: Deep shadow on hover for elevation effect

**Buttons:**
- Primary: Gradient bg (purple to cyan), white text, rounded-xl, hover:scale-105
- Secondary: Border-2 with color outline, transparent bg, rounded-xl, hover:bg-[color]/10
- Icon Buttons: p-3, rounded-lg, hover state with background tint
- Download Resume: Icon + text, prominent gradient styling

**Icon Treatment:**
- Size: 20-24px standard, 32-40px for feature highlights
- Color: Inherit from context or use accent colors
- Style: Lucide React library for consistency
- Placement: Left-aligned with text, centered in cards

**Form Elements (Contact):**
- Input Fields: bg-[20 24 44], border-[259 79 66]/30, rounded-lg, focus:border-cyan
- Labels: text-sm font-medium text-[220 15 70]
- Textarea: min-h-[120px] with resize-y
- Submit Button: Full gradient treatment with loading state

**Project Cards (Enhanced):**
- Image Placeholder: Aspect-ratio-16/9 with gradient overlay
- Tech Stack: Flex row of pill badges (bg-[259 79 66]/20, text-xs, rounded-full, px-3 py-1)
- Links: Icon buttons for GitHub/Live demo with smooth hover
- Description: 2-3 lines with text-[220 15 70], line-clamp-3

**Metrics Display:**
- Large Numbers: text-3xl md:text-4xl font-bold with gradient text
- Label: text-sm text-muted below number
- Layout: Grid of 2-4 metrics, centered alignment
- Animation: Count-up effect on viewport entry (subtle)

### E. Animations & Interactions

**Minimal, Purposeful Motion:**
- Page Load: Stagger fade-in for hero elements (delay-100, delay-200, etc.)
- Scroll Reveal: Fade-in + translate-y for section entry (intersection observer)
- Hover States: Scale transforms (1.02-1.05), color transitions (300ms)
- Gradient Animation: Subtle background-position shift (6s ease infinite)
- Metric Carousel: 2.6s interval with fade transition

**Micro-Interactions:**
- Button Hover: Scale-105 with 200ms ease
- Card Hover: Lift effect with enhanced shadow and border glow
- Link Underline: Animated width expand on hover
- Menu Toggle: Smooth icon rotation (Menu ↔ X)

**Prohibited:**
- Parallax scrolling (performance issues)
- Excessive floating animations
- Animated backgrounds that distract
- Auto-playing videos/sounds

---

## Images

**Profile Image (Hero):**
- Location: Right side of hero section (desktop), above content (mobile)
- Treatment: rounded-3xl border with 4px gradient border (purple to cyan)
- Size: w-72 md:w-80 (288-320px)
- Effect: Subtle glow backdrop (blur-2xl gradient)
- Alt Text: "Siddheshwar Singh Negi - Software Engineer & AI Researcher"

**Project Thumbnails:**
- If available: Use actual project screenshots/mockups
- Placeholder: Gradient backgrounds with tech icons overlay
- Aspect Ratio: 16:9 for consistency
- Treatment: Rounded-lg with subtle overlay on hover
- Lazy loading for performance

**Large Hero Image:** No - Using profile image with gradient orb backgrounds instead

---

## Section-Specific Guidelines

**Hero:**
- Minimum height: min-h-screen with pt-20 offset
- Two-column grid on desktop: content (left) + image (right)
- Animated gradient orbs as background (absolute positioning)
- Metric carousel below main heading (rotating stats)

**About:**
- Background: Subtle gradient-to-b transition
- Content: max-w-5xl prose-style paragraph blocks
- Card container: Elevated surface with border accent

**Experience:**
- Timeline layout with company cards
- Each card: Icon + title + duration + bullet achievements
- Hover state lifts card with shadow

**Projects:**
- Bento-box grid or masonry layout
- Featured project: Larger card spanning 2 columns
- Tech stack badges prominently displayed
- GitHub + Live links with icon buttons

**Skills:**
- Categorized grid: Languages, Frameworks, Cloud, AI/ML, etc.
- Pill badges with icon + label
- Group by skill type with section headers

**Contact:**
- Two-column: Form (left) + contact info (right) on desktop
- Social links with icon buttons
- Animated send button state

---

## Technical Implementation Notes

- Use Tailwind CSS custom properties for color consistency
- Implement dark mode as default (no toggle needed)
- Ensure all interactive elements meet WCAG AA contrast standards
- Optimize fonts with Google Fonts preload/preconnect
- Use IntersectionObserver for scroll animations
- Implement smooth scroll behavior globally
- Add focus-visible styles for keyboard navigation
- Use semantic HTML (section, article, header, nav, footer)