/**
 * Your public site profile — edit this file to personalize the portfolio.
 * `astro.config.ts` reads `siteOrigin` + `siteBase` from here.
 *
 * ## GitHub Pages URL (project repo)
 * The live path is always: `https://<github-username>.github.io/<repo-name>/`
 * You cannot pick an arbitrary path — it must match the repository name on GitHub.
 *
 * To use a shorter URL (e.g. `.../portfolio/` instead of `.../Portfolio-Website/`):
 *   1. On GitHub: Repo → Settings → General → Repository name → rename (e.g. `portfolio`).
 *   2. Set `portfolioRepo` below to that exact name.
 *
 * Other options:
 *   - **Root site** `https://USER.github.io/` (no `/repo/`): create a repo named `USER.github.io`
 *     and host the site there with `portfolioRepo` + `siteBase` set to root (see below).
 *   - **Custom domain** (e.g. `www.yourdomain.com`): GitHub repo → Settings → Pages → Custom domain,
 *     add DNS records GitHub shows, then set `siteOrigin` to `https://www.yourdomain.com` and
 *     `siteBase` to `"/"`, and add a `public/CNAME` file (see GitHub Pages docs).
 */
export const siteOrigin = "https://jigyasabisht.github.io";

/** Must match the GitHub repository name — it becomes the site path: `/{portfolioRepo}/` */
export const portfolioRepo = "Portfolio-Website";

/** Astro `base` — same as GitHub Pages path `/{repo}/`. For a custom domain at site root, set `siteOrigin` and use `siteBase: "/"` (see comment block above). */
export const siteBase = `/${portfolioRepo}`;

export const person = {
  fullName: "Jigyasa Bisht",
  firstName: "Jigyasa",
  heroLines: ["jigyasa", "bisht"] as const,
  tagline:
    "Hi, I am Software Engineer building scalable, real-time digital experiences.",
  jobTitle: "Developer",
  keywords:
    "Jigyasa Bisht, developer, JAVA, Spring boot, web development, portfolio",
  twitterHandle: "" as string,
};

export const contactEmail = "jigyasabisht0789@gmail.com";

export const links = {
  githubUser: "jigyasabisht",
  portfolioRepo,
  linkedinSlug: "jigyasabisht",
  /** Your Medium profile (posts use full article URLs in `blogPosts`). */
  mediumProfileUrl: "https://medium.com/@jigyasabisht",
};

export type BlogPost = {
  title: string;
  /** Full Medium article URL */
  url: string;
  published?: string;
  summary?: string;
};

/** Top Medium articles for the portfolio (first three are shown). Swap each `url` for the real “Copy link” URL from Medium. */
export const blogPosts: BlogPost[] = [
  {
    title: "Building resilient APIs with Spring Boot",
    url: "https://medium.com/@jigyasabisht/building-resilient-apis-with-spring-boot",
    published: "Mar 2026",
    summary:
      "Patterns for validation, error handling, and testing services so production failures are rare and debuggable.",
  },
  {
    title: "PostgreSQL at scale: what actually mattered",
    url: "https://medium.com/@jigyasabisht/postgresql-at-scale-lessons",
    published: "Jan 2026",
    summary:
      "Indexing choices, connection pooling, and query plans that moved the needle on latency and cost.",
  },
  {
    title: "Shipping faster with Angular and a clear component model",
    url: "https://medium.com/@jigyasabisht/angular-component-model-shipping-faster",
    published: "Nov 2025",
    summary:
      "How we structured modules and state so features shipped with less rework and fewer regressions.",
  },
];

export const siteBrand = {
  defaultTitle: "Jigyasa Bisht",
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
  "I engineer systems built for scale, speed, and real-world complexity",

  "I focus on building robust backend systems, optimizing performance, and designing architectures that handle growth effortlessly.",

  "When I’m not coding, I write, play sports, and think in chess moves — always planning a few steps ahead.",
];

export const workExperience = [
  {
    title: "Senior Software Engineer",
    company: "Bajaj Finserv Direct Limited",
    dateRange: "March 2026 – Present",
    summary:
"Leading a team to build scalable microservices powering the Life Insurance buy journey, architecting APIs for lead, quote, and payment systems while optimizing performance using Redis caching and efficient data design."  },
  {
    title: "Software Engineer II",
    company: "Bajaj Finserv Direct Limited",
    dateRange: "Dec 2023 – Feb 2026",
    summary:
"Engineered 20+ microservices handling 10M+ monthly requests, built reusable payment routing systems, and developed headless, API-driven platforms powering multiple insurance journeys."    },
  {
    title: "Software Engineer II",
    company: "Bajaj Finserv Direct Limited",
    dateRange: "Jul 2023 – Dec 2023",
    summary:
"Revamped a 2000+ page platform with reusable components, improving performance and Core Web Vitals while managing end-to-end deployments with zero downtime."  },
];

/** `icon` is a Simple Icons slug for cdn.simpleicons.org (omit when no match). */
export const stackItems: { name: string; icon?: string }[] = [
  { name: "Java", icon: "openjdk" },
  { name: "Spring Boot", icon: "springboot" },
  { name: "Hibernate", icon: "hibernate" },
  { name: "Angular", icon: "angular" },
  { name: "React", icon: "react" },
  { name: "AEM" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "MongoDB", icon: "mongodb" },
  { name: "Redis", icon: "redis" },
  { name: "Kafka", icon: "apachekafka" },
  { name: "RabbitMQ", icon: "rabbitmq" },
  { name: "REST" },
  { name: "Docker", icon: "docker" },
  { name: "Kubernetes", icon: "kubernetes" },
  { name: "Postman", icon: "postman" },
  { name: "Git", icon: "git" },
  { name: "GitHub", icon: "github" },
  { name: "AI", icon: "huggingface" },
  { name: "Machine Learning", icon: "pytorch" },
  { name: "Python", icon: "python" },
];

export function productionHomeUrl(): string {
  const o = siteOrigin.replace(/\/$/, "");
  const b = siteBase === "/" ? "" : siteBase.replace(/\/$/, "");
  return b ? `${o}${b}/` : `${o}/`;
}

export function linkedinProfileUrl(): string {
  return `https://www.linkedin.com/in/${links.linkedinSlug}`;
}

export function mediumProfileUrl(): string {
  return links.mediumProfileUrl.replace(/\/$/, "");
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
