# PLR DRIVE - Brand Style Guide
## Modern SaaS Brand Identity - 2025

---

## 🎯 BRAND ESSENCE

**Mission**: Empower entrepreneurs with premium, ready-to-rebrand digital content

**Vision**: The most trusted source for professional PLR products

**Values**:
- Quality over quantity
- Transparency in licensing
- Customer success focused
- Professional & reliable

**Personality Traits**:
- Professional but approachable
- Confident but honest
- Modern & efficient
- Trustworthy & authentic

---

## 🎨 VISUAL IDENTITY

### Logo System

**Primary Logo**: Lightning bolt icon + "PLR DRIVE" wordmark
- Icon represents: Speed, power, instant access, drive
- Circle element: Completeness, trust, community
- Clean geometric design scales from 16px to 400px

**Logo Variations**:
1. Primary (Navy + Blue on white)
2. Reverse (White on dark backgrounds)
3. Icon only (Favicon, app icons, avatars)
4. Monochrome (Single color, print applications)
5. Horizontal lockup (Navigation bars)

**Clear Space**: 
- Minimum 0.5x icon height on all sides
- Never place on busy backgrounds without container

**Minimum Sizes**:
- Full logo: 120px width
- Icon only: 16px for favicon, 32px+ preferred

---

## 🎨 COLOR PALETTE

### Brand Colors

**Deep Navy** `#0F172A`
- Primary brand color
- Use: Headers, primary text, buttons, footer
- Psychology: Trust, professionalism, stability
- Accessibility: AAA contrast on white

**Electric Blue** `#3B82F6`
- Accent/action color
- Use: CTAs, links, highlights, hover states
- Psychology: Energy, confidence, action
- Accessibility: AA contrast on white

**Emerald Green** `#10B981`
- Success/premium indicator
- Use: Success messages, "new" badges, premium tags
- Psychology: Growth, prosperity, quality

**Amber Yellow** `#F59E0B`
- Urgency/highlight
- Use: Sale badges, "bestseller" tags, limited offers
- Psychology: Warmth, optimism, attention

### Usage Guidelines

**Color Distribution**:
- 60% Neutral (whites, grays)
- 30% Primary Navy
- 10% Accents (Blue, Emerald, Amber)

**Do's**:
✅ Use navy + electric blue as primary pairing
✅ Emerald for positive actions
✅ Amber sparingly for urgency
✅ Maintain 4.5:1 contrast minimum

**Don'ts**:
❌ Don't use pure black (#000000)
❌ Don't mix all accent colors at once
❌ Don't use red (too aggressive)
❌ Don't compromise accessibility

### Extended Palette

See Tailwind config for full scale:
- Navy: 50-950 (slate scale)
- Blue: 50-900
- Emerald: 50-900
- Amber: 50-900

---

## 🔤 TYPOGRAPHY

### Font Family

**Primary**: Inter (Google Fonts)
- All weights: 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)
- Use for: Everything (headings, body, UI)
- Why: Modern, readable, professional, free

**Monospace**: JetBrains Mono
- Use for: Code snippets, technical content
- Weight: 400 (Regular)

### Type Scale

**Desktop**:
- Hero: 56px (3.5rem) - Bold - 1.1 line-height
- H1: 40px (2.5rem) - Bold - 1.2 line-height
- H2: 30px (1.875rem) - Semibold - 1.3 line-height
- H3: 24px (1.5rem) - Semibold - 1.4 line-height
- H4: 20px (1.25rem) - Semibold - 1.5 line-height
- Body Large: 18px (1.125rem) - Regular - 1.7 line-height
- Body: 16px (1rem) - Regular - 1.7 line-height
- Body Small: 14px (0.875rem) - Regular - 1.6 line-height
- Caption: 12px (0.75rem) - Medium - 1.5 line-height

**Mobile**:
- Reduce heading sizes by ~30%
- Hero: 40px
- H1: 32px
- H2: 24px
- Body remains same

### Typography Rules

**Do's**:
✅ Use consistent weights (Bold for headings, Regular for body)
✅ Maintain generous line-height (1.5-1.7 for body)
✅ Keep line length under 65 characters for readability
✅ Use letter-spacing for ALL CAPS (0.05em)

**Don'ts**:
❌ Don't use more than 3 font sizes per page
❌ Don't justify text (left-align only)
❌ Don't use excessive italic
❌ Don't use underline except for links

---

## 📐 SPACING & LAYOUT

### Grid System

