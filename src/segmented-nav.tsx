import type { ComponentProps, ReactNode } from "react"
import { cn } from "./cn"

export type SegmentedNavItem = Omit<ComponentProps<"a">, "children" | "title"> & {
  href: string
  title: ReactNode
  /** Marks the current page. */
  active?: boolean
}

export type SegmentedNavProps = {
  /** Accessible name of the navigation. */
  label: string
  items: SegmentedNavItem[]
  /** Below the `sm` breakpoint show only the items one can switch to. */
  compact?: boolean
  className?: string
}

/** Joined links that switch between a few views or languages of the same page. */
export function SegmentedNav({ label, items, compact, className }: SegmentedNavProps) {
  return (
    <nav
      aria-label={label}
      className={cn(
        "inline-flex rounded-lg border border-solid border-ui-line p-0.5",
        "bg-[color-mix(in_srgb,var(--ui-muted)_7%,transparent)]",
        className
      )}
    >
      {items.map(({ title, active, className: itemClassName, ...item }) => (
        <a
          key={item.href}
          aria-current={active ? "page" : undefined}
          className={cn(
            "inline-flex h-8 items-center gap-2 rounded-md px-2.5 text-[0.8125rem] font-semibold no-underline motion-safe:transition-colors",
            active
              ? "bg-[color-mix(in_srgb,var(--ui-accent)_16%,transparent)] text-ui-text shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--ui-accent)_28%,transparent)]"
              : "text-ui-muted hover:bg-[color-mix(in_srgb,var(--ui-muted)_12%,transparent)] hover:text-ui-text",
            active && compact && "max-sm:hidden",
            itemClassName
          )}
          {...item}
        >
          {title}
        </a>
      ))}
    </nav>
  )
}
