# SVG Pixel Animation

Interactive pixelated SVG text animation for Next.js, built with React, GSAP, and Tailwind CSS.

Pixels snap in on load, then respond to hover — remove enough blocks and they all restore together.

## Demo

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quick start

Copy the component into your Next.js project, or clone this repo and use it directly.

```tsx
import { PixelSvgAnimation } from "@/components/pixel-svg-animation/PixelSvgAnimation";

export default function Hero() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="mx-auto w-full max-w-xl">
        <PixelSvgAnimation ariaLabel="Your text" />
      </div>
    </section>
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `pixelColor` | `string` | `#181818` | Fill color for each pixel block |
| `ariaLabel` | `string` | `"Pixel text animation"` | Accessible label for the SVG |
| `restoreThreshold` | `number` | `15` | Hovered pixels before all blocks restore |
| `className` | `string` | — | Extra classes for the outer wrapper |

## Customization

**Colors** — pass `pixelColor` and set your page background in layout or page styles:

```tsx
<PixelSvgAnimation pixelColor="#181818" />
```

**Your own text** — replace the path data in `src/components/pixel-svg-animation/letter-paths.ts`.

**Animation tuning** — edit stagger and duration values in `PixelSvgAnimation.tsx`.

## Project structure

```
svg-pixel-animation/
├── src/
│   ├── app/                     # Next.js demo app
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── components/
│       └── pixel-svg-animation/
│           ├── PixelSvgAnimation.tsx
│           └── letter-paths.ts
├── LICENSE
├── package.json
└── README.md
```

## How it works

1. SVG path data is parsed into individual pixel rectangles.
2. GSAP staggers each block in on mount (random order).
3. After the intro, hovering a pixel fades it out.
4. Once `restoreThreshold` pixels are removed, all blocks snap back.

## Tech stack

- [Next.js](https://nextjs.org/) 15 (App Router)
- [React](https://react.dev/) 19
- [GSAP](https://gsap.com/)
- [Tailwind CSS](https://tailwindcss.com/) 4

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
## License

MIT — see [LICENSE](LICENSE).
