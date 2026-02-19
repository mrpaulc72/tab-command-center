import { useState, useMemo, useEffect, useRef, useCallback } from "react";

// ─── Brand DNA: full/REFIT Carbon Forge ──────────────────────────────────
const BRAND = {
  carbonCore: "#121010",
  forgeRed: "#D43B2A",
  forgeGold: "#FFB400",
  forgeDark: "#333130",
  ashWhite: "#F2F0EE",
  pureWhite: "#FFFFFF",
  echo: "#878E88",
  softGray: "#E5E3E0",
};

// ─── Category Definitions ────────────────────────────────────────────────
const CATEGORIES = {
  all:       { label: "All Tabs",            color: BRAND.carbonCore },
  claude:    { label: "Claude AI",           color: BRAND.forgeGold },
  google:    { label: "Google Workspace",    color: "#4285F4" },
  marketing: { label: "Marketing & Content", color: BRAND.forgeRed },
  dev:       { label: "Dev & Automation",    color: "#2D8A56" },
  crm:       { label: "CRM & Business",      color: "#7C3AED" },
  ai:        { label: "AI Platforms",         color: "#E87B35" },
  media:     { label: "Media & Research",     color: "#1A8A7D" },
  comms:     { label: "Communications",       color: "#C4342D" },
};

const STATUS_OPTIONS = [
  { value: "none",    label: "No Status",  color: "transparent", bg: "transparent" },
  { value: "active",  label: "Active",     color: "#2D8A56", bg: "#2D8A5612" },
  { value: "review",  label: "Review",     color: BRAND.forgeGold, bg: `${BRAND.forgeGold}15` },
  { value: "blocked", label: "Blocked",    color: BRAND.forgeRed, bg: `${BRAND.forgeRed}12` },
  { value: "done",    label: "Done",       color: BRAND.echo, bg: `${BRAND.echo}12` },
];

