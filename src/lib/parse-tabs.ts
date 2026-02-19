import { getDomain } from "./normalize-url";
import { autoCategory } from "./auto-category";

export interface ParsedTab {
  title: string;
  url: string;
  category: string;
}

export function parseTabs(text: string): ParsedTab[] {
  const lines = text.split("\n");
  const tabs: ParsedTab[] = [];

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;

    // Try "Title | URL" format — use lastIndexOf to handle pipes in titles
    // Also handle "| URL" (empty title with pipe at start)
    let pipeIdx = line.lastIndexOf(" | ");
    let pipeLen = 3;
    if (pipeIdx === -1 && line.startsWith("| ")) {
      pipeIdx = 0;
      pipeLen = 2;
    }
    if (pipeIdx !== -1) {
      const title = line
        .substring(0, pipeIdx)
        .replace(/^[\p{Emoji_Presentation}\p{Extended_Pictographic}]+\s*/u, "")
        .trim();
      const url = line.substring(pipeIdx + pipeLen).trim();

      // Skip chrome:// URLs
      if (url.startsWith("chrome://")) continue;

      if (url.startsWith("http://") || url.startsWith("https://")) {
        tabs.push({
          title: title || getDomain(url),
          url,
          category: autoCategory(url),
        });
      }
      continue;
    }

    // Bare URL on its own line
    if (line.startsWith("http://") || line.startsWith("https://")) {
      tabs.push({
        title: getDomain(line),
        url: line,
        category: autoCategory(line),
      });
    }
    // Lines without | and not a URL — skip (malformed)
  }

  return tabs;
}
