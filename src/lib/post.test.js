import { describe, expect, it } from "vitest"
import { checkImage, excerpt, makePostId, plainText, readMinutes, slugify } from "./post"
import { friendlyError } from "./errors"

describe("makePostId", () => {
  const VALID = /^[a-z0-9][a-z0-9-]{0,35}$/

  it("fits Appwrite's id rules for a very long title", () => {
    const id = makePostId("This is a really long title that goes far beyond thirty six characters")
    expect(id).toMatch(VALID)
  })

  it("works when the title has no latin letters", () => {
    expect(makePostId("नमस्ते !!!")).toMatch(/^post-[a-z0-9]{6}$/)
  })

  it("never starts with a dash", () => {
    expect(makePostId("--- hello ---")).toMatch(/^hello-/)
  })

  it("gives two posts with the same title different ids", () => {
    expect(makePostId("Same title")).not.toBe(makePostId("Same title"))
  })
})

describe("text helpers", () => {
  it("slugify trims and joins words", () => {
    expect(slugify("  Hello, World!  ")).toBe("hello-world")
  })

  it("plainText strips tags and entities", () => {
    expect(plainText("<p>Tom &amp; Jerry&nbsp;<b>run</b></p>")).toBe("Tom & Jerry run")
  })

  it("plainText drops script and style contents", () => {
    expect(plainText("<p>hi</p><script>alert(1)</script><style>p{color:red}</style>")).toBe("hi")
  })

  it("excerpt cuts on a word and adds dots", () => {
    const text = excerpt("<p>one two three four five</p>", 12)
    expect(text).toBe("one two…")
  })

  it("readMinutes is at least 1", () => {
    expect(readMinutes("<p>short</p>")).toBe(1)
    expect(readMinutes(`<p>${"word ".repeat(600)}</p>`)).toBe(3)
  })
})

describe("checkImage", () => {
  it("needs a file", () => {
    expect(checkImage(undefined)).toMatch(/choose/)
  })

  it("rejects non images and big files", () => {
    expect(checkImage({ type: "application/pdf", size: 10 })).toMatch(/PNG/)
    expect(checkImage({ type: "image/png", size: 6 * 1024 * 1024 })).toMatch(/5 MB/)
  })

  it("accepts a normal image", () => {
    expect(checkImage({ type: "image/jpeg", size: 2000 })).toBe("")
  })
})

describe("friendlyError", () => {
  it("maps known Appwrite errors", () => {
    expect(friendlyError({ type: "user_invalid_credentials", message: "x" })).toBe("Wrong email or password.")
    expect(friendlyError({ type: "general_resource_blocked", message: "x" })).toMatch(/paused/)
  })

  it("handles network failures", () => {
    expect(friendlyError(new TypeError("Failed to fetch"))).toMatch(/internet/)
  })

  it("falls back to the server message", () => {
    expect(friendlyError({ type: "something_new", message: "Server said no" })).toBe("Server said no")
  })
})
