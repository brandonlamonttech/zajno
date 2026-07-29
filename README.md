# Zajno React Refactor

This is a React JSX/CSS reconstruction built beside the raw public mirror.

- Raw mirror: `../zajno_raw`
- React app: `./`
- Starter assets: `public/assets`

## Structure

```txt
src/
  App.jsx
  main.jsx
  data/
    homeData.js
  styles/
    global.css
  pages/
    Home/
      Home.jsx
      sections/
        Header/
          Header.jsx
          Header.module.css
        Hero/
          Hero.jsx
          Hero.module.css
        Work/
          Work.jsx
          Work.module.css
        Studio/
          Studio.jsx
          Studio.module.css
        Playground/
          Playground.jsx
          Playground.module.css
        Footer/
          Footer.jsx
          Footer.module.css
```

Run locally after installing dependencies:

```sh
pnpm install
pnpm dev
```

Each homepage section owns its own component and isolated CSS module. Shared reset/font styles live in `src/styles/global.css`; shared homepage data and mirrored asset paths live in `src/data/homeData.js`.
