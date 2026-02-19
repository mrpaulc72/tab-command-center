import { getDomain } from "./normalize-url";

export function autoCategory(url: string): string {
  const d = getDomain(url);

  if (d.includes("claude.ai")) return "claude";

  if (
    d.includes("google.com") ||
    d.includes("docs.google") ||
    d.includes("drive.google") ||
    d.includes("sheets.google")
  )
    return "google";

  if (
    d.includes("canva.com") ||
    d.includes("gamma.app") ||
    d.includes("linkedin.com") ||
    (d.includes("airtable.com") && url.includes("Social"))
  )
    return "marketing";

  if (
    d.includes("chatgpt.com") ||
    d.includes("openai.com") ||
    d.includes("perplexity.ai") ||
    d.includes("superwhisper")
  )
    return "ai";

  if (
    d.includes("n8n") ||
    d.includes("render.com") ||
    d.includes("netlify") ||
    d.includes("trigger.dev") ||
    d.includes("airtable.com") ||
    d.includes("elementor") ||
    d.includes("slack.com") ||
    d.includes("api.slack")
  )
    return "dev";

  if (
    d.includes("zoho.com") ||
    d.includes("wrike.com") ||
    d.includes("intuit.com") ||
    d.includes("quickbooks")
  )
    return "crm";

  if (
    d.includes("youtube.com") ||
    d.includes("riverside") ||
    d.includes("loom.com") ||
    d.includes("awwwards") ||
    d.includes("realtimecolors") ||
    d.includes("hookagency")
  )
    return "media";

  if (d.includes("zoom.us") || d.includes("podmatch")) return "comms";

  return "dev";
}
