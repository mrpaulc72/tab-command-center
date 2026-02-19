export interface CategoryDef {
  label: string;
  color: string;
}

export const CATEGORIES: Record<string, CategoryDef> = {
  all: { label: "All Tabs", color: "#121010" },
  claude: { label: "Claude AI", color: "#FFB400" },
  google: { label: "Google Workspace", color: "#4285F4" },
  marketing: { label: "Marketing & Content", color: "#D43B2A" },
  dev: { label: "Dev & Automation", color: "#2D8A56" },
  crm: { label: "CRM & Business", color: "#7C3AED" },
  ai: { label: "AI Platforms", color: "#E87B35" },
  media: { label: "Media & Research", color: "#1A8A7D" },
  comms: { label: "Communications", color: "#C4342D" },
};

export const CATEGORY_KEYS = Object.keys(CATEGORIES);
