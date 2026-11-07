// La Réunion + île Maurice — 10 jours en mai
window.TRIPS = window.TRIPS || [];
window.TRIPS.push({
  id: "reunion-maurice",
  hero: "Cirque de Mafate @ Col du Taïbit.jpg",
  name: "Réunion + Maurice",
  title: "Cirques, volcans & lagons",
  tagline: "7 jours de sport à La Réunion (canyoning, Mafate à pied, Piton des Neiges au lever du soleil, volcan) puis 3 jours à Maurice entre kitesurf, catamaran et Morne Brabant.",
  color: "#be185d",
  colorSoft: "#fce4ef",
  scores: { visites: 6, paysages: 10, insolite: 9, hostels: 6, sport: 10 },
  verdict: "Le plus sportif : randos mythiques, canyoning et volcan à La Réunion, eau turquoise à Maurice. Mais peu de vrais hostels et un budget plus élevé.",
  season: "Mai = début de l’hiver austral : saison sèche qui commence, 25 °C sur la côte, très frais en altitude (proche de 0 °C au sommet du Piton des Neiges à l’aube). Excellent mois pour randonner. À Maurice, les alizés se lèvent : parfait pour le kitesurf.",
  flight: "Paris → La Réunion (direct, ~11 h) et retour Maurice → Paris (direct, ~12 h) avec un billet multi-destinations, plus un vol Réunion → Maurice de 45 min.",
  budget: { total: "", note: "par personne sur place, hors vol long-courrier (multi-destinations Paris → Réunion / Maurice → Paris : compter ~800–1 300 €)" },
  transition: {
    verdict: "Oui, la transition est simple.",
    points: [
      "Réunion → Maurice : environ 45 min de vol, plusieurs vols par jour (Air Austral, Air Mauritius), aussi au départ de Pierrefonds (Saint-Pierre) avec Air Austral.",
      "Prix de ce vol : ~220–430 € l’aller selon la date, c’est le poste le plus cher à surveiller.",
      "Le billet « multi-destinations » (aller vers la Réunion, retour depuis Maurice) n’est pas toujours plus cher qu’un aller-retour : compare-le avec un aller-retour Paris ⇄ Réunion + un aller-retour Réunion ⇄ Maurice. Certains billets retour depuis Maurice repassent par la Réunion avec le même avion.",
      "Formalités : carte d’identité suffit pour la Réunion, mais passeport valide obligatoire pour Maurice."
    ]
  },
  highlights: [
    "Parapente au-dessus du lagon de Saint-Leu",
    "Canyoning à toboggans naturels dans le cirque de Salazie",
    "Deux jours à pied dans Mafate, le cirque sans route",
    "Nuit en refuge et lever du soleil au sommet du Piton des Neiges (3 070 m)",
    "Marche au bord du cratère d’un des volcans les plus actifs du monde",
    "Kitesurf ou catamaran sous le Morne Brabant à Maurice"
  ],
  pros: [
    "Le voyage le plus sportif des six : randos, canyoning, parapente, volcan, kite",
    "Paysages spectaculaires (classés UNESCO)",
    "Zéro décalage culturel compliqué : français partout à la Réunion",
    "Mai = saison idéale pour la randonnée"
  ],
  cons: [
    "Peu de vrais hostels : gîtes de montagne et chambres d’hôtes",
    "Budget élevé (voiture, vol Réunion → Maurice, activités)",
    "Accès au volcan soumis à son activité (fermetures possibles)",
    "Baignade limitée aux lagons surveillés à la Réunion (risque requin)"
  ],
  practical: [
    { title: "Transition Réunion → Maurice", text: "Vol de ~45 min, plusieurs fois par jour. Réserve en même temps que le long-courrier et compare multi-destinations / allers-retours séparés." },
    { title: "Formalités", text: "La Réunion est en France (carte d’identité). Pour Maurice, passeport valide obligatoire, même pour 3 jours." },
    { title: "Gîtes de montagne", text: "Mafate et le refuge du Piton des Neiges se réservent à l’avance (centrale de réservation sur reunion.fr ou offices de tourisme). Mai est la haute saison des randonneurs : réserve tôt. Prévois un sac de couchage léger au refuge." },
    { title: "Volcan", text: "L’accès à l’enclos du Piton de la Fournaise change selon l’activité (fermé pendant les éruptions, sentiers modifiés après les coulées de 2026). Consulte les bulletins de l’observatoire (OVPF) et la préfecture la veille." },
    { title: "Baignade", text: "À la Réunion, baigne-toi uniquement dans les lagons et les zones surveillées : la baignade en mer est restreinte à cause du risque requin." },
    { title: "Se déplacer", text: "Voiture de location quasi indispensable à la Réunion (routes de montagne : la route de Cilaos compte des centaines de virages). À Maurice, voiture ou scooter ; les bus sont lents." }
  ],
  links: [
    { label: "Réserver les gîtes (Réunion Tourisme)", url: "https://www.reunion.fr" },
    { label: "Observatoire du Piton de la Fournaise", url: "https://www.ipgp.fr/observation/ovpf/" },
    { label: "Air Austral", url: "https://www.air-austral.com" },
    { label: "Air Mauritius", url: "https://www.airmauritius.com" },
    { label: "Conseils aux voyageurs – Maurice", url: "https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/maurice/" }
  ],
  days: [
    {
      n: 1, image: "Saint-Leu Sunset, La Reunion.jpg", title: "Atterrissage et parapente", base: "Saint-Leu / Saint-Gilles",
      summary: "Arrivée le matin, voiture de location, puis premier vol en parapente au-dessus du lagon de Saint-Leu.",
      stops: [
        { name: "Aéroport Roland-Garros", lat: -20.887, lng: 55.5103 },
        { name: "Décollage parapente des Colimaçons", lat: -21.135, lng: 55.302 },
        { name: "Lagon de Saint-Leu", lat: -21.166, lng: 55.286 }
      ],
      schedule: [
        { time: "Matin", text: "Atterrissage à Saint-Denis (vol de nuit), récupération de la voiture, route vers l’ouest (~1 h)." },
        { time: "Midi", text: "Carri ou samoussas au bord du lagon." },
        { time: "14 h", text: "Parapente en tandem : décollage dans les hauts, atterrissage sur la plage de Saint-Leu (90 % des vols de l’île partent d’ici)." },
        { time: "16 h", text: "Snorkel dans le lagon de Saint-Leu ou de l’Ermitage (zones surveillées)." },
        { time: "Soir", text: "Coucher de soleil sur l’océan, dîner léger, nuit réparatrice." }
      ],
      activities: [
        { name: "Parapente en tandem", price: "~110–120 €", note: "Réserve pour le premier ou le dernier jour : il faut une météo calme." }
      ],
      sleep: {
        city: "Saint-Leu / Saint-Gilles",
        intro: "Peu d’hostels sur la côte ouest : plutôt chambres d’hôtes et petites guesthouses.",
        options: [
          { name: "Chambres d’hôtes et studios de Saint-Leu", tag: "Notre choix", vibe: "À deux pas du lagon et du décollage parapente", price: "~40–70 € la nuit" },
          { name: "Guesthouses de Saint-Gilles", vibe: "Plus animé le soir (bars de plage)", price: "~45–80 € la nuit" }
        ]
      },
      transport: [
        { from: "Aéroport", to: "Saint-Leu", mode: "Voiture de location", duration: "~1 h", price: "~30–45 €/jour la voiture", how: "Réserve la voiture à l’avance pour 7 jours, retrait et retour à l’aéroport." }
      ],
      tips: ["Ne te baigne qu’à l’intérieur des lagons et dans les zones surveillées."]
    },
    {
      n: 2, image: "Hell-Bourg Salazie La Réunion.jpg", title: "Toboggans naturels à Salazie", base: "Hell-Bourg (cirque de Salazie)",
      summary: "Traversée de l’île jusqu’au cirque de Salazie, journée de canyoning au Trou Blanc, nuit dans un des plus beaux villages de France.",
      stops: [
        { name: "Hell-Bourg", lat: -21.064, lng: 55.523 },
        { name: "Canyon du Trou Blanc", lat: -21.058, lng: 55.535 },
        { name: "Cascade du Voile de la Mariée", lat: -21.03, lng: 55.54 }
      ],
      schedule: [
        { time: "6 h", text: "Route vers Salazie par le nord (~1 h 45)." },
        { time: "8 h", text: "Canyoning au Trou Blanc : une dizaine de gros toboggans, petits rappels et une grande tyrolienne (~6 h)." },
        { time: "Après-midi", text: "Cascade du Voile de la Mariée, cases créoles de Hell-Bourg." },
        { time: "Soir", text: "Carri au feu de bois, préparation du sac pour Mafate." }
      ],
      activities: [
        { name: "Canyoning du Trou Blanc", price: "~90–110 €", note: "Niveau modéré, encadré par des moniteurs diplômés." }
      ],
      sleep: {
        city: "Hell-Bourg",
        intro: "Village créole du cirque de Salazie, quelques gîtes avec dortoirs.",
        options: [
          { name: "Auberge de jeunesse de Hell-Bourg (Morange)", tag: "Notre choix", vibe: "Dortoirs dans une maison créole", price: "Dortoir ~20–30 €" },
          { name: "Gîtes et chambres d’hôtes de Hell-Bourg", vibe: "Table d’hôtes créole", price: "~40–70 €" }
        ]
      },
      transport: [
        { from: "Saint-Leu", to: "Hell-Bourg", mode: "Voiture", duration: "~1 h 45", price: "Essence", how: "Route de montagne sinueuse après Saint-André." }
      ],
      tips: ["Prends des chaussures qui tiennent bien pour Mafate demain, et un sac de 25–30 L."]
    },
    {
      n: 3, image: "Mafate @ Nouvelle Mafate.jpg", title: "Entrée dans Mafate", base: "La Nouvelle (Mafate)",
      summary: "On laisse la voiture au col des Bœufs et on descend à pied dans Mafate, le cirque où l’on n’arrive qu’à pied ou en hélicoptère.",
      stops: [
        { name: "Col des Bœufs (parking)", lat: -21.0625, lng: 55.4475 },
        { name: "Plaine des Tamarins", lat: -21.067, lng: 55.43 },
        { name: "La Nouvelle", lat: -21.073, lng: 55.413 }
      ],
      schedule: [
        { time: "7 h", text: "Route de Hell-Bourg au col des Bœufs (~1 h), parking gardé." },
        { time: "8 h 30", text: "Descente vers la plaine des Tamarins et sa forêt de tamarins tordus, puis La Nouvelle (~2 h 30–3 h)." },
        { time: "Après-midi", text: "Repos, balade dans l’îlet, panorama sur les remparts du cirque." },
        { time: "Soir", text: "Dîner en gîte (demi-pension) avec les autres randonneurs." }
      ],
      activities: [],
      sleep: {
        city: "Gîte à La Nouvelle (Mafate)",
        intro: "Les gîtes de Mafate sont ravitaillés par hélicoptère. Dortoirs + repas du soir et petit déjeuner, à réserver à l’avance.",
        options: [
          { name: "Gîtes de La Nouvelle", tag: "À réserver", vibe: "Dortoirs, dîner créole, ambiance randonneurs", price: "~45–60 € en demi-pension" }
        ]
      },
      transport: [
        { from: "Hell-Bourg", to: "Col des Bœufs", mode: "Voiture", duration: "~1 h", price: "Parking gardé ~10–15 €", how: "Le parking du col des Bœufs est le point d’entrée le plus court dans Mafate." },
        { from: "Col des Bœufs", to: "La Nouvelle", mode: "À pied", duration: "~2 h 30–3 h", price: "—", how: "Sentier balisé, dénivelé surtout en descente." }
      ],
      tips: ["Pas de route, peu de réseau : télécharge la carte hors ligne et prends du liquide pour le gîte."]
    },
    {
      n: 4, image: "Marla Mafate 02.jpg", title: "Marla, puis la route de Cilaos", base: "Cilaos",
      summary: "Traversée de Mafate jusqu’à Marla, remontée au col des Bœufs puis la route aux centaines de virages vers Cilaos.",
      stops: [
        { name: "La Nouvelle", lat: -21.073, lng: 55.413 },
        { name: "Marla", lat: -21.104, lng: 55.428 },
        { name: "Col des Bœufs", lat: -21.0625, lng: 55.4475 },
        { name: "Cilaos", lat: -21.135, lng: 55.472 }
      ],
      schedule: [
        { time: "7 h", text: "La Nouvelle → Marla par la plaine aux Sables (~2 h), l’îlet le plus haut de Mafate." },
        { time: "10 h", text: "Marla → col des Bœufs (~2 h 30 de montée)." },
        { time: "Après-midi", text: "Route vers Cilaos par la côte puis la route aux 400 virages (~2 h 30)." },
        { time: "Soir", text: "Installation à Cilaos, dîner de lentilles de Cilaos." }
      ],
      activities: [],
      sleep: {
        city: "Cilaos",
        intro: "Village thermal au cœur du cirque, plusieurs gîtes avec dortoirs.",
        options: [
          { name: "Gîtes le Matarum", tag: "Notre choix", vibe: "Dortoir avec vue sur les montagnes, cuisine équipée, proche du départ du Piton des Neiges", price: "Dortoir ~20–30 €" },
          { name: "Gîtes et chambres d’hôtes de Cilaos", vibe: "Table d’hôtes, ambiance village", price: "~35–60 €" }
        ]
      },
      transport: [
        { from: "Marla", to: "Col des Bœufs", mode: "À pied", duration: "~2 h 30", price: "—", how: "" },
        { from: "Col des Bœufs", to: "Cilaos", mode: "Voiture", duration: "~2 h 30", price: "Essence", how: "Route de Cilaos très sinueuse depuis Saint-Louis : conduis tranquillement." }
      ],
      tips: ["Variante pour les plus costauds : traverser de Marla à Cilaos à pied par le col du Taïbit, mais il faut alors récupérer la voiture en taxi."]
    },
    {
      n: 5, image: "Cilaos Circus.jpg", title: "Canyoning puis montée au refuge", base: "Refuge de la Caverne Dufour (2 478 m)",
      summary: "Canyoning du Fleur Jaune le matin à Cilaos, puis montée au refuge du Piton des Neiges.",
      stops: [
        { name: "Canyon de Fleur Jaune", lat: -21.13, lng: 55.49 },
        { name: "Le Bloc (départ du sentier)", lat: -21.123, lng: 55.483 },
        { name: "Refuge de la Caverne Dufour", lat: -21.11, lng: 55.496 }
      ],
      schedule: [
        { time: "8 h", text: "Canyoning du Fleur Jaune : rappels dans des vasques d’eau claire (~4–5 h)." },
        { time: "13 h 30", text: "Départ du Bloc, montée raide jusqu’au refuge (~3 h, +1 100 m)." },
        { time: "18 h 30", text: "Dîner servi au refuge (menu unique), coucher tôt." }
      ],
      activities: [
        { name: "Canyoning du Fleur Jaune", price: "~85–100 €", note: "Option : remplace-le par une matinée au repos si tu veux garder des forces." }
      ],
      sleep: {
        city: "Refuge de la Caverne Dufour",
        intro: "Seul hébergement pour couper l’ascension en deux : 4 dortoirs (48 lits) et des tentes-bungalows. Très demandé, réservation indispensable. Repas à réserver avec la nuit.",
        options: [
          { name: "Refuge de la Caverne Dufour (gîte du Piton des Neiges)", tag: "À réserver tôt", vibe: "Spartiate mais magique, départ à la frontale vers le sommet", price: "~20–25 € la nuit + repas" }
        ]
      },
      transport: [
        { from: "Cilaos", to: "Le Bloc", mode: "Voiture", duration: "~10 min", price: "—", how: "Laisse la voiture au parking du Bloc." },
        { from: "Le Bloc", to: "Caverne Dufour", mode: "À pied", duration: "~3 h", price: "—", how: "Sentier raide et marches, bâtons conseillés." }
      ],
      tips: ["Sac de couchage léger, frontale chargée, couche chaude : il peut geler la nuit en mai.", "Des pénuries d’eau sont parfois signalées au refuge : monte avec assez d’eau."]
    },
    {
      n: 6, image: "Sommet du Piton des Neiges au lever du soleil - panoramio.jpg", title: "Lever du soleil à 3 070 m", base: "Plaine des Cafres",
      summary: "Sommet du Piton des Neiges, point culminant de l’océan Indien, au lever du soleil, puis descente et route vers le volcan.",
      stops: [
        { name: "Sommet du Piton des Neiges", lat: -21.0989, lng: 55.4778 },
        { name: "Le Bloc", lat: -21.123, lng: 55.483 },
        { name: "Bourg-Murat (Plaine des Cafres)", lat: -21.205, lng: 55.57 }
      ],
      schedule: [
        { time: "4 h", text: "Départ à la frontale (~1 h 15–1 h 30) jusqu’au sommet." },
        { time: "~6 h", text: "Lever du soleil au-dessus des nuages, vue sur les trois cirques et le volcan." },
        { time: "8 h", text: "Petit déjeuner au refuge, descente au Bloc (~2 h)." },
        { time: "Après-midi", text: "Route vers la Plaine des Cafres (~2 h), sieste bien méritée. Option : Cité du Volcan." }
      ],
      activities: [
        { name: "Cité du Volcan (musée)", price: "~12–15 €", note: "Utile pour comprendre le volcan avant d’y marcher." }
      ],
      sleep: {
        city: "Plaine des Cafres / Bourg-Murat",
        intro: "Village d’altitude sur la route du volcan, gîtes et chambres d’hôtes.",
        options: [
          { name: "Gîtes de la Plaine des Cafres", tag: "Notre choix", vibe: "Au plus près du volcan pour partir tôt", price: "~30–50 €" }
        ]
      },
      transport: [
        { from: "Le Bloc", to: "Bourg-Murat", mode: "Voiture", duration: "~2 h", price: "Essence", how: "Par Saint-Louis puis la route des Plaines." }
      ],
      tips: ["Les nuages montent vite après 9 h : le lever du soleil est le meilleur moment."]
    },
    {
      n: 7, image: "Piton de la fournaise 2015 Dolomieu crate.jpg", title: "Au bord du volcan", base: "Saint-Pierre",
      summary: "Route de la Plaine des Sables, descente dans l’enclos et marche jusqu’au cratère Dolomieu (si l’accès est ouvert), puis côte sud sauvage.",
      stops: [
        { name: "Plaine des Sables", lat: -21.226, lng: 55.65 },
        { name: "Pas de Bellecombe", lat: -21.218, lng: 55.689 },
        { name: "Cratère Dolomieu", lat: -21.244, lng: 55.713 },
        { name: "Saint-Pierre", lat: -21.339, lng: 55.478 }
      ],
      schedule: [
        { time: "6 h", text: "Route du volcan à travers la Plaine des Sables, paysage lunaire." },
        { time: "7 h", text: "Pas de Bellecombe : descente dans l’enclos et marche vers le cratère Dolomieu (~5 h aller-retour, selon les sentiers ouverts)." },
        { time: "Après-midi", text: "Descente vers le sud : coulées de lave récentes et côte sauvage, ou directement Saint-Pierre." },
        { time: "Soir", text: "Front de mer de Saint-Pierre, dernier carri." }
      ],
      activities: [
        { name: "Randonnée au cratère Dolomieu", price: "Gratuit", note: "Uniquement si l’enclos est ouvert : vérifie la veille (OVPF, préfecture)." },
        { name: "Option : tunnels de lave guidés", price: "~50–70 €", note: "Spéléo dans des tunnels creusés par la lave." }
      ],
      sleep: {
        city: "Saint-Pierre",
        intro: "Ville la plus vivante du sud, pratique pour l’aéroport le lendemain.",
        options: [
          { name: "Guesthouses et chambres d’hôtes de Saint-Pierre", tag: "Notre choix", vibe: "Bars et restos du front de mer à pied", price: "~40–70 €" }
        ]
      },
      transport: [
        { from: "Bourg-Murat", to: "Pas de Bellecombe", mode: "Voiture", duration: "~45 min", price: "—", how: "Route forestière, pars tôt pour éviter les nuages." },
        { from: "Volcan", to: "Saint-Pierre", mode: "Voiture", duration: "~1 h 15", price: "Essence", how: "" }
      ],
      tips: ["Le volcan est entré plusieurs fois en éruption en 2026 : l’accès peut être fermé du jour au lendemain. Plan B : tunnels de lave ou côte sud."]
    },
    {
      n: 8, image: "Le Morne Peninsula in Mauritius (53697779236).jpg", title: "Cap sur Maurice", base: "Le Morne / La Gaulette (Maurice)",
      summary: "Vol de 45 min vers Maurice, route vers le sud-ouest et première séance de kitesurf ou randonnée sur le Morne Brabant.",
      stops: [
        { name: "Aéroport de Maurice", lat: -20.4302, lng: 57.6836 },
        { name: "Le Morne Brabant", lat: -20.456, lng: 57.31 },
        { name: "Lagon du Morne (spot de kite)", lat: -20.47, lng: 57.32 }
      ],
      schedule: [
        { time: "Matin", text: "Retour de la voiture, vol Réunion → Maurice (~45 min)." },
        { time: "Midi", text: "Voiture ou scooter de location, route vers le sud-ouest (~1 h)." },
        { time: "Après-midi", text: "Cours de kitesurf au Morne (alizés réguliers de mai à octobre) ou ascension guidée du Morne Brabant (556 m, site UNESCO)." },
        { time: "Soir", text: "Coucher de soleil sur la plage du Morne." }
      ],
      activities: [
        { name: "Cours de kitesurf", price: "~105–175 €", note: "Le lagon peu profond du Morne est idéal pour débuter." },
        { name: "Randonnée guidée au sommet du Morne", price: "~45–80 €", note: "La partie haute se fait avec un guide." }
      ],
      sleep: {
        city: "Le Morne / La Gaulette",
        intro: "Très peu d’hostels à Maurice : petites guesthouses familiales, surtout à La Gaulette.",
        options: [
          { name: "Backpackers rental room (La Gaulette)", tag: "Petit budget", vibe: "Chambre simple, propriétaire de bon conseil", price: "~30 € la nuit" },
          { name: "Guesthouses de La Gaulette", vibe: "Au pied du Morne, proche des écoles de kite", price: "~40–70 €" }
        ]
      },
      transport: [
        { from: "Réunion (RUN ou Pierrefonds)", to: "Maurice (MRU)", mode: "Avion Air Austral / Air Mauritius", duration: "~45 min", price: "~220–430 €", how: "Plusieurs vols par jour. Air Austral relie aussi Pierrefonds (Saint-Pierre) à Maurice." },
        { from: "Aéroport", to: "Le Morne", mode: "Voiture ou scooter de location", duration: "~1 h", price: "~30–50 €/jour", how: "On roule à gauche à Maurice." }
      ],
      tips: ["Change un peu de roupies mauriciennes (Rs) à l’aéroport ; la carte passe presque partout."]
    },
    {
      n: 9, image: "Île aux Bénitiers (23538328606).jpg", title: "Catamaran dans le lagon", base: "Le Morne / La Gaulette",
      summary: "Journée en catamaran vers l’île aux Bénitiers, snorkel et dauphins au large, puis gorges de Rivière Noire.",
      stops: [
        { name: "Île aux Bénitiers", lat: -20.415, lng: 57.34 },
        { name: "Baie de Tamarin", lat: -20.33, lng: 57.37 },
        { name: "Belvédère des gorges de Rivière Noire", lat: -20.41, lng: 57.44 }
      ],
      schedule: [
        { time: "9 h", text: "Catamaran le long de la côte ouest, snorkel, déjeuner barbecue à bord." },
        { time: "15 h", text: "Retour, option kayak de mer ou paddle dans le lagon." },
        { time: "17 h", text: "Belvédère des gorges de Rivière Noire au coucher du soleil." }
      ],
      activities: [
        { name: "Catamaran île aux Bénitiers", price: "~55–95 €", note: "Choisis un opérateur qui respecte les distances avec les dauphins." },
        { name: "Option : kayak de mer vers l’île aux Bénitiers", price: "~40 €", note: "" }
      ],
      sleep: { sameAs: 8 },
      transport: [
        { from: "La Gaulette", to: "Ponton du catamaran", mode: "Voiture / scooter", duration: "~10–20 min", price: "—", how: "Beaucoup d’opérateurs viennent te chercher." }
      ],
      tips: ["Crème solaire respectueuse des coraux, souvent exigée à bord."]
    },
    {
      n: 10, image: "Mauritius Seven-Coloured-Earths-01.jpg", title: "Terres des sept couleurs et retour", base: "Vol retour",
      summary: "Chamarel et ses terres colorées, cascade, puis route vers l’aéroport pour le vol de retour vers Paris.",
      stops: [
        { name: "Terres des sept couleurs (Chamarel)", lat: -20.44, lng: 57.373 },
        { name: "Cascade de Chamarel", lat: -20.426, lng: 57.384 },
        { name: "Aéroport de Maurice", lat: -20.4302, lng: 57.6836 }
      ],
      schedule: [
        { time: "8 h", text: "Terres des sept couleurs et cascade de Chamarel (même billet)." },
        { time: "10 h 30", text: "Option : distillerie de rhum de Chamarel." },
        { time: "Après-midi", text: "Route vers l’aéroport (~1 h 15) et vol direct Maurice → Paris." }
      ],
      activities: [
        { name: "Terres des sept couleurs + cascade", price: "~Rs 800 (~15 €)", note: "" }
      ],
      sleep: null,
      transport: [
        { from: "Chamarel", to: "Aéroport de Maurice", mode: "Voiture", duration: "~1 h 15", price: "—", how: "Rends la voiture à l’aéroport, prévois 3 h avant le vol." }
      ],
      tips: []
    }
  ]
});
