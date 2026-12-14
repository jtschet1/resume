import { getCollection } from "astro:content";

/** Prefix a site-relative path with the deploy base (e.g. /resume/). */
export function url(path = ""): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
  return base + path.replace(/^\//, "");
}

/** "Jan 2023" */
export function monthYear(d: Date): string {
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
}

/** "Jan 2023 – Present" */
export function range(start: Date, end?: Date): string {
  return `${monthYear(start)} – ${end ? monthYear(end) : "Present"}`;
}

/** "2 yrs 3 mos", counted the way LinkedIn does (inclusive of the start month). */
export function duration(start: Date, end?: Date): string {
  const e = end ?? new Date();
  let months = (e.getUTCFullYear() - start.getUTCFullYear()) * 12 + (e.getUTCMonth() - start.getUTCMonth());
  if (!end) months += 1;
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
  if (m) parts.push(`${m} mo${m > 1 ? "s" : ""}`);
  return parts.join(" ") || "1 mo";
}

export async function getJobs() {
  return (await getCollection("experience")).sort((a, b) => +b.data.start - +a.data.start);
}
export async function getProjects() {
  return (await getCollection("projects")).sort((a, b) => a.data.order - b.data.order);
}
export async function getCerts() {
  return (await getCollection("certifications")).sort((a, b) => +b.data.issued - +a.data.issued);
}
/** Whole years since the first job started. */
export async function yearsOfExperience() {
  const jobs = await getJobs();
  const first = Math.min(...jobs.map((j) => +j.data.start));
  return Math.floor((Date.now() - first) / (365.25 * 24 * 3600 * 1000));
}
