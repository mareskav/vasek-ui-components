import { Slot } from "radix-ui"
import type { ComponentProps } from "react"
import { cn } from "./cn"

const VARIANTS = {
  default: "bg-ui-panel text-ui-text border-ui-line",
  primary: "bg-ui-accent text-ui-on-accent border-ui-accent"
}

const SIZES = {
  default: "inline-block px-2.5 py-1.5 [font:inherit]",
  // Main actions of a page: a 44px target with its own font size and a hover state.
  lg: cn(
    "inline-flex h-11 box-border items-center justify-center gap-2 px-5 py-0 text-[0.9375rem] font-medium active:translate-y-px",
    "[&_svg]:size-4 [&_svg]:flex-none hover:border-ui-accent motion-safe:transition-[background-color,border-color,box-shadow]",
    "hover:shadow-[0_6px_20px_-8px_color-mix(in_srgb,var(--ui-accent)_60%,transparent)]"
  )
}

export type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof VARIANTS
  size?: keyof typeof SIZES
  /** Style the single child (for example a link) instead of rendering a button. */
  asChild?: boolean
}

export function Button({
  variant = "default",
  size = "default",
  asChild,
  className,
  type,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot.Root : "button"
  return (
    <Component
      // A button inside a form must not submit it by accident.
      type={asChild ? type : (type ?? "button")}
      className={cn(
        "rounded-lg border border-solid no-underline cursor-pointer",
        "disabled:opacity-60 disabled:cursor-progress",
        SIZES[size],
        VARIANTS[variant],
        className
      )}
      {...props}
    />
  )
}
