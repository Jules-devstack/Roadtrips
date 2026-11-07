// Croatie (Dalmatie) — 10 jours en mai
window.TRIPS = window.TRIPS || [];
window.TRIPS.push({
  id: "croatie",
  hero: "Pakleni otoci - panoramio.jpg",
  name: "Croatie",
  title: "Îles de Dalmatie en mode sport",
  tagline: "Canyoning dans la Cetina, scooter et bateau sans permis sur l’île de Vis, kayak et voilier autour de Hvar, puis le sommet du Biokovo au-dessus de la mer.",
  color: "#b45309",
  colorSoft: "#fdecd2",
  scores: { visites: 8.5, paysages: 8.5, insolite: 7.5, hostels: 8, sport: 9 },
  verdict: "Le plus facile à organiser depuis Paris (2 h de vol) : îles, mer turquoise et sports nautiques en avant-saison, avec de bons hostels à Split et Hvar.",
  season: "Mai = avant-saison idéale : 20–25 °C, soleil, peu de monde, prix plus doux qu’en été. L’eau est encore fraîche (~19 °C) et certains bateaux ou lignes de ferry ont des horaires réduits avant juin.",
  flight: "Paris → Split (vol direct, ~2 h). Retour depuis Split.",
  budget: { total: "", note: "par personne sur place, hors vol Paris ⇄ Split (compter ~120–250 € A/R)" },
  highlights: [
    "Canyoning et tyroliennes au-dessus du canyon de la Cetina",
    "Tour de Vis en scooter, plage de Stiniva au fond d’une crique",
    "Petit bateau sans permis pour explorer les criques et la grotte bleue",
    "Tunnels militaires secrets de l’ex-Yougoslavie à Vis",
    "Kayak de mer aux îles Pakleni et journée en voilier",
    "Sommet du Biokovo (1 762 m) et Skywalk au-dessus de l’Adriatique"
  ],
  pros: [
    "Vol court et bon marché, pas de décalage",
    "Beaucoup de sports nautiques faciles à réserver",
    "Bons hostels à Split et Hvar",
    "Visites intéressantes (palais de Dioclétien, Hvar, Vis)"
  ],
  cons: [
    "Paysages moins « extrêmes » que les volcans ou les Andes",
    "Mer encore fraîche en mai",
    "Peu d’hostels à Vis et Makarska (chambres chez l’habitant)",
    "Voilier privé cher si tu voyages seul"
  ],
  practical: [
    { title: "Formalités", text: "Union européenne et zone euro : carte d’identité suffit." },
    { title: "Ferries", text: "Jadrolinija (et quelques compagnies privées) relie Split à Vis et Hvar plusieurs fois par jour. Les horaires de mai sont plus réduits qu’en été : réserve en ligne et vérifie la veille." },
    { title: "Bateau sans permis", text: "Les petits bateaux à moteur de faible puissance se louent sans permis ; au-delà, un permis bateau est demandé. Le loueur te le dira : demande la puissance exacte du moteur." },
    { title: "Scooter", text: "Location facile sur Vis et Hvar. Pour un 125 cm³, vérifie les conditions de permis avec le loueur (un 50 cm³ se loue en général avec le permis B)." },
    { title: "Argent", text: "Euro. Les prix ont beaucoup augmenté ces dernières années, surtout à Hvar : mai reste moins cher que l’été." },
    { title: "Voilier", text: "Pour un voyageur seul, préfère une sortie partagée à la journée. Un voilier privé avec skipper (1 à 3 jours depuis Split ou Hvar) devient intéressant à 4–6." }
  ],
  links: [
    { label: "Ferries Jadrolinija", url: "https://www.jadrolinija.hr" },
    { label: "Parc naturel du Biokovo", url: "https://pp-biokovo.hr" },
    { label: "Office de tourisme de Croatie", url: "https://croatia.hr" }
  ],
  days: [
    {
      n: 1, image: "View of Diocletian's Palace, Split 01.jpg", title: "Split, palais et colline", base: "Split",
      summary: "Arrivée à Split, palais de Dioclétien, puis montée sur la colline de Marjan pour le coucher du soleil.",
      stops: [
        { name: "Aéroport de Split", lat: 43.5389, lng: 16.298 },
        { name: "Palais de Dioclétien", lat: 43.508, lng: 16.44 },
        { name: "Colline de Marjan (Telegrin)", lat: 43.509, lng: 16.4 }
      ],
      schedule: [
        { time: "Midi", text: "Arrivée, bus jusqu’au centre (~30 min)." },
        { time: "14 h", text: "Palais de Dioclétien : caves romaines, péristyle, clocher." },
        { time: "17 h 30", text: "Marjan à pied ou en courant jusqu’à Telegrin, vue sur les îles." },
        { time: "Soir", text: "Dîner chez Fife (grillades de poisson à petit prix), bars du vieux centre." }
      ],
      activities: [{ name: "Clocher de la cathédrale + caves", price: "~10–15 €", note: "" }],
      sleep: {
        city: "Split (2 nuits)",
        intro: "Plein d’hostels dans la vieille ville et à deux pas du port des ferries.",
        options: [
          { name: "Split Backpackers", tag: "Notre choix", vibe: "Un des hostels les mieux notés du pays", price: "Dortoir ~18–30 €" },
          { name: "Hostel One Split", vibe: "Primé, événements plusieurs soirs par semaine", price: "Dortoir dès ~19 €" },
          { name: "Booze & Snooze Social Hostel", tag: "Pour faire la fête", vibe: "Hostel festif du centre", price: "Dortoir ~18–30 €" },
          { name: "Hostel Dvor", vibe: "Calme, ouvert de mai à octobre", price: "Dortoir ~18–28 €" }
        ]
      },
      transport: [{ from: "Aéroport de Split", to: "Centre", mode: "Navette aéroport ou bus 37", duration: "~30–45 min", price: "~5–8 €", how: "La navette part à chaque arrivée de vol." }],
      tips: []
    },
    {
      n: 2, image: "Cetina-Canyon in Omis, Croatia.JPG", title: "Canyon de la Cetina", base: "Split",
      summary: "Journée à Omiš : canyoning dans la Cetina le matin, tyroliennes au-dessus du canyon l’après-midi.",
      stops: [
        { name: "Omiš", lat: 43.444, lng: 16.69 },
        { name: "Canyon de la Cetina", lat: 43.45, lng: 16.72 },
        { name: "Forteresse Mirabella", lat: 43.445, lng: 16.689 }
      ],
      schedule: [
        { time: "8 h", text: "Bus Split → Omiš (~40 min)." },
        { time: "9 h", text: "Canyoning dans la Cetina : nage, sauts et toboggans (~4 h)." },
        { time: "15 h", text: "Tyroliennes au-dessus du canyon (plusieurs câbles, jusqu’à plusieurs centaines de mètres)." },
        { time: "18 h", text: "Forteresse Mirabella, puis retour à Split." }
      ],
      activities: [
        { name: "Canyoning Cetina", price: "~50–70 €", note: "Combinaison et casque fournis." },
        { name: "Tyroliennes d’Omiš", price: "~60–70 €", note: "" },
        { name: "Alternative : rafting sur la Cetina", price: "~35–45 €", note: "" }
      ],
      sleep: { sameAs: 1 },
      transport: [{ from: "Split", to: "Omiš", mode: "Bus local", duration: "~40 min", price: "~4–5 €", how: "Bus fréquents depuis la gare routière de Split." }],
      tips: []
    },
    {
      n: 3, image: "Stiniva beach, island of Vis, Croatia (2).jpg", title: "L’île de Vis en scooter", base: "Vis / Komiža",
      summary: "Ferry pour Vis, l’île la plus sauvage (zone militaire fermée jusqu’en 1989), tour en scooter et descente à la plage de Stiniva.",
      stops: [
        { name: "Port de Vis", lat: 43.06, lng: 16.18 },
        { name: "Plage de Stiniva", lat: 43.0185, lng: 16.1696 },
        { name: "Mont Hum", lat: 43.03, lng: 16.11 },
        { name: "Komiža", lat: 43.043, lng: 16.091 }
      ],
      schedule: [
        { time: "9 h", text: "Ferry ou catamaran Split → Vis (~1 h 30–2 h 20)." },
        { time: "12 h", text: "Location du scooter, route vers le sud." },
        { time: "13 h", text: "Descente à pied (raide, ~20 min) vers Stiniva, crique fermée par deux falaises." },
        { time: "18 h", text: "Mont Hum (587 m) au coucher du soleil, puis Komiža." }
      ],
      activities: [{ name: "Scooter (2 jours)", price: "~50–80 €", note: "" }],
      sleep: {
        city: "Vis ou Komiža (2 nuits)",
        intro: "Pas vraiment d’hostels à Vis : chambres chez l’habitant (« sobe ») et petits appartements.",
        options: [
          { name: "Chambres chez l’habitant à Komiža", tag: "Notre choix", vibe: "Village de pêcheurs, départ des bateaux pour la grotte bleue", price: "~30–50 € par personne" },
          { name: "Appartements à Vis (ville)", vibe: "Plus de restos, arrivée des ferries", price: "~35–60 €" }
        ]
      },
      transport: [{ from: "Split", to: "Vis", mode: "Ferry ou catamaran Jadrolinija", duration: "~1 h 30–2 h 20", price: "~6–15 €", how: "Réserve en ligne, surtout le dernier ferry." }],
      tips: []
    },
    {
      n: 4, image: "The blue cave on Biševo Island, Croatia.jpg", title: "Bateau sans permis et tunnels secrets", base: "Vis / Komiža",
      summary: "Location d’un petit bateau pour explorer les criques, la grotte bleue de Biševo, puis les tunnels militaires de Tito.",
      stops: [
        { name: "Komiža (location de bateaux)", lat: 43.043, lng: 16.091 },
        { name: "Grotte bleue de Biševo", lat: 42.98, lng: 16.03 },
        { name: "Tunnels militaires et grotte de Tito", lat: 43.03, lng: 16.12 }
      ],
      schedule: [
        { time: "9 h", text: "Location d’un petit bateau à moteur à Komiža, criques et baignades." },
        { time: "11 h", text: "Grotte bleue de Biševo (la lumière est la plus belle en fin de matinée ; entrée en petite barque officielle)." },
        { time: "15 h", text: "Tour en jeep des installations militaires : tunnels pour sous-marins, bunkers, grotte de Tito." },
        { time: "Soir", text: "Pêche du jour à Komiža." }
      ],
      activities: [
        { name: "Petit bateau sans permis (journée)", price: "~70–110 € le bateau", note: "Demande la puissance du moteur : au-delà d’un certain seuil, un permis est exigé." },
        { name: "Entrée grotte bleue", price: "~15–25 €", note: "Peut fermer si la mer est agitée." },
        { name: "Tour militaire en jeep", price: "~40–50 €", note: "" }
      ],
      sleep: { sameAs: 3 },
      transport: [{ from: "Komiža", to: "Biševo", mode: "Petit bateau loué", duration: "~30 min", price: "Inclus dans la location", how: "Ne pars que si la mer est calme ; sinon prends le bateau-taxi." }],
      tips: []
    },
    {
      n: 5, image: "View of Hvar 02.jpg", title: "Cap sur Hvar", base: "Hvar (ville)",
      summary: "Retour à Split puis catamaran pour Hvar, montée à la forteresse pour le coucher du soleil.",
      stops: [
        { name: "Port de Split", lat: 43.503, lng: 16.44 },
        { name: "Hvar (ville)", lat: 43.172, lng: 16.442 },
        { name: "Forteresse espagnole (Fortica)", lat: 43.176, lng: 16.442 }
      ],
      schedule: [
        { time: "Matin", text: "Ferry Vis → Split." },
        { time: "Midi", text: "Catamaran Split → Hvar (~1 h)." },
        { time: "18 h", text: "Montée à la forteresse : vue sur le port et les îles Pakleni." },
        { time: "Soir", text: "Bars de Hvar (plus calmes en mai qu’en été)." }
      ],
      activities: [{ name: "Forteresse de Hvar", price: "~10 €", note: "" }],
      sleep: {
        city: "Hvar (3 nuits)",
        intro: "L’île la plus festive de Croatie, avec de bons hostels.",
        options: [
          { name: "Youth Hostel Villa Marija", tag: "Notre choix", vibe: "Primé, très bien noté, à 15 min du centre", price: "Dortoir dès ~15–25 €" },
          { name: "The White Rabbit Hostel", tag: "Pour faire la fête", vibe: "Social, en plein centre", price: "Dortoir ~20–35 €" },
          { name: "Hostel Kapa", vibe: "Bien situé, ambiance détendue", price: "Dortoir ~20–30 €" }
        ]
      },
      transport: [
        { from: "Vis", to: "Split", mode: "Ferry / catamaran", duration: "~1 h 30–2 h 20", price: "~6–15 €", how: "" },
        { from: "Split", to: "Hvar", mode: "Catamaran (Jadrolinija, Krilo…)", duration: "~1 h", price: "~10–20 €", how: "Le catamaran arrive directement à Hvar ville ; le ferry auto arrive à Stari Grad." }
      ],
      tips: []
    },
    {
      n: 6, image: "Pakleni otoci - panoramio (3).jpg", title: "Kayak aux îles Pakleni", base: "Hvar",
      summary: "Kayak de mer vers l’archipel des Pakleni, snorkel et criques désertes, puis scooter jusqu’à la plage de Dubovica.",
      stops: [
        { name: "Îles Pakleni (Palmižana)", lat: 43.163, lng: 16.39 },
        { name: "Plage de Dubovica", lat: 43.15, lng: 16.54 }
      ],
      schedule: [
        { time: "9 h", text: "Kayak de mer guidé vers les Pakleni (~5 h avec pauses snorkel et déjeuner)." },
        { time: "16 h", text: "Scooter vers Dubovica, crique au pied d’un hameau abandonné." },
        { time: "Soir", text: "Coucher de soleil depuis le monastère franciscain." }
      ],
      activities: [
        { name: "Kayak de mer aux Pakleni", price: "~45–65 €", note: "" },
        { name: "Scooter (journée)", price: "~30–45 €", note: "" }
      ],
      sleep: { sameAs: 5 },
      transport: [{ from: "Hvar", to: "Pakleni", mode: "Kayak (ou bateau-taxi ~10 €)", duration: "~45 min de pagaie", price: "Inclus", how: "" }],
      tips: []
    },
    {
      n: 7, image: "Sailing boats on the Stari Grad harbour, Croatia (PPL3-Altered) julesvernex2.jpg", title: "Journée en voilier", base: "Hvar",
      summary: "Une journée à la voile autour de Hvar : prise de barre, baignades dans les criques, déjeuner à bord.",
      stops: [
        { name: "Hvar (départ)", lat: 43.172, lng: 16.442 },
        { name: "Criques des Pakleni", lat: 43.155, lng: 16.36 },
        { name: "Stari Grad", lat: 43.184, lng: 16.6 }
      ],
      schedule: [
        { time: "9 h 30", text: "Départ en voilier depuis Hvar." },
        { time: "Journée", text: "Navigation, initiation aux manœuvres, baignades et snorkel dans les criques." },
        { time: "Soir", text: "Retour au port, dernière soirée sur l’île." }
      ],
      activities: [
        { name: "Sortie partagée en voilier (journée)", price: "~80–130 €", note: "Pour un groupe de 4–6, un voilier privé avec skipper revient au même prix par personne." }
      ],
      sleep: { sameAs: 5 },
      transport: [{ from: "Hvar", to: "Mer", mode: "Voilier", duration: "Journée", price: "Inclus", how: "Réserve 2–3 jours avant en surveillant le vent." }],
      tips: ["Variante : une sortie de 2 jours avec nuit à bord depuis Split si vous êtes plusieurs."]
    },
    {
      n: 8, image: "Makarska and Biokovo massif (19208755896).jpg", title: "Makarska au pied du Biokovo", base: "Makarska",
      summary: "Catamaran retour vers Split, bus le long de la côte jusqu’à Makarska, plage et repérage du sentier du lendemain.",
      stops: [
        { name: "Split", lat: 43.503, lng: 16.44 },
        { name: "Makarska", lat: 43.297, lng: 17.017 }
      ],
      schedule: [
        { time: "Matin", text: "Catamaran Hvar → Split (~1 h)." },
        { time: "Midi", text: "Bus côtier Split → Makarska (~1 h 15)." },
        { time: "Après-midi", text: "Baignade sur la longue plage de galets, paddle." },
        { time: "Soir", text: "Préparation du sac, coucher tôt." }
      ],
      activities: [{ name: "Location paddle", price: "~10–15 €/h", note: "" }],
      sleep: {
        city: "Makarska (2 nuits)",
        intro: "Station balnéaire avec surtout des chambres et appartements chez l’habitant.",
        options: [
          { name: "Chambres chez l’habitant de Makarska", tag: "Notre choix", vibe: "Au plus près du départ du sentier du Biokovo", price: "~25–45 € par personne" }
        ]
      },
      transport: [
        { from: "Hvar", to: "Split", mode: "Catamaran", duration: "~1 h", price: "~10–20 €", how: "" },
        { from: "Split", to: "Makarska", mode: "Bus", duration: "~1 h 15", price: "~8–12 €", how: "Bus fréquents le long de la côte." }
      ],
      tips: []
    },
    {
      n: 9, image: "The highest peak Sv Jure (1762 m) in Biokovo Nature Park.jpg", title: "Le Biokovo depuis la mer", base: "Makarska",
      summary: "Grosse rando : de la mer au sommet du Sveti Jure (1 762 m), puis le Skywalk en verre au-dessus du vide.",
      stops: [
        { name: "Makarska", lat: 43.297, lng: 17.017 },
        { name: "Vošac", lat: 43.312, lng: 17.04 },
        { name: "Sveti Jure (1 762 m)", lat: 43.342, lng: 17.054 },
        { name: "Skywalk du Biokovo", lat: 43.33, lng: 17.05 }
      ],
      schedule: [
        { time: "6 h", text: "Départ à pied depuis Makarska (ou navette jusqu’au parc pour raccourcir)." },
        { time: "9 h", text: "Sommet du Vošac, vue sur Brač et Hvar." },
        { time: "12 h", text: "Sveti Jure, deuxième plus haut sommet de Croatie, vue jusqu’en Italie par temps clair." },
        { time: "14 h", text: "Skywalk : plateforme en verre suspendue au-dessus de la falaise." },
        { time: "Soir", text: "Descente en navette ou à pied, baignade de récupération." }
      ],
      activities: [{ name: "Entrée du parc naturel du Biokovo", price: "~8–15 €", note: "Navettes payantes possibles jusqu’au sommet." }],
      sleep: { sameAs: 8 },
      transport: [{ from: "Makarska", to: "Biokovo", mode: "À pied (ou navette du parc)", duration: "~6–8 h aller", price: "—", how: "Pars très tôt, il n’y a pas d’ombre sur la partie haute." }],
      tips: ["Prends au moins 3 L d’eau : pas de source sur le parcours."]
    },
    {
      n: 10, image: "Marjan, Split, Croatia 20220508 04.jpg", title: "Retour par Split", base: "Vol retour",
      summary: "Bus Makarska → aéroport de Split, vol pour Paris.",
      stops: [
        { name: "Makarska", lat: 43.297, lng: 17.017 },
        { name: "Aéroport de Split", lat: 43.5389, lng: 16.298 }
      ],
      schedule: [
        { time: "Matin", text: "Dernière baignade." },
        { time: "Midi", text: "Bus vers Split puis navette aéroport (~2 h au total), vol vers Paris." }
      ],
      activities: [],
      sleep: null,
      transport: [{ from: "Makarska", to: "Aéroport de Split", mode: "Bus + navette", duration: "~2 h", price: "~12–18 €", how: "Prévois de la marge, la route côtière peut être chargée." }],
      tips: []
    }
  ]
});