// ─── Default tabs (from original export) ─────────────────────────────────
const DEFAULT_TABS = [
  { title: "Soames Navarro - paul@fullrefit.com", url: "https://mail.google.com/mail/u/0/#inbox/FMfcgzQfBsnVqQJcxRqHKpSxVDgtdcXv?projector=1&messagePartId=0.2", cat: "google" },
  { title: "Inbox (74) - paul@practicalprompting.co", url: "https://mail.google.com/mail/u/2/#inbox", cat: "google" },
  { title: "Post Attendee - Zoom", url: "https://us06web.zoom.us/postattendee?mn=hnfaQA1UYg811ll36hlk_Px0kNNB6toLmXZO.N2mOqTIbeWL2CRTK", cat: "comms" },
  { title: "ChatGPT - Tracker FACTS FIRST Strategic Marketing", url: "https://chatgpt.com/g/g-p-67c6533754ec8191bab32ee13a7ed31b-tracker-facts-first-strategic-marketing-05-12-25/project", cat: "ai" },
  { title: "Superwhisper", url: "https://superwhisper.com/", cat: "ai" },
  { title: "Tracker Products Master Google Doc (MGD)", url: "https://docs.google.com/spreadsheets/d/1RGFfkAZ3SaT3JilBIEvasMB-u-eyRONpBshXUWKvfsc/edit?gid=1280726108#gid=1280726108", cat: "google" },
  { title: "Riverside.FM Studio", url: "https://riverside.com/dashboard/account/settings", cat: "media" },
  { title: "Render | The cloud for builders", url: "https://render.com/", cat: "dev" },
  { title: "Tracker Product Expert Bot (Fixed Tools) - n8n", url: "https://n8n-tp.onrender.com/workflow/vxIvZyp8cRSAH-saBm2xC", cat: "dev" },
  { title: "My Drive - Google Drive", url: "https://drive.google.com/drive/u/0/my-drive", cat: "google" },
  { title: "The Evidence Room Podcast - Conversation Topics", url: "https://docs.google.com/document/d/10akbpoOCkesd2EsUh_-GnifdSgVkEzePfBbIC8yWBEg/edit?tab=t.0#heading=h.qsni7hu7n0ff", cat: "google" },
  { title: "call-transcript-archive - Tracker Automations", url: "https://drive.google.com/drive/u/3/folders/1wUR1mJnivoWQ6-tJSXDi_ASWVCB2Ktnn", cat: "google" },
  { title: "Home - Zoho CRM", url: "https://one.zoho.com/zohoone/trackerproducts/home/cxapp-spaces/custom_space-1769204406997/crm/org39550224/tab/Home/begin", cat: "crm" },
  { title: "Apps SDK - OpenAI", url: "https://developers.openai.com/apps-sdk", cat: "dev" },
  { title: "ChatGPT", url: "https://chatgpt.com/", cat: "ai" },
  { title: "David Bragg Interview - Claude", url: "https://claude.ai/chat/8b15b3aa-5c7e-462b-9dec-45db64456e0c", cat: "claude" },
  { title: "Tracker Nexus | Knowledge Factory", url: "https://tracker-knowledgebase.netlify.app/", cat: "dev" },
  { title: "Tracker Products: Company Page Admin | LinkedIn", url: "https://www.linkedin.com/company/2674618/admin/dashboard/", cat: "marketing" },
  { title: "Wrike - Search: approve content", url: "https://www.wrike.com/workspace.htm?acc=189122#/search-results?filters=text%3Dapprove%253Bcontent&sidePanelItemId=4340477917&sortOrder=14&searchQuery=approve%20content&spaceId=-1", cat: "crm" },
  { title: "D3 TRACKER Social Posts - Generate Images - Make", url: "https://us1.make.com/256196/scenarios/4145041/edit", cat: "marketing" },
  { title: "TRACKER (Make) Social Posts: Content - Airtable", url: "https://airtable.com/appmQ2ZAUEwEdsm1q/tbluIAQpf6qxRcLss/viwFTzEVIvVHQBdzn?blocks=hide", cat: "marketing" },
  { title: "Home - Canva", url: "https://www.canva.com/", cat: "marketing" },
  { title: "D04 - Tracker Products AVM - Canva", url: "https://www.canva.com/design/DAHA2yiXSBY/2qKQjERnU1GwFrOYaYSe4g/edit", cat: "marketing" },
  { title: "January 2026 SEO Report - Gamma", url: "https://gamma.app/docs/January-2026-SEO-Report-cccjz8rphffojhn?mode=doc", cat: "marketing" },
  { title: "LinkedIn Campaign Performance - Gamma", url: "https://gamma.app/docs/LinkedIn-Campaign-Performance-q30qf84a01y5gtt?mode=doc", cat: "marketing" },
  { title: "Intuit QuickBooks - Invoice", url: "https://connect.intuit.com/t/scs-v1-8fd17b9bc7a147c7b30042c6c4ccea8df7a46510976444b1b790c8d7fb193f629815eda4fc8e475ebc603c1c6071728f", cat: "crm" },
  { title: "Stop Using ChatGPT Like Google - YouTube", url: "https://www.youtube.com/watch?v=0cgOGKH9ybI", cat: "media" },
  { title: "Security Advisory Search - ChatGPT", url: "https://chatgpt.com/c/69909c24-98e0-832f-bc91-7229336c03d1", cat: "ai" },
  { title: "Workflow Automation - n8n (Hostinger)", url: "https://n8n.srv1236743.hstgr.cloud/workflow/kHYIJaJOJa9Nf1f3", cat: "dev" },
  { title: "Claude Settings - Capabilities", url: "https://claude.ai/settings/capabilities", cat: "claude" },
  { title: "Find Airbnb owner contact information - Claude", url: "https://claude.ai/chat/7fa4b7a2-11ca-4ebe-a8f4-2ac7b44c1c68", cat: "claude" },
  { title: "Building a system interface with flowcharts - Claude", url: "https://claude.ai/chat/055078d4-1720-4d60-99ff-f882f685da23", cat: "claude" },
  { title: "Marketing Director Onboarding - Zoho Learn", url: "https://learn.zoho.com/portal/tracker-products-hub/course/marketing-director-onboarding", cat: "crm" },
  { title: "Life Command Center: Inbox - Airtable", url: "https://airtable.com/appdzLt2mcmC5Pb3y/tbl3bbH526xNhsinf/viw73KH1spzjVtejm?blocks=hide", cat: "dev" },
  { title: "FRED — Tab Capture to Airtable - n8n", url: "https://n8n.srv1236743.hstgr.cloud/workflow/kHYIJaJOJa9Nf1f3", cat: "dev" },
  { title: "Airtable Manual View Creation Guide (Perplexity)", url: "https://ppl-ai-file-upload.s3.amazonaws.com/web/direct-files/attachments/64403781/96b2ad94-9f61-421b-965c-8f8a1b000707/airtable-manual-view-creation-guide_26.02.16.md", cat: "ai" },
  { title: "n8n Tracker Products - Sign In", url: "https://n8n-tp.onrender.com/signin", cat: "dev" },
  { title: "Life Command Center build status - Claude", url: "https://claude.ai/chat/d954f336-c3af-4866-8287-fb8f16a85224", cat: "claude" },
  { title: "AI Naming Architect - Claude", url: "https://claude.ai/chat/4f003c81-b4aa-4a9b-bffd-05639f50bc89", cat: "claude" },
  { title: "Tracker Products Content Strategy Matrix - Sheets", url: "https://docs.google.com/spreadsheets/d/1neyUZuQrn92M7EZnKZM6SgkqXzQoQfY0blfo-pRFS2k/edit?gid=1554930432#gid=1554930432", cat: "google" },
  { title: "Claude skills execution - Claude", url: "https://claude.ai/chat/0d275e8d-6958-48f3-b5b5-6b8c89681350", cat: "claude" },
  { title: "Trigger.dev | AI agents and workflows", url: "https://trigger.dev/", cat: "dev" },
  { title: "SOW-MCP Project - Claude Project", url: "https://claude.ai/project/019c44e4-f255-7225-8aae-58d6aca24f50", cat: "claude" },
  { title: "API, Bot & License Key Tracker - Airtable", url: "https://airtable.com/appsYrNU2LL16V8Ze/tblNfVG32Ziwc0vHk/viwiA559rzdSuwLFw?blocks=hide", cat: "dev" },
  { title: "Airtable - Builder Hub (Token Creation)", url: "https://airtable.com/create/tokens/new", cat: "dev" },
  { title: "Universal MCP generator from documentation - Claude", url: "https://claude.ai/chat/bb9e7c80-5d16-480b-9172-69f0e04cd2cc", cat: "claude" },
  { title: "Meeting Analysis AI Practitioners Feb13 - Google Docs", url: "https://docs.google.com/document/d/1qiiV-Gyr3i_iAYhp7g5Aikqlt3IcgFDW/edit", cat: "google" },
  { title: "OpenClaw security analysis - Claude", url: "https://claude.ai/chat/6fbc92a8-f07c-403b-a00a-e93e75d09653", cat: "claude" },
  { title: "Perplexity - Claude skills research", url: "https://www.perplexity.ai/search/i-have-added-a-half-dozen-clau-_1sgFo2rS6ub8P5D4K4wJQ", cat: "ai" },
  { title: "Realtime Colors (Blue/Red theme)", url: "https://www.realtimecolors.com/?colors=1b1b1d-fafafa-354a5f-bf3a2b-c9a94f&fonts=Inter-Inter", cat: "media" },
  { title: "Untitled document - Google Docs", url: "https://docs.google.com/document/d/13Xuh3ZJGTGJMm3XnS7V_BztS8LCYGYZ0q13mS_rLG1Q/edit?tab=t.0", cat: "google" },
  { title: "Building a smart research engine - Claude", url: "https://claude.ai/chat/7d81e445-7985-4ff6-b4d5-82a1195fa016", cat: "claude" },
  { title: "Headless logo generation workflow - Claude", url: "https://claude.ai/chat/e442266b-88bd-4fc2-82c1-c6405d90b723", cat: "claude" },
  { title: "Life Organizer Coach Part 2 - Claude", url: "https://claude.ai/chat/12ec832b-2c2e-4960-a665-3442de487f5d", cat: "claude" },
  { title: "tracker-onboarding-tracks | Netlify", url: "https://app.netlify.com/projects/tracker-onboarding-tracks/overview", cat: "dev" },
  { title: "File and folder organization protocols - Claude", url: "https://claude.ai/chat/de731262-f8aa-448a-8482-2f415610c7e3", cat: "claude" },
  { title: "Attach Tracker Products St... - Claude", url: "https://claude.ai/chat/2c4a1d69-3877-4013-ad47-c40d76e1d53d", cat: "claude" },
  { title: "Searching past chats for logo design MCP - Claude", url: "https://claude.ai/chat/6bd51e90-1601-49db-a96b-8ab64375493b", cat: "claude" },
  { title: "PodMatch: Podcast Interview Matching", url: "https://podmatch.com/login", cat: "comms" },
  { title: "Comprehensive guide creation from transcript - Claude", url: "https://claude.ai/chat/13a4b5b4-1992-4515-8f3e-1d6f435fc164", cat: "claude" },
  { title: "AI Prompt Strategy for Business Naming - Docs", url: "https://docs.google.com/document/d/1qGlSSsbmqECs6anUoWF75LynNU_xvNCdXRbN4nzRk18/edit?tab=t.0", cat: "google" },
  { title: "NIST Evidence Standards Intelligence Brief - Docs", url: "https://docs.google.com/document/d/1Kda_bPvlch_mgAFkJt-pyb3gtSh-eZe3-SFnYiJWEA8/edit?tab=t.0", cat: "google" },
  { title: "Artifacts, Guides, Deep Research & GPTs - Airtable", url: "https://airtable.com/appymVGLv7bt0cNhY/tblDbiL5Ovr1Yr5UL/viwpnuInpbrX9aQs2?blocks=hide", cat: "dev" },
  { title: "Claude - New Chat", url: "https://claude.ai/new", cat: "claude" },
  { title: "Recraft - full/REFIT Brand Discovery - Claude", url: "https://claude.ai/chat/c06da032-8049-4cf0-bbe6-3e89597ca3f0", cat: "claude" },
  { title: "Realtime Colors (Dark Red theme)", url: "https://www.realtimecolors.com/?colors=121010-f2f0ee-333130-d43b2a-ffb400&fonts=Outfit-Outfit", cat: "media" },
  { title: "Recent - Google Drive", url: "https://drive.google.com/drive/u/0/recent", cat: "google" },
  { title: "50 Beautiful Website Color Schemes", url: "https://hookagency.com/blog/website-color-schemes-2020/", cat: "media" },
  { title: "Introducing GPT-5.3-Codex | OpenAI", url: "https://openai.com/index/introducing-gpt-5-3-codex/", cat: "ai" },
  { title: "Innotech - Awwwards SOTD", url: "https://www.awwwards.com/sites/innotech", cat: "media" },
  { title: "Elementor Developers Documentation", url: "https://developers.elementor.com/", cat: "dev" },
  { title: "Slack API: Practical Prompting App", url: "https://api.slack.com/apps/A0A972W7GAZ/event-subscriptions?success=1", cat: "dev" },
  { title: "Analysis of Tracker Products relationship - Claude", url: "https://claude.ai/chat/1c01548e-b3a2-4ffb-8f30-bfb378d719df", cat: "claude" },
  { title: "Slack Event Router - n8n", url: "https://n8n-tp.onrender.com/workflow/dM-P7s3JpRmaMgqOL35mM", cat: "dev" },
  { title: "Brand Colors and URL - ChatGPT", url: "https://chatgpt.com/c/6994c48d-5b50-832d-9f85-4e2cb64bb6b0", cat: "ai" },
  { title: "Loading project context for analysis - Claude", url: "https://claude.ai/chat/f88ed33b-502b-4bf5-9b34-38ff4a4ca8e8", cat: "claude" },
  { title: "Deep research prompt for property owner ID - Claude", url: "https://claude.ai/chat/c6d0f039-4d59-4eaa-b08d-bef630e331d8", cat: "claude" },
  { title: "Warp - Python CLI With Batch Addresses - Loom", url: "https://www.loom.com/share/8d2c4976d5af4767b757e88347763029", cat: "media" },
];

