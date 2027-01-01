import type { ComponentProps } from "react"
import { cn } from "./cn"

export type TextLinkProps = ComponentProps<"a"> & {
  /** Adds an arrow that says the link leaves the site. */
  external?: boolean
  /** Said by screen readers after the text of an external link, in the page's language. */
  externalLabel?: string
}

/** Accent-coloured link; the underline draws itself on hover and focus. */
export function TextLink({
  external,
  externalLabel,
  className,
  children,
  ...props
}: TextLinkProps) {
  return (
    <a
      className={cn(
        "group/link font-medium text-ui-accent no-underline",
        "bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[position:0_100%] bg-[size:0_1px]",
        "hover:bg-[size:100%_1px] focus-visible:bg-[size:100%_1px]",
        "motion-safe:transition-[background-size] motion-safe:duration-300",
        className
      )}
      {...props}
    >
      {children}
      {external && externalLabel && <span className="sr-only"> ({externalLabel})</span>}
      {external && <ArrowOut className="ml-1 group-hover/link:translate-x-0.5" />}
    </a>
  )
}

/** Decorative arrow used by links that leave the site. */
export function ArrowOut({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(
        "inline-block size-[0.7em] motion-safe:transition-transform motion-safe:duration-200",
        className
      )}
    >
      <path d="M3 9 9 3M4 3h5v5" />
    </svg>
  )
}
