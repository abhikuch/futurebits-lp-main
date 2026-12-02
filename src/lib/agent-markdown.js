import { BLOG_POSTS } from "@/content/blog";
import { getAboutMarkdown } from "@/content/about";
import {
  HOME_BELIEFS,
  HOME_CLOSE,
  HOME_FAQ,
  HOME_FIT,
  HOME_HERO,
  HOME_OFFERS,
  HOME_PROOF,
  HOME_TRACKS,
  HOME_TRACKS_INTRO,
  HOME_WORK,
  getHomeQuotes,
} from "@/content/home";
import { FREE_RESOURCES } from "@/content/link-building";
import { SERVICE_CATEGORIES, SERVICES } from "@/content/services";
import { COMPANY, ROUTES, SITE_URL } from "@/config/site";
import { getGulfPage, getGulfPageKeyForPath, GULF } from "@/content/gulf";
import {
  getUaePage,
  getUaePageKeyForPath,
  getUaeServiceCopy,
  parseUaeServicePath,
  UAE,
} from "@/content/uae";
import { getUaeServiceLandingBySlugs } from "@/content/uae-service-landings";

const ROUTE_LIST = Object.values(ROUTES);

const RESOURCE_PAGES = [
  {
    path: "/resources/ux-audit-checklist",
    title: "Website UX Audit Checklist",
    description:
      "Free UX audit checklist for product teams evaluating signup, navigation, and conversion flows.",
  },
];

/**
 * @param {string} pathname
 */