// ─── Helpers ─────────────────────────────────────────────────────────────
function getDomain(url) {
  try { return new URL(url).hostname.replace("www.", ""); }
  catch { return ""; }
}

function normalizeUrl(url) {
  try {
    const u = new URL(url);
    let path = u.pathname.replace(/\/+$/, "");
    return u.hostname.replace("www.", "") + path + u.search;
  } catch { return url; }
}

function autoCategory(url) {
  const d = getDomain(url);
  if (d.includes("claude.ai")) return "claude";
  if (d.includes("google.com") || d.includes("docs.google") || d.includes("drive.google") || d.includes("sheets.google")) return "google";
  if (d.includes("canva.com") || d.includes("gamma.app") || d.includes("linkedin.com") || d.includes("airtable.com") && url.includes("Social")) return "marketing";
  if (d.includes("chatgpt.com") || d.includes("openai.com") || d.includes("perplexity.ai") || d.includes("superwhisper")) return "ai";
  if (d.includes("n8n") || d.includes("render.com") || d.includes("netlify") || d.includes("trigger.dev") || d.includes("airtable.com") || d.includes("elementor") || d.includes("slack.com") || d.includes("api.slack")) return "dev";
  if (d.includes("zoho.com") || d.includes("wrike.com") || d.includes("intuit.com") || d.includes("quickbooks")) return "crm";
  if (d.includes("youtube.com") || d.includes("riverside") || d.includes("loom.com") || d.includes("awwwards") || d.includes("realtimecolors") || d.includes("hookagency")) return "media";
  if (d.includes("zoom.us") || d.includes("podmatch")) return "comms";
  return "dev";
}

