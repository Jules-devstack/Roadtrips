(function () {
  "use strict";

  const TRIPS = (window.TRIPS || []).slice().sort((a, b) => a.rank - b.rank);
  const app = document.getElementById("app");
  const topnav = document.getElementById("topnav");
  let maps = [];

  const CRITERIA = [
    { key: "visites", label: "Visites" },
    { key: "paysages", label: "Paysages" },
    { key: "insolite", label: "Activités insolites" },
    { key: "hostels", label: "Hostels" }
  ];

  // ---------- helpers ----------
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = (n) => String(n).replace(".", ",");
  const gmaps = (q) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  const booking = (q) => "https://www.booking.com/searchresults.fr.html?ss=" + encodeURIComponent(q);
  const hostelworld = (q) => "https://www.google.com/search?q=" + encodeURIComponent(q + " hostelworld");
  const tripById = (id) => TRIPS.find((t) => t.id === id);
  const medal = (r) => ["🥇", "🥈", "🥉"][r - 1] || "";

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
    const map = L.map(el, { scrollWheelZoom: false, tap: true });
    L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: "abcd",
      maxZoom: 18
    }).addTo(map);
    map.on("focus", () => map.scrollWheelZoom.enable());
    map.on("blur", () => map.scrollWheelZoom.disable());
    maps.push(map);
    return map;
  }

  function tripMap(el, trip) {
    if (!window.L || !el) return;
    const map = baseMap(el);
    const all = [];
    trip.days.forEach((d) => {
      d.stops.forEach((s, i) => {
        all.push([s.lat, s.lng]);
        if (i === 0) {
          L.marker([s.lat, s.lng], { icon: numberedIcon(d.n, trip.color) })
            .addTo(map)
            .bindPopup(`<strong>Jour ${d.n} · ${esc(d.title)}</strong><br>${esc(d.base)}<br><a href="#/v/${trip.id}/j/${d.n}">Voir le détail du jour →</a>`);
        } else {
          L.circleMarker([s.lat, s.lng], { radius: 5, color: "#fff", weight: 2, fillColor: trip.color, fillOpacity: 0.9 })
            .addTo(map)
            .bindPopup(`<strong>${esc(s.name)}</strong><br>Jour ${d.n}`);
        }
      });
    });
    L.polyline(all, { color: trip.color, weight: 3, opacity: 0.55, dashArray: "6 8" }).addTo(map);
    map.fitBounds(L.latLngBounds(all), { padding: [30, 30] });
  }

  function dayMap(el, trip, day) {
    if (!window.L || !el) return;
    const map = baseMap(el);
    const pts = day.stops.map((s) => [s.lat, s.lng]);
    day.stops.forEach((s, i) => {
      L.marker([s.lat, s.lng], { icon: numberedIcon(i + 1, trip.color, true) })
        .addTo(map)
        .bindPopup(`<strong>${esc(s.name)}</strong><br><a href="${gmaps(s.name)}" target="_blank" rel="noopener">Ouvrir dans Google Maps</a>`);
    });
    if (pts.length > 1) L.polyline(pts, { color: trip.color, weight: 3, opacity: 0.6, dashArray: "6 8" }).addTo(map);
    if (pts.length === 1) map.setView(pts[0], 12);
    else map.fitBounds(L.latLngBounds(pts), { padding: [40, 40], maxZoom: 13 });
  }

  // ---------- nav ----------
  function renderNav(activeId) {
    topnav.innerHTML = TRIPS.map(
      (t) => `<a href="#/v/${t.id}" class="topnav-link${t.id === activeId ? " is-active" : ""}" style="--c:${t.color}"><span class="dot"></span>${esc(t.name)}</a>`
    ).join("");
  }

  // ---------- components ----------
  function scoreBars(trip) {
    return `<div class="scorebars">${CRITERIA.map(
      (c) => `<div class="scorebar"><span class="scorebar-label">${c.label}</span><span class="scorebar-track"><span class="scorebar-fill" style="width:${trip.scores[c.key] * 10}%;background:${trip.color}"></span></span><span class="scorebar-val">${fmt(trip.scores[c.key])}</span></div>`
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
    return `<li class="leg">
      <div class="leg-route"><strong>${esc(t.from)}</strong>${icon.arrow}<strong>${esc(t.to)}</strong></div>
      <div class="leg-mode">${esc(t.mode)}</div>
      <div class="leg-meta">
        <span>${icon.clock}${esc(t.duration)}</span>
        <span>${icon.ticket}${esc(t.price)}</span>
      </div>
      ${t.how ? `<p class="leg-how">${esc(t.how)}</p>` : ""}
    </li>`;
  }

  // ---------- pages ----------
  function renderHome() {
    renderNav(null);
    document.title = "Roadtrips de mai · 3 voyages de 10 jours";
    const best = TRIPS[0];
    app.innerHTML = `
      <section class="hero hero-home">
        <div class="wrap">
          <p class="kicker">10 jours · mai · backpack & hostels</p>
          <h1>Trois roadtrips pour<br>en prendre plein les yeux</h1>
          <p class="lead">Des visites, des paysages à couper le souffle, des activités insolites enchaînées et des nuits en hostel. Pour chaque voyage : l’itinéraire jour par jour, où dormir, comment se déplacer et combien ça coûte.</p>
          <div class="hero-cta">
            <a class="btn" href="#/v/${best.id}" style="--c:${best.color}">Voir le n° 1 : ${esc(best.name)} ${icon.arrow}</a>
            <a class="btn btn-ghost" href="#classement">Voir le classement</a>
          </div>
        </div>
      </section>

      <section class="wrap section">
        <div class="trip-cards">
          ${TRIPS.map(
            (t) => `<a class="trip-card" href="#/v/${t.id}" style="--c:${t.color};--cs:${t.colorSoft}">
              <div class="trip-card-top">
                <span class="rank-badge">${medal(t.rank)} n° ${t.rank}</span>
                <span class="trip-card-score">${fmt(t.total)}<small>/40</small></span>
              </div>
              <h2>${esc(t.name)}</h2>
              <p class="trip-card-sub">${esc(t.title)}</p>
              <p class="trip-card-tag">${esc(t.tagline)}</p>
              <ul class="trip-card-hl">${t.highlights.slice(0, 3).map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
              <div class="trip-card-foot">
                <span><strong>${esc(t.budget.total)}</strong> sur place</span>
                <span class="trip-card-go">Explorer ${icon.arrow}</span>
              </div>
            </a>`
          ).join("")}
        </div>
      </section>

      <section class="wrap section" id="classement">
        <div class="section-head">
          <h2>Le classement</h2>
          <p>Noté sur les quatre critères du voyage : visites, paysages, activités insolites et hostels (chacun sur 10).</p>
        </div>
        <div class="ranking">
          ${TRIPS.map(
            (t) => `<div class="rank-row" style="--c:${t.color}">
              <div class="rank-row-head">
                <span class="rank-pos">${medal(t.rank)}</span>
                <div>
                  <h3><a href="#/v/${t.id}">${esc(t.name)}</a></h3>
                  <p>${esc(t.verdict)}</p>
                </div>
                <span class="rank-total">${fmt(t.total)}<small>/40</small></span>
              </div>
              ${scoreBars(t)}
            </div>`
          ).join("")}
        </div>
        <p class="note">L’écart est faible. Le Pérou gagne grâce au Machu Picchu. Le Vietnam est le moins cher et le plus simple à organiser. L’Indonésie a les paysages les plus spectaculaires et la meilleure météo en mai.</p>
      </section>

      <section class="wrap section">
        <div class="section-head"><h2>En un coup d’œil</h2></div>
        <div class="table-scroll">
          <table class="compare">
            <thead><tr><th></th>${TRIPS.map((t) => `<th style="color:${t.color}">${esc(t.name)}</th>`).join("")}</tr></thead>
            <tbody>
              <tr><th>Budget sur place</th>${TRIPS.map((t) => `<td>${esc(t.budget.total)}</td>`).join("")}</tr>
              <tr><th>Vol depuis Paris</th>${TRIPS.map((t) => `<td>${esc(t.flight)}</td>`).join("")}</tr>
              <tr><th>Météo en mai</th>${TRIPS.map((t) => `<td>${esc(t.season)}</td>`).join("")}</tr>
              <tr><th>Le moment fort</th>${TRIPS.map((t) => `<td>${esc(t.highlights[t.highlights.length - 2])}</td>`).join("")}</tr>
            </tbody>
          </table>
        </div>
      </section>
    `;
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
      <section class="hero hero-trip" style="--c:${trip.color};--cs:${trip.colorSoft}">
        <div class="wrap">
          <a class="crumb" href="#/">${icon.back} Les 3 voyages</a>
          <p class="kicker">${medal(trip.rank)} n° ${trip.rank} du classement · 10 jours en mai</p>
          <h1>${esc(trip.name)}<span>${esc(trip.title)}</span></h1>
          <p class="lead">${esc(trip.tagline)}</p>
          <div class="chips">
            <span class="chip"><strong>${fmt(trip.total)}</strong>/40</span>
            <span class="chip">Budget ${esc(trip.budget.total)}</span>
            <span class="chip">10 jours · 9 nuits</span>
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
          <button data-scroll="budget">Budget</button>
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
          <div class="callout"><strong>Mai :</strong> ${esc(trip.season)}</div>
        </section>

        <section class="wrap section" id="carte">
          <div class="section-head"><h2>Le parcours</h2><p>Touche un numéro pour ouvrir le détail du jour.</p></div>
          <div class="map map-trip" id="trip-map"></div>
        </section>

        <section class="wrap section" id="jours">
          <div class="section-head"><h2>Jour par jour</h2><p>Clique sur une journée pour voir le programme heure par heure, les hostels et les transports.</p></div>
          <ol class="days">
            ${trip.days.map((d) => {
              const s = resolveSleep(trip, d);
              return `<li><a class="day-card" href="#/v/${trip.id}/j/${d.n}">
                <span class="day-num">J${d.n}</span>
                <div class="day-body">
                  <h3>${esc(d.title)}</h3>
                  <p class="day-sum">${esc(d.summary)}</p>
                  <p class="day-meta">${icon.bed}${s ? esc(s.city) : "Vol retour"}</p>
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
                    <td><a href="#/v/${trip.id}/j/${d.n}">Nuit ${d.n}</a></td>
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
            ${legs.map((t) => `<li class="leg-wrap"><a class="leg-day" href="#/v/${trip.id}/j/${t.day}">J${t.day}</a><ul class="legs-inner">${transportItem(t)}</ul></li>`).join("")}
          </ol>
        </section>

        <section class="wrap section" id="budget">
          <div class="section-head"><h2>Budget estimé</h2><p>${esc(trip.budget.note)}.</p></div>
          <div class="grid-2">
            <div class="card budget-total">
              <span class="muted">Total sur place</span>
              <strong>${esc(trip.budget.total)}</strong>
              <p class="muted">${esc(trip.flight)}</p>
            </div>
            <div class="card">
              <ul class="budget-list">${trip.budget.items.map((i) => `<li><span>${esc(i.label)}</span><strong>${esc(i.amount)}</strong></li>`).join("")}</ul>
            </div>
          </div>
        </section>

        <section class="wrap section" id="pratique">
          <div class="section-head"><h2>Infos pratiques</h2></div>
          <div class="practical">
            ${trip.practical.map((p) => `<div class="card"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join("")}
          </div>
          <h3 class="h-links">Liens utiles</h3>
          <ul class="links">${trip.links.map((l) => `<li><a href="${l.url}" target="_blank" rel="noopener">${esc(l.label)} ${icon.arrow}</a></li>`).join("")}</ul>
        </section>

        <section class="wrap section other-trips">
          <h2>Les autres voyages</h2>
          <div class="other-grid">
            ${TRIPS.filter((t) => t.id !== trip.id).map((t) => `<a class="other" href="#/v/${t.id}" style="--c:${t.color}"><span>${medal(t.rank)} ${esc(t.name)}</span><small>${esc(t.title)}</small></a>`).join("")}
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
    tripMap(document.getElementById("trip-map"), trip);
  }

  function renderDay(trip, day) {
    renderNav(trip.id);
    document.title = `Jour ${day.n} · ${day.title} – ${trip.name}`;
    const sleep = resolveSleep(trip, day);
    const prev = trip.days[day.n - 2];
    const next = trip.days[day.n];

    app.innerHTML = `
      <div style="--c:${trip.color};--cs:${trip.colorSoft}">
        <section class="hero hero-day">
          <div class="wrap">
            <a class="crumb" href="#/v/${trip.id}">${icon.back} ${esc(trip.name)} · vue d’ensemble</a>
            <div class="day-pills" role="tablist" aria-label="Jours">
              ${trip.days.map((d) => `<a href="#/v/${trip.id}/j/${d.n}" class="pill${d.n === day.n ? " is-active" : ""}" ${d.n === day.n ? 'aria-current="page"' : ""}>J${d.n}</a>`).join("")}
            </div>
            <p class="kicker">Jour ${day.n} sur 10 · ${esc(day.base)}</p>
            <h1 class="h-day">${esc(day.title)}</h1>
            <p class="lead">${esc(day.summary)}</p>
          </div>
        </section>

        <section class="wrap section day-layout">
          <div class="day-main">
            <div class="map map-day" id="day-map"></div>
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
              ` : `<p class="small">Pas de nuit sur place : c’est le jour du retour.</p>`}
            </div>

            <div class="card side-card">
              <h2 class="h-block">${icon.bus} Se déplacer</h2>
              <ul class="legs-inner">${day.transport.map(transportItem).join("")}</ul>
            </div>
          </aside>
        </section>

        <nav class="wrap prevnext" aria-label="Jours précédent et suivant">
          ${prev ? `<a href="#/v/${trip.id}/j/${prev.n}" class="pn pn-prev">${icon.back}<span><small>Jour ${prev.n}</small>${esc(prev.title)}</span></a>` : `<a href="#/v/${trip.id}" class="pn pn-prev">${icon.back}<span><small>Retour</small>Vue d’ensemble</span></a>`}
          ${next ? `<a href="#/v/${trip.id}/j/${next.n}" class="pn pn-next"><span><small>Jour ${next.n}</small>${esc(next.title)}</span>${icon.arrow}</a>` : `<a href="#/v/${trip.id}" class="pn pn-next"><span><small>Fin du voyage</small>Vue d’ensemble</span>${icon.arrow}</a>`}
        </nav>
      </div>
    `;
    dayMap(document.getElementById("day-map"), trip, day);
    const active = app.querySelector(".pill.is-active");
    if (active && active.scrollIntoView) active.scrollIntoView({ inline: "center", block: "nearest" });
  }

  function renderNotFound() {
    renderNav(null);
    app.innerHTML = `<section class="wrap section"><h1>Page introuvable</h1><p><a href="#/">Retour à l’accueil</a></p></section>`;
  }

  // ---------- router ----------
  function route() {
    destroyMaps();
    const hash = location.hash.replace(/^#/, "");
    if (hash === "classement") {
      renderHome();
      const el = document.getElementById("classement");
      if (el) el.scrollIntoView();
      return;
    }
    const parts = hash.split("/").filter(Boolean);
    if (parts.length === 0) renderHome();
    else if (parts[0] === "v" && parts[1]) {
      const trip = tripById(parts[1]);
      if (!trip) return renderNotFound();
      if (parts[2] === "j" && parts[3]) {
        const day = trip.days[parseInt(parts[3], 10) - 1];
        if (!day) return renderNotFound();
        renderDay(trip, day);
      } else renderTrip(trip);
    } else renderNotFound();
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", route);
  route();
})();