export function normalizePath(pathname) {
  if (!pathname || pathname === "/") return "/";
  const trimmed = pathname.replace(/\/+$/, "") || "/";
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

/**
 * @param {string} path
 */
function routeMarkdown(path) {
  const route = ROUTE_LIST.find((item) => item.path === path);
  if (!route) return null;

  if (path === ROUTES.about.path) {
    return getAboutMarkdown({
      title: route.title,
      description: route.description,
      siteUrl: SITE_URL,
      path: route.path,
    });
  }

  const lines = [
    `# ${route.title}`,
    "",
    route.description,
    "",
    `Canonical URL: ${SITE_URL}${route.path}`,
    "",
    "## Related links",
    `- [AI & Automation](${SITE_URL}${ROUTES.ai.path})`,
    `- [Design](${SITE_URL}${ROUTES.design.path})`,
    `- [Markets](${SITE_URL}${ROUTES.markets.path})`,
    `- [Contact](${SITE_URL}${ROUTES.contact.path})`,
    `- [LLMs guidance](${SITE_URL}/llms.txt)`,
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
  ];

  if (path === ROUTES.home.path) {
    lines.push(
      "",
      `## ${HOME_HERO.kicker}`,
      HOME_HERO.title.join(" "),
      "",
      HOME_HERO.lede,
      "",
      ...HOME_HERO.proof.map((item) => `- ${item.value} ${item.label}`),
      "",
      `## ${HOME_OFFERS.title}`,
      HOME_OFFERS.lede,
      ""
    );

    for (const offer of HOME_OFFERS.items) {
      lines.push(
        `### ${offer.name} (${offer.duration})`,
        offer.summary,
        "",
        `**Typical work:** ${offer.examples}`,
        "",
        "**What you receive:**",
        ...offer.receives.map((item) => `- ${item}`),
        "",
        `**Price:** ${HOME_OFFERS.priceNote}.`,
        ""
      );
    }

    lines.push(
      `${HOME_OFFERS.marketsNote.text} [${HOME_OFFERS.marketsNote.label}](${SITE_URL}${HOME_OFFERS.marketsNote.href})`,
      "",
      `## ${HOME_WORK.title}`,
      HOME_WORK.lede,
      "",
      ...HOME_WORK.items.map((item) => `- [${item.name}](${item.href}) (${item.area}): ${item.summary}`),
      "",
      `## ${HOME_PROOF.title}`,
      ...getHomeQuotes().map((item) => `> ${item.content}\n> — ${item.author}, ${item.position}\n`),
      "",
      "## Areas of work",
      HOME_TRACKS_INTRO.lede,
      "",
      `${HOME_TRACKS_INTRO.buildLink.text} [${HOME_TRACKS_INTRO.buildLink.label}](${SITE_URL}${HOME_TRACKS_INTRO.buildLink.href})`
    );

    for (const track of HOME_TRACKS) {
      lines.push(
        "",
        `### ${track.title}`,
        track.lede,
        "",
        `**What we usually find:** ${track.painfulState}`,
        "",
        `**Scope:** ${track.scopeNote}`,
        "",
        "**What reaches your repo:**",
        ...track.artifacts.map((artifact) => `- ${artifact}`),
        "",
        `**First release:** ${track.milestone}`,
        "",
        `[${track.enterLabel}](${SITE_URL}${track.href})`
      );
    }

    lines.push(
      "",
      `## ${HOME_BELIEFS.title}`,
      HOME_BELIEFS.lede,
      "",
      ...HOME_BELIEFS.items.map(
        (item) => `- **${item.title}:** ${item.body}`
      ),
      "",
      `## ${HOME_FIT.kicker}`,
      `### ${HOME_FIT.fit.title}`,
      ...HOME_FIT.fit.items.map((item) => `- ${item}`),
      "",
      `### ${HOME_FIT.notFit.title}`,
      ...HOME_FIT.notFit.items.map((item) => `- ${item}`),
      "",
      `## ${HOME_FAQ.kicker}`,
      ...HOME_FAQ.items.flatMap((item) => [`### ${item.q}`, item.a, ""]),
      `## ${HOME_CLOSE.title}`,
      HOME_CLOSE.lede,
      "",
      HOME_CLOSE.phoneNote,
      "",
      `[${HOME_HERO.primaryCta}](${SITE_URL}${ROUTES.contact.path})`
    );
  }

  if (path === ROUTES.blog.path) {
    lines.push("", "## Articles");
    for (const post of BLOG_POSTS) {
      lines.push(
        `- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.description}`
      );
    }
  }

  if (path === ROUTES.resources.path) {
    lines.push("", "## Free resources");
    for (const resource of FREE_RESOURCES) {
      lines.push(
        `- [${resource.title}](${SITE_URL}${resource.path}): ${resource.description}`
      );
    }
    lines.push("", "## Guides from the blog");
    for (const post of BLOG_POSTS.slice(0, 6)) {
      lines.push(`- [${post.title}](${SITE_URL}/blog/${post.slug})`);
    }
  }

  return lines.join("\n");
}

/**
 * @param {string} path
 */
function categoryMarkdown(path) {
  const match = path.match(/^\/services\/([^/]+)$/);
  if (!match) return null;

  const category = SERVICE_CATEGORIES.find((item) => item.slug === match[1]);
  if (!category) return null;

  const services = SERVICES.filter(
    (service) => service.categorySlug === category.slug
  );
  const primary = services.filter((service) => service.isPriority);
  const supportingCount = services.length - primary.length;

  const lines = [
    `# ${category.title}`,
    "",
    category.description,
    "",
    `URL: ${SITE_URL}${path}`,
    "",
    "## Primary services in this category",
    ...primary.map(
      (service) =>
        `- [${service.title}](${SITE_URL}${service.path}): ${service.shortDescription}`
    ),
  ];

  if (supportingCount > 0) {
    lines.push(
      "",
      `${supportingCount} supporting pages exist for specific offering names. They are not the primary catalog.`
    );
  }

  return lines.join("\n");
}

/**
 * @param {string} path
 */
function serviceMarkdown(path) {
  const service = SERVICES.find((item) => item.path === path);
  if (!service) return null;

  return [
    `# ${service.title}`,
    "",
    service.hero,
    "",
    service.subhead,
    "",
    `Category: ${service.categoryTitle}`,
    `URL: ${SITE_URL}${service.path}`,
    "",
    "## For UAE teams",
    getUaeServiceCopy(service).delivery,
    "",
    `Dedicated geo landing: ${SITE_URL}/uae/services/${service.categorySlug}/${service.slug}`,
    "",
    "## Next steps",
    `- [Book a call](${SITE_URL}${ROUTES.contact.path})`,
    `- [UAE & Gulf landing](${SITE_URL}/uae/services/${service.categorySlug}/${service.slug})`,
    `- [UAE hub](${SITE_URL}/uae)`,
    `- [All ${service.categoryTitle} services](${SITE_URL}/services/${service.categorySlug})`,
    `- [Services hub](${SITE_URL}${ROUTES.services.path})`,
  ].join("\n");
}

/**
 * @param {string} path
 */
function uaeServiceLandingMarkdown(path) {
  const parsed = parseUaeServicePath(path);
  if (!parsed) return null;
  const landing = getUaeServiceLandingBySlugs(
    parsed.categorySlug,
    parsed.serviceSlug
  );
  if (!landing) return null;

  const lines = [
    `# ${landing.h1}`,
    "",
    landing.lede,
    "",
    `Canonical URL: ${SITE_URL}${landing.path}`,
    `Global catalog: ${SITE_URL}${landing.catalogPath}`,
    `Phone: ${UAE.phoneDisplay} · ${UAE.timezoneLabel}`,
    "",
    ...landing.body.flatMap((paragraph) => [paragraph, ""]),
    "## How we deliver this in the UAE and Gulf",
    ...landing.points.flatMap((point) => [
      `### ${point.title}`,
      "",
      point.body,
      "",
    ]),
  ];

  if (landing.related.length) {
    lines.push("## Related UAE & Gulf services");
    for (const item of landing.related) {
      lines.push(`- [${item.title}](${SITE_URL}${item.path})`);
    }
    lines.push("");
  }

  lines.push("## FAQ");
  for (const item of landing.faqs) {
    lines.push(`### ${item.q}`, "", item.a, "");
  }

  lines.push(
    "## Next steps",
    `- [Book a call](${SITE_URL}${ROUTES.contact.path})`,
    `- [UAE hub](${SITE_URL}/uae)`,
    `- [Gulf hub](${SITE_URL}/gulf)`,
    `- [Global catalog page](${SITE_URL}${landing.catalogPath})`
  );

  return lines.join("\n");
}

/**
 * @param {string} path
 */
function gulfMarkdown(path) {
  const key = getGulfPageKeyForPath(path);
  if (!key) return null;
  const page = getGulfPage(key);
  if (!page) return null;

  const lines = [
    `# ${page.title}`,
    "",
    page.lede,
    "",
    `Canonical URL: ${SITE_URL}${page.path}`,
    `Phone: ${GULF.phoneDisplay} · ${GULF.timezoneLabel}`,
    "",
    ...page.body.flatMap((paragraph) => [paragraph, ""]),
    "## How delivery works",
    ...page.points.flatMap((point) => [
      `### ${point.title}`,
      "",
      point.body,
      "",
    ]),
  ];

  if (page.countries?.length && page.key === "hub") {
    lines.push("## Country hubs");
    for (const country of page.countries) {
      lines.push(
        `- [${country.name}](${SITE_URL}${country.href}): ${country.cities.join(", ")}`
      );
    }
    lines.push("");
  }

  if (page.featured?.length) {
    lines.push("## Featured services");
    for (const service of page.featured) {
      lines.push(`- [${service.title}](${SITE_URL}${service.path})`);
    }
    lines.push("");
  }

  for (const category of page.categories ?? []) {
    lines.push(`## ${category.title}`, "");
    for (const service of category.services) {
      lines.push(`- [${service.title}](${SITE_URL}${service.path})`);
    }
    lines.push("");
  }

  lines.push("## FAQ");
  for (const item of page.faqs) {
    lines.push(`### ${item.q}`, "", item.a, "");
  }

  lines.push(
    "## Next steps",
    `- [Book a call](${SITE_URL}${ROUTES.contact.path})`,
    `- [UAE hub](${SITE_URL}/uae)`,
    `- [Gulf hub](${SITE_URL}/gulf)`
  );

  return lines.join("\n");
}

/**
 * @param {string} path
 */
function uaeMarkdown(path) {
  const key = getUaePageKeyForPath(path);
  if (!key) return null;

  const page = getUaePage(key);
  if (!page) return null;

  const lines = [
    `# ${page.title}`,
    "",
    page.lede,
    "",
    `Canonical URL: ${SITE_URL}${page.path}`,
    `Phone: ${UAE.phoneDisplay} · ${UAE.timezoneLabel}`,
    "",
    ...page.body.flatMap((paragraph) => [paragraph, ""]),
    "## How we work with UAE companies",
    ...page.points.flatMap((point) => [
      `### ${point.title}`,
      "",
      point.body,
      "",
    ]),
  ];

  if (page.tracks?.length) {
    lines.push("## Tracks");
    for (const track of page.tracks) {
      lines.push(`- [${track.label}](${SITE_URL}${track.href}): ${track.body}`);
    }
    lines.push("");
  }

  for (const category of page.categories) {
    lines.push(`## ${category.title}`, "", category.intro, "");
    for (const service of category.services) {
      lines.push(
        `- [${service.title}](${SITE_URL}${service.path}): ${service.angle}`
      );
    }
    lines.push("");
  }

  lines.push("## FAQ");
  for (const item of page.faqs) {
    lines.push(`### ${item.q}`, "", item.a, "");
  }

  lines.push(
    "## Next steps",
    `- [Book a call](${SITE_URL}${ROUTES.contact.path})`,
    `- [UAE hub](${SITE_URL}/uae)`,
    `- [Contact](${SITE_URL}${ROUTES.contact.path})`
  );

  return lines.join("\n");
}

/**
 * @param {string} path
 */
function blogMarkdown(path) {
  const match = path.match(/^\/blog\/([^/]+)$/);
  if (!match) return null;

  const post = BLOG_POSTS.find((item) => item.slug === match[1]);
  if (!post) return null;

  const lines = [
    `# ${post.title}`,
    "",
    post.description,
    "",
    `Published: ${post.publishedAt}`,
    post.updatedAt ? `Updated: ${post.updatedAt}` : null,
    `URL: ${SITE_URL}${path}`,
    "",
  ].filter((line) => line !== null);

  for (const section of post.sections ?? []) {
    lines.push(`## ${section.heading}`, "", section.body, "");
  }

  if (post.serviceLinks?.length) {
    lines.push("## Related services");
    for (const link of post.serviceLinks) {
      lines.push(
        `- [${link.label}](${SITE_URL}/services/${link.categorySlug}/${link.serviceSlug})`
      );
    }
  }

  return lines.join("\n").trim();
}

/**
 * @param {string} path
 */
function resourceMarkdown(path) {
  const page = RESOURCE_PAGES.find((item) => item.path === path);
  if (!page) return null;

  return [
    `# ${page.title}`,
    "",
    page.description,
    "",
    `URL: ${SITE_URL}${page.path}`,
  ].join("\n");
}

/**
 * @param {string} pathname
 * @returns {{ body: string; status: number } | null}
 */
export function getMarkdownForPath(pathname) {
  const path = normalizePath(pathname);

  const body =
    uaeServiceLandingMarkdown(path) ??
    gulfMarkdown(path) ??
    uaeMarkdown(path) ??
    routeMarkdown(path) ??
    categoryMarkdown(path) ??
    serviceMarkdown(path) ??
    blogMarkdown(path) ??
    resourceMarkdown(path);

  if (!body) return null;
  return { body, status: 200 };
}

/**
 * @param {string} pathname
 */
export function getNotFoundMarkdown(pathname) {
  const path = normalizePath(pathname);

  return [
    "# Page not found",
    "",
    `No page exists at \`${path}\` on ${COMPANY.name}.`,
    "",
    "## Start here",
    `- [Home](${SITE_URL}/)`,
    `- [UAE & GCC](${SITE_URL}/uae)`,
    `- [Gulf](${SITE_URL}/gulf)`,
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    `- [LLMs / agent guidance](${SITE_URL}/llms.txt)`,
  ].join("\n");
}