function parseTabExport(text) {
  const lines = text.split("\n").filter(l => l.trim());
  const tabs = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    const pipeIdx = line.lastIndexOf(" | ");
    if (pipeIdx !== -1) {
      const title = line.substring(0, pipeIdx).replace(/^[▶️🛡️🚨🎯🛟🎨📄]+\s*/, "").trim();
      const url = line.substring(pipeIdx + 3).trim();
      if (url.startsWith("http") || url.startsWith("chrome://")) {
        tabs.push({ title: title || getDomain(url), url, cat: autoCategory(url) });
      }
    } else if (line.startsWith("http") || line.startsWith("chrome://")) {
      tabs.push({ title: getDomain(line), url: line, cat: autoCategory(line) });
    }
  }
  return tabs;
}

// ─── Storage wrapper ─────────────────────────────────────────────────────
const storage = {
  async get(key) {
    try {
      const r = await window.storage.get(key);
      return r ? JSON.parse(r.value) : null;
    } catch { return null; }
  },
  async set(key, val) {
    try {
      await window.storage.set(key, JSON.stringify(val));
    } catch (e) { console.error("Storage write failed:", e); }
  }
};

// ─── Main App ────────────────────────────────────────────────────────────
export default function TabCommandCenter() {
  const [tabs, setTabs] = useState([]);
  const [meta, setMeta] = useState({});
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedNote, setExpandedNote] = useState(null);
  const [sortBy, setSortBy] = useState("category");
  const [hideCompleted, setHideCompleted] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [importStatus, setImportStatus] = useState(null);
  const [showImport, setShowImport] = useState(false);
  const noteRef = useRef(null);
  const fileRef = useRef(null);
  const saveTimeout = useRef(null);

  // ── Load from storage on mount ──
  useEffect(() => {
    (async () => {
      const savedTabs = await storage.get("tcc-tabs");
      const savedMeta = await storage.get("tcc-meta");
      if (savedTabs && savedTabs.length > 0) {
        setTabs(savedTabs);
      } else {
        const deduped = [];
        const seen = new Set();
        for (const t of DEFAULT_TABS) {
          const norm = normalizeUrl(t.url);
          if (!seen.has(norm)) {
            seen.add(norm);
            deduped.push({ ...t, id: crypto.randomUUID() });
          }
        }
        setTabs(deduped);
      }
      if (savedMeta) setMeta(savedMeta);
      setLoading(false);
    })();
  }, []);

  // ── Debounced save ──
  const persistData = useCallback((newTabs, newMeta) => {
    if (saveTimeout.current) clearTimeout(saveTimeout.current);
    saveTimeout.current = setTimeout(async () => {
      await storage.set("tcc-tabs", newTabs);
      await storage.set("tcc-meta", newMeta);
    }, 400);
  }, []);

  const updateMeta = useCallback((tabId, field, value) => {
    setMeta(prev => {
      const next = { ...prev, [tabId]: { ...(prev[tabId] || {}), [field]: value } };
      persistData(tabs, next);
      return next;
    });
  }, [tabs, persistData]);

  const updateTabs = useCallback((newTabs) => {
    setTabs(newTabs);
    persistData(newTabs, meta);
  }, [meta, persistData]);

  // ── Import handler ──
  const handleImport = useCallback((text) => {
    const parsed = parseTabExport(text);
    if (parsed.length === 0) {
      setImportStatus({ type: "error", msg: "No valid tabs found in file." });
      return;
    }
    const existingUrls = new Set(tabs.map(t => normalizeUrl(t.url)));
    const newTabs = [];
    let dupeCount = 0;
    for (const t of parsed) {
      const norm = normalizeUrl(t.url);
      if (existingUrls.has(norm)) { dupeCount++; continue; }
      existingUrls.add(norm);
      newTabs.push({ ...t, id: crypto.randomUUID() });
    }
    if (newTabs.length > 0) {
      const merged = [...tabs, ...newTabs];
      updateTabs(merged);
      setImportStatus({ type: "success", msg: `Imported ${newTabs.length} new tab${newTabs.length !== 1 ? "s" : ""}. ${dupeCount} duplicate${dupeCount !== 1 ? "s" : ""} skipped.` });
    } else {
      setImportStatus({ type: "info", msg: `All ${dupeCount} tab${dupeCount !== 1 ? "s" : ""} already exist. No new imports.` });
    }
    setTimeout(() => setImportStatus(null), 5000);
  }, [tabs, updateTabs]);

  const handleFileUpload = useCallback((e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      handleImport(ev.target.result);
      setShowImport(false);
    };
    reader.readAsText(file);
    e.target.value = "";
  }, [handleImport]);

  // ── Filtering & Sorting ──
  const filteredTabs = useMemo(() => {
    let result = tabs;
    if (activeCategory !== "all") result = result.filter(t => t.cat === activeCategory);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(t =>
        t.title.toLowerCase().includes(q) ||
        getDomain(t.url).toLowerCase().includes(q) ||
        (meta[t.id]?.note || "").toLowerCase().includes(q)
      );
    }
    if (hideCompleted) result = result.filter(t => !meta[t.id]?.completed);
    if (sortBy === "domain") result = [...result].sort((a, b) => getDomain(a.url).localeCompare(getDomain(b.url)));
    else if (sortBy === "status") {
      const o = { active: 0, blocked: 1, review: 2, none: 3, done: 4 };
      result = [...result].sort((a, b) => (o[meta[a.id]?.status || "none"] ?? 3) - (o[meta[b.id]?.status || "none"] ?? 3));
    } else if (sortBy === "noted") {
      result = [...result].sort((a, b) => (meta[b.id]?.note ? 1 : 0) - (meta[a.id]?.note ? 1 : 0));
    } else if (sortBy === "completed") {
      result = [...result].sort((a, b) => (meta[a.id]?.completed ? 1 : 0) - (meta[b.id]?.completed ? 1 : 0));
    }
    return result;
  }, [tabs, activeCategory, searchQuery, hideCompleted, sortBy, meta]);

  const categoryCounts = useMemo(() => {
    const c = { all: tabs.length };
    tabs.forEach(t => { c[t.cat] = (c[t.cat] || 0) + 1; });
    return c;
  }, [tabs]);

  const stats = useMemo(() => ({
    total: tabs.length,
    noted: Object.values(meta).filter(m => m?.note?.trim()).length,
    active: Object.values(meta).filter(m => m?.status === "active").length,
    completed: Object.values(meta).filter(m => m?.completed).length,
  }), [tabs, meta]);

  const exportNotes = () => {
    let md = "# Tab Command Center — Export\n\n";
    md += `*Exported: ${new Date().toLocaleString()}*\n\n---\n\n`;
    tabs.forEach(t => {
      const m = meta[t.id] || {};
      if (m.note || m.status || m.completed) {
        md += `### ${m.completed ? "~~" : ""}${t.title}${m.completed ? "~~" : ""}\n`;
        md += `- **URL:** ${t.url}\n- **Category:** ${CATEGORIES[t.cat]?.label}\n`;
        if (m.status && m.status !== "none") md += `- **Status:** ${m.status}\n`;
        if (m.completed) md += `- **Completed:** Yes\n`;
        if (m.note) md += `- **Notes:** ${m.note}\n`;
        md += "\n";
      }
    });
    const blob = new Blob([md], { type: "text/markdown" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `tab-command-center-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
  };

  const resetAll = async () => {
    if (confirm("This will delete all tabs, notes, and statuses. Are you sure?")) {
      setTabs([]);
      setMeta({});
      await storage.set("tcc-tabs", []);
      await storage.set("tcc-meta", {});
    }
  };

  useEffect(() => {
    if (expandedNote !== null && noteRef.current) noteRef.current.focus();
  }, [expandedNote]);

  if (loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", backgroundColor: BRAND.ashWhite, fontFamily: "'Outfit', system-ui, sans-serif" }}>
        <div style={{ textAlign: "center", color: BRAND.echo }}>
          <div style={{ fontSize: "24px", marginBottom: "8px", color: BRAND.forgeRed }}>full<span style={{ color: BRAND.forgeRed }}>/</span>REFIT</div>
          <div>Loading Tab Command Center...</div>
        </div>
      </div>
    );
  }

  // ─── Render ────────────────────────────────────────────────────────────
  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: BRAND.ashWhite, fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "14px", color: BRAND.carbonCore }}>

      {/* ════ SIDEBAR ════ */}
      <aside style={{
        width: sidebarOpen ? 264 : 0, overflow: "hidden", transition: "width 0.2s ease",
        borderRight: `1px solid ${BRAND.softGray}`, backgroundColor: BRAND.pureWhite, flexShrink: 0, display: "flex", flexDirection: "column",
      }}>
        {/* Brand Header */}
        <div style={{ padding: "24px 20px 8px" }}>
          <div style={{ fontFamily: "'Outfit', system-ui", fontSize: "22px", letterSpacing: "-0.5px", marginBottom: "2px" }}>
            <span style={{ fontWeight: 400, color: BRAND.carbonCore }}>full</span>
            <span style={{ fontWeight: 400, color: BRAND.forgeRed }}>/</span>
            <span style={{ fontWeight: 700, color: BRAND.carbonCore, letterSpacing: "0.1em" }}>REFIT</span>
          </div>
          <div style={{ fontFamily: "'Outfit', system-ui", fontSize: "15px", fontWeight: 600, color: BRAND.carbonCore, letterSpacing: "-0.3px", marginTop: "4px" }}>
            Tab Command Center
          </div>
          <div style={{ fontSize: "12px", color: BRAND.echo, marginTop: "2px" }}>
            {stats.total} tabs tracked
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", padding: "12px 20px 16px" }}>
          {[
            { label: "NOTED", value: stats.noted, color: BRAND.forgeGold },
            { label: "ACTIVE", value: stats.active, color: "#2D8A56" },
            { label: "DONE", value: stats.completed, color: BRAND.echo },
            { label: "SHOWING", value: filteredTabs.length, color: BRAND.forgeRed },
          ].map(s => (
            <div key={s.label} style={{ backgroundColor: BRAND.ashWhite, borderRadius: "6px", padding: "10px 12px", border: `1px solid ${BRAND.softGray}` }}>
              <div style={{ fontSize: "20px", fontWeight: 700, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: "10px", color: BRAND.echo, fontWeight: 600, letterSpacing: "0.1em", marginTop: "1px" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Categories */}
        <nav style={{ flex: 1, overflowY: "auto", padding: "0 12px" }}>
          {Object.entries(CATEGORIES).map(([key, cat]) => {
            const isActive = activeCategory === key;
            return (
              <button key={key} onClick={() => setActiveCategory(key)} style={{
                display: "flex", alignItems: "center", width: "100%", padding: "9px 12px", marginBottom: "1px",
                borderRadius: "6px", border: "none", cursor: "pointer", fontFamily: "'Outfit', system-ui", fontSize: "13px", textAlign: "left",
                backgroundColor: isActive ? BRAND.ashWhite : "transparent", color: isActive ? BRAND.carbonCore : BRAND.echo, fontWeight: isActive ? 600 : 400,
                transition: "all 0.12s",
              }}
                onMouseOver={e => { if (!isActive) e.currentTarget.style.backgroundColor = `${BRAND.ashWhite}80`; }}
                onMouseOut={e => { if (!isActive) e.currentTarget.style.backgroundColor = "transparent"; }}
              >
                <span style={{ width: "8px", height: "8px", borderRadius: "2px", backgroundColor: cat.color, marginRight: "10px", flexShrink: 0 }} />
                <span style={{ flex: 1 }}>{cat.label}</span>
                <span style={{
                  backgroundColor: isActive ? BRAND.pureWhite : BRAND.ashWhite, color: BRAND.echo,
                  fontSize: "11px", padding: "1px 7px", borderRadius: "4px", fontWeight: 600,
                }}>{categoryCounts[key] || 0}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div style={{ padding: "12px 20px", borderTop: `1px solid ${BRAND.softGray}`, display: "flex", flexDirection: "column", gap: "6px" }}>
          <button onClick={() => setShowImport(true)} style={{
            width: "100%", padding: "9px", borderRadius: "6px", border: `1px solid ${BRAND.forgeRed}30`, backgroundColor: `${BRAND.forgeRed}08`,
            color: BRAND.forgeRed, cursor: "pointer", fontFamily: "'Outfit', system-ui", fontSize: "13px", fontWeight: 600,
          }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = `${BRAND.forgeRed}15`}
            onMouseOut={e => e.currentTarget.style.backgroundColor = `${BRAND.forgeRed}08`}
          >Import Tabs</button>
          <button onClick={exportNotes} style={{
            width: "100%", padding: "9px", borderRadius: "6px", border: `1px solid ${BRAND.softGray}`,
            backgroundColor: "transparent", color: BRAND.echo, cursor: "pointer", fontFamily: "'Outfit', system-ui", fontSize: "13px", fontWeight: 500,
          }}
            onMouseOver={e => { e.currentTarget.style.backgroundColor = BRAND.ashWhite; e.currentTarget.style.color = BRAND.carbonCore; }}
            onMouseOut={e => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = BRAND.echo; }}
          >Export Notes</button>
          <button onClick={resetAll} style={{
            width: "100%", padding: "6px", borderRadius: "6px", border: "none",
            backgroundColor: "transparent", color: BRAND.echo, cursor: "pointer", fontFamily: "'Outfit', system-ui", fontSize: "11px",
          }}
            onMouseOver={e => e.currentTarget.style.color = BRAND.forgeRed}
            onMouseOut={e => e.currentTarget.style.color = BRAND.echo}
          >Reset All Data</button>
        </div>
      </aside>

      {/* ════ MAIN CONTENT ════ */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Top Bar */}
        <header style={{
          display: "flex", alignItems: "center", gap: "10px", padding: "12px 24px", flexWrap: "wrap",
          borderBottom: `1px solid ${BRAND.softGray}`, backgroundColor: BRAND.pureWhite,
        }}>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{
            padding: "7px 10px", borderRadius: "6px", border: `1px solid ${BRAND.softGray}`,
            backgroundColor: "transparent", color: BRAND.echo, cursor: "pointer", fontSize: "14px", lineHeight: 1,
          }}>{sidebarOpen ? "◁" : "▷"}</button>

          <div style={{ flex: 1, maxWidth: "440px", position: "relative" }}>
            <input type="text" placeholder="Search tabs, domains, or notes..." value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{
                width: "100%", padding: "9px 14px 9px 36px", borderRadius: "6px", border: `1px solid ${BRAND.softGray}`,
                backgroundColor: BRAND.ashWhite, color: BRAND.carbonCore, fontFamily: "'Outfit', system-ui", fontSize: "13px", outline: "none",
              }}
              onFocus={e => e.target.style.borderColor = BRAND.forgeRed}
              onBlur={e => e.target.style.borderColor = BRAND.softGray}
            />
            <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: BRAND.echo, fontSize: "14px", pointerEvents: "none" }}>&#9740;</span>
          </div>

          <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{
            padding: "9px 12px", borderRadius: "6px", border: `1px solid ${BRAND.softGray}`,
            backgroundColor: BRAND.ashWhite, color: BRAND.echo, fontFamily: "'Outfit', system-ui", fontSize: "13px", cursor: "pointer", outline: "none",
          }}>
            <option value="category">Sort: Default</option>
            <option value="domain">Sort: Domain</option>
            <option value="status">Sort: Status</option>
            <option value="noted">Sort: Has Notes</option>
            <option value="completed">Sort: Completed</option>
          </select>

          {/* Completed Toggle */}
          <button onClick={() => setHideCompleted(!hideCompleted)} style={{
            padding: "9px 14px", borderRadius: "6px", border: `1px solid ${hideCompleted ? BRAND.forgeRed + "40" : BRAND.softGray}`,
            backgroundColor: hideCompleted ? `${BRAND.forgeRed}08` : "transparent",
            color: hideCompleted ? BRAND.forgeRed : BRAND.echo,
            fontFamily: "'Outfit', system-ui", fontSize: "13px", fontWeight: hideCompleted ? 600 : 400, cursor: "pointer", whiteSpace: "nowrap",
          }}>
            {hideCompleted ? "Showing Active Only" : "Hide Completed"}
          </button>
        </header>

        {/* Import Banner */}
        {importStatus && (
          <div style={{
            padding: "10px 24px", fontSize: "13px", fontWeight: 500,
            backgroundColor: importStatus.type === "success" ? "#2D8A5610" : importStatus.type === "error" ? `${BRAND.forgeRed}10` : `${BRAND.forgeGold}10`,
            color: importStatus.type === "success" ? "#2D8A56" : importStatus.type === "error" ? BRAND.forgeRed : BRAND.forgeGold,
            borderBottom: `1px solid ${BRAND.softGray}`,
          }}>
            {importStatus.msg}
          </div>
        )}

        {/* Import Modal */}
        {showImport && (
          <div style={{
            position: "fixed", inset: 0, backgroundColor: "rgba(18,16,16,0.3)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100,
          }} onClick={e => { if (e.target === e.currentTarget) setShowImport(false); }}>
            <div style={{
              backgroundColor: BRAND.pureWhite, borderRadius: "12px", padding: "32px", maxWidth: "520px", width: "90%",
              boxShadow: "0 20px 60px rgba(18,16,16,0.15)", border: `1px solid ${BRAND.softGray}`,
            }}>
              <h2 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "6px", color: BRAND.carbonCore }}>Import Browser Tabs</h2>
              <p style={{ fontSize: "13px", color: BRAND.echo, marginBottom: "20px", lineHeight: 1.5 }}>
                Upload a .txt file exported from your browser. The expected format is one tab per line:<br />
                <code style={{ fontSize: "12px", color: BRAND.forgeDark, backgroundColor: BRAND.ashWhite, padding: "2px 6px", borderRadius: "3px" }}>
                  Tab Title | https://url.com
                </code><br />
                Duplicates are automatically skipped.
              </p>
              <input ref={fileRef} type="file" accept=".txt,.csv,.md,.text" onChange={handleFileUpload} style={{ display: "none" }} />
              <div style={{ display: "flex", gap: "10px" }}>
                <button onClick={() => fileRef.current?.click()} style={{
                  flex: 1, padding: "12px", borderRadius: "6px", border: "none",
                  backgroundColor: BRAND.forgeRed, color: BRAND.pureWhite, fontFamily: "'Outfit', system-ui",
                  fontSize: "14px", fontWeight: 600, cursor: "pointer",
                }}>Choose File</button>
                <button onClick={() => setShowImport(false)} style={{
                  padding: "12px 20px", borderRadius: "6px", border: `1px solid ${BRAND.softGray}`,
                  backgroundColor: "transparent", color: BRAND.echo, fontFamily: "'Outfit', system-ui",
                  fontSize: "14px", cursor: "pointer",
                }}>Cancel</button>
              </div>
            </div>
          </div>
        )}

        {/* Tab Cards */}
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px" }}>
          {filteredTabs.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 20px", color: BRAND.echo }}>
              <div style={{ fontSize: "28px", marginBottom: "8px" }}>&#9740;</div>
              <div style={{ fontSize: "15px" }}>{tabs.length === 0 ? "No tabs yet. Import a tab export to get started." : "No tabs match your filters."}</div>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))", gap: "10px" }}>
              {filteredTabs.map(tab => {
                const catInfo = CATEGORIES[tab.cat] || CATEGORIES.all;
                const m = meta[tab.id] || {};
                const isCompleted = !!m.completed;
                const status = m.status || "none";
                const statusInfo = STATUS_OPTIONS.find(s => s.value === status);
                const hasNote = m.note?.trim();
                const isExpanded = expandedNote === tab.id;
                const domain = getDomain(tab.url);

                return (
                  <div key={tab.id} style={{
                    backgroundColor: BRAND.pureWhite, borderRadius: "8px",
                    border: `1px solid ${isExpanded ? BRAND.forgeRed + "40" : BRAND.softGray}`,
                    overflow: "hidden", transition: "border-color 0.12s, box-shadow 0.12s",
                    opacity: isCompleted ? 0.6 : 1,
                  }}
                    onMouseOver={e => { if (!isExpanded) e.currentTarget.style.borderColor = `${BRAND.softGray}00`; e.currentTarget.style.boxShadow = "0 2px 12px rgba(18,16,16,0.08)"; }}
                    onMouseOut={e => { if (!isExpanded) e.currentTarget.style.borderColor = BRAND.softGray; e.currentTarget.style.boxShadow = "none"; }}
                  >
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", padding: "14px 14px 8px" }}>
                      {/* Checkbox */}
                      <button onClick={() => { updateMeta(tab.id, "completed", !isCompleted); }} style={{
                        width: "20px", height: "20px", borderRadius: "4px", flexShrink: 0, marginTop: "1px", cursor: "pointer",
                        border: isCompleted ? "none" : `2px solid ${BRAND.softGray}`,
                        backgroundColor: isCompleted ? BRAND.forgeRed : "transparent",
                        display: "flex", alignItems: "center", justifyContent: "center", color: BRAND.pureWhite, fontSize: "12px", lineHeight: 1,
                      }}>
                        {isCompleted && "✓"}
                      </button>

                      {/* Favicon */}
                      <img src={`https://www.google.com/s2/favicons?domain=${domain}&sz=32`} alt=""
                        style={{ width: "18px", height: "18px", borderRadius: "3px", marginTop: "2px", flexShrink: 0 }}
                        onError={e => { e.target.style.display = "none"; }}
                      />

                      {/* Title & Meta */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <a href={tab.url} target="_blank" rel="noopener noreferrer" style={{
                          color: isCompleted ? BRAND.echo : BRAND.carbonCore, textDecoration: isCompleted ? "line-through" : "none",
                          fontSize: "13px", fontWeight: 500, lineHeight: 1.4,
                          display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
                        }}
                          onMouseOver={e => e.target.style.color = BRAND.forgeRed}
                          onMouseOut={e => e.target.style.color = isCompleted ? BRAND.echo : BRAND.carbonCore}
                        >{tab.title}</a>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "3px" }}>
                          <span style={{ fontSize: "11px", color: BRAND.echo }}>{domain}</span>
                          <span style={{
                            fontSize: "10px", color: catInfo.color, backgroundColor: `${catInfo.color}10`,
                            padding: "1px 6px", borderRadius: "3px", fontWeight: 600, letterSpacing: "0.04em",
                          }}>{catInfo.label}</span>
                        </div>
                      </div>

                      {/* Status Indicator */}
                      {status !== "none" && (
                        <span style={{
                          fontSize: "10px", color: statusInfo.color, backgroundColor: statusInfo.bg,
                          padding: "2px 7px", borderRadius: "3px", fontWeight: 600, flexShrink: 0, marginTop: "2px", letterSpacing: "0.06em",
                        }}>{statusInfo.label.toUpperCase()}</span>
                      )}
                    </div>

                    {/* Note Preview */}
                    {hasNote && !isExpanded && (
                      <div style={{ padding: "0 14px 6px 62px", fontSize: "12px", color: BRAND.echo, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontStyle: "italic" }}>
                        {m.note}
                      </div>
                    )}

                    {/* Expanded Editor */}
                    {isExpanded && (
                      <div style={{ padding: "0 14px 12px" }}>
                        <textarea ref={noteRef} value={m.note || ""}
                          onChange={e => updateMeta(tab.id, "note", e.target.value)}
                          placeholder="What were you working on? What's the next step?"
                          style={{
                            width: "100%", minHeight: "68px", padding: "10px 12px", borderRadius: "6px",
                            border: `1px solid ${BRAND.softGray}`, backgroundColor: BRAND.ashWhite, color: BRAND.carbonCore,
                            fontFamily: "'Outfit', system-ui", fontSize: "12px", lineHeight: 1.6, resize: "vertical", outline: "none",
                          }}
                          onFocus={e => e.target.style.borderColor = BRAND.forgeRed}
                          onBlur={e => e.target.style.borderColor = BRAND.softGray}
                        />
                        <div style={{ display: "flex", gap: "5px", marginTop: "8px", flexWrap: "wrap" }}>
                          {STATUS_OPTIONS.map(s => (
                            <button key={s.value} onClick={() => updateMeta(tab.id, "status", s.value)} style={{
                              padding: "4px 9px", borderRadius: "4px",
                              border: `1px solid ${status === s.value && s.color !== "transparent" ? s.color + "50" : BRAND.softGray}`,
                              backgroundColor: status === s.value ? s.bg : "transparent",
                              color: status === s.value ? (s.color !== "transparent" ? s.color : BRAND.echo) : BRAND.echo,
                              fontFamily: "'Outfit', system-ui", fontSize: "11px", cursor: "pointer", fontWeight: status === s.value ? 600 : 400,
                            }}>
                              {s.value !== "none" && <span style={{ display: "inline-block", width: "6px", height: "6px", borderRadius: "50%", backgroundColor: s.color, marginRight: "5px", verticalAlign: "middle" }} />}
                              {s.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Action Bar */}
                    <div style={{ display: "flex", borderTop: `1px solid ${BRAND.softGray}` }}>
                      <button onClick={() => setExpandedNote(isExpanded ? null : tab.id)} style={{
                        flex: 1, padding: "7px", border: "none", fontFamily: "'Outfit', system-ui",
                        backgroundColor: "transparent", color: isExpanded ? BRAND.forgeRed : hasNote ? BRAND.forgeGold : BRAND.echo,
                        fontSize: "11px", fontWeight: isExpanded || hasNote ? 600 : 400, cursor: "pointer", borderRight: `1px solid ${BRAND.softGray}`,
                      }}
                        onMouseOver={e => e.currentTarget.style.backgroundColor = BRAND.ashWhite}
                        onMouseOut={e => e.currentTarget.style.backgroundColor = "transparent"}
                      >
                        {isExpanded ? "Close" : hasNote ? "Edit Note" : "+ Note"}
                      </button>
                      <a href={tab.url} target="_blank" rel="noopener noreferrer" style={{
                        flex: 1, padding: "7px", textAlign: "center", color: BRAND.echo, textDecoration: "none",
                        fontSize: "11px", fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "center", gap: "4px",
                      }}
                        onMouseOver={e => { e.currentTarget.style.backgroundColor = BRAND.ashWhite; e.currentTarget.style.color = BRAND.forgeRed; }}
                        onMouseOut={e => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = BRAND.echo; }}
                      >
                        Open <span style={{ fontSize: "10px" }}>&#8599;</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
