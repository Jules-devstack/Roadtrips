(function () {
  "use strict";

  const CRIT_KEYS = ["visites", "paysages", "insolite", "hostels", "sport"];
  const TRIPS = (window.TRIPS || []).slice();
  TRIPS.forEach((t) => { t.total = CRIT_KEYS.reduce((a, k) => a + (t.scores[k] || 0), 0); });
  TRIPS.sort((a, b) => b.total - a.total || b.scores.sport - a.scores.sport);
  TRIPS.forEach((t, i) => { t.rank = i + 1; });
  const MAX = CRIT_KEYS.length * 10;
  const app = document.getElementById("app");
  const topnav = document.getElementById("topnav");
  let maps = [];

  const CRITERIA = [
    { key: "visites", label: "Visites" },
    { key: "paysages", label: "Paysages" },
    { key: "insolite", label: "Activités insolites" },
    { key: "hostels", label: "Hostels" },
    { key: "sport", label: "Sport & aventure" }
  ];

  // ---------- helpers ----------
  // Espaces insécables devant €, ponctuation haute et unités, pour éviter les retours à la ligne gênants.
  const nbsp = (s) => s.replace(/ (?=[€$%:;?!»])/g, "\u00a0").replace(/(\d) (?=(?:h|m|km|min|cm)(?![\wÀ-ÿ]))/g, "$1\u00a0").replace(/« /g, "«\u00a0");
  const esc = (s) => nbsp(String(s ?? "")).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = (n) => String(n).replace(".", ",");
  const gmaps = (q) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  const booking = (q) => "https://www.booking.com/searchresults.fr.html?ss=" + encodeURIComponent(q);
  const hostelworld = (q) => "https://www.google.com/search?q=" + encodeURIComponent(q + " hostelworld");
  const tripById = (id) => TRIPS.find((t) => t.id === id);

  // ---------- images (Wikimedia Commons, licences libres) ----------
  const imgUrl = (file, w) => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(file) + "?width=" + (w || 1200);
  const filePage = (file) => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(file.replace(/ /g, "_"));
  const creditCache = {};
  const credit = (file) => file ? `<span class="credit" data-file="${esc(file)}"><a href="${filePage(file)}" target="_blank" rel="noopener">Photo : Wikimedia Commons</a></span>` : "";
  // Les photos passent par le CDN d'images de Netlify (redimensionnées, WebP/AVIF, mises en cache).
  // Si le CDN n'est pas disponible (aperçu local), on retombe sur Wikimedia directement.
  const cdn = (file, w) => "/.netlify/images?url=" + encodeURIComponent(imgUrl(file, 1920)) + "&w=" + w + "&q=72";
  window.__imgFallback = function (img) {
    if (img.dataset.fallback) { img.classList.add("img-failed"); return; }
    img.dataset.fallback = "1";
    img.removeAttribute("srcset");
    img.src = imgUrl(img.dataset.file, img.dataset.w);
  };
  const photo = (file, w, alt, cls, sizes, eager) => {
    if (!file) return "";
    const widths = [480, 800, 1200, 1920].filter((x) => x <= Math.max(w * 1.6, 480));
    const srcset = widths.map((x) => `${cdn(file, x)} ${x}w`).join(", ");
    return `<img class="${cls || ""}" src="${cdn(file, w)}" srcset="${srcset}" sizes="${sizes || w + "px"}" alt="${esc(alt || "")}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" data-file="${esc(file)}" data-w="${w}" onerror="__imgFallback(this)">`;
  };

  function stripHtml(html) {
    const d = document.createElement("div");
    d.innerHTML = html || "";
    return (d.textContent || "").replace(/\s+/g, " ").trim();
  }

  function applyCredit(el, c) {
    if (!c) return;
    const parts = [c.artist, c.license].filter(Boolean).join(" · ");
    el.innerHTML = `<a href="${filePage(el.dataset.file)}" target="_blank" rel="noopener">Photo : ${esc(parts || "voir la source")} · Wikimedia Commons</a>`;
  }

  async function loadCredits() {
    const els = [...document.querySelectorAll(".credit[data-file]")];
    const files = [...new Set(els.map((e) => e.dataset.file))];
    const missing = files.filter((f) => !(f in creditCache));
    for (let i = 0; i < missing.length; i += 40) {
      const chunk = missing.slice(i, i + 40);
      try {
        const url = "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=extmetadata&iiextmetadatafilter=Artist|LicenseShortName&titles=" +
          encodeURIComponent(chunk.map((f) => "File:" + f).join("|"));
        const data = await fetch(url).then((r) => r.json());
        const norm = {};
        (data.query.normalized || []).forEach((n) => (norm[n.to] = n.from));
        Object.values(data.query.pages || {}).forEach((p) => {
          const meta = p.imageinfo && p.imageinfo[0] && p.imageinfo[0].extmetadata;
          const original = (norm[p.title] || p.title).replace(/^File:/, "");
          const c = meta ? { artist: stripHtml(meta.Artist && meta.Artist.value).slice(0, 60), license: meta.LicenseShortName && meta.LicenseShortName.value } : null;
          creditCache[original] = c;
          creditCache[p.title.replace(/^File:/, "")] = c;
        });
      } catch (e) { /* on garde le lien simple vers Commons */ }
    }
    els.forEach((el) => applyCredit(el, creditCache[el.dataset.file] || creditCache[el.dataset.file.replace(/_/g, " ")]));
  }
  const medal = (r) => ["🥇", "🥈", "🥉"][r - 1] || "";
  const rankLabel = (r) => (r <= 3 ? medal(r) + " " : "") + "n° " + r;

  function resolveSleep(trip, day) {
    if (!day.sleep) return null;
    if (day.sleep.sameAs) {
      const ref = trip.days[day.sleep.sameAs - 1];
      return Object.assign({}, ref.sleep, { refDay: ref.n });
    }
    return day.sleep;
  }

  const icon = {
    bed: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18v-7a2 2 0 0 1 2-2h4a3 3 0 0 1 3 3v1h7a2 2 0 0 1 2 2v3M3 18h18M3 18v2m18-2v2M7 13a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 17V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v11M5 17h14M5 17v2m14-2v2M5 11h14M8 14h.01M16 14h.01" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    tip: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.8-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1-4.4-4.3 6.1-.8Z" fill="currentColor"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21Z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6 6-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ticket: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8a2 2 0 0 0 2-2h12a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H6a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 6v12" stroke="currentColor" stroke-width="1.8" stroke-dasharray="2 2"/></svg>'
  };

  // ---------- modes de transport ----------
  const MODES = {
    avion: { label: "Avion", emoji: "✈️", color: "#7c3aed", dash: "2 9", weight: 3 },
    bateau: { label: "Bateau rapide / ferry", emoji: "⛴️", color: "#0284c7", dash: "9 7", weight: 4 },
    croisiere: { label: "Croisière", emoji: "⛵", color: "#0f766e", dash: "9 7", weight: 4 },
    train: { label: "Train", emoji: "🚆", color: "#475569", dash: null, weight: 4 },
    bus: { label: "Bus / navette", emoji: "🚌", color: "#a16207", dash: null, weight: 4 },
    voiture: { label: "Voiture / chauffeur", emoji: "🚗", color: "#ea580c", dash: null, weight: 4 },
    scooter: { label: "Moto / scooter", emoji: "🛵", color: "#dc2626", dash: null, weight: 4 },
    velo: { label: "Vélo", emoji: "🚲", color: "#65a30d", dash: null, weight: 4 },
    pied: { label: "À pied", emoji: "🥾", color: "#166534", dash: "1 8", weight: 5 },
    autre: { label: "Autre", emoji: "🧭", color: "#57534e", dash: "6 8", weight: 3 }
  };
  const MODE_RULES = [
    ["avion", /\bavion|\bvol\b/i], ["train", /\btrain|\brail/i],
    ["croisiere", /croisi|voilier|catamaran|phinisi|jonque/i],
    ["bateau", /bateau|ferry|speedboat|kayak|zodiac/i],
    ["scooter", /moto|scooter|easy rider/i], ["bus", /\bbus|minibus|minivan|navette|van\b|colectivo|limousine|tram/i],
    ["voiture", /voiture|taxi|grab|uber|chauffeur|4x4|transfert/i], ["velo", /v[ée]lo|vtt/i], ["pied", /pied|marche|rando|trek/i]
  ];
  // Le mode explicite (m) prime ; sinon on prend le premier mode cité dans le texte.
  function modeOf(t) {
    if (t.m && MODES[t.m]) return t.m;
    let best = null, at = Infinity;
    MODE_RULES.forEach(([k, re]) => { const i = String(t.mode).search(re); if (i >= 0 && i < at) { at = i; best = k; } });
    return best || "autre";
  }
  const modeBadge = (k, small) => `<span class="mode-badge${small ? " is-small" : ""}" style="--m:${MODES[k].color}" title="${MODES[k].label}"><span aria-hidden="true">${MODES[k].emoji}</span></span>`;
  const extLinks = (links) => links && links.length ? `<div class="ext-links">${links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${esc(l.label)} ${icon.arrow}</a>`).join("")}</div>` : "";

  // Trace d'un trajet : tracé fourni, sinon rien.
  const legLine = (t) => (t.trace && (window.TRACES || {})[t.trace]) || t.line || null;
  // Les vols sont dessinés en arc pour ne pas se confondre avec une route.
  function arc(a, b) {
    const pts = [], dx = b[1] - a[1], dy = b[0] - a[0], bend = 0.18;
    for (let i = 0; i <= 40; i++) {
      const u = i / 40, k = 4 * u * (1 - u) * bend, side = dx >= 0 ? 1 : -1;
      pts.push([a[0] + dy * u + Math.abs(dx) * k, a[1] + dx * u - dy * k * side]);
    }
    return pts;
  }
  function midPoint(pts) {
    let total = 0; const seg = [];
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); total += d; }
    let half = total / 2;
    for (let i = 0; i < seg.length; i++) {
      if (half <= seg[i]) { const u = seg[i] ? half / seg[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; }
      half -= seg[i];
    }
    return pts[0];
  }
  function drawLeg(map, trip, day, t, linkDay) {
    const raw = legLine(t);
    if (!raw) return null;
    const k = modeOf(t), m = MODES[k];
    const pts = k === "avion" ? arc(raw[0], raw[raw.length - 1]) : raw;
    const g = L.featureGroup();
    L.polyline(pts, { color: "#fff", weight: m.weight + 4, opacity: 0.85, interactive: false }).addTo(g);
    L.polyline(pts, { color: m.color, weight: m.weight, opacity: t.opt ? 0.55 : 1, dashArray: t.opt ? "4 10" : m.dash, lineCap: "round" }).addTo(g);
    L.marker(midPoint(pts), { icon: L.divIcon({ className: "leg-marker", html: modeBadge(k), iconSize: [30, 30], iconAnchor: [15, 15], popupAnchor: [0, -14] }), title: `${t.from} → ${t.to}`, zIndexOffset: -200 }).addTo(g);
    g.bindPopup(`<strong>${m.emoji} ${esc(t.from)} → ${esc(t.to)}</strong><br>${esc(t.mode)}<br>⏱ ${esc(t.duration)}<br>💶 ${esc(t.price)}${extLinks(t.links)}${linkDay ? `<br><a href="/${trip.id}/jour-${day.n}">Jour ${day.n} →</a>` : ""}`);
    g.addTo(map);
    // L'icône d'un trajet très court à l'écran est masquée, elle réapparaît en zoomant.
    const badge = g.getLayers()[2];
    const fit = () => {
      const e = badge.getElement(); if (!e) return;
      const b = L.latLngBounds(pts), sz = map.latLngToContainerPoint(b.getSouthEast()).distanceTo(map.latLngToContainerPoint(b.getNorthWest()));
      e.classList.toggle("is-hidden", !!linkDay && sz < 60);
    };
    map.on("zoomend", fit); g.on("add", fit); fit();
    return { group: g, mode: k };
  }
  function mapLegend(el, groups) {
    const used = Object.keys(MODES).filter((k) => groups.some((g) => g.mode === k));
    if (!el) return;
    if (!used.length) { el.remove(); return; }
    el.innerHTML = used.map((k) => `<button type="button" class="legend-item" aria-pressed="true" data-mode="${k}" style="--m:${MODES[k].color}">${modeBadge(k, true)}<span>${MODES[k].label}</span></button>`).join("");
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-mode]");
      if (!b) return;
      const on = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", String(on));
      groups.filter((g) => g.mode === b.dataset.mode).forEach((g) => { if (on) g.group.addTo(g.map); else g.group.remove(); });
    });
  }

  // ---------- maps ----------
  function destroyMaps() {
    maps.forEach((m) => m.remove());
    maps = [];
  }

  function numberedIcon(n, color, small) {
    const size = small ? 26 : 32;
    return L.divIcon({
      className: "num-marker",
      html: `<span style="background:${color};width:${size}px;height:${size}px;font-size:${small ? 12 : 14}px">${n}</span>`,
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
      popupAnchor: [0, -size / 2]
    });
  }

  function baseMap(el) {
    const map = L.map(el, { scrollWheelZoom: false, tap: true, zoomSnap: 0.5 });
    const plan = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19
    });
    const relief = L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, <a href="https://opentopomap.org">OpenTopoMap</a> (CC-BY-SA)',
      subdomains: "abc",
      maxZoom: 17
    });
    plan.addTo(map);
    L.control.layers({ "Plan": plan, "Relief": relief }, null, { position: "topright" }).addTo(map);
    map.on("focus", () => map.scrollWheelZoom.enable());
    map.on("blur", () => map.scrollWheelZoom.disable());
    maps.push(map);
    return map;
  }

  function tripMap(el, trip, legend) {
    if (!window.L || !el) return;
    const map = baseMap(el);
    const all = [], groups = [];
    // Le cadrage passe avant les tracés : Leaflet en a besoin pour les dessiner.
    map.fitBounds(L.latLngBounds(trip.days.filter((d) => !d.offmap).flatMap((d) => d.stops.map((s) => [s.lat, s.lng]))), { padding: [30, 30] });
    const detailed = trip.days.some((d) => d.transport.some(legLine));
    trip.days.filter((d) => !d.offmap).forEach((d) => {
      if (detailed) d.transport.forEach((t) => { const g = drawLeg(map, trip, d, t, true); if (g) groups.push(Object.assign(g, { map })); });
      d.stops.forEach((s, i) => {
        all.push([s.lat, s.lng]);
        if (i === (d.pin || 0)) {
          L.marker([s.lat, s.lng], { icon: numberedIcon(d.n, trip.color, detailed), zIndexOffset: 100 })
            .addTo(map)
            .bindPopup(`<strong>Jour ${d.n} · ${esc(d.title)}</strong><br>${esc(d.base)}<br><a href="/${trip.id}/jour-${d.n}">Voir le détail du jour →</a>`);
        } else {
          L.circleMarker([s.lat, s.lng], { radius: 5, color: "#fff", weight: 2, fillColor: trip.color, fillOpacity: 0.9 })
            .addTo(map)
            .bindPopup(`<strong>${esc(s.name)}</strong><br>Jour ${d.n}`);
        }
      });
      // Sans tracé détaillé : si la journée n'a qu'un seul mode, la ligne du jour prend sa couleur.
      if (!detailed && d.stops.length > 1) {
        const ks = [...new Set(d.transport.map(modeOf))];
        const pts = d.stops.map((s) => [s.lat, s.lng]);
        if (ks.length === 1 && ks[0] !== "autre") {
          const m = MODES[ks[0]], g = L.featureGroup();
          L.polyline(pts, { color: m.color, weight: m.weight, dashArray: m.dash, lineCap: "round" }).addTo(g);
          L.marker(midPoint(pts), { icon: L.divIcon({ className: "leg-marker", html: modeBadge(ks[0], true), iconSize: [22, 22], iconAnchor: [11, 11] }), zIndexOffset: -200, interactive: false }).addTo(g);
          g.addTo(map); groups.push({ group: g, mode: ks[0], map });
        }
      }
    });
    if (!detailed) L.polyline(all, { color: trip.color, weight: 2, opacity: 0.4, dashArray: "3 7", interactive: false }).addTo(map).bringToBack();
    mapLegend(legend, groups);
    return map;
  }

  function dayMap(el, trip, day, legend) {
    if (!window.L || !el) return;
    const map = baseMap(el);
    const pts = day.stops.map((s) => [s.lat, s.lng]);
    const groups = [];
    if (pts.length === 1) map.setView(pts[0], 12);
    else map.fitBounds(L.latLngBounds(pts), { padding: [40, 40], maxZoom: 14 });
    day.transport.forEach((t) => { const g = drawLeg(map, trip, day, t, false); if (g) groups.push(Object.assign(g, { map })); });
    day.stops.forEach((s, i) => {
      L.marker([s.lat, s.lng], { icon: numberedIcon(i + 1, trip.color, true) })
        .addTo(map)
        .bindPopup(`<strong>${esc(s.name)}</strong><br><a href="${gmaps(s.name)}" target="_blank" rel="noopener">Ouvrir dans Google Maps</a>`);
    });
    if (!groups.length && pts.length > 1) {
      const ks = [...new Set(day.transport.map(modeOf))];
      const m = ks.length === 1 && ks[0] !== "autre" ? MODES[ks[0]] : null;
      const g = L.polyline(pts, m ? { color: m.color, weight: m.weight, dashArray: m.dash, lineCap: "round" } : { color: trip.color, weight: 3, opacity: 0.6, dashArray: "6 8" }).addTo(map);
      if (m) groups.push({ group: g, mode: ks[0], map });
    }
    mapLegend(legend, groups);
  }

  // Frise : tous les trajets du voyage d'un seul coup d'œil
  function routeStrip(trip) {
    return `<ol class="strip" aria-label="Enchaînement des trajets">${trip.days.map((d) => {
      const legs = d.transport.filter((t) => !t.opt);
      return `<li><a href="/${trip.id}/jour-${d.n}"><span class="strip-day">J${d.n}</span><span class="strip-modes">${legs.length ? legs.map((t) => modeBadge(modeOf(t), true)).join("") : "—"}</span><span class="strip-place">${esc(d.short || d.base.split("(")[0].trim())}</span></a></li>`;
    }).join("")}</ol>`;
  }

  // ---------- prestataires ----------
  const CATS = {
    croisiere: { label: "Croisière Komodo", emoji: "⛵" },
    plongee: { label: "Plongée", emoji: "🤿" },
    volcan: { label: "Volcans", emoji: "🌋" },
    moto: { label: "Moto & quad", emoji: "🛵" },
    local: { label: "Culture & nature", emoji: "🎭" }
  };
  function providerCard(trip, p, withDay) {
    return `<article class="prov" data-cat="${p.cat}">
      <div class="prov-top"><span class="prov-cat">${CATS[p.cat].emoji} ${CATS[p.cat].label}</span>${p.badge ? `<span class="tag">${esc(p.badge)}</span>` : ""}</div>
      <h4>${esc(p.name)}</h4>
      <p class="prov-place">${icon.pin}${esc(p.place)}${withDay ? ` · ${p.days.map((n) => `<a href="/${trip.id}/jour-${n}">J${n}</a>`).join(", ")}` : ""}</p>
      <p class="prov-text">${esc(p.text)}</p>
      <div class="prov-foot"><strong>${esc(p.price)}</strong><a class="btn btn-small" href="${p.url}" target="_blank" rel="noopener">Voir l’offre ${icon.arrow}</a></div>
    </article>`;
  }


  // ---------- stockage local (cases cochées, réglages) ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem("rt:" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("rt:" + k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } }
  };
  const PLAN = window.PLANNING || {};
  // Le numéro de version évite d'appliquer d'anciennes cases cochées à une liste modifiée.
  const vkey = (kind, trip) => kind + ":" + trip.id + (PLAN[trip.id].v ? ":v" + PLAN[trip.id].v : "");
  const nDays = (t) => t.days.length;
  const euro = (n) => Math.round(n).toLocaleString("fr-FR") + " €";
  const range = (a, b) => `${Math.round(a).toLocaleString("fr-FR")} – ${euro(b)}`;

  // ---------- budget ----------
  function calcState(trip) {
    const p = PLAN[trip.id];
    const saved = store.get(vkey("calc", trip), {});
    return {
      people: saved.people || 1,
      lodging: saved.lodging || "dorm",
      options: saved.options || p.options.map((o) => !!o.on)
    };
  }

  function computeBudget(trip, st) {
    const p = PLAN[trip.id];
    const share = (item) => item.shared === "room" ? Math.min(st.people, 2) : item.shared === "car" ? Math.min(st.people, 4) : 1;
    const lines = [];
    const lod = p.lodging[st.lodging];
    lines.push({ label: `${lod.label} (${p.lodging.nights} nuits)`, min: lod.min / share(lod), max: lod.max / share(lod), kind: "lodging" });
    p.fixed.forEach((f) => lines.push({ label: f.label, min: f.min / share(f), max: f.max / share(f) }));
    p.options.forEach((o, i) => { if (st.options[i]) lines.push({ label: o.label, min: o.min / share(o), max: o.max / share(o), opt: true }); });
    const min = lines.reduce((a, l) => a + l.min, 0);
    const max = lines.reduce((a, l) => a + l.max, 0);
    return { lines, min, max };
  }

  function budgetLabel(trip) {
    if (!PLAN[trip.id]) return esc(trip.budget.total);
    const b = computeBudget(trip, { people: 1, lodging: "dorm", options: PLAN[trip.id].options.map((o) => !!o.on) });
    return range(Math.floor(b.min / 50) * 50, Math.ceil(b.max / 50) * 50);
  }

  function renderCalc(el, trip) {
    const p = PLAN[trip.id];
    if (!el || !p) return;
    const st = calcState(trip);
    const draw = () => {
      const b = computeBudget(trip, st);
      store.set(vkey("calc", trip), st);
      el.innerHTML = `
        <div class="calc">
          <div class="card calc-controls">
            <div class="calc-row">
              <span class="calc-label">Voyageurs</span>
              <div class="stepper">
                <button type="button" data-step="-1" aria-label="Un voyageur de moins">−</button>
                <output aria-live="polite">${st.people}</output>
                <button type="button" data-step="1" aria-label="Un voyageur de plus">+</button>
              </div>
            </div>
            <div class="calc-row">
              <span class="calc-label">Hébergement</span>
              <div class="seg" role="radiogroup">
                ${["dorm", "private"].map((k) => `<button type="button" role="radio" aria-checked="${st.lodging === k}" data-lodging="${k}" class="${st.lodging === k ? "is-on" : ""}">${k === "dorm" ? "Dortoir" : "Chambre privée"}</button>`).join("")}
              </div>
            </div>
            <p class="calc-hint">${st.lodging === "private" ? "Chambre partagée à 2 dès 2 voyageurs." : "Prix d’un lit en dortoir."} Taxis et voitures partagés jusqu’à 4.</p>
            <span class="calc-label">Activités en option</span>
            <ul class="opts">
              ${p.options.map((o, i) => `<li><label><input type="checkbox" data-opt="${i}" ${st.options[i] ? "checked" : ""}><span>${esc(o.label)}</span><em>${range(o.min, o.max)}</em></label></li>`).join("")}
            </ul>
          </div>
          <div class="calc-result">
            <div class="card budget-total">
              <span class="muted">Par personne, sur place</span>
              <strong>${range(b.min, b.max)}</strong>
              ${st.people > 1 ? `<span class="muted">Pour ${st.people} voyageurs : ${range(b.min * st.people, b.max * st.people)}</span>` : ""}
              <p class="muted small">Hors vol international. ${esc(trip.flight)}</p>
            </div>
            <div class="card">
              <ul class="budget-list">${b.lines.map((l) => `<li><span>${esc(l.label)}${l.opt ? ' <small class="opt-tag">option</small>' : ""}</span><strong>${range(l.min, l.max)}</strong></li>`).join("")}</ul>
            </div>
          </div>
        </div>`;
    };
    el.addEventListener("click", (e) => {
      const step = e.target.closest("[data-step]");
      const lod = e.target.closest("[data-lodging]");
      if (step) { st.people = Math.max(1, Math.min(8, st.people + parseInt(step.dataset.step, 10))); draw(); }
      if (lod) { st.lodging = lod.dataset.lodging; draw(); }
    });
    el.addEventListener("change", (e) => {
      if (e.target.matches("[data-opt]")) { st.options[parseInt(e.target.dataset.opt, 10)] = e.target.checked; draw(); }
    });
    draw();
  }

  // ---------- dates & réservations ----------
  const parseDate = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const frDate = (d, opts) => d.toLocaleDateString("fr-FR", opts || { weekday: "long", day: "numeric", month: "long", year: "numeric" }).replace(/(^|\s)1 (?=\p{L})/u, "$11er ");
  const icsDate = (d) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const startDate = (trip) => parseDate(store.get("start:" + trip.id, trip.start || ""));
  function dayDate(trip, n) {
    const s = startDate(trip);
    return s ? frDate(addDays(s, n - 1), { weekday: "long", day: "numeric", month: "long" }) : "";
  }
  function delayLabel(days) {
    if (days >= 60) return `~${Math.round(days / 30)} mois avant`;
    if (days >= 14) return `~${Math.round(days / 7)} semaines avant`;
    return `${days} jour${days > 1 ? "s" : ""} avant`;
  }

  function icsEscape(s) { return String(s).replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\n/g, "\\n"); }
  function downloadIcs(name, events) {
    const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Roadtrips de mai//FR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
    events.forEach((ev, i) => {
      lines.push("BEGIN:VEVENT", `UID:${name}-${i}-${icsDate(ev.date)}@roadtrips-de-mai`, `DTSTAMP:${stamp}`,
        `DTSTART;VALUE=DATE:${icsDate(ev.date)}`, `DTEND;VALUE=DATE:${icsDate(addDays(ev.date, 1))}`,
        `SUMMARY:${icsEscape(ev.title)}`);
      if (ev.desc) lines.push(`DESCRIPTION:${icsEscape(ev.desc)}`);
      if (ev.url) lines.push(`URL:${ev.url}`);
      if (ev.alarm) lines.push("BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${icsEscape(ev.title)}`, "TRIGGER:PT9H", "END:VALARM");
      lines.push("END:VEVENT");
    });
    lines.push("END:VCALENDAR");
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name + ".ics";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  function renderBookings(el, trip) {
    const p = PLAN[trip.id];
    if (!el || !p) return;
    const draw = () => {
      const start = startDate(trip);
      const done = store.get(vkey("done", trip), {});
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const count = p.bookings.filter((b, i) => done[i]).length;
      el.innerHTML = `
        <div class="card book-card">
          <div class="book-head">
            <label class="date-field"><span>Date du jour 1</span><input type="date" value="${start ? icsDate(start).replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3") : ""}" min="2026-11-01" max="2028-12-31"></label>
            <div class="book-actions">
              <button type="button" class="btn" data-ics="book" ${start ? "" : "disabled"}>Rappels de réservation (.ics)</button>
              <button type="button" class="btn btn-ghost" data-ics="trip" ${start ? "" : "disabled"}>Itinéraire jour par jour (.ics)</button>
            </div>
          </div>
          ${start ? `<p class="small muted">Voyage du ${frDate(start)} au ${frDate(addDays(start, trip.days.length - 1))}.</p>` : `<p class="small muted">Choisis une date pour obtenir les dates limites et activer l’export vers ton agenda.</p>`}
          <div class="progress"><span style="width:${(count / p.bookings.length) * 100}%"></span></div>
          <p class="small"><strong>${count}/${p.bookings.length}</strong> réservations faites</p>
          <ul class="bookings">
            ${p.bookings.map((b, i) => {
              const dl = start ? addDays(start, -b.days) : null;
              const late = dl && !done[i] && dl < today;
              return `<li class="${done[i] ? "is-done" : ""}">
                <label><input type="checkbox" data-done="${i}" ${done[i] ? "checked" : ""}>
                  <span class="b-main"><strong>${esc(b.label)}</strong>${b.note ? `<small>${esc(b.note)}</small>` : ""}</span>
                </label>
                <span class="b-when ${late ? "is-late" : ""}">${dl ? (late ? "En retard · " : "Avant le ") + frDate(dl, { day: "numeric", month: "short", year: "numeric" }) : delayLabel(b.days)}</span>
                ${b.url ? `<a class="b-link" href="${b.url}" target="_blank" rel="noopener">Réserver ${icon.arrow}</a>` : ""}
              </li>`;
            }).join("")}
          </ul>
        </div>`;
    };
    el.addEventListener("change", (e) => {
      if (e.target.matches('input[type="date"]')) {
        store.set("start:" + trip.id, e.target.value || "");
        draw();
      } else if (e.target.matches("[data-done]")) {
        const done = store.get(vkey("done", trip), {});
        done[e.target.dataset.done] = e.target.checked;
        store.set(vkey("done", trip), done);
        draw();
      }
    });
    el.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-ics]");
      const start = startDate(trip);
      if (!btn || !start) return;
      const site = location.origin;
      if (btn.dataset.ics === "book") {
        const done = store.get(vkey("done", trip), {});
        const today = new Date(); today.setHours(0, 0, 0, 0);
        const evs = p.bookings.map((b, i) => ({ b, i })).filter(({ i }) => !done[i]).map(({ b }) => {
          let d = addDays(start, -b.days);
          if (d < today) d = today;
          return { date: d, title: `Réserver : ${b.label} (${trip.name})`, desc: (b.note || "") + `\nGuide : ${site}/${trip.id}#reservations`, url: b.url, alarm: true };
        });
        downloadIcs(`reservations-${trip.id}`, evs);
      } else {
        const evs = trip.days.map((d) => {
          const s = resolveSleep(trip, d);
          return { date: addDays(start, d.n - 1), title: `${trip.name} · J${d.n} · ${d.title}`, desc: `${d.summary}\nNuit : ${s ? s.city : d.nightLabel || "vol retour"}\nDétail : ${site}/${trip.id}/jour-${d.n}`, url: `${site}/${trip.id}/jour-${d.n}` };
        });
        downloadIcs(`itineraire-${trip.id}`, evs);
      }
    });
    draw();
  }

  // ---------- nav ----------
  function renderNav(activeId) {
    topnav.innerHTML = TRIPS.map(
      (t) => `<a href="/${t.id}" class="topnav-link${t.id === activeId ? " is-active" : ""}" style="--c:${t.color}"><span class="dot"></span>${esc(t.name)}</a>`
    ).join("");
  }

  // ---------- components ----------
  function scoreBars(trip, hl) {
    return `<div class="scorebars">${CRITERIA.map(
      (c) => `<div class="scorebar${hl === c.key ? " is-hl" : ""}"><span class="scorebar-label">${c.label}</span><span class="scorebar-track"><span class="scorebar-fill" style="width:${trip.scores[c.key] * 10}%;background:${trip.color}"></span></span><span class="scorebar-val">${fmt(trip.scores[c.key])}</span></div>`
    ).join("")}</div>`;
  }

  function hostelCard(opt, city) {
    const q = opt.name + " " + city.split("(")[0];
    const isGeneric = /homestay choisi|tente|cabine|bateau|guesthouse de|hostales|homestays de|guesthouses du|hostels des|nuit dans/i.test(opt.name);
    return `<article class="hostel">
      <div class="hostel-head">
        <h4>${esc(opt.name)}</h4>
        ${opt.tag ? `<span class="tag">${esc(opt.tag)}</span>` : ""}
      </div>
      <p class="hostel-vibe">${esc(opt.vibe)}</p>
      <p class="hostel-price">${esc(opt.price)}</p>
      ${isGeneric ? "" : `<div class="hostel-links">
        <a href="${gmaps(q)}" target="_blank" rel="noopener">${icon.pin}Carte</a>
        <a href="${booking(q)}" target="_blank" rel="noopener">Booking</a>
        <a href="${hostelworld(q)}" target="_blank" rel="noopener">Hostelworld</a>
      </div>`}
    </article>`;
  }

  function transportItem(t) {
    const k = modeOf(t);
    return `<li class="leg${t.opt ? " is-opt" : ""}" style="--m:${MODES[k].color}">
      <div class="leg-route">${modeBadge(k)}<strong>${esc(t.from)}</strong>${icon.arrow}<strong>${esc(t.to)}</strong></div>
      <div class="leg-mode">${esc(t.mode)}</div>
      <div class="leg-meta">
        <span>${icon.clock}${esc(t.duration)}</span>
        <span>${icon.ticket}${esc(t.price)}</span>
      </div>
      ${t.how ? `<p class="leg-how">${esc(t.how)}</p>` : ""}
      ${extLinks(t.links)}
    </li>`;
  }

  // ---------- pages ----------
  function renderHome() {
    renderNav(null);
    document.title = "Roadtrips de mai · " + TRIPS.length + " voyages de 10 à 17 jours";
    const best = TRIPS[0];
    app.innerHTML = `
      <section class="hero hero-home">
        <div class="wrap hero-home-grid">
          <div>
          <p class="kicker">10 à 17 jours · mai · backpack & hostels</p>
          <h1>Six roadtrips pour<br>en prendre plein les yeux</h1>
          <p class="lead">Des visites, des paysages à couper le souffle, des activités insolites et sportives (moto, bateau, voilier, randos) et des nuits en hostel. Pour chaque voyage : l’itinéraire jour par jour, où dormir, comment se déplacer et combien ça coûte.</p>
          <div class="hero-cta">
            <a class="btn" href="/${best.id}" style="--c:${best.color}">Voir le n° 1 : ${esc(best.name)} ${icon.arrow}</a>
            <a class="btn btn-ghost" href="/#classement">Voir le classement</a>
          </div>
          </div>
          <div class="mosaic" aria-hidden="true">
            ${TRIPS.map((t, i) => `<a href="/${t.id}" tabindex="-1" class="mosaic-item m${i + 1}" style="--c:${t.color}">${photo(t.hero, 600, "", "", "(max-width: 900px) 33vw, 18vw", i === 0)}<span>${esc(t.name)}</span></a>`).join("")}
          </div>
        </div>
      </section>

      <section class="wrap section">
        <div class="trip-cards">
          ${TRIPS.map(
            (t) => `<a class="trip-card" href="/${t.id}" style="--c:${t.color};--cs:${t.colorSoft}">
              <div class="trip-card-img">${photo(t.hero, 800, t.name, "", "(max-width: 700px) 100vw, 380px")}</div>
              <div class="trip-card-top">
                <span class="rank-badge">${rankLabel(t.rank)} · ${nDays(t)} jours</span>
                <span class="trip-card-score">${fmt(t.total)}<small>/${MAX}</small></span>
              </div>
              <h2>${esc(t.name)}</h2>
              <p class="trip-card-sub">${esc(t.title)}</p>
              <p class="trip-card-tag">${esc(t.tagline)}</p>
              <ul class="trip-card-hl">${t.highlights.slice(0, 3).map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
              <div class="trip-card-foot">
                <span><strong>${budgetLabel(t)}</strong> sur place</span>
                <span class="trip-card-go">Explorer ${icon.arrow}</span>
              </div>
            </a>`
          ).join("")}
        </div>
      </section>

      <section class="wrap section" id="classement">
        <div class="section-head">
          <h2>Le classement</h2>
          <p>Noté sur cinq critères (chacun sur 10) : visites, paysages, activités insolites, hostels, et sport & aventure (moto, bateau, voilier, randos).</p>
        </div>
        <div class="seg rank-sort" role="radiogroup" aria-label="Trier le classement">
          <button type="button" class="is-on" data-sort="total">Note globale</button>
          ${CRITERIA.map((c) => `<button type="button" data-sort="${c.key}">${c.label}</button>`).join("")}
        </div>
        <div class="ranking" id="ranking"></div>
        <p class="note">Le Pérou reste devant grâce au Machu Picchu et à ses hostels. Le Vietnam est le moins cher, l’Indonésie a les paysages les plus fous (son budget couvre 17 jours, contre 10 pour les autres). Si le sport est ta priorité, trie par « Sport & aventure » : La Réunion + Maurice passe en tête, devant les Açores.</p>
      </section>

      <section class="wrap section">
        <div class="section-head"><h2>En un coup d’œil</h2></div>
        <div class="table-scroll">
          <table class="compare">
            <thead><tr><th></th>${TRIPS.map((t) => `<th style="color:${t.color}">${esc(t.name)}</th>`).join("")}</tr></thead>
            <tbody>
              <tr><th>Durée</th>${TRIPS.map((t) => `<td>${nDays(t)} jours</td>`).join("")}</tr>
              <tr><th>Budget sur place</th>${TRIPS.map((t) => `<td>${budgetLabel(t)}</td>`).join("")}</tr>
              <tr><th>Vol depuis Paris</th>${TRIPS.map((t) => `<td>${esc(t.flight)}</td>`).join("")}</tr>
              <tr><th>Météo en mai</th>${TRIPS.map((t) => `<td>${esc(t.season)}</td>`).join("")}</tr>
              <tr><th>Le moment fort</th>${TRIPS.map((t) => `<td>${esc(t.highlights[t.highlights.length - 2])}</td>`).join("")}</tr>
            </tbody>
          </table>
        </div>
        <p class="credits-list">${TRIPS.map((t) => `<span>${esc(t.name)} — ${credit(t.hero)}</span>`).join("")}</p>
      </section>
    `;
    const drawRanking = (key) => {
      const list = TRIPS.slice().sort((a, b) => key === "total" ? a.rank - b.rank : (b.scores[key] - a.scores[key]) || (b.total - a.total));
      document.getElementById("ranking").innerHTML = list.map((t, i) => `<div class="rank-row" style="--c:${t.color}">
          <div class="rank-row-head">
            <span class="rank-pos">${i < 3 ? medal(i + 1) : '<span class="rank-num">' + (i + 1) + "</span>"}</span>
            <div>
              <h3><a href="/${t.id}">${esc(t.name)}</a> <small class="rank-sub">${esc(t.title)}</small></h3>
              <p>${esc(t.verdict)}</p>
            </div>
            <span class="rank-total">${key === "total" ? fmt(t.total) + "<small>/" + MAX + "</small>" : fmt(t.scores[key]) + "<small>/10</small>"}</span>
          </div>
          ${scoreBars(t, key)}
        </div>`).join("");
    };
    drawRanking("total");
    app.querySelector(".rank-sort").addEventListener("click", (e) => {
      const b = e.target.closest("[data-sort]");
      if (!b) return;
      app.querySelectorAll(".rank-sort button").forEach((x) => x.classList.toggle("is-on", x === b));
      drawRanking(b.dataset.sort);
    });
    loadCredits();
  }

  function renderTrip(trip) {
    renderNav(trip.id);
    document.title = `${trip.name} · ${trip.title} – Roadtrips de mai`;

    // nuits
    const nights = trip.days
      .map((d) => ({ d, s: resolveSleep(trip, d) }))
      .filter((x) => x.s);

    const legs = [];
    trip.days.forEach((d) => d.transport.forEach((t) => legs.push(Object.assign({ day: d.n }, t))));

    app.innerHTML = `
      <section class="hero hero-trip hero-photo" style="--c:${trip.color};--cs:${trip.colorSoft}">
        ${photo(trip.hero, 1920, "", "hero-bg", "100vw", true)}
        <div class="hero-shade"></div>
        ${credit(trip.hero)}
        <div class="wrap">
          <a class="crumb" href="/">${icon.back} Tous les voyages</a>
          <p class="kicker">${rankLabel(trip.rank)} du classement · ${startDate(trip) ? "du " + frDate(startDate(trip), { day: "numeric", month: "long" }) + " au " + frDate(addDays(startDate(trip), nDays(trip) - 1), { day: "numeric", month: "long", year: "numeric" }) : nDays(trip) + " jours en mai"}</p>
          <h1>${esc(trip.name)}<span>${esc(trip.title)}</span></h1>
          <p class="lead">${esc(trip.tagline)}</p>
          <div class="chips">
            <span class="chip"><strong>${fmt(trip.total)}</strong>/${MAX}</span>
            <span class="chip">Budget ${budgetLabel(trip)}</span>
            <span class="chip">${nDays(trip)} jours · ${nDays(trip) - 1} nuits</span>
          </div>
        </div>
      </section>

      <nav class="subnav" aria-label="Sections" style="--c:${trip.color}">
        <div class="wrap subnav-inner">
          <button data-scroll="apercu">Aperçu</button>
          <button data-scroll="carte">Carte</button>
          <button data-scroll="jours">Jour par jour</button>
          <button data-scroll="dormir">Où dormir</button>
          <button data-scroll="transports">Transports</button>
          ${trip.providers ? '<button data-scroll="prestataires">Prestataires</button>' : ""}
          <button data-scroll="budget">Budget</button>
          <button data-scroll="reservations">Réservations</button>
          <button data-scroll="pratique">Infos pratiques</button>
        </div>
      </nav>

      <div style="--c:${trip.color};--cs:${trip.colorSoft}">
        <section class="wrap section" id="apercu">
          <div class="grid-2">
            <div class="card">
              <h2 class="h-card">Ce qui t’attend</h2>
              <ul class="checklist">${trip.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
            </div>
            <div class="card">
              <h2 class="h-card">Notes du voyage</h2>
              ${scoreBars(trip)}
              <div class="proscons">
                <div><h3>Points forts</h3><ul>${trip.pros.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>
                <div><h3>Points de vigilance</h3><ul>${trip.cons.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>
              </div>
            </div>
          </div>
          <div class="callout"><strong>En mai :</strong> ${esc(trip.season.replace(/^Mai = /, ""))}</div>
          ${trip.transition ? `<div class="card transition"><h2 class="h-card">Réunion → Maurice : ${esc(trip.transition.verdict)}</h2><ul class="checklist">${trip.transition.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
        </section>

        <section class="wrap section" id="carte">
          <div class="section-head"><h2>Le parcours</h2><p>Touche un numéro pour ouvrir le détail du jour, une icône pour le trajet. Les boutons sous la carte affichent ou masquent un mode de transport.</p></div>
          ${trip.zones ? `<div class="seg zones" role="group" aria-label="Zoomer sur une étape"><button type="button" class="is-on" data-zone="-1">Tout le voyage</button>${trip.zones.map((z, i) => `<button type="button" data-zone="${i}">${esc(z.label)}</button>`).join("")}</div>` : ""}
          <div class="map map-trip" id="trip-map"></div>
          <div class="legend" id="trip-legend"></div>
          ${routeStrip(trip)}
        </section>

        <section class="wrap section" id="jours">
          <div class="section-head"><h2>Jour par jour</h2><p>Clique sur une journée pour voir le programme heure par heure, les hostels et les transports.</p></div>
          <ol class="days">
            ${trip.days.map((d) => {
              const s = resolveSleep(trip, d);
              return `<li><a class="day-card has-img" href="/${trip.id}/jour-${d.n}">
                <div class="day-thumb">${photo(d.image, 640, d.title, "", "(max-width: 700px) 100vw, 360px")}<span class="day-num">J${d.n}</span></div>
                <div class="day-body">
                  <h3>${esc(d.title)}</h3>
                  <p class="day-sum">${esc(d.summary)}</p>
                  <p class="day-meta">${icon.bed}${esc(s ? s.city : d.nightLabel || "Vol retour")}</p>
                </div>
                <span class="day-go">${icon.arrow}</span>
              </a></li>`;
            }).join("")}
          </ol>
        </section>

        <section class="wrap section" id="dormir">
          <div class="section-head"><h2>Où dormir, nuit par nuit</h2><p>Notre premier choix et les alternatives. Prix indicatifs d’un lit en dortoir.</p></div>
          <div class="table-scroll">
            <table class="nights">
              <thead><tr><th>Nuit</th><th>Lieu</th><th>Notre choix</th><th>Alternatives</th></tr></thead>
              <tbody>
                ${nights.map(({ d, s }) => {
                  const first = s.options[0];
                  const others = s.options.slice(1).map((o) => o.name).join(" · ");
                  return `<tr>
                    <td><a href="/${trip.id}/jour-${d.n}">Nuit ${d.n}</a></td>
                    <td>${esc(s.city)}</td>
                    <td><strong>${esc(first.name)}</strong><br><span class="muted">${esc(first.price)}</span></td>
                    <td class="muted">${esc(others || "—")}</td>
                  </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
        </section>

        <section class="wrap section" id="transports">
          <div class="section-head"><h2>Tous les trajets</h2><p>Dans l’ordre du voyage, avec durée, prix indicatif et comment réserver.</p></div>
          <ol class="legs">
            ${legs.map((t) => `<li class="leg-wrap"><a class="leg-day" href="/${trip.id}/jour-${t.day}">J${t.day}</a><ul class="legs-inner">${transportItem(t)}</ul></li>`).join("")}
          </ol>
        </section>

        ${trip.providers ? `<section class="wrap section" id="prestataires">
          <div class="section-head"><h2>Prestataires et réservations en ligne</h2><p>${esc(trip.providersNote)}</p></div>
          <div class="seg prov-filter" role="group" aria-label="Filtrer les prestataires">
            <button type="button" class="is-on" data-cat="">Tous (${trip.providers.length})</button>
            ${Object.keys(CATS).filter((c) => trip.providers.some((p) => p.cat === c)).map((c) => `<button type="button" data-cat="${c}">${CATS[c].emoji} ${CATS[c].label}</button>`).join("")}
          </div>
          <div class="provs">${trip.providers.map((p) => providerCard(trip, p, true)).join("")}</div>
        </section>` : ""}

        <section class="wrap section" id="budget">
          <div class="section-head"><h2>Budget interactif</h2><p>${esc(trip.budget.note)}. Ajuste le nombre de voyageurs, le type d’hébergement et les activités : le total se recalcule.</p></div>
          <div id="calc"></div>
        </section>

        <section class="wrap section" id="reservations">
          <div class="section-head"><h2>Réservations à faire</h2><p>Indique la date du jour 1 : les dates limites se calculent, tu coches au fur et à mesure (enregistré sur ton appareil) et tu peux ajouter les rappels à ton agenda.</p></div>
          <div id="bookings"></div>
        </section>

        ${trip.variants ? `<section class="wrap section" id="planb">
          <div class="section-head"><h2>Plans B et variantes</h2><p>Quoi faire si une étape saute, ou si tu veux adapter le voyage.</p></div>
          <div class="practical">${trip.variants.map((p) => `<div class="card"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join("")}</div>
        </section>` : ""}

        <section class="wrap section" id="pratique">
          <div class="section-head"><h2>Infos pratiques</h2></div>
          <div class="practical">
            ${trip.practical.map((p) => `<div class="card"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join("")}
          </div>
          <h3 class="h-links">Liens utiles</h3>
          <ul class="links">${trip.links.map((l) => `<li><a href="${l.url}" target="_blank" rel="noopener">${esc(l.label)} ${icon.arrow}</a></li>`).join("")}</ul>
          <details class="credits-details">
            <summary>Crédits photos</summary>
            <ul>${trip.days.filter((d) => d.image).map((d) => `<li>Jour ${d.n} — ${credit(d.image)}</li>`).join("")}</ul>
          </details>
        </section>

        <section class="wrap section other-trips">
          <h2>Les autres voyages</h2>
          <div class="other-grid">
            ${TRIPS.filter((t) => t.id !== trip.id).map((t) => `<a class="other" href="/${t.id}" style="--c:${t.color}"><span>${medal(t.rank)} ${esc(t.name)}</span><small>${esc(t.title)}</small></a>`).join("")}
          </div>
        </section>
      </div>
    `;

    app.querySelectorAll("[data-scroll]").forEach((b) =>
      b.addEventListener("click", () => {
        const el = document.getElementById(b.dataset.scroll);
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 110, behavior: "smooth" });
      })
    );
    const tmap = tripMap(document.getElementById("trip-map"), trip, document.getElementById("trip-legend"));
    const zb = app.querySelector(".zones");
    if (zb && tmap) {
      const full = tmap.getBounds();
      zb.addEventListener("click", (e) => {
        const b = e.target.closest("[data-zone]");
        if (!b) return;
        zb.querySelectorAll("button").forEach((x) => x.classList.toggle("is-on", x === b));
        const z = trip.zones[+b.dataset.zone];
        if (z) tmap.fitBounds(z.bounds, { padding: [20, 20] }); else tmap.fitBounds(full);
      });
    }
    const pf = app.querySelector(".prov-filter");
    if (pf) pf.addEventListener("click", (e) => {
      const b = e.target.closest("[data-cat]");
      if (!b) return;
      pf.querySelectorAll("button").forEach((x) => x.classList.toggle("is-on", x === b));
      app.querySelectorAll(".prov").forEach((c) => { c.hidden = !!b.dataset.cat && c.dataset.cat !== b.dataset.cat; });
    });
    renderCalc(document.getElementById("calc"), trip);
    renderBookings(document.getElementById("bookings"), trip);
    loadCredits();
  }

  function renderDay(trip, day) {
    renderNav(trip.id);
    document.title = `Jour ${day.n} · ${day.title} – ${trip.name}`;
    const sleep = resolveSleep(trip, day);
    const prev = trip.days[day.n - 2];
    const next = trip.days[day.n];

    app.innerHTML = `
      <div style="--c:${trip.color};--cs:${trip.colorSoft}">
        <section class="hero hero-day hero-photo">
          ${photo(day.image, 1920, "", "hero-bg", "100vw", true)}
          <div class="hero-shade"></div>
          ${credit(day.image)}
          <div class="wrap">
            <a class="crumb" href="/${trip.id}">${icon.back} ${esc(trip.name)} · vue d’ensemble</a>
            <div class="day-pills" role="tablist" aria-label="Jours">
              ${trip.days.map((d) => `<a href="/${trip.id}/jour-${d.n}" class="pill${d.n === day.n ? " is-active" : ""}" ${d.n === day.n ? 'aria-current="page"' : ""}>J${d.n}</a>`).join("")}
            </div>
            <p class="kicker">Jour ${day.n} sur ${nDays(trip)}${dayDate(trip, day.n) ? " · " + dayDate(trip, day.n) : ""} · ${esc(day.base)}</p>
            <h1 class="h-day">${esc(day.title)}</h1>
            <p class="lead">${esc(day.summary)}</p>
          </div>
        </section>

        <section class="wrap section day-layout">
          <div class="day-main">
            <div class="map map-day" id="day-map"></div>
            <div class="legend" id="day-legend"></div>
            <ol class="stops-list">${day.stops.map((s, i) => `<li><span class="stop-n">${i + 1}</span><a href="${gmaps(s.name)}" target="_blank" rel="noopener">${esc(s.name)}</a></li>`).join("")}</ol>

            <h2 class="h-block">${icon.clock} Programme</h2>
            <ol class="timeline">
              ${day.schedule.map((s) => `<li><span class="tl-time">${esc(s.time)}</span><p>${esc(s.text)}</p></li>`).join("")}
            </ol>

            ${day.activities && day.activities.length ? `
              <h2 class="h-block">${icon.star} Activités & tarifs</h2>
              <ul class="activities">
                ${day.activities.map((a) => `<li><div><strong>${esc(a.name)}</strong>${a.note ? `<p>${esc(a.note)}</p>` : ""}</div><span class="price">${esc(a.price)}</span></li>`).join("")}
              </ul>` : ""}

            ${day.providers ? `
              <h2 class="h-block">${icon.ticket} Réserver avec</h2>
              <div class="provs">${day.providers.map((id) => trip.providers.find((p) => p.id === id)).filter(Boolean).map((p) => providerCard(trip, p)).join("")}</div>` : ""}

            ${day.tips && day.tips.length ? `
              <h2 class="h-block">${icon.tip} À savoir</h2>
              <ul class="tips">${day.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
          </div>

          <aside class="day-side">
            <div class="card side-card">
              <h2 class="h-block">${icon.bed} Dormir</h2>
              ${sleep ? `
                <p class="side-city">${esc(sleep.city)}</p>
                ${sleep.refDay ? `<p class="muted small">Même hébergement que la nuit ${sleep.refDay}.</p>` : ""}
                ${sleep.intro ? `<p class="small">${esc(sleep.intro)}</p>` : ""}
                <div class="hostels">${sleep.options.map((o) => hostelCard(o, sleep.city)).join("")}</div>
              ` : `<p class="small">${esc(day.nightLabel || "Pas de nuit sur place : c’est le jour du retour.")}</p>`}
            </div>

            <div class="card side-card">
              <h2 class="h-block">${icon.bus} Se déplacer</h2>
              <ul class="legs-inner">${day.transport.map(transportItem).join("")}</ul>
            </div>
          </aside>
        </section>

        <nav class="wrap prevnext" aria-label="Jours précédent et suivant">
          ${prev ? `<a href="/${trip.id}/jour-${prev.n}" class="pn pn-prev">${icon.back}<span><small>Jour ${prev.n}</small>${esc(prev.title)}</span></a>` : `<a href="/${trip.id}" class="pn pn-prev">${icon.back}<span><small>Retour</small>Vue d’ensemble</span></a>`}
          ${next ? `<a href="/${trip.id}/jour-${next.n}" class="pn pn-next"><span><small>Jour ${next.n}</small>${esc(next.title)}</span>${icon.arrow}</a>` : `<a href="/${trip.id}" class="pn pn-next"><span><small>Fin du voyage</small>Vue d’ensemble</span>${icon.arrow}</a>`}
        </nav>
      </div>
    `;
    dayMap(document.getElementById("day-map"), trip, day, document.getElementById("day-legend"));
    loadCredits();
    const active = app.querySelector(".pill.is-active");
    if (active && active.scrollIntoView) active.scrollIntoView({ inline: "center", block: "nearest" });
  }

  function renderNotFound() {
    renderNav(null);
    app.innerHTML = `<section class="wrap section"><h1>Page introuvable</h1><p><a href="/">Retour à l’accueil</a></p></section>`;
  }

  // ---------- router ----------
  // URLs : /  ·  /perou  ·  /perou/jour-3   (les anciens liens #/v/perou/j/3 sont redirigés)
  function legacyRedirect() {
    const m = location.hash.match(/^#\/v\/([\w-]+)(?:\/j\/(\d+))?/);
    if (m) {
      history.replaceState(null, "", "/" + m[1] + (m[2] ? "/jour-" + m[2] : ""));
      return true;
    }
    if (location.hash === "#/") history.replaceState(null, "", "/");
    return false;
  }

  function route() {
    destroyMaps();
    legacyRedirect();
    const parts = location.pathname.split("/").filter(Boolean);
    if (parts.length === 0) renderHome();
    else {
      const trip = tripById(parts[0]);
      if (!trip) return renderNotFound();
      if (parts[1]) {
        const m = parts[1].match(/^jour-(\d+)$/);
        const day = m && trip.days[parseInt(m[1], 10) - 1];
        if (!day) return renderNotFound();
        renderDay(trip, day);
      } else renderTrip(trip);
    }
    const target = location.hash && location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (target) setTimeout(() => target.scrollIntoView(), 0);
    else window.scrollTo(0, 0);
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.target || a.hasAttribute("download") || e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname.startsWith("/.netlify")) return;
    e.preventDefault();
    if (url.pathname === location.pathname && url.hash) {
      history.pushState(null, "", url.pathname + url.hash);
      const el = document.getElementById(url.hash.slice(1));
      if (el) el.scrollIntoView({ behavior: "smooth" });
      return;
    }
    history.pushState(null, "", url.pathname + url.hash);
    route();
  });
  window.addEventListener("popstate", route);
  window.addEventListener("hashchange", () => { if (/^#\/v\//.test(location.hash) || location.hash === "#/") route(); });
  route();
})();
