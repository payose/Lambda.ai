# Lambda Hero Recreation

A React + TypeScript + Vite recreation of the [lambda.ai](https://lambda.ai) marketing site — Hero, Features, and Hardware sections — built from the original DOM, CSS, and assets.

## Stack

- **React 19** + **TypeScript**
- **Vite** for dev/build
- **CSS Modules** for component styles
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **unicornstudio-react** for the animated WebGL hero background (loads Lambda's published scene JSON)

## Scripts

```sh
npm install     # install dependencies
npm run dev     # start vite dev server (http://localhost:5173)
npm run build   # type-check + production build
npm run preview # serve the production build locally
npm run lint    # run eslint
```

## Layout

```
src/
├── App.tsx                # composes Hero + Features + Hardware
├── main.tsx               # React entry (StrictMode)
├── index.css              # global tokens, fonts, resets
└── components/
    ├── Hero.{tsx,module.css}                 # hero section + title
    ├── BackgroundAnimation.{tsx,module.css}  # UnicornStudio WebGL canvas
    ├── FontSwap.{tsx,module.css}             # animated pixel-font letter swap
    ├── HeroCards.{tsx,module.css}            # 3-card row under the hero
    ├── Features.{tsx,module.css}
    └── Hardware.{tsx,module.css}

public/images/             # GPU and canvas-state assets
```

## Notes

- The hero background uses `unicornstudio-react` pointed at Lambda's hosted scene JSON. The WebGL scene's `width`/`height` props on `<UnicornScene>` set the wrapper size via CSS variables (`--unicorn-width`/`--unicorn-height`); the canvas fits inside that.
- `FontSwap` cycles individual letters between the sans and pixel fonts on a staggered loop, mirroring Lambda's island behaviour.
- All CSS module classnames mirror the original Lambda class names (with the hashed suffixes stripped) so styles map 1:1 to the source DOM.
