# vasek-ui-components

Small React components on [Radix](https://www.radix-ui.com/) and Tailwind CSS 4. Shipped as
TypeScript source; the application compiles it. Only generic components live here, with no
application data or texts.

| Components                                                                                                                     | Purpose                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| `Button`, `Switch`, `Tabs`, `ThemeToggle`                                                                                      | controls; `Button` has `size="lg"` for the main actions of a page                        |
| `Card`, `ProjectCard`, `StatCard`, `Badge`, `Tag`                                                                              | panels and labels: `Badge` for a status, `Tag` for a keyword                             |
| `Container`, `Section`, `Heading`, `SiteHeader`, `SiteFooter`, `NavLink`, `SectionNav`, `SegmentedNav`, `SkipLink`, `TextLink` | page layout and navigation; `SectionNav` highlights the section being read               |
| `StreamedText`, `CopyButton`, `PointerGlow`                                                                                    | headline that arrives like a chat answer; copy to clipboard; light that trails the mouse |
| `SplitView`                                                                                                                    | two layers with a seam one can drag; needs `effects.css`                                 |
| `Reveal`, `Backdrop`, `Skeleton`, `Typewriter`                                                                                 | light motion, needs `effects.css`                                                        |
| `cn`, `themeScript`                                                                                                            | class helper; inline script that sets the theme before the first paint                   |

`StreamedText`, `PointerGlow` and the `aurora` backdrop need `effects.css`. Render
`PointerGlow` after `Backdrop`, which would otherwise cover it. Their variables:

- `--ui-glow-1` to `--ui-glow-4`, `--ui-glow-opacity`, `--ui-glow-size`, `--ui-glow-x`,
  `--ui-glow-y`
- `--ui-aurora-1a` to `--ui-aurora-3c`, `--ui-backdrop-strength`

The default strengths are low on purpose. Check the contrast of your text after raising them.

## Use

```sh
npm install github:mareskav/vasek-ui-components#<commit>
```

```css
@import "tailwindcss";
@import "vasek-ui-components/theme.css";
@import "vasek-ui-components/effects.css"; /* optional motion */
```

```tsx
import { Badge, Button, Card, Switch, Tabs } from "vasek-ui-components"
```

- `react`, `react-dom`, `radix-ui` and `tailwindcss` are peer dependencies.
- Colours come from the `--ui-*` variables in `theme.css`; override them to match the application.
- The theme follows the system. `data-theme="light"` or `"dark"` on `<html>` wins over it;
  `ThemeToggle` sets the attribute and `themeScript()`, inlined in `<head>`, restores it.
  `themeScript("dark")` starts dark regardless of the system.
- `effects.css` has no script. Unsupported browsers and `prefers-reduced-motion` get the
  finished state.
- Components set their own border, background and padding, so they work with or without
  Tailwind's preflight. Without preflight keep `* { box-sizing: border-box }`.
- A Next.js application needs `transpilePackages: ["vasek-ui-components"]`.

## Develop

```sh
npm ci
npm run check    # format, lint, types, tests
```
