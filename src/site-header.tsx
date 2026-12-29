import type { ComponentProps, ReactNode } from "react"
import { cn } from "./cn"
import { Container } from "./container"

export type SiteHeaderProps = Omit<ComponentProps<"header">, "children"> & {
  brand: ReactNode
  /** Accessible name of the navigation. */
  navLabel: string
  /** `NavLink` items or a `SectionNav`. */
  children: ReactNode
  /** Controls at the end of the bar, such as a language link or `ThemeToggle`. */
  actions?: ReactNode
}

/**
 * Sticky top bar. With `effects.css` it is transparent at the top of the page and gets its
 * background and line once the page scrolls.
 */
export function SiteHeader({
  brand,
  navLabel,
  actions,
  className,
  children,
  ...props
}: SiteHeaderProps) {
  return (
    <header
      className={cn(
        "ui-site-header sticky top-0 z-40 border-0 border-b border-solid border-ui-line backdrop-blur-md",
        "bg-[color-mix(in_srgb,var(--ui-bg)_85%,transparent)]",
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,color-mix(in_srgb,var(--ui-accent)_45%,transparent),transparent)]"
      />
      <Container className="relative flex h-16 items-center gap-1 sm:gap-3">
        {brand}
        <nav
          aria-label={navLabel}
          className="ml-auto flex items-center sm:gap-1 md:absolute md:left-1/2 md:ml-0 md:-translate-x-1/2"
        >
          {children}
        </nav>
        {actions && <div className="-mr-2.5 flex items-center sm:gap-1 md:ml-auto">{actions}</div>}
      </Container>
    </header>
  )
}

export type NavLinkProps = ComponentProps<"a"> & {
  /** `page` for the current page, `location` for the current section of the page. */
  active?: "page" | "location" | false
}

/** Link for `SiteHeader`. Icons before the text show from the `md` breakpoint up. */
export function NavLink({ active, className, ...props }: NavLinkProps) {
  return (
    <a
      aria-current={active || undefined}
      className={cn(
        "inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-xl px-1.5 text-[0.8125rem] no-underline sm:px-3 sm:text-sm md:px-4",
        "[&>svg]:size-4 [&>svg]:flex-none max-md:[&>svg]:hidden motion-safe:transition-[color,background-color,box-shadow] motion-safe:duration-300",
        active
          ? "bg-[color-mix(in_srgb,var(--ui-accent)_12%,transparent)] text-ui-text shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--ui-accent)_26%,transparent)]"
          : "text-[color-mix(in_srgb,var(--ui-text)_78%,transparent)] hover:bg-[color-mix(in_srgb,var(--ui-accent)_9%,transparent)] hover:text-ui-text",
        className
      )}
      {...props}
    />
  )
}

export type SkipLinkProps = ComponentProps<"a">

/** First link of a page, visible only on focus; `href` points at the main content. */
export function SkipLink({ className, ...props }: SkipLinkProps) {
  return (
    <a
      className={cn(
        "sr-only no-underline focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50",
        "focus:rounded-lg focus:bg-ui-accent focus:px-4 focus:py-2 focus:text-ui-on-accent",
        className
      )}
      {...props}
    />
  )
}

export type SiteFooterProps = ComponentProps<"footer">

/** Page footer in the style of `SiteHeader`; the content sits in a wrapping row. */
export function SiteFooter({ className, children, ...props }: SiteFooterProps) {
  return (
    <footer
      className={cn(
        "relative mt-auto border-0 border-t border-solid border-ui-line text-sm text-ui-muted",
        "bg-[color-mix(in_srgb,var(--ui-bg)_70%,transparent)]",
        className
      )}
      {...props}
    >
      <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-8">
        {children}
      </Container>
    </footer>
  )
}
