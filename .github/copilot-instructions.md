# Copilot instructions

## Project overview

- React 19 + TypeScript application built with Vite 8.
- `index.html` loads `src/main.tsx`, which mounts `src/App.tsx` inside `StrictMode`.
- `src/App.tsx` is a responsive Vite/React starter page with a button gallery and documentation/community links; it does not contain a counter.
- Reusable UI controls are in `src/components/ui/`. `Button.tsx` exports `Button`, `LinkButton`, `BackButton`, and `NavigationButton`, built on `@base-ui/react/button`; its styles are in `Button.css`.
- `src/index.css` defines global styles and design tokens; `src/App.css` styles the starter page. Roboto is provided by `@fontsource/roboto`.
- App images and SVGs are in `src/assets/`. Public assets are served from the site root; the app references `/icons.svg`.
- Storybook 10 uses the React/Vite framework. Its config is in `.storybook/`; the component story is colocated at `src/components/ui/Button.stories.tsx`. `src/stories/` also contains the generated Storybook Configure documentation and assets.

## Commands

Use npm. `package-lock.json` is checked in; use `npm ci` for a clean dependency install.

- Start Vite: `npm run dev`
- Build and type-check the app: `npm run build`
- Preview the app build: `npm run preview`
- Run ESLint: `npm run lint`
- Lint one file: `npx eslint src/App.tsx`
- Start Storybook: `npm run storybook`
- Build Storybook: `npm run build-storybook`
- Run Storybook story tests: `npx vitest --project storybook run`

There is no standalone test script. Vitest is configured in `vite.config.ts` with Storybook's test plugin and the Playwright browser provider; Chromium must be installed for browser tests (`npx playwright install chromium`).

## Architecture and configuration

- `vite.config.ts` configures the React plugin, enables Vite DevTools only while serving, and configures the Storybook Vitest project.
- `tsconfig.json` references `tsconfig.app.json` and `tsconfig.node.json`. The app config includes both `src/` and `.storybook/`, uses browser/Vite types and bundler module resolution, and enables strict unused-code checks.
- `tsconfig.node.json` type-checks `vite.config.ts` with Node types.
- `eslint.config.js` uses flat config with JavaScript and TypeScript recommendations, React Hooks, React Fast Refresh, browser globals, and the Storybook plugin's recommended rules. `dist` is globally ignored.
- `.storybook/main.ts` registers the React/Vite framework and the Chromatic, Vitest, accessibility, docs, and MCP addons. `.storybook/preview.tsx` loads app styles/fonts and configures Storybook preview parameters.
- `npm run build` runs `tsc -b` before `vite build`; keep both TypeScript project configs in mind when changing compile-time files.

## Code conventions

- Write application UI in TypeScript/TSX under `src/`; use function components and React hooks where appropriate.
- Follow the app source convention of no semicolons and single-quoted strings. Existing generated/config files may use different formatting; preserve the local file's established style.
- Import component styles next to the component and global styles from the app entry or Storybook preview. Import bundled assets through ES modules; use root-relative URLs for files in `public/`.
- Keep design tokens and global/light-dark behavior in `src/index.css`, and component-specific or page-specific nested CSS in the relevant component stylesheet.
- Preserve responsive behavior and existing CSS custom-property conventions.
- Keep component stories colocated with their components and follow the Storybook instructions below.

## Storybook component guidance

When working on UI components, use the `your-project-sb-mcp` MCP tools to consult Storybook component and documentation knowledge before answering or taking action.

- Never assume component properties. Before using any property on a design-system component, verify it in the MCP documentation.
- Query `docs-list` to find documented components, then `docs-show` for the relevant component's supported properties and examples.
- Use only properties explicitly documented or demonstrated in stories. If a desired property is not documented, do not infer it from naming conventions or another library; ask the user.
- Use `get-storybook-story-instructions` for the latest guidance before creating or updating stories.
- Verify story changes with `test-run`.
- Story names may not reflect property names; confirm properties against documentation or examples.
