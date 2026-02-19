import { CATEGORIES } from "./categories";
import type { Tab, TabMeta } from "../types/database";

export function exportAsMarkdown(
  tabs: Tab[],
  meta: Record<string, TabMeta>,
): string {
  let md = "# Tab Command Center — Export\n\n";
  md += `*Exported: ${new Date().toLocaleString()}*\n\n---\n\n`;

  for (const tab of tabs) {
    const m = meta[tab.id];
    const isCompleted = m?.completed;
    const title = isCompleted ? `~~${tab.title}~~` : tab.title;

    md += `### ${title}\n`;
    md += `- **URL:** ${tab.url}\n`;
    md += `- **Category:** ${CATEGORIES[tab.category]?.label ?? tab.category}\n`;

    if (m?.status && m.status !== "none") {
      md += `- **Status:** ${m.status}\n`;
    }
    if (isCompleted) {
      md += `- **Completed:** Yes\n`;
    }
    if (m?.note?.trim()) {
      md += `- **Notes:** ${m.note}\n`;
    }
    md += "\n";
  }

  return md;
}

export function downloadMarkdown(content: string, filename: string) {
  const blob = new Blob([content], { type: "text/markdown" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}
