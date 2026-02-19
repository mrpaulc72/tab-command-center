import { describe, it, expect } from "vitest";
import { autoCategory } from "./auto-category";

describe("autoCategory", () => {
  it("detects Claude AI", () => {
    expect(autoCategory("https://claude.ai/chat/123")).toBe("claude");
  });

  it("detects Google Workspace", () => {
    expect(autoCategory("https://docs.google.com/document/d/abc")).toBe(
      "google",
    );
    expect(autoCategory("https://drive.google.com/drive/my-drive")).toBe(
      "google",
    );
    expect(autoCategory("https://mail.google.com/mail")).toBe("google");
  });

  it("detects Marketing & Content", () => {
    expect(autoCategory("https://www.canva.com/design/abc")).toBe("marketing");
    expect(autoCategory("https://gamma.app/docs/report")).toBe("marketing");
    expect(autoCategory("https://www.linkedin.com/company/123")).toBe(
      "marketing",
    );
  });

  it("detects AI Platforms", () => {
    expect(autoCategory("https://chatgpt.com/c/abc")).toBe("ai");
    expect(autoCategory("https://www.perplexity.ai/search")).toBe("ai");
  });

  it("detects Dev & Automation", () => {
    expect(autoCategory("https://render.com/")).toBe("dev");
    expect(autoCategory("https://app.netlify.com/projects")).toBe("dev");
    expect(autoCategory("https://trigger.dev/")).toBe("dev");
  });

  it("detects CRM & Business", () => {
    expect(autoCategory("https://one.zoho.com/")).toBe("crm");
    expect(autoCategory("https://www.wrike.com/workspace")).toBe("crm");
  });

  it("detects Media & Research", () => {
    expect(autoCategory("https://www.youtube.com/watch?v=abc")).toBe("media");
    expect(autoCategory("https://www.loom.com/share/abc")).toBe("media");
  });

  it("detects Communications", () => {
    expect(autoCategory("https://us06web.zoom.us/meeting")).toBe("comms");
    expect(autoCategory("https://podmatch.com/login")).toBe("comms");
  });

  it("defaults to dev for unknown domains", () => {
    expect(autoCategory("https://unknown-site.com/page")).toBe("dev");
  });

  it("classifies airtable with Social in URL as marketing", () => {
    expect(
      autoCategory("https://airtable.com/app123/Social-Posts/view"),
    ).toBe("marketing");
  });

  it("classifies airtable without Social as dev", () => {
    expect(autoCategory("https://airtable.com/app123/Tasks/view")).toBe("dev");
  });
});
