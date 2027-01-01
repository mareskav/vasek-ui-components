"use client"

import { useEffect, useRef, useState, type CSSProperties, type ComponentProps } from "react"
import { cn } from "./cn"

// Uneven pauses, so the text arrives like a chat answer and not like a typewriter.
const PAUSES = [120, 80, 170, 100, 140, 70]
const LINE_PAUSE = 600
const START = 400

type Chunk = { text: string; start: number; length: number }

/** Splits lines into words and words into chunks of a few letters, each with its time. */
function schedule(lines: readonly string[]): Chunk[][][] {
  let at = START
  let count = 0
  const timed: Chunk[][][] = []
  for (const line of lines) {
    if (timed.length > 0) at += LINE_PAUSE
    const words: Chunk[][] = []
    for (const word of line.split(" ")) {
      const chunks: Chunk[] = []
      for (const text of word.match(/.{1,3}/gu) ?? []) {
        const length = PAUSES[count++ % PAUSES.length]
        chunks.push({ text, start: at, length })
        at += length
      }
      words.push(chunks)
    }
    timed.push(words)
  }
  return timed
}

export type StreamedTextProps = Omit<ComponentProps<"span">, "children" | "ref"> & {
  lines: readonly string[]
  /** Pixels of the top of the window covered by a sticky header. */
  offsetTop?: number
}

/**
 * Lines that appear a few letters at a time, again after the reader has scrolled away and back.
 * The whole text is in the markup from the start. The motion needs `effects.css`.
 * The element around it, usually a heading, is the one watched for scrolling.
 */
export function StreamedText({ lines, offsetTop = 0, className, ...props }: StreamedTextProps) {
  const timed = schedule(lines)
  const last = timed.at(-1)?.at(-1)?.at(-1)
  const root = useRef<HTMLSpanElement>(null)
  const [replay, setReplay] = useState({ run: 0, held: false })

  useEffect(() => {
    const parent = root.current?.parentElement
    if (!parent) return
    // Out of sight the text is reset and held at its start, so nothing flashes on the way back.
    const observer = new IntersectionObserver(
      (entries) => {
        // Several records can arrive at once; the last one is the present.
        const entry = entries[entries.length - 1]
        if (!entry.isIntersecting) {
          setReplay((now) => (now.held ? now : { run: now.run + 1, held: true }))
        } else if (entry.isIntersecting) {
          setReplay((now) => (now.held ? { ...now, held: false } : now))
        }
      },
      { rootMargin: `-${offsetTop}px 0px 0px 0px`, threshold: 0 }
    )
    observer.observe(parent)
    return () => observer.disconnect()
  }, [offsetTop])

  return (
    <span
      ref={root}
      className={cn("contents", replay.held && "ui-stream-held", className)}
      {...props}
    >
      {timed.map((words, i) => (
        <span key={`${replay.run}-${i}`} className="block text-balance">
          {/* For screen readers; not selectable, so that copying gives the text once. */}
          <span className="sr-only select-none">{lines[i]} </span>
          <span aria-hidden="true">
            {words.map((chunks, w) => (
              <span key={w}>
                <span className="inline-block">
                  {chunks.map((chunk) => (
                    <span
                      key={chunk.start}
                      className={cn("ui-stream relative", chunk === last && "ui-stream-last")}
                      style={
                        {
                          "--ui-at": `${chunk.start}ms`,
                          "--ui-for": `${chunk.length}ms`
                        } as CSSProperties
                      }
                    >
                      {chunk.text}
                    </span>
                  ))}
                </span>{" "}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  )
}
