# Build Spec: Tufi Pineapple Pizza Site

## Purpose & Goals
Build a mobile-first, responsive, static recipe website for a pineapple pizza. The site should be clear, educational, and easy to follow, using HTML/CSS/JS only. Content should be inspired by the structure of the provided reference recipe, without copying text.

## Scope
- Single-page recipe experience (no routing)
- Static assets only (no API calls, no auth)
- Accessible, performant layout

## Information Architecture
- Hero: title, short intro, primary CTA (e.g., "Jump to recipe")
- Recipe summary: prep/cook time, servings, difficulty
- Ingredients: grouped list (dough, sauce, toppings)
- Step-by-step instructions: numbered, scannable blocks
- Tips & variations: substitutions and technique notes
- FAQ: common questions
- Footer: attribution, links

## Layout & Components
- Sections separated by spacing and subtle background shifts
- Sticky or inline table of contents for quick jumps
- Reusable card pattern for summary stats and tips
- Clear visual hierarchy for headings and step numbers

## Styling Guidelines
- Mobile-first CSS with fluid typography and spacing
- Avoid default system fonts; choose a purposeful font pairing
- Use warm, food-inspired colors; ensure contrast meets WCAG AA
- Include soft textures or gradients for depth without clutter

## Interaction & Behavior
- Smooth scroll for in-page anchors
- Highlight current section in the table of contents (optional)
- Button states: hover, focus, active

## Accessibility
- Proper heading order (H1 once, then H2/H3)
- Visible focus styles
- Alt text for images
- Sufficient color contrast

## Performance & SEO
- Optimize images and specify dimensions
- Use semantic HTML for lists and sections
- Meta title/description, Open Graph tags

## File Structure
- `public/` for images and icons
- `src/` for HTML/CSS/JS sources
- `docs/` for specs and notes

## Build & Deployment Notes
- No build step required for static assets
- Deploy via Netlify from GitHub
- Keep paths relative for static hosting