**Breakpoints**:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: 1024px - 1280px
- Large: > 1280px

**Container Widths**:
- Max content: 1280px
- Readable text: 65ch (characters)
- Center with padding: 1rem (mobile), 2rem (desktop)

### Spacing Scale

Use 8px base unit:
- xs: 4px (0.25rem)
- sm: 8px (0.5rem)
- md: 16px (1rem)
- lg: 24px (1.5rem)
- xl: 32px (2rem)
- 2xl: 48px (3rem)
- 3xl: 64px (4rem)

**Component Spacing**:
- Card padding: 20px (1.25rem)
- Button padding: 12px 24px (0.75rem 1.5rem)
- Section spacing: 64px (4rem) mobile, 96px (6rem) desktop

---

## 🎨 DESIGN SYSTEM

### Border Radius

- Cards/Containers: 12px (rounded-card)
- Buttons: 8px (rounded-button)
- Input fields: 6px (rounded-input)
- Badges: 4px (rounded-badge)
- Avatars: Full (rounded-full)

### Shadow System

```
Level 1 (Cards):
shadow-card: 0 1px 2px rgba(0,0,0,0.05)

Level 2 (Hover):
shadow-card-hover: 0 4px 6px -1px rgba(0,0,0,0.1)

Level 3 (Dropdowns):
shadow-dropdown: 0 4px 6px -1px rgba(0,0,0,0.1)

Level 4 (Modals):
shadow-modal: 0 10px 15px -3px rgba(0,0,0,0.1)

Level 5 (Overlays):
shadow-overlay: 0 25px 50px -12px rgba(0,0,0,0.25)
```

### Animation Guidelines

**Timing**:
- Fast interactions: 150ms
- Standard: 200-300ms
- Slow reveals: 400-500ms

**Easing**:
- Entries: ease-out
- Exits: ease-in
- Both: ease-in-out

**Types**:
- Hover: Scale, shadow, color
- Loading: Skeleton screens, spinners
- Page transitions: Fade, slide

**Rules**:
- Keep under 500ms total
- Use GPU-accelerated properties (transform, opacity)
- Respect prefers-reduced-motion

---

## 🎨 UI COMPONENTS

### Buttons

