import { describe, expect, it } from "vitest";
import { projects, getProject, flagship } from "@/data/projects";
import { getService, services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { articles, getArticle, readingTime, slugify } from "@/data/blog";
import { mainNav, isActive } from "@/config/navigation";
import sitemap from "@/app/sitemap";

const unique = (xs: string[]) => new Set(xs).size === xs.length;

describe("content integrity", () => {
  it("has unique slugs everywhere", () => {
    expect(unique(projects.map((p) => p.slug))).toBe(true);
    expect(unique(services.map((s) => s.slug))).toBe(true);
    expect(unique(articles.map((a) => a.slug))).toBe(true);
  });

  it("features ClinicTurn as the flagship product", () => {
    expect(flagship.slug).toBe("clinicturn");
    expect(flagship.link?.href).toMatch(/^https:\/\/www\.clinicturn\.com/);
  });

  it("only links services to projects that exist", () => {
    for (const s of services) for (const slug of s.relatedProjects) expect(getProject(slug), `${s.slug} → ${slug}`).toBeDefined();
  });

  it("only links solutions to services, projects and articles that exist", () => {
    for (const s of solutions) {
      expect(getService(s.service), s.slug).toBeDefined();
      for (const slug of s.relatedProjects) expect(getProject(slug), `${s.slug} → ${slug}`).toBeDefined();
      if (s.relatedArticle) expect(getArticle(s.relatedArticle), s.slug).toBeDefined();
    }
  });

  it("gives every article a table of contents and a sane reading time", () => {
    for (const a of articles) {
      expect(a.body.some((b) => b.type === "h2")).toBe(true);
      expect(readingTime(a)).toBeGreaterThanOrEqual(1);
      expect(a.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("slugifies headings into URL-safe ids", () => {
    expect(slugify("Tools, not memory!")).toBe("tools-not-memory");
    expect(slugify("1. Chunk by meaning")).toBe("1-chunk-by-meaning");
  });
});

describe("navigation", () => {
  it("marks nested routes active but not home", () => {
    expect(isActive("/work/clinicturn", "/work")).toBe(true);
    expect(isActive("/work", "/")).toBe(false);
    expect(isActive("/", "/")).toBe(true);
    expect(isActive("/workshop", "/work")).toBe(false);
  });

  it("lists every page in the sitemap", () => {
    const urls = sitemap().map((e) => new URL(e.url).pathname);
    for (const n of mainNav) expect(urls).toContain(n.href);
    expect(urls).toContain("/work/clinicturn");
    expect(urls.length).toBe(1 + 5 + services.length + solutions.length + projects.length + articles.length);
  });
});

describe("portfolio coverage", () => {
  it("lists every portfolio project (34) with a bespoke mockup", () => {
    expect(projects).toHaveLength(34);
    for (const p of projects) expect(p.cover, p.slug).toBeTruthy();
  });
});

import { founder, team, teamFlow } from "@/data/home";

describe("team", () => {
  it("only references real people in the team flow", () => {
    const names = new Set([founder.name, ...team.map((m) => m.name)]);
    for (const step of teamFlow) for (const p of step.people) expect(names.has(p), p).toBe(true);
  });

  it("gives every member a role, experience, focus and skills", () => {
    for (const m of team) {
      expect(m.role).toBeTruthy();
      expect(m.experience).toMatch(/\d\+ yrs/);
      expect(m.focus.length).toBeGreaterThan(10);
      expect(m.skills.length).toBeGreaterThan(0);
    }
  });
});
