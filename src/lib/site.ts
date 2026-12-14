// Site-wide settings: change your details here.
export const site = {
  name: "Johann Tschetter",
  role: "Software Engineer",
  tagline:
    "I build backend systems and AI tooling: Python microservices, MCP servers, agent workflows and the data pipelines underneath them.",
  description:
    "Johann Tschetter is a software engineer building Python microservices, MCP servers, AI agent workflows and data pipelines.",
  email: "johannctschetter@proton.me",
  github: "https://github.com/jtschet1",
  linkedin: "https://www.linkedin.com/in/johann-tschetter",
  resumePdf: "JohannTschetterResume.pdf",
};

export const nav = [
  { href: "about/", label: "About" },
  { href: "experience/", label: "Experience" },
  { href: "projects/", label: "Projects" },
  { href: "certifications/", label: "Certifications" },
];

// Shown on the About page. Group names and items are free text.
export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "SQL", "TypeScript", "C#", "HTML / CSS"] },
  { group: "AI & agents", items: ["MCP / FastMCP", "LangGraph", "LangChain", "Agent workflows", "Claude Code", "Machine learning"] },
  { group: "Backend & data", items: ["FastAPI", "PostgreSQL", "SQLite / D1", "ETL pipelines", "REST APIs"] },
  { group: "Infrastructure", items: ["Docker", "Kubernetes", "Helm", "GitLab CI", "GitHub Actions", "Cloudflare Workers"] },
  { group: "Frontend", items: ["SvelteKit", "Astro"] },
];
