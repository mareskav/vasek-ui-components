import { Slot } from "radix-ui"
import type { ComponentProps } from "react"
import { cn } from "./cn"

const VARIANTS = {
  default: "bg-ui-panel text-ui-text border-ui-line",
  primary: "bg-ui-accent text-ui-on-accent border-ui-accent"
}

export type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof VARIANTS
  /** Style the single child (for example a link) instead of rendering a button. */
  asChild?: boolean
}

export function Button({ variant = "default", asChild, className, type, ...props }: ButtonProps) {
  const Component = asChild ? Slot.Root : "button"
  return (
    <Component
      // A button inside a form must not submit it by accident.
      type={asChild ? type : (type ?? "button")}
      className={cn(
        "inline-block rounded-lg border border-solid px-2.5 py-1.5 [font:inherit] no-underline cursor-pointer",
        "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-ui-accent focus-visible:outline-offset-2",
        "disabled:opacity-60 disabled:cursor-progress",
        VARIANTS[variant],
        className
      )}
      {...props}
    />
  )
}
