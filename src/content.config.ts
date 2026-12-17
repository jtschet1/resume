import { defineCollection } from "astro:content";
import { glob, file } from "astro/loaders";
import { z } from "astro/zod";

// Jobs: one Markdown file per role in src/content/experience/.
// The body holds the bullet points shown on each job's own page, /experience/<file-name>/.
const experience = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/experience" }),
  schema: z.object({
    role: z.string(),
    company: z.string(),
    companyUrl: z.string().optional(),
    location: z.string(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(), // leave out for a current role
    summary: z.string(), // one line, used on the home page
    tags: z.array(z.string()).default([]),
    // Big icon tiles on the Experience page: what the job is, at a glance (2-3 words each).
    highlights: z
      .array(z.object({ icon: z.enum(["plug", "agent", "server", "database", "pipeline", "cube", "road", "check", "code", "spark"]), label: z.string() }))
      .default([]),
  }),
});

// Projects: one Markdown file per project in src/content/projects/.
// Each gets its own page at /projects/<file-name>/.
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      years: z.string(), // e.g. "2024 – present"
      role: z.string().optional(), // e.g. "Solo project", "Built with a friend"
      status: z.enum(["live", "in progress", "archived"]).default("live"),
      callout: z.string().optional(), // a short highlighted note, e.g. "Coming to Steam · January 2027"
      url: z.string().optional(),
      repo: z.string().optional(),
      // where to get an app, and for what: { url, platforms: "Windows, Mac and Linux" }
      download: z.object({ url: z.string(), platforms: z.string() }).optional(),
      highlights: z.array(z.string()).default([]), // 2-4 short points shown in the showcase
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      featured: z.boolean().default(false),
      order: z.number().default(100), // lower comes first
    }),
});

const certifications = defineCollection({
  loader: file("./src/content/certifications.yaml"),
  schema: z.object({
    name: z.string(),
    issuer: z.string(),
    issued: z.coerce.date(),
    started: z.coerce.date().optional(),
    expires: z.coerce.date().optional(),
    url: z.string().optional(),
    icon: z.enum(["agent", "check", "code", "spark", "cap", "plug"]).default("cap"), // drawn in the badge's center
    courses: z
      .array(z.object({ name: z.string(), issued: z.coerce.date(), url: z.string().optional() }))
      .default([]),
  }),
});

const education = defineCollection({
  loader: file("./src/content/education.yaml"),
  schema: z.object({
    school: z.string(),
    degree: z.string(),
    honors: z.string().optional(),
    location: z.string(),
    start: z.number(),
    end: z.number().optional(),
  }),
});

export const collections = { experience, projects, certifications, education };
