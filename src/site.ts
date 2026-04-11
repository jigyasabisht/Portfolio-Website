/**
 * Your public site profile — edit this file to personalize the portfolio.
 * Keep `siteOrigin` + `siteBase` in sync with `astro.config.ts`.
 *
 * GitHub Pages (project site): siteOrigin = https://YOUR_USERNAME.github.io,
 * siteBase = /REPO_NAME (leading slash, no trailing slash).
 * Custom domain at root: set siteBase to "/".
 */
export const siteOrigin = "https://yourusername.github.io";
export const siteBase = "/personal-portfolio";

export const person = {
  fullName: "Your Name",
  firstName: "Your",
  heroLines: ["your", "name"] as const,
  tagline:
    "Short line about what you build — stack, focus areas, and what you care about in product and engineering.",
  jobTitle: "Developer",
  keywords:
    "Your Name, developer, TypeScript, Astro, web development, portfolio",
  twitterHandle: "" as string,
};

export const contactEmail = "you@example.com";

export const links = {
  githubUser: "yourusername",
  portfolioRepo: "personal-portfolio",
  linkedinSlug: "your-linkedin-slug",
};

export const siteBrand = {
  defaultTitle: "Your Name",
  ogSiteName: "Portfolio",
  description:
    "Personal portfolio — projects, stack, and contact. Built with Astro.",
};

export const consoleEasterEgg = {
  initLabel: "> portfolio.init()",
  tagline: "Thanks for opening the console — happy hacking.",
  detailLines: [
    "Stack: TypeScript, Astro, modern CSS.",
    "",
    "Looking at the source? Good instinct.",
    `https://github.com/${links.githubUser}/${links.portfolioRepo}`,
  ],
};

export const schema = {
  knowsAbout: [
    "TypeScript",
    "JavaScript",
    "Web development",
    "Astro",
    "React",
    "UI engineering",
  ],
};

export const contributionUsername = links.githubUser;

export const aboutParagraphs = [
  "Edit this copy in `src/site.ts` to describe your background, what you ship, and what you want people to remember.",
  "Projects and ordering live in `src/content/projects` as Markdown with frontmatter — no layout changes required.",
];

export const highlights = [
  {
    metric: "01",
    label: "One config file (`src/site.ts`) drives branding, links, and on-page metrics.",
  },
  {
    metric: "Astro",
    label: "Static-first output for fast loads and simple GitHub Pages hosting.",
  },
  {
    metric: "OSS",
    label: "Optional GitHub URLs on project cards for build-time star counts.",
  },
];

export const building = [
  {
    name: "Your next project",
    description: "Replace this list in `src/site.ts` with what you are actively shipping.",
    status: "active",
  },
  {
    name: "Content refresh",
    description: "Add case studies under `src/content/projects` — frontmatter drives the grid.",
    status: "active",
  },
];

export const stackItems = [
  { name: "TypeScript", icon: "typescript" },
  { name: "JavaScript", icon: "javascript" },
  { name: "Astro", icon: "astro" },
  { name: "React", icon: "react" },
  { name: "HTML/CSS", icon: "html5" },
  { name: "Node.js", icon: "nodedotjs" },
  { name: "Vite", icon: "vite" },
  { name: "Git", icon: "git" },
  { name: "GitHub Actions", icon: "githubactions" },
  { name: "Docker", icon: "docker" },
] as const;

export function productionHomeUrl(): string {
  const o = siteOrigin.replace(/\/$/, "");
  const b = siteBase === "/" ? "" : siteBase.replace(/\/$/, "");
  return b ? `${o}${b}/` : `${o}/`;
}

export function linkedinProfileUrl(): string {
  return `https://www.linkedin.com/in/${links.linkedinSlug}`;
}

export function githubProfileUrl(): string {
  return `https://github.com/${links.githubUser}`;
}

export function githubPortfolioSourceUrl(): string {
  return `https://github.com/${links.githubUser}/${links.portfolioRepo}`;
}

export function gmailComposeUrl(params: {
  to: string;
  subject: string;
  body: string;
}): string {
  const u = new URL("https://mail.google.com/mail/");
  u.searchParams.set("view", "cm");
  u.searchParams.set("fs", "1");
  u.searchParams.set("to", params.to);
  u.searchParams.set("su", params.subject);
  u.searchParams.set("body", params.body);
  return u.toString();
}
