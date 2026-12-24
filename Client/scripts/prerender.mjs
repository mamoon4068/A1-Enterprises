import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { createServer } from "vite";

const siteUrl = "https://a1enterprises.online";
const pages = [
  {
    path: "/",
    title: "Home Appliance Repair in Pune & PCMC | A1 Enterprises",
    description:
      "Professional home appliance repair, installation and maintenance across Pune and PCMC, including AC, refrigerator, washing machine, microwave, dishwasher, dryer, RO and kitchen chimney service.",
  },
  {
    path: "/about",
    title: "About A1 Enterprises in Pune & PCMC",
    description:
      "Learn about our team and our home appliance repair and installation services across Pune and PCMC.",
  },
  {
    path: "/services",
    title: "Appliance Repair Services in Pune & PCMC | A1 Enterprises",
    description:
      "Explore washing machine, microwave, dishwasher, dryer, RO and kitchen chimney repair services from A1 Enterprises in Pune and PCMC.",
  },
  {
    path: "/services/washing-machine-repair",
    title: "Washing Machine Repair in Pune & PCMC | A1 Enterprises",
    description:
      "Book washing machine repair for leaks, drainage issues or spin cycle problems across Pune and PCMC.",
  },
  {
    path: "/services/microwave-repair",
    title: "Microwave Oven Repair in Pune & PCMC | A1 Enterprises",
    description:
      "Book microwave repair for heating problems, faulty controls or turntable issues across Pune and PCMC.",
  },
  {
    path: "/services/dishwasher-repair",
    title: "Dishwasher Repair in Pune & PCMC | A1 Enterprises",
    description:
      "Schedule dishwasher repair for leaks, poor cleaning or drainage problems across Pune and PCMC.",
  },
  {
    path: "/services/dryer-repair",
    title: "Clothes Dryer Repair in Pune & PCMC | A1 Enterprises",
    description:
      "Book clothes dryer repair for heating issues, unusual noise or slow drying across Pune and PCMC.",
  },
  {
    path: "/services/ro-repair",
    title: "RO Water Purifier Repair in Pune & PCMC | A1 Enterprises",
    description:
      "Schedule RO water purifier service for low water flow, leaks or filter replacement across Pune and PCMC.",
  },
  {
    path: "/services/chimney-repair",
    title: "Kitchen Chimney Repair in Pune & PCMC | A1 Enterprises",
    description:
      "Book kitchen chimney repair for weak suction, motor noise or faulty controls across Pune and PCMC.",
  },
  {
    path: "/servicesarea",
    title: "Appliance Repair Service Areas in Pune & PCMC | A1 Enterprises",
    description:
      "Explore the neighbourhoods where A1 Enterprises offers appliance repair across Pune and PCMC.",
  },
  {
    path: "/contact",
    title: "Contact A1 Enterprises in Pune & PCMC",
    description:
      "Call or email A1 Enterprises to book home appliance repair across Pune and PCMC.",
  },
];

const escapeHtml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const replaceTag = (html, pattern, replacement, label) => {
  if (!pattern.test(html)) {
    throw new Error(`Could not find ${label} in the built HTML.`);
  }

  return html.replace(pattern, replacement);
};

const replaceMeta = (html, attribute, key, content) => {
  const pattern = new RegExp(
    `<meta\\b(?=[^>]*\\b${attribute}=["']${key}["'])[^>]*>`,
    "i",
  );
  const tag = `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`;
  return replaceTag(html, pattern, tag, `${attribute}=${key}`);
};

const projectRoot = process.cwd();
const distPath = join(projectRoot, "dist");
const templatePath = join(distPath, "index.html");
const template = await readFile(templatePath, "utf8");
const vite = await createServer({
  configFile: resolve(projectRoot, "vite.config.js"),
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.jsx");

  for (const page of pages) {
    const markup = renderToString(
      createElement(
        MemoryRouter,
        { initialEntries: [page.path] },
        createElement(App),
      ),
    );
    const canonicalUrl = `${siteUrl}${page.path}`;
    let html = replaceTag(
      template,
      /<title>[\s\S]*?<\/title>/i,
      `<title>${escapeHtml(page.title)}</title>`,
      "title",
    );

    html = replaceMeta(html, "name", "description", page.description);
    html = replaceMeta(html, "property", "og:title", page.title);
    html = replaceMeta(html, "property", "og:description", page.description);
    html = replaceMeta(html, "property", "og:url", canonicalUrl);
    html = replaceMeta(html, "name", "twitter:title", page.title);
    html = replaceMeta(html, "name", "twitter:description", page.description);
    html = replaceTag(
      html,
      /<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i,
      `<link rel="canonical" href="${canonicalUrl}" />`,
      "canonical link",
    );
    html = replaceTag(
      html,
      /<div id="root"><\/div>/i,
      `<div id="root">${markup}</div>`,
      "React root",
    );

    const outputPath =
      page.path === "/"
        ? templatePath
        : join(distPath, `${page.path.slice(1)}.html`);

    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html, "utf8");
  }
} finally {
  await vite.close();
}
