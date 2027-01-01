import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { TextLink } from "./text-link"

describe("TextLink", () => {
  it("names an external link for screen readers when a label is given", () => {
    const html = renderToStaticMarkup(
      <TextLink external externalLabel="external site" href="https://example.com">
        Example
      </TextLink>
    )
    expect(html).toContain('<span class="sr-only"> (external site)</span>')
  })

  it("adds nothing to an internal link", () => {
    const html = renderToStaticMarkup(
      <TextLink externalLabel="external site" href="/">
        Home
      </TextLink>
    )
    expect(html).not.toContain("sr-only")
  })
})
