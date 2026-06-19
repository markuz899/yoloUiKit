# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project

`yolo-ui-kit` — React component library distributed as an npm package. Themed via JSON, built on Tailwind CSS + CSS variables, written in TypeScript, documented in Storybook, bundled with Vite (library mode).

Entry point: [src/index.ts](src/index.ts). Public API = every named export from that file.

## Commands

```bash
npm run dev              # vite dev (rarely used — this is a lib, not an app)
npm run storybook        # component explorer on http://localhost:6006
npm run build            # tsc -p tsconfig.build.json + vite build → dist/
npm run build-storybook  # static storybook → storybook-static/
npm run type-check       # tsc --noEmit  (use this to verify TS changes)
npm run lint             # eslint src --ext ts,tsx
```

Storybook is the primary dev surface. There is no app shell — use stories to visually iterate on components.

## Architecture

### Theming pipeline (the core idea)

```
theme.json (consumer, partial)
    │
    ▼
<YoloProvider theme={json}>           src/theme/YoloProvider.tsx
    │  deepMerge with defaultTheme    src/theme/defaultTheme.ts
    ▼
resolveTheme() → CSS var map          src/theme/resolveTheme.ts
    │  flat keys like --yolo-color-primary
    ▼
<div data-yolo-provider style="--yolo-color-primary: #...; ...">
    │
    ▼
Tailwind utility classes resolve those vars
    e.g. bg-primary  →  var(--yolo-color-primary)
```

- Provider injects vars as **inline styles on a scoped wrapper div** — multiple `<YoloProvider>` instances with different themes can coexist on the same page (scoped, not `:root`).
- `tailwind.config.ts` maps every Tailwind token (colors, spacing, radius, shadow, fontSize, fontFamily, transitionDuration) to a `var(--yolo-*)` reference. **Do not hardcode colors/spacing in components** — use the Tailwind tokens so theming flows through.
- Adding a new token category: extend `YoloTheme` in [src/theme/types.ts](src/theme/types.ts), add the default in [src/theme/defaultTheme.ts](src/theme/defaultTheme.ts), emit the CSS var in [src/theme/resolveTheme.ts](src/theme/resolveTheme.ts), and wire it into [tailwind.config.ts](tailwind.config.ts).

### Component conventions

Each component lives in `src/components/<Name>/` with:

- `<Name>.tsx`         — implementation
- `<Name>.stories.tsx` — Storybook stories
- `index.ts`           — named re-exports (`export { X }`, `export type { XProps }`)

Then add `export * from './components/<Name>'` to [src/index.ts](src/index.ts).

Implementation pattern (see [src/components/Button/Button.tsx](src/components/Button/Button.tsx) as the reference):

- `cva()` from `class-variance-authority` for variant + size matrices.
- `cn()` from [src/utils/cn.ts](src/utils/cn.ts) (`clsx` + `tailwind-merge`) for class composition — always use it so consumer `className` overrides win.
- `React.forwardRef` for components that render a real DOM node; set `displayName`.
- Extend the native HTML props interface (`React.ButtonHTMLAttributes<HTMLButtonElement>` etc.) so consumers get full DOM-prop autocomplete.
- Use design-token classes (`bg-primary`, `text-foreground`, `rounded-full`, `shadow-sm`, `duration-[var(--yolo-duration-normal)]`) rather than literal hex/px values, **unless** a Figma spec mandates an exact pixel value that isn't tokenized (Button does this for `#c7d2df` disabled and `[#4a90e2]` brand-locked cases — leave a Figma-spec comment when you do).

### Build output

`vite.config.ts` library mode:

- Entry: `src/index.ts` → `dist/yolo-ui-kit.{js,umd.cjs}`
- `.d.ts` generated via `vite-plugin-dts` from `tsconfig.build.json` (excludes `*.stories.tsx`)
- `react`, `react-dom`, `react/jsx-runtime` are externalized (peer deps)
- `cssCodeSplit: false` → single `dist/style.css` consumers import via `'yolo-ui-kit/styles'`

`package.json#exports` exposes `.` (JS + types) and `./styles` (the CSS).

## Constraints

- **Don't break the public API** without intent. `src/index.ts` is the contract; renaming or removing an export is a breaking change.
- **Don't hardcode design values** in components — go through the CSS var tokens so JSON theming works.
- **Don't import from `dist/`** in source — `dist/` is build output, gitignored conceptually.
- **Keep peer deps as peer deps** — do not move `react`/`react-dom` into `dependencies`.
- TS is strict (`noUnusedLocals`, `noUnusedParameters`, `strict: true`). Run `npm run type-check` after edits.
- Tailwind `content` globs cover `src/**/*.{ts,tsx}` and `.storybook/**/*.{ts,tsx}` — classes used only in consumer apps won't be in the shipped CSS unless they're referenced inside the library itself.

## Quick reference

- Public API:      [src/index.ts](src/index.ts)
- Theme types:     [src/theme/types.ts](src/theme/types.ts)
- Default theme:   [src/theme/defaultTheme.ts](src/theme/defaultTheme.ts)
- Theme provider:  [src/theme/YoloProvider.tsx](src/theme/YoloProvider.tsx)
- CSS-var mapping: [src/theme/resolveTheme.ts](src/theme/resolveTheme.ts)
- Tailwind tokens: [tailwind.config.ts](tailwind.config.ts)
- Build config:    [vite.config.ts](vite.config.ts)
- Storybook:       [.storybook/main.ts](.storybook/main.ts)
- Example theme:   [example-theme.json](example-theme.json)
- Consumer docs:   [README.md](README.md)
