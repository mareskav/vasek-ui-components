import { Switch as SwitchPrimitive } from "radix-ui"
import type { ReactNode } from "react"
import { cn } from "./cn"

export type SwitchProps = {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  /** Accessible name; the visible text goes in `children`. */
  label: string
  disabled?: boolean
  busy?: boolean
  className?: string
  children?: ReactNode
}

/** On/off toggle with role="switch" and an optional visible state next to it. */
export function Switch(props: SwitchProps) {
  const { checked, onCheckedChange, label, disabled, busy, className, children } = props
  return (
    <label className={cn("inline-flex items-center gap-1.5 cursor-pointer text-[12px]", className)}>
      <SwitchPrimitive.Root
        aria-label={label}
        aria-busy={busy || undefined}
        checked={checked}
        disabled={disabled}
        onCheckedChange={onCheckedChange}
        className={cn(
          "flex-none relative w-9 h-5 m-0 p-0 rounded-full border border-solid cursor-pointer [transition:background_.15s]",
          "border-ui-line bg-[color-mix(in_srgb,var(--color-ui-muted)_40%,transparent)]",
          "data-[state=checked]:bg-ui-good data-[state=checked]:border-ui-good",
          "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-ui-accent focus-visible:outline-offset-2",
          "disabled:opacity-50 disabled:cursor-default"
        )}
      >
        <SwitchPrimitive.Thumb className="block absolute top-0.5 left-0.5 size-3.5 rounded-full bg-[#fff] shadow-[0_1px_2px_rgb(0_0_0/.4)] [transition:translate_.15s] data-[state=checked]:translate-x-4" />
      </SwitchPrimitive.Root>
      {children}
    </label>
  )
}
