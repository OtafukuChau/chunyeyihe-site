import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const distDir = path.join(root, "dist");
const ssrEntry = path.join(root, "dist-ssr", "entry-server.js");

const template = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");
const { render, ROUTES } = await import(pathToFileURL(ssrEntry).href);

const SITE_ORIGIN = "https://chunyeyihe-site.otafuku2599.workers.dev";

for (const route of ROUTES) {
  const htmlBody = render(route.id);
  let page = template
    .replace("<!--app-html-->", htmlBody)
    .replace(/<title>.*?<\/title>/s, `<title>${route.title}</title>`)
    .replace(
      /<meta name="description" content=".*?" \/>/s,
      `<meta name="description" content="${route.description}" />`
    );

  if (route.id === "/") {
    fs.writeFileSync(path.join(distDir, "index.html"), page, "utf-8");
  } else {
    const dir = path.join(distDir, route.id.replace(/^\//, ""));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), page, "utf-8");
  }
  console.log("Prerendered:", route.id);
}

// Generate sitemap.xml & robots.txt
const urls = ROUTES.map(
  (r) =>
    `  <url><loc>${SITE_ORIGIN}${r.id === "/" ? "/" : r.id + "/"}</loc></url>`
).join("\n");
fs.writeFileSync(
  path.join(distDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  "utf-8"
);
fs.writeFileSync(
  path.join(distDir, "robots.txt"),
  `User-agent: *\nAllow: /\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`,
  "utf-8"
);
console.log("Generated sitemap.xml & robots.txt");
