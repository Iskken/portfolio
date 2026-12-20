# imanaliev.dev

Personal site of Iskender Imanaliev, an ML engineer making neural networks small enough for robots and chips: quantization research, TinyML and edge AI.

Live at [imanaliev.dev](https://www.imanaliev.dev), deployed on Vercel.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4
- three.js for the robot-arm hero scene
- framer-motion for reveal animations

## Editing content

All copy lives in `src/lib/site.ts`: the hero "now" line, about text, case studies, experience and awards. Pages and components only render it.

- Case study figures: `public/work/<slug>/`
- Award photos and the CV: `public/`
- Social preview image: `src/app/opengraph-image.tsx`

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```
