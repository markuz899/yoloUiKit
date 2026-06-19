# YoloUiKit

> React component library with JSON theming — Tailwind CSS + CSS Variables + TypeScript + Storybook.

---

## Install

```bash
npm install yolo-ui-kit
# peer deps
npm install react react-dom
```

---

## Setup in your app

### 1. Import the stylesheet

```tsx
// main.tsx / index.tsx
import 'yolo-ui-kit/styles'
```

### 2. Wrap your app in `<YoloProvider>`

```tsx
import { YoloProvider } from 'yolo-ui-kit'
import myTheme from './theme.json'   // your JSON theme (all fields optional)

function App() {
  return (
    <YoloProvider theme={myTheme}>
      <YourApp />
    </YoloProvider>
  )
}
```

### 3. Use components

```tsx
import { Button, Input, Badge, Card, CardHeader, CardTitle, CardContent } from 'yolo-ui-kit'

function MyPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hello YoloUiKit</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Input label="Email" placeholder="you@example.com" />
        <Badge variant="success" dot>Active</Badge>
        <Button variant="primary">Submit</Button>
      </CardContent>
    </Card>
  )
}
```

---

## Theme JSON

Pass any subset of the theme — missing fields fall back to the built-in defaults.

```json
{
  "colors": {
    "primary": {
      "DEFAULT": "#0ea5e9",
      "hover": "#0284c7",
      "foreground": "#ffffff"
    },
    "background": "#f9fafb",
    "foreground": "#111827",
    "surface": "#ffffff",
    "border": "#d1d5db",
    "muted": "#6b7280"
  },
  "typography": {
    "fontFamily": { "sans": "Poppins, sans-serif" },
    "fontSize": { "base": "16px" }
  },
  "radius": {
    "md": "0.5rem",
    "full": "9999px"
  },
  "spacing": {
    "4": "1rem"
  },
  "duration": {
    "normal": "150ms"
  }
}
```

### Available token categories

| Category | Keys |
|---|---|
| `colors.primary/secondary/destructive/success/warning` | `DEFAULT`, `hover`, `foreground` |
| `colors` | `background`, `surface`, `border`, `foreground`, `muted` |
| `typography.fontFamily` | `sans`, `mono` |
| `typography.fontSize` | `xs` `sm` `base` `lg` `xl` `2xl` `3xl` |
| `typography.fontWeight` | `normal` `medium` `semibold` `bold` |
| `typography.lineHeight` | `tight` `normal` `relaxed` |
| `spacing` | `1` `2` `3` `4` `5` `6` `8` `10` `12` `16` |
| `radius` | `sm` `md` `lg` `xl` `full` |
| `shadow` | `sm` `md` `lg` |
| `duration` | `fast` `normal` `slow` |

---

## Access the theme in code

```tsx
import { useYoloTheme } from 'yolo-ui-kit'

function MyComponent() {
  const theme = useYoloTheme()
  // theme.colors.primary.DEFAULT etc.
}
```

---

## Development

```bash
npm install
npm run storybook        # component explorer on :6006
npm run build            # build library → dist/
npm run build-storybook  # static storybook → storybook-static/
npm run type-check       # tsc --noEmit
```

---

## Adding a new component

1. Create `src/components/MyComponent/MyComponent.tsx`
2. Add variants with `cva()` + Tailwind classes using CSS var tokens
3. Export from `src/components/MyComponent/index.ts`
4. Add stories `MyComponent.stories.tsx`
5. Re-export from `src/index.ts`

---

## How theming works

```
theme.json (consumer)
   │
   ▼
<YoloProvider theme={json}>
   │  deep-merges with defaultTheme
   ▼
resolveTheme() → CSS var map
   │
   ▼
<div data-yolo-provider style="--yolo-color-primary: #... ; ...">
   │
   ▼
Tailwind classes: bg-primary → var(--yolo-color-primary) ✓
```

The `<YoloProvider>` wrapper div injects all CSS variables as inline styles scoped to the subtree, so multiple providers with different themes can coexist on the same page.
