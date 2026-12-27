// Construit le dossier dist/ : copie le site et génère une page HTML par voyage
// et par jour, avec les bonnes balises de partage (titre, description, image).
// Lancé automatiquement par Netlify (voir netlify.toml). En local : node tools/build.mjs
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dist = path.join(root, "dist");
const SITE = (process.env.URL || "https://roadtrips-de-mai.netlify.app").replace(/\/$/, "");

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
for (const dir of ["css", "js", "vendor"]) fs.cpSync(path.join(root, dir), path.join(dist, dir), { recursive: true });

// Charge les données des voyages
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["data-perou.js", "data-vietnam.js", "data-indonesie.js", "data-reunion.js", "data-acores.js", "data-croatie.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, "js", f), "utf8"), ctx);
}
const trips = ctx.window.TRIPS;

const template = fs.readFileSync(path.join(root, "index.html"), "utf8");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const ogImage = (file) =>
  `${SITE}/.netlify/images?url=${encodeURIComponent("https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(file) + "?width=1920")}&w=1200&h=630&fit=cover&fm=jpg&q=75`;

function page(urlPath, { title, description, image }) {
  const meta = `<!--META-->
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${SITE}${urlPath}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Roadtrips de mai">
  <meta property="og:locale" content="fr_FR">
  <meta property="og:url" content="${SITE}${urlPath}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${esc(image)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <!--/META-->`;
  const html = template.replace(/<!--META-->[\s\S]*?<!--\/META-->/, meta);
  const out = path.join(dist, urlPath, "index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}

page("/", {
  title: `Roadtrips de mai · ${trips.length} voyages de 10 à 17 jours`,
  description: "Pérou, Nord Vietnam, Indonésie, Réunion + Maurice, Açores, Croatie : roadtrips backpacker et sportifs de 10 à 17 jours en mai, avec itinéraire jour par jour, hostels, transports, budget et carte.",
  image: ogImage(trips.find((t) => t.id === "perou").hero)
});

const urls = ["/"];
for (const t of trips) {
  page(`/${t.id}`, {
    title: `${t.name} · ${t.title} – ${t.days.length} jours en mai`,
    description: t.tagline,
    image: ogImage(t.hero)
  });
  urls.push(`/${t.id}`);
  for (const d of t.days) {
    page(`/${t.id}/jour-${d.n}`, {
      title: `${t.name} · Jour ${d.n} : ${d.title}`,
      description: d.summary,
      image: ogImage(d.image || t.hero)
    });
    urls.push(`/${t.id}/jour-${d.n}`);
  }
}

// 404 + repli SPA pour toute autre adresse
fs.writeFileSync(path.join(dist, "_redirects"), "/*  /index.html  404\n");
fs.writeFileSync(path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}\n</urlset>\n`);

console.log(`dist/ généré : ${urls.length} pages (site : ${SITE})`);
