import { describe, it, expect } from "vitest";
import { parseTabs } from "./parse-tabs";

describe("parseTabs", () => {
  it("parses standard Title | URL format", () => {
    const input = "My Tab | https://example.com/page";
    const result = parseTabs(input);
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("My Tab");
    expect(result[0].url).toBe("https://example.com/page");
  });

  it("handles multiple lines", () => {
    const input = [
      "Tab One | https://example.com",
      "Tab Two | https://other.com",
    ].join("\n");
    const result = parseTabs(input);
    expect(result).toHaveLength(2);
  });

  it("skips blank lines", () => {
    const input = [
      "Tab One | https://example.com",
      "",
      "   ",
      "Tab Two | https://other.com",
    ].join("\n");
    const result = parseTabs(input);
    expect(result).toHaveLength(2);
  });

  it("skips chrome:// URLs", () => {
    const input = [
      "Extensions | chrome://extensions",
      "Real Tab | https://example.com",
    ].join("\n");
    const result = parseTabs(input);
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("Real Tab");
  });

  it("strips emoji prefixes from titles", () => {
    const input = "🎯 Important Tab | https://example.com";
    const result = parseTabs(input);
    expect(result[0].title).toBe("Important Tab");
  });

  it("handles lines without pipe delimiter (bare URL)", () => {
    const input = "https://example.com/page";
    const result = parseTabs(input);
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("example.com");
    expect(result[0].url).toBe("https://example.com/page");
  });

  it("skips malformed lines that are not URLs", () => {
    const input = [
      "just some random text",
      "Real Tab | https://example.com",
    ].join("\n");
    const result = parseTabs(input);
    expect(result).toHaveLength(1);
  });

  it("uses last pipe to handle pipes within titles", () => {
    const input =
      "Title with | pipe char | https://example.com";
    const result = parseTabs(input);
    expect(result[0].title).toBe("Title with | pipe char");
    expect(result[0].url).toBe("https://example.com");
  });

  it("auto-categorizes based on domain", () => {
    const input = [
      "Chat | https://claude.ai/chat/123",
      "Doc | https://docs.google.com/document/d/abc",
      "Video | https://www.youtube.com/watch?v=xyz",
    ].join("\n");
    const result = parseTabs(input);
    expect(result[0].category).toBe("claude");
    expect(result[1].category).toBe("google");
    expect(result[2].category).toBe("media");
  });

  it("uses domain as title when title is empty after stripping", () => {
    const input = " | https://example.com";
    const result = parseTabs(input);
    expect(result[0].title).toBe("example.com");
  });

  it("skips lines with invalid URLs after pipe", () => {
    const input = "Some Title | not-a-url";
    const result = parseTabs(input);
    expect(result).toHaveLength(0);
  });

  it("returns empty array for empty input", () => {
    expect(parseTabs("")).toHaveLength(0);
    expect(parseTabs("   \n\n  ")).toHaveLength(0);
  });
});
