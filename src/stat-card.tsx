import type { ReactNode } from "react"
import { Card } from "./card"
import { cn } from "./cn"

export type StatCardProps = {
  label: ReactNode
  value: ReactNode
  detail?: ReactNode
  className?: string
}

/** Small panel with a label and the fact or number it names. */
export function StatCard({ label, value, detail, className }: StatCardProps) {
  return (
    <Card className={cn("min-w-0 rounded-xl px-5 py-4", className)}>
      <p className="m-0 text-[0.8125rem] leading-5 text-ui-muted">{label}</p>
      <p className="mt-0.5 mb-0 font-semibold tracking-[-0.01em] text-ui-text">{value}</p>
      {detail && <p className="mt-1 mb-0 text-xs text-ui-muted">{detail}</p>}
    </Card>
  )
}
