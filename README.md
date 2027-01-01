# vasek-ui-components

Small React components on [Radix](https://www.radix-ui.com/) and Tailwind CSS 4: `Button`,
`Switch`, `Tabs`, `Card`, `Badge` and the `cn` class helper. Shipped as TypeScript source; the application
compiles it. Only generic components live here, with no application data or texts.

## Use

```sh
npm install github:mareskav/vasek-ui-components#<commit>
```

```css
@import "tailwindcss";
@import "vasek-ui-components/theme.css";
```

```tsx
import { Badge, Button, Card, Switch, Tabs } from "vasek-ui-components"
```

- `react`, `react-dom`, `radix-ui` and `tailwindcss` are peer dependencies.
- Colours come from the `--ui-*` variables in `theme.css`; override them to match the application.
- Components set their own border, background and padding, so they work with or without
  Tailwind's preflight. Without preflight keep `* { box-sizing: border-box }`.
- A Next.js application needs `transpilePackages: ["vasek-ui-components"]`.

## Develop

```sh
npm ci
npm run check    # format, lint, types, tests
```
