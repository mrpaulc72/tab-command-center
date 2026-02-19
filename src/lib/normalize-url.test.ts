import { describe, it, expect } from "vitest";
import { getDomain, normalizeUrl } from "./normalize-url";

describe("getDomain", () => {
  it("extracts hostname without www", () => {
    expect(getDomain("https://www.example.com/page")).toBe("example.com");
  });

  it("returns hostname as-is when no www", () => {
    expect(getDomain("https://claude.ai/chat")).toBe("claude.ai");
  });

  it("returns empty string for invalid URLs", () => {
    expect(getDomain("not-a-url")).toBe("");
  });
});

describe("normalizeUrl", () => {
  it("strips trailing slashes", () => {
    expect(normalizeUrl("https://example.com/")).toBe("example.com");
    expect(normalizeUrl("https://example.com/path/")).toBe("example.com/path");
  });

  it("strips www", () => {
    expect(normalizeUrl("https://www.example.com/page")).toBe(
      "example.com/page",
    );
  });

  it("preserves query params", () => {
    expect(normalizeUrl("https://example.com/page?q=test")).toBe(
      "example.com/page?q=test",
    );
  });

  it("normalizes identical URLs with different www/slash", () => {
    const a = normalizeUrl("https://www.example.com/page/");
    const b = normalizeUrl("https://example.com/page");
    expect(a).toBe(b);
  });

  it("returns original string for invalid URLs", () => {
    expect(normalizeUrl("not-a-url")).toBe("not-a-url");
  });
});
