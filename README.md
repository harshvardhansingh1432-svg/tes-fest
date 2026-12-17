# TES Fest 2027

## Run this checkout

Use Node.js 22.12+ and npm. The project includes a lockfile, shadcn configuration, Tailwind CSS v4, React and TypeScript.

```sh
npm ci
npm run dev
```

Run `npm run build` for type-checking and a production build. Test that build with `npm run preview`. Serve the entire generated `dist/` directory over HTTP, including the scene, fonts, bundles and WebAssembly files. Opening index.html from the filesystem will not load the module scripts.

## Project layout

- `index.html` and `app.js` keep the festival navigation, tracks, schedule, countdown, and registration dialog. Set `formURL` in `app.js` once the organizer has confirmed the registration link.
- `main.tsx` mounts a React island at `#speakers`. The event copy and schedule link stay available when the 3D scene is disabled. Update the speaker names here and in the static fallback inside `index.html`.
- `components/ui/splite.tsx` exports the lazy SplineScene wrapper. The spelling matches the supplied import. `components/ui/demo.tsx` exports SplineSceneBasic. Render it without props for the original demo content. TES Fest supplies keynote copy and a locally hosted scene instead.
- `components/ui/card.tsx` and `components/ui/spotlight.tsx` are the local supporting components. `lib/utils.ts` supplies the class merge helper.
- The previous static project had no component folder. Create `components/ui/` at the project root for shared primitives so `@/components/ui/...` works consistently and shadcn adds future components to the expected location. The `@` alias resolves to the project root in both tsconfig.json and vite.config.ts. shadcn paths are set in components.json.
- `style.css` is the global stylesheet. It imports the Tailwind theme and utilities, with explicit component sources. Preflight is intentionally omitted to preserve the existing site styling.
- `public/scene.splinecode` is the supplied [Spline scene](https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode). The Vite config copies the required codecs from the installed runtime into `public/spline/`. When changing scenes, check its codec requirements and refresh the still image `public/robot.webp`.
- The scene starts loading near the viewport. Pause it locally with Pause 3D, or use the homepage motion control. With reduced motion enabled, the still image remains until Play 3D is pressed.

## Starting a separate project from scratch

These commands are for an empty directory. This checkout is already configured.

```sh
npm create vite@latest tes-fest -- --template react-ts
cd tes-fest
npm install
npm install -D typescript @types/node tailwindcss @tailwindcss/vite
npm install @splinetool/runtime @splinetool/react-spline clsx tailwind-merge
```

Register `tailwindcss()` from `@tailwindcss/vite` in Vite's plugins array beside `react()`. Set `resolve.alias` so `@` points to the project root. Set `compilerOptions.baseUrl` to `.` and `paths` to `{"@/*":["./*"]}` in tsconfig.json and tsconfig.app.json if using a split Vite config. Import `tailwindcss` in your global CSS and load that stylesheet in the entry point. Then run the CLI.

```sh
npx shadcn@latest init
npx shadcn@latest add card
```

Set the UI alias to `@/components/ui` in components.json. Copy splite.tsx, spotlight.tsx and demo.tsx into that directory. Include the loader styles and the Spline codec copy step from this checkout. Use the CSS path in components.json to match your entry stylesheet.