**Primary (Electric Blue)**:
- Background: #3B82F6
- Text: White
- Hover: Darker blue (#2563EB) + shadow
- Use: Main CTAs, "Add to Cart", "Buy Now"

**Secondary (Navy Outline)**:
- Background: Transparent
- Text: Navy (#0F172A)
- Border: 2px Navy
- Hover: Navy background, White text
- Use: Secondary actions, "Learn More"

**Ghost (Minimal)**:
- Background: Transparent
- Text: Electric Blue
- Hover: Light blue background
- Use: Tertiary actions, "View Details"

**Sizes**:
- Default: px-6 py-3
- Small: px-4 py-2
- Large: px-8 py-4

### Cards

**Product Card**:
- White background
- Border: 1px slate-200
- Rounded: 12px
- Shadow: sm (hover → md)
- Hover: Blue border + lift

**Feature Card**:
- Gradient background (navy-50 → navy-100)
- Rounded: 16px
- Large padding: 32px
- Icon: Electric blue circle

**Testimonial Card**:
- White background
- Border: 2px slate-100
- Quote marks: Emerald green
- Author avatar + name

### Forms

**Input Fields**:
- Background: White
- Border: 1px slate-300
- Rounded: 6px
- Focus: Blue border + ring
- Height: 40px minimum (touch-friendly)

**Labels**:
- Text: Navy-700
- Weight: Medium (500)
- Margin: 8px below label

**Error States**:
- Border: Red-500
- Message: Red-600 text below

---

## 🎨 IMAGERY

### Photography Style

**Do's**:
✅ High-quality, professional images
✅ Bright, naturally lit
✅ Workspace/productivity themes
✅ Product mockups (laptop, tablet, phone)
✅ Consistent color grading

**Don'ts**:
❌ Dark or muddy images
❌ Overly staged stock photos
❌ Generic office clichés
❌ Inconsistent styles

### Icons

**System**: Lucide Icons (recommended)
- Stroke width: 2px
- Size: 20px, 24px standard
- Color: Inherit or brand colors

**Usage**:
- Category icons
- Feature highlights
- Navigation
- File type indicators

---

## ✍️ BRAND VOICE

### Tone Guidelines

**Professional but Approachable**:
- ✅ "Ready to grow your business? Start here."
- ❌ "MAKE MONEY FAST!!!"

**Confident but Honest**:
- ✅ "High-quality PLR, carefully curated"
- ❌ "The BEST PLR in the UNIVERSE"

**Helpful but Not Pushy**:
- ✅ "Not sure which bundle fits? Here's a guide..."
- ❌ "BUY NOW BEFORE IT'S GONE!!!"

### Writing Style

**Do's**:
✅ Use active voice
✅ Keep sentences under 20 words
✅ Address customer as "you"
✅ Be specific with details
✅ Explain benefits clearly

**Don'ts**:
❌ Use ALL CAPS (except PLR)
❌ Overuse exclamation marks
❌ Use jargon without explanation
❌ Make unrealistic claims
❌ Sound desperate

### Key Messages

**Headlines**:
- "Premium PLR Content for Modern Entrepreneurs"
- "Ready-to-Rebrand Digital Products That Save You Time"
- "Professional PLR You Can Actually Use"

**Tagline**:
- "Quality Content Rights, Zero Hassle"

---

## 🏷️ BADGES & LABELS

### Status Badges

**New** (Emerald gradient):
- Background: Emerald gradient
- Text: White, bold, uppercase
- Size: Small pill
- Position: Top-right of cards

**Bestseller** (Amber):
- Background: Amber
- Icon: Star
- Style: Small pill

**Premium** (Blue):
- Background: Blue gradient
- Text: White
- Use: High-value products

### File Format Labels

- Style: Small, subtle
- Colors: Neutral gray background
- Text: Uppercase, medium weight
- Examples: PDF, DOCX, ZIP, MP4

---

## 🛡️ TRUST ELEMENTS

### Security Badges
- SSL Secure (padlock)
- Stripe Verified
- Money-Back Guarantee

### Social Proof
- "10,000+ Downloads"
- "4.8/5 Rating"
- Customer testimonials with real photos

### Professional Indicators
- "Curated Collection"
- "Updated Monthly"
- "Support Available"

---

## 📱 RESPONSIVE DESIGN

### Mobile-First Approach

**Mobile (< 640px)**:
- Stack everything vertically
- Full-width buttons
- Larger tap targets (44px minimum)
- Simplified navigation (hamburger)

**Tablet (640-1024px)**:
- 2-column grids
- Side-by-side elements
- Adaptive navigation

**Desktop (> 1024px)**:
- 3-4 column grids
- Hover states prominent
- Full navigation visible

---

## ♿ ACCESSIBILITY

### Contrast Requirements

- Text: Minimum 4.5:1 ratio (WCAG AA)
- Large text (18px+): 3:1 ratio
- UI components: 3:1 ratio

### Keyboard Navigation

- All interactive elements must be keyboard accessible
- Clear focus indicators (blue ring)
- Logical tab order

### Screen Readers

- Semantic HTML
- Alt text for all images
- ARIA labels where needed
- Skip to content link

---

## 🚀 IMPLEMENTATION

### Technology Stack

- Framework: Next.js 14+
- Styling: TailwindCSS (config included)
- Components: shadcn/ui + custom
- Icons: Lucide React
- Fonts: Google Fonts (Inter)

### File Organization

```
/public
  /images
    /logo
      - plr-drive-logo-primary.svg
      - plr-drive-logo-reverse.svg
      - plr-drive-icon.svg
    /products
  /fonts
/styles
  - globals.css
  - tailwind.config.js
/components
  /ui (buttons, cards, forms)
  /layout (header, footer)
  /product (product cards, categories)
```

### Performance Targets

- Lighthouse score: 90+ all categories
- LCP: < 2.5s
- CLS: < 0.1
- FID: < 100ms

---

## 📋 CHECKLIST

### Pre-Launch
- [ ] Logo files exported (all 5 variations)
- [ ] Favicon generated (16, 32, 180, 512px)
- [ ] Tailwind config implemented
- [ ] Component library built
- [ ] Style guide documented
- [ ] Accessibility audit passed

### Ongoing
- [ ] Maintain brand consistency
- [ ] Update style guide as needed
- [ ] Test on real devices
- [ ] Gather user feedback
- [ ] Iterate on UX

---

## 📞 BRAND ASSETS

All brand assets available at:
- Logo files: /logos/
- Tailwind config: tailwind.config.js
- Components: /components/
- Style guide: This document

---

**Last Updated**: December 2025
**Version**: 1.0
**Created for**: PLR DRIVE - plrdrive.com
