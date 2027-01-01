"use client"

import { useEffect, useState } from "react"
import { Button, type ButtonProps } from "./button"

export type CopyButtonProps = Omit<ButtonProps, "children" | "onClick" | "asChild"> & {
  /** What goes to the clipboard. */
  text: string
  labels: { copy: string; copied: string; failed: string }
}

/** Copies a text and says for a while whether it worked. */
export function CopyButton({ text, labels, ...props }: CopyButtonProps) {
  const [result, setResult] = useState<{ state: "copied" | "failed" } | null>(null)

  // A new object for each press, so a second press starts the time again.
  useEffect(() => {
    if (!result) return
    const timer = setTimeout(() => setResult(null), 2500)
    return () => clearTimeout(timer)
  }, [result])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setResult({ state: "copied" })
    } catch {
      setResult({ state: "failed" })
    }
  }

  return (
    <Button onClick={copy} {...props}>
      <span aria-live="polite">{labels[result?.state ?? "copy"]}</span>
    </Button>
  )
}
