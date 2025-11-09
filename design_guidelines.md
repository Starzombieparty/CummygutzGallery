# Cummygutz Gallery - Scenecore Aesthetic Design Guidelines

## Design Approach: Scene/Scenecore Aesthetic (2000s Internet Culture)

This is a maximalist, vibrant, nostalgic design inspired by 2000s scene culture and web aesthetics. Every element should feel energetic, playful, and unapologetically bold.

## Visual Treatment

**Color Palette**:
- Neon gradient background: Hot pink (#ff00ff), cyan (#00ffff), electric yellow (#ffff00), magenta (#ff0080), violet (#8000ff)
- Animated gradient shifting across the viewport
- High contrast black borders and text shadows
- White content containers with transparency

**Typography**:
- Primary font: Comic Sans MS (authentic to aesthetic)
- Title: 64px, bold, multi-layered text shadows (pink, cyan, yellow, magenta offsets)
- Subtitles: 24-32px with gradient backgrounds
- Body: 18px, clear legibility
- All text should have bounce, pulse, or rainbow animations

**Decorative Elements**:
- Floating animated stars (★), hearts (♥), diamonds (♦), sparkles (✧) scattered across viewport
- Corner decorations in all four corners
- Each symbol should have sparkle/rotation animations with staggered delays
- Fixed positioning to create depth layers

## Layout System

**Spacing**: Use generous padding (30-50px) within white content boxes

**Container Structure**:
- Max-width: 1200px centered
- White content frames with 8px solid black borders
- Multi-layered box shadows (offset in pink, cyan, yellow)
- Border-radius: 15-20px for soft corners
- Float animations on all major sections

**Content Sections**:
1. **Header**: Title "CUMMYGUTZ GALLERY" with subtitle "Some of my art without a specific order"
2. **Welcome Message**: "welcome, just scroll down!" in gradient box
3. **Art Gallery**: Grid of artwork images with ":33" section marker
4. **GIF Frame**: Dedicated bordered area for user-inserted GIF with dashed border placeholder
5. **Strawpage Link**: Prominent button to https://zombielover.straw.page/ styled with gradient background
6. **About Section**: Title "more about me" with full bio text in content box
7. **Footer Message**: "I hope you liked my artwork!!"

## Art Gallery Component

**Grid Layout**:
- 3 columns on desktop (grid-template-columns: repeat(3, 1fr))
- 2 columns on tablet
- 1 column on mobile
- Gap: 20px between items

**Image Display**:
- Each image in white frame with black border (4px solid)
- Box shadow: 5px offset in pink
- Border-radius: 15px
- Images should fill container: object-fit: cover
- Hover: subtle scale transform (1.02)

**Image Management**:
- Support for URL-based image loading
- Placeholder states with dashed borders for empty slots
- Minimum 6-9 image slots visible

## GIF Frame Specification

- Dedicated white container with black border
- Dashed pink border (#ff00ff) for placeholder
- Height: 250px minimum
- Center-aligned placeholder text: "✨ Inserta tu GIF aquí ✨"
- Background: subtle gradient (pink/cyan at 10% opacity)

## Animations

**Applied Strategically**:
- `gradientShift`: Background 6s infinite ease
- `float`: Content boxes 4-5s infinite, varying delays
- `pulse`: CTAs and messages 3-4s infinite
- `sparkle`: Decorative symbols 2.5-3s infinite with rotation
- `rainbow`: Hue rotation on titles 4s infinite

**Performance**: Use `will-change: transform` on animated elements

## Interactive Elements

**Links/Buttons**:
- Gradient background (pink to cyan)
- Black text, bold weight
- 3px solid black border
- Box shadow: 5px 5px black
- Border-radius: 20px
- Padding: 15px 30px
- Hover: translateY(-2px) with increased shadow

## Responsive Behavior

**Mobile (<768px)**:
- Stack all elements to single column
- Reduce title to 36px
- Gallery: 1 column grid
- Maintain animations but reduce motion complexity
- Touch-friendly button sizes (min 44px)

**Desktop (>768px)**:
- Full multi-column layouts
- Larger decorative elements
- More prominent animations

## Images

**No Hero Image**: This design uses animated gradient background instead of traditional hero
**Gallery Images**: User-provided artwork via URL input (placeholder guidance needed)
**GIF Section**: User inserts custom GIF URL

## Component Priority

All sections are mandatory and equally important to the scenecore aesthetic. Create a complete, feature-rich gallery experience with every element fully realized - sparse implementations will fail the aesthetic.