// Indonésie — 10 jours en mai
window.TRIPS = window.TRIPS || [];
window.TRIPS.push({
  id: "indonesie",
  hero: "Pulau_Padar_1.jpg",
  rank: 3,
  name: "Indonésie",
  title: "Gili, volcan Rinjani & Komodo",
  tagline: "Tortues aux Gili, nuit au bord du cratère du Rinjani et deux jours en bateau parmi les dragons et les raies manta.",
  color: "#1d4ed8",
  colorSoft: "#dce6fd",
  scores: { visites: 6, paysages: 10, insolite: 9.5, hostels: 9, sport: 9 },
  total: 34.5,
  verdict: "Les paysages les plus spectaculaires et la meilleure météo en mai, mais peu de visites culturelles et une logistique plus lourde.",
  season: "Mai = début de la saison sèche : mer calme, ciel bleu, idéal pour Komodo et pour le Rinjani (le parc ferme pendant la saison des pluies, de janvier à mars, et rouvre début avril).",
  flight: "Paris → Bali (Denpasar, 1 escale, ~16–18 h). Arrivée la veille du jour 1 conseillée.",
  budget: {
    total: "900 – 1 250 €",
    note: "par personne sur place, hors vol international (Paris–Bali A/R : compter ~700–1 100 €)",
    items: [
      { label: "Hébergements (7 nuits hors bateau et tente)", amount: "90 – 170 €" },
      { label: "Bateaux Bali → Gili → Lombok", amount: "30 – 50 €" },
      { label: "Trek Rinjani 2 j / 1 nuit (tout compris)", amount: "170 – 260 €" },
      { label: "Vols Lombok → Labuan Bajo → Bali", amount: "160 – 220 €" },
      { label: "Bateau Komodo 2 j / 1 nuit + frais du parc", amount: "170 – 260 €" },
      { label: "Activités Gili (snorkel, freediving)", amount: "40 – 90 €" },
      { label: "Repas, transferts & divers", amount: "180 – 250 €" }
    ]
  },
  highlights: [
    "Snorkel avec les tortues et au-dessus des statues sous-marines de Gili Meno",
    "Initiation au freediving dans une eau à 28 °C",
    "Nuit en tente au bord du cratère du Rinjani, sommet à 3 726 m au lever du soleil",
    "Lever du soleil sur les trois baies de Padar",
    "Marche au milieu des dragons de Komodo",
    "Nage avec les raies manta et envol de milliers de roussettes au coucher du soleil"
  ],
  pros: [
    "Les paysages les plus « à couper le souffle » des trois voyages",
    "Mai = timing parfait (saison sèche, Rinjani ouvert)",
    "Activités uniques au monde (dragons, mantas, volcan)",
    "Ambiance backpacker forte aux Gili et à Labuan Bajo"
  ],
  cons: [
    "Peu de visites culturelles sur cet itinéraire",
    "Logistique plus lourde (bateaux, deux vols intérieurs)",
    "Rinjani en 2 jours : très physique",
    "Frais du parc de Komodo et quota de visiteurs à anticiper"
  ],
  practical: [
    { title: "Formalités", text: "Visa à l’arrivée ou e-visa en ligne avant le départ (payant), plus la taxe touristique de Bali. Vérifie les montants et les conditions sur diplomatie.gouv.fr." },
    { title: "Komodo", text: "Quota de 1 000 visiteurs par jour depuis avril 2026 et permis à réserver à l’avance (système SiORA, plus de vente au guichet). Demande à ton opérateur de bateau s’il s’en charge et si les frais du parc sont inclus." },
    { title: "Rinjani", text: "Trek encadré obligatoire (guide + porteurs). Le parc ferme chaque année pendant la saison des pluies et peut fermer ponctuellement (météo, séismes) : vérifie l’ouverture avant de réserver." },
    { title: "Argent", text: "Roupie indonésienne (IDR). Pas de distributeurs fiables sur Gili Meno ; liquide indispensable à Sembalun et pour les frais du parc." },
    { title: "Santé", text: "Répulsif anti-moustiques, crème solaire respectueuse des coraux, eau en bouteille. Vérifie tes vaccins avec ton médecin." },
    { title: "Sur place", text: "eSIM ou SIM Telkomsel (meilleure couverture). Grab/Gojek à Bali et Lombok (pas sur les Gili, sans voitures)." }
  ],
  links: [
    { label: "12Go (bateaux Bali–Gili)", url: "https://12go.asia" },
    { label: "Conseils aux voyageurs – Indonésie", url: "https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/indonesie/" }
  ],
  days: [
    {
      n: 1, image: "Beach - Gili Trawangan (16950555226).jpg", title: "Bali → Gili Trawangan", base: "Gili Trawangan",
      summary: "Bateau rapide vers les Gili, première baignade et coucher de soleil sur les balançoires face au volcan Agung.",
      stops: [
        { name: "Port de Padang Bai", lat: -8.5307, lng: 115.5085 },
        { name: "Gili Trawangan – port", lat: -8.351, lng: 116.038 },
        { name: "Balançoires de la côte ouest", lat: -8.348, lng: 116.024 }
      ],
      schedule: [
        { time: "Veille", text: "Nuit près de l’aéroport de Bali ou à Sanur pour éviter de rater le bateau après le long-courrier." },
        { time: "8 h 45", text: "Bateau rapide Padang Bai → Gili Trawangan (~1 h 45–2 h 30). Navette depuis Sanur ou Kuta en option." },
        { time: "Midi", text: "Arrivée, sacs à l’hostel, tour de l’île à vélo (~1 h, pas de voitures ni de scooters)." },
        { time: "17 h 30", text: "Coucher de soleil sur la côte ouest, balançoires dans l’eau face à Bali." },
        { time: "Soir", text: "Marché de nuit (poisson grillé) puis bars de la côte est." }
      ],
      activities: [],
      sleep: {
        city: "Gili Trawangan (2 nuits)",
        intro: "L’île la plus animée des trois. Les hostels sont concentrés côté est, près du port.",
        options: [
          { name: "M Box Gili Trawangan", tag: "Notre choix", vibe: "Happy hours, soirées tous les jours, on y reste plus longtemps que prévu", price: "Dortoir ~10–16 $" },
          { name: "Mad Monkey Gili Trawangan", tag: "Pour faire la fête", vibe: "Piscine, l’hostel le plus festif de l’île", price: "Dortoir ~10–19 $" },
          { name: "Gili Castle", vibe: "Petits dortoirs climatisés, plus calme", price: "Dortoir ~10–15 $" },
          { name: "My Mate’s Place", vibe: "Proche du port, très social", price: "Dortoir ~8–14 $" }
        ]
      },
      transport: [
        { from: "Padang Bai (Bali)", to: "Gili Trawangan", mode: "Bateau rapide (Golden Queen, Gili Gili, Semaya…)", duration: "~1 h 45 – 2 h 30", price: "~20–30 $", how: "Départs le matin (et un départ en début d’après-midi selon la saison). Padang Bai est le port le moins cher." }
      ],
      tips: [
        "Sur les Gili, on se déplace à vélo ou en cidomo (calèche) ; évite les cidomos pour des raisons de bien-être animal.",
        "Pas de port : on débarque dans l’eau, prends un sac facile à porter."
      ]
    },
    {
      n: 2, image: "Curious Turtle A Curtle (225008535).jpeg", title: "Tortues et statues sous-marines", base: "Gili Trawangan",
      summary: "Tour en bateau des trois îles en snorkel : tortues, coraux et le cercle de statues de Gili Meno.",
      stops: [
        { name: "Statues sous-marines (Gili Meno)", lat: -8.35, lng: 116.057 },
        { name: "Turtle Point", lat: -8.34, lng: 116.04 },
        { name: "Gili Air", lat: -8.359, lng: 116.082 }
      ],
      schedule: [
        { time: "10 h", text: "Snorkel trip en bateau à fond de verre : 3–4 spots autour des trois îles." },
        { time: "Midi", text: "Déjeuner sur Gili Air ou Gili Meno." },
        { time: "15 h", text: "Retour à Gili T, sieste sous les cocotiers." },
        { time: "Soir", text: "Coucher de soleil, puis soirée (chaque soir un bar différent organise la fête)." }
      ],
      activities: [
        { name: "Snorkel trip partagé (3 îles)", price: "~10–15 $", note: "Location du masque incluse." }
      ],
      sleep: { sameAs: 1 },
      transport: [
        { from: "Gili T", to: "Spots de snorkel", mode: "Bateau du tour", duration: "~4–5 h", price: "Inclus", how: "Réserve dans les agences de la rue principale." }
      ],
      tips: [
        "Ne touche pas les tortues et garde tes distances : elles sont nombreuses mais protégées."
      ]
    },
    {
      n: 3, image: "Tiu Kelep.jpg", title: "Freediving puis cap sur le volcan", base: "Sembalun (Lombok)",
      summary: "Initiation au freediving le matin, traversée vers Lombok, cascades de Senaru et nuit au pied du Rinjani.",
      stops: [
        { name: "Gili Trawangan", lat: -8.351, lng: 116.038 },
        { name: "Port de Bangsal (Lombok)", lat: -8.3675, lng: 116.0806 },
        { name: "Cascades Sendang Gile & Tiu Kelep", lat: -8.314, lng: 116.404 },
        { name: "Sembalun", lat: -8.365, lng: 116.528 }
      ],
      schedule: [
        { time: "8 h", text: "Initiation au freediving (session découverte de quelques heures) ou plongée." },
        { time: "12 h", text: "Bateau public ou speedboat vers Bangsal (~15–30 min)." },
        { time: "13 h", text: "Transfert vers Senaru : cascades de Sendang Gile et Tiu Kelep, baignade dans la jungle." },
        { time: "17 h", text: "Route vers Sembalun (~1 h 30), briefing du trek, nuit en guesthouse." }
      ],
      activities: [
        { name: "Initiation freediving", price: "~50–80 $", note: "Plusieurs écoles réputées sur Gili T." },
        { name: "Cascades de Senaru", price: "Entrée ~1–2 $ + guide local optionnel", note: "" }
      ],
      sleep: {
        city: "Sembalun",
        intro: "Village agricole au pied du volcan. Hébergements simples ; beaucoup d’agences de trek incluent la nuit avant le départ.",
        options: [
          { name: "Guesthouse de ton agence de trek", tag: "Souvent inclus", vibe: "Pratique : départ directement le lendemain matin", price: "Inclus ou ~10–20 $" },
          { name: "Homestays de Sembalun", vibe: "Vue sur le volcan et les champs", price: "~10–25 $ la chambre" }
        ]
      },
      transport: [
        { from: "Gili Trawangan", to: "Bangsal", mode: "Bateau public ou speedboat", duration: "15–30 min", price: "~2–6 $", how: "Billets au guichet du port de Gili T." },
        { from: "Bangsal", to: "Senaru puis Sembalun", mode: "Voiture privée avec chauffeur", duration: "~2 h + 1 h 30", price: "~30–45 $ la voiture", how: "Souvent organisé par l’agence du trek." }
      ],
      tips: [
        "Ne fais pas de plongée bouteille dans les 24 h avant le Rinjani (altitude) : le freediving en apnée ne pose pas ce problème, mais renseigne-toi auprès de ton école."
      ]
    },
    {
      n: 4, image: "Segara Anak from the Sembalun crater rim of Mount Rinjani at dawn.jpg", title: "Rinjani – jusqu’au bord du cratère", base: "Crête du cratère de Sembalun (2 639 m, tente)",
      summary: "Savane, puis montée raide jusqu’au bord du cratère : vue sur le lac Segara Anak et le volcan Barujari.",
      stops: [
        { name: "Sembalun (départ)", lat: -8.365, lng: 116.528 },
        { name: "Pos 3", lat: -8.375, lng: 116.49 },
        { name: "Crête du cratère de Sembalun", lat: -8.387, lng: 116.457 }
      ],
      schedule: [
        { time: "8 h 30", text: "Enregistrement au parc et départ à pied dans la savane." },
        { time: "12 h", text: "Déjeuner préparé par les porteurs vers Pos 2." },
        { time: "Après-midi", text: "Les « 7 collines du regret » : montée raide jusqu’à la crête (≈ +1 500 m dans la journée)." },
        { time: "17 h", text: "Arrivée au camp, coucher de soleil au-dessus des nuages, vue sur le lac du cratère." },
        { time: "19 h", text: "Dîner et coucher tôt." }
      ],
      activities: [
        { name: "Trek Rinjani sommet 2 j / 1 nuit", price: "~180–275 $", note: "Comprend permis, guide, porteurs, repas, tente et sac de couchage. Prix dégressifs en groupe." }
      ],
      sleep: {
        city: "Tente au bord du cratère",
        intro: "Camp installé par les porteurs. Il fait très froid la nuit (proche de 0 °C).",
        options: [
          { name: "Tente fournie par l’agence", tag: "Inclus", vibe: "Vue sur le cratère au réveil", price: "Inclus" }
        ]
      },
      transport: [
        { from: "Sembalun", to: "Crête du cratère", mode: "À pied", duration: "~6–8 h", price: "Inclus", how: "" }
      ],
      tips: [
        "La savane est en plein soleil : chapeau, crème, 3 L d’eau.",
        "Lampe frontale, doudoune, bonnet et gants pour la nuit et le sommet."
      ]
    },
    {
      n: 5, image: "KAGAGAHAN_RIJANI.jpg", title: "Sommet à 3 726 m au lever du soleil", base: "Sembalun",
      summary: "Départ à 2 h du matin pour le sommet, lever du soleil sur Bali, Lombok et Sumbawa, puis descente.",
      stops: [
        { name: "Sommet du Rinjani", lat: -8.4116, lng: 116.4573 },
        { name: "Sembalun", lat: -8.365, lng: 116.528 }
      ],
      schedule: [
        { time: "2 h", text: "Réveil, thé, départ à la frontale (~3 h de montée dans la cendre volcanique)." },
        { time: "~5 h 30", text: "Lever du soleil au sommet : ombre du volcan sur la mer, Agung de Bali à l’horizon." },
        { time: "8 h", text: "Retour au camp, petit déjeuner." },
        { time: "Après-midi", text: "Descente jusqu’à Sembalun (~4–5 h), douche chaude." },
        { time: "Soir", text: "Nuit à Sembalun pour récupérer." }
      ],
      activities: [],
      sleep: {
        city: "Sembalun",
        intro: "Nuit de récupération avant le vol du lendemain après-midi.",
        options: [
          { name: "Guesthouse de l’agence ou homestay", tag: "Conseillé", vibe: "Calme, dîner chaud", price: "~10–25 $" }
        ]
      },
      transport: [
        { from: "Crête", to: "Sommet puis Sembalun", mode: "À pied", duration: "~10–11 h au total", price: "Inclus", how: "" }
      ],
      tips: [
        "La dernière heure vers le sommet est très glissante : bâtons conseillés.",
        "Avec ton niveau trail, c’est dur mais faisable ; écoute quand même le guide sur l’heure limite de demi-tour."
      ]
    },
    {
      n: 6, image: "Labuan_Bajo,_a_port_in_West_Flores,_Nusa_Tenggara,_Indonesia;_January_2020.jpg", title: "Vol vers Flores", base: "Labuan Bajo",
      summary: "Transfert vers l’aéroport de Lombok, vol direct pour Labuan Bajo et coucher de soleil sur la baie.",
      stops: [
        { name: "Aéroport de Lombok (LOP)", lat: -8.7573, lng: 116.2767 },
        { name: "Labuan Bajo", lat: -8.496, lng: 119.888 },
        { name: "Bukit Sylvia", lat: -8.473, lng: 119.87 }
      ],
      schedule: [
        { time: "10 h", text: "Voiture Sembalun → aéroport de Lombok (~2 h 30–3 h)." },
        { time: "14 h 30", text: "Vol direct Wings Air Lombok → Labuan Bajo (~1 h 15, arrivée vers 15 h 45)." },
        { time: "17 h 30", text: "Coucher de soleil depuis Bukit Sylvia ou un rooftop du port." },
        { time: "Soir", text: "Marché aux poissons de Labuan Bajo, confirmation du bateau du lendemain." }
      ],
      activities: [],
      sleep: {
        city: "Labuan Bajo (nuits 6, 8 et 9)",
        intro: "Petite ville portuaire, porte d’entrée du parc de Komodo. Laisse ton gros sac à l’hostel pendant le bateau.",
        options: [
          { name: "Bajo Nature Backpackers", tag: "Notre choix", vibe: "Très bien noté, rue principale, à pied du port", price: "Dortoir dès ~4–8 $" },
          { name: "Seaesta Komodo Hotel & Hostel", tag: "Pour faire la fête", vibe: "Rooftop, bar, live music plusieurs soirs par semaine", price: "Dortoir ~10–18 $" },
          { name: "La Boheme Bajo", vibe: "Petit déjeuner inclus, ambiance festive", price: "Dortoir ~8–14 $" }
        ]
      },
      transport: [
        { from: "Sembalun", to: "Aéroport de Lombok", mode: "Voiture privée", duration: "~2 h 30 – 3 h", price: "~30–45 $", how: "À organiser avec l’agence de trek." },
        { from: "Lombok (LOP)", to: "Labuan Bajo (LBJ)", mode: "Avion Wings Air (direct)", duration: "~1 h 15", price: "~90–130 $", how: "Vols vers 11 h et 14 h 30 (à vérifier). Bagage en soute limité sur les ATR : vérifie la franchise." }
      ],
      tips: [
        "Réserve le bateau Komodo à l’avance pour être sûr d’avoir une place dans le quota du parc (ou compare les agences en arrivant, plus de choix mais moins de garanties)."
      ]
    },
    {
      n: 7, image: "Typical boats with couches that take tourists to different islands (17118151282).jpg", title: "Parc de Komodo – jour 1", base: "Nuit sur le bateau",
      summary: "Navigation entre les îles, randonnées vers des points de vue et envol des roussettes au coucher du soleil.",
      stops: [
        { name: "Île de Kelor", lat: -8.514, lng: 119.845 },
        { name: "Île de Rinca ou Manjarite", lat: -8.65, lng: 119.72 },
        { name: "Île de Kalong", lat: -8.617, lng: 119.69 }
      ],
      schedule: [
        { time: "8 h 30", text: "Embarquement au port de Labuan Bajo." },
        { time: "Matin", text: "Île de Kelor : courte montée raide jusqu’à un point de vue, puis snorkel." },
        { time: "Après-midi", text: "Snorkel à Manjarite ou randonnée à Rinca selon l’itinéraire de ton bateau." },
        { time: "18 h", text: "Île de Kalong : des milliers de roussettes s’envolent au-dessus du bateau au coucher du soleil." },
        { time: "Nuit", text: "Dîner à bord, nuit au mouillage sous les étoiles (la Voie lactée est souvent visible)." }
      ],
      activities: [
        { name: "Bateau partagé 2 j / 1 nuit", price: "~130–200 € (vérifie si les frais du parc sont inclus)", note: "Frais du parc : environ 40–56 $ selon les îles visitées, d’après les dernières informations (à vérifier)." }
      ],
      sleep: {
        city: "Bateau (cabine partagée ou matelas sur le pont)",
        intro: "Cabines simples, toilettes partagées. Le pont est souvent l’endroit le plus agréable pour dormir.",
        options: [
          { name: "Cabine partagée du bateau", tag: "Inclus", vibe: "Ambiance de groupe, nuit en mer", price: "Inclus" }
        ]
      },
      transport: [
        { from: "Labuan Bajo", to: "Parc de Komodo", mode: "Bateau (phinisi ou bateau en bois)", duration: "2 jours", price: "Inclus", how: "Limite le nombre de passagers (≤ 20 idéalement) et vérifie les avis sur la sécurité (gilets, radio)." }
      ],
      tips: [
        "Laisse le gros sac à l’hostel : sac à dos léger, sac étanche, crème solaire, médicament contre le mal de mer."
      ]
    },
    {
      n: 8, image: "202306_Varanus_komodoensis.jpg", title: "Padar, dragons et raies manta", base: "Labuan Bajo",
      summary: "Le panorama le plus célèbre d’Indonésie au lever du soleil, la plage rose, les dragons et les raies manta.",
      stops: [
        { name: "Île de Padar", lat: -8.655, lng: 119.577 },
        { name: "Pink Beach", lat: -8.605, lng: 119.513 },
        { name: "Île de Komodo (Loh Liang)", lat: -8.573, lng: 119.495 },
        { name: "Taka Makassar", lat: -8.542, lng: 119.637 },
        { name: "Manta Point", lat: -8.525, lng: 119.628 }
      ],
      schedule: [
        { time: "5 h", text: "Montée de Padar à la frontale (~30–40 min) : lever du soleil sur les trois baies." },
        { time: "8 h", text: "Pink Beach : sable rose et snorkel sur des coraux en bon état." },
        { time: "10 h", text: "Île de Komodo : marche avec un ranger au milieu des dragons." },
        { time: "13 h", text: "Banc de sable de Taka Makassar, puis nage avec les raies manta à Manta Point." },
        { time: "17 h", text: "Retour à Labuan Bajo." }
      ],
      activities: [
        { name: "Ranger de Komodo", price: "Généralement compris dans les frais du parc", note: "Garde toujours tes distances avec les dragons." }
      ],
      sleep: { sameAs: 6 },
      transport: [
        { from: "Parc de Komodo", to: "Labuan Bajo", mode: "Bateau", duration: "Journée", price: "Inclus", how: "" }
      ],
      tips: [
        "Les raies manta sont plus fréquentes avec le courant : écoute bien le briefing du guide avant de sauter."
      ]
    },
    {
      n: 9, image: "Sunset in Labuan Bajo (17093720296).jpg", title: "Grotte turquoise et repos", base: "Labuan Bajo",
      summary: "Baignade dans la grotte de Rangko et son eau de mer turquoise, puis journée tranquille.",
      stops: [
        { name: "Grotte de Rangko", lat: -8.41, lng: 119.965 },
        { name: "Cascade de Cunca Rami", lat: -8.6, lng: 120.05 }
      ],
      schedule: [
        { time: "9 h", text: "Route vers le village de Rangko puis court trajet en bateau jusqu’à la grotte." },
        { time: "11 h", text: "Baignade dans le bassin turquoise de la grotte, éclairé par la lumière du jour." },
        { time: "Après-midi", text: "Option : cascade de Cunca Rami (rando ~1 h) ou plongée dans le parc." },
        { time: "Soir", text: "Dernier coucher de soleil sur la baie." }
      ],
      activities: [
        { name: "Grotte de Rangko", price: "~15–30 $ (transport + bateau + entrée)", note: "" },
        { name: "Option plongée Komodo (2 plongées)", price: "~100–150 $ + frais du parc", note: "Un des meilleurs spots de plongée au monde." }
      ],
      sleep: { sameAs: 6 },
      transport: [
        { from: "Labuan Bajo", to: "Rangko", mode: "Scooter ou voiture + bateau local", duration: "~45 min + 15 min", price: "~15–30 $", how: "Organisé par la plupart des hostels." }
      ],
      tips: []
    },
    {
      n: 10, image: "Pink Beach, Padar Island, Komodo National Park, Indonesia, 20250822 1108 2680.jpg", title: "Retour par Bali", base: "Vol retour",
      summary: "Vol Labuan Bajo → Bali, puis vol international.",
      stops: [
        { name: "Aéroport Komodo (LBJ)", lat: -8.4866, lng: 119.889 },
        { name: "Aéroport de Bali (DPS)", lat: -8.7482, lng: 115.1672 }
      ],
      schedule: [
        { time: "Matin", text: "Vol Labuan Bajo → Bali (~1 h 15, plusieurs compagnies : AirAsia, Batik Air…)." },
        { time: "Après-midi / soir", text: "Vol international depuis Bali." }
      ],
      activities: [],
      sleep: null,
      transport: [
        { from: "Labuan Bajo", to: "Bali (Denpasar)", mode: "Avion", duration: "~1 h 15", price: "~60–100 €", how: "Laisse au moins 4 h avant le vol international : les petits vols régionaux ont souvent du retard." }
      ],
      tips: []
    }
  ]
});
