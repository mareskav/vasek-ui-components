import type { ComponentProps } from "react"
import { cn } from "./cn"

const SIZES = {
  display: "font-bold text-[clamp(2.5rem,1.75rem+3.4vw,4rem)] leading-[1.05] tracking-[-0.035em]",
  lg: "text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl sm:leading-tight",
  md: "text-lg font-semibold leading-snug tracking-[-0.01em]",
  sm: "text-sm font-semibold leading-normal"
}

export type HeadingProps = ComponentProps<"h2"> & {
  /** Level in the document outline; the look is set by `size`. */
  level?: 1 | 2 | 3 | 4
  size?: keyof typeof SIZES
}

/** Heading whose outline level and size are independent. */
export function Heading({ level = 2, size = "lg", className, ...props }: HeadingProps) {
  const Component = `h${level}` as const
  return (
    <Component className={cn("m-0 text-balance text-ui-text", SIZES[size], className)} {...props} />
  )
}
