// Pérou — 10 jours en mai
window.TRIPS = window.TRIPS || [];
window.TRIPS.push({
  id: "perou",
  hero: "Machu_Picchu,_2023_(012).jpg",
  rank: 1,
  name: "Pérou",
  title: "Désert, Andes & Machu Picchu",
  tagline: "De l’oasis de Huacachina aux sommets à 5 000 m, en passant par la cité inca la plus célèbre du monde.",
  color: "#c2410c",
  colorSoft: "#fde7d9",
  scores: { visites: 10, paysages: 9.5, insolite: 8.5, hostels: 10, sport: 8 },
  total: 38,
  verdict: "Le plus complet : un site mythique, des paysages variés (océan, désert, Andes) et l’un des meilleurs réseaux d’hostels au monde.",
  season: "Mai = début de la saison sèche dans les Andes : ciel dégagé, végétation encore verte. Nuits froides en altitude (proche de 0 °C). Sur la côte, ciel souvent gris à Lima, soleil dans le désert.",
  flight: "Paris → Lima (vol direct ou 1 escale, ~12–13 h). Lima est le seul aéroport international : tout le monde arrive et repart par là.",
  budget: {
    total: "1 150 – 1 500 €",
    note: "par personne sur place, hors vol international (Paris–Lima A/R : compter ~800–1 100 €)",
    items: [
      { label: "Hostels (9 nuits, dortoir)", amount: "120 – 220 €" },
      { label: "Vol intérieur Lima → Cusco", amount: "60 – 130 €" },
      { label: "Bus côte (Peru Hop ou Cruz del Sur)", amount: "40 – 90 €" },
      { label: "Train Ollantaytambo ⇄ Aguas Calientes", amount: "100 – 180 €" },
      { label: "Machu Picchu (billet + bus Consettur A/R)", amount: "~60 €" },
      { label: "Activités (parapente, Ballestas, buggy, via ferrata, Humantay, Rainbow)", amount: "300 – 400 €" },
      { label: "Repas & divers (menú del día ~4–6 €)", amount: "200 – 280 €" }
    ]
  },
  highlights: [
    "Parapente en tandem au-dessus des falaises de Lima",
    "Lions de mer et manchots aux îles Ballestas",
    "Buggy et sandboard dans les dunes géantes de Huacachina",
    "Via ferrata et tyroliennes dans la Vallée sacrée",
    "Lever du jour sur le Machu Picchu",
    "Lac turquoise de Humantay et Rainbow Mountain à plus de 5 000 m"
  ],
  pros: [
    "Le Machu Picchu : aucun autre voyage n’a de site de ce niveau",
    "Hostels nombreux, sociaux et pas chers partout",
    "Saison idéale en mai",
    "Acclimatation progressive prévue dans l’itinéraire"
  ],
  cons: [
    "Beaucoup de transport (long-courrier, vol intérieur, bus)",
    "Altitude : mal des montagnes possible les premiers jours",
    "Budget Machu Picchu élevé (train + billet + bus)",
    "Manifestations/blocages routiers possibles : suivre l’actualité"
  ],
  practical: [
    { title: "Formalités", text: "Pas de visa pour un séjour touristique court avec un passeport français (vérifie la validité ≥ 6 mois et les règles à jour sur diplomatie.gouv.fr)." },
    { title: "À réserver tôt", text: "Billets Machu Picchu uniquement sur tuboleto.cultura.pe (non remboursables, nominatifs). Puis le train (PeruRail/Inca Rail) et le vol Lima–Cusco." },
    { title: "Altitude", text: "Cusco est à 3 400 m, Rainbow Mountain à plus de 5 000 m. On dort d’abord dans la Vallée sacrée (2 800 m). Hydrate-toi, maté de coca, pas d’alcool les 2 premiers jours en altitude." },
    { title: "Argent", text: "Sol péruvien (PEN). Distributeurs partout en ville ; prévois du liquide pour les petits villages, les entrées de sites naturels et les pourboires." },
    { title: "Sécurité", text: "Destination globalement sûre avec les précautions d’usage. Lima a des quartiers à éviter la nuit ; reste à Miraflores/Barranco. Des manifestations peuvent bloquer des routes : consulte diplomatie.gouv.fr avant le départ." },
    { title: "Sur place", text: "Carte SIM locale (Claro, Movistar, Entel) ou eSIM. Les apps de VTC (Uber, Cabify) fonctionnent à Lima et Cusco." }
  ],
  links: [
    { label: "Billets Machu Picchu (officiel)", url: "https://tuboleto.cultura.pe" },
    { label: "PeruRail", url: "https://www.perurail.com" },
    { label: "Inca Rail", url: "https://incarail.com" },
    { label: "Peru Hop (bus backpacker)", url: "https://www.peruhop.com" },
    { label: "Cruz del Sur (bus public)", url: "https://www.cruzdelsur.com.pe" },
    { label: "Conseils aux voyageurs – Pérou", url: "https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/perou/" }
  ],
  days: [
    {
      n: 1, image: "Lima, Peru Miraflores paragliding cityscape.jpg", title: "Lima vue du ciel", base: "Lima (Barranco / Miraflores)",
      summary: "Arrivée, premier ceviche et parapente au-dessus du Pacifique. Le soir, le quartier bohème de Barranco.",
      stops: [
        { name: "Falaises de Miraflores (parapente)", lat: -12.127, lng: -77.04 },
        { name: "Barranco – Puente de los Suspiros", lat: -12.149, lng: -77.022 }
      ],
      schedule: [
        { time: "Matin", text: "Arrivée à l’aéroport Jorge Chávez. Taxi officiel ou Uber/Cabify jusqu’à Miraflores/Barranco (~45 min–1 h selon trafic)." },
        { time: "13 h", text: "Ceviche dans une cevichería de Miraflores (c’est un plat du midi à Lima)." },
        { time: "15 h", text: "Parapente en tandem depuis le Parque Raimondi (vol ~10 min, selon le vent, l’après-midi est souvent le meilleur moment)." },
        { time: "17 h 30", text: "Balade sur le Malecón jusqu’au Parque del Amor pour le coucher du soleil." },
        { time: "Soir", text: "Barranco : street art, Puente de los Suspiros, bars à pisco sour." }
      ],
      activities: [
        { name: "Parapente en tandem", price: "~70–90 $", note: "Réservation possible sur place au Parque Raimondi ou via ton hostel." }
      ],
      sleep: {
        city: "Lima – Barranco ou Miraflores",
        intro: "Barranco = ambiance bohème et bars ; Miraflores = plus central, sur les falaises. Les deux sont sûrs et pratiques.",
        options: [
          { name: "Kokopelli Hostel Barranco", tag: "Notre choix", vibe: "Social, rooftop bar, chambres privées ou dortoirs", price: "Dortoir ~12–20 $" },
          { name: "Viajero Lima – Hostel Barranco", vibe: "Bon équilibre ambiance / repos, en plein Barranco", price: "Dortoir ~12–20 $" },
          { name: "Pariwana Hostel Lima", vibe: "Miraflores, rooftop, très social", price: "Dortoir ~12–22 $" },
          { name: "Selina Miraflores Lima", vibe: "Design, coworking, idéal pour voyager seul", price: "Dortoir ~15–25 $" }
        ]
      },
      transport: [
        { from: "Aéroport", to: "Barranco / Miraflores", mode: "Taxi / Uber", duration: "45 min – 1 h 15", price: "~10–20 $", how: "Prends un taxi officiel dans le terminal ou une app (Uber, Cabify, InDrive). Évite les rabatteurs." }
      ],
      tips: [
        "Le ciel de Lima est souvent gris en mai : le parapente dépend du vent, garde un créneau de secours le lendemain matin si besoin.",
        "Fais tes réservations Peru Hop ou Cruz del Sur pour le lendemain dès ce soir."
      ]
    },
    {
      n: 2, image: "Paracas_National_Reserve._Ica,_Peru.jpg", title: "Le désert plonge dans l’océan", base: "Paracas",
      summary: "Route vers le sud jusqu’à Paracas, puis la réserve nationale : falaises ocres, plage rouge et désert à perte de vue.",
      stops: [
        { name: "Paracas (village)", lat: -13.834, lng: -76.251 },
        { name: "Playa Roja – Réserve de Paracas", lat: -13.905, lng: -76.32 },
        { name: "Mirador de La Catedral", lat: -13.889, lng: -76.31 }
      ],
      schedule: [
        { time: "6 h – 7 h", text: "Départ en bus (Peru Hop vient te chercher à l’hostel ; Cruz del Sur part de son terminal)." },
        { time: "~11 h", text: "Arrivée à Paracas, dépôt des sacs à l’hostel, déjeuner de poisson sur le front de mer." },
        { time: "14 h", text: "Réserve nationale de Paracas en vélo (VTT de location), en buggy ou en tour : Playa Roja, Mirador de La Catedral, plages de La Mina." },
        { time: "Coucher du soleil", text: "Depuis les falaises de la réserve ou la plage du village." },
        { time: "Soir", text: "Village tranquille : dîner et réservation du bateau pour les Ballestas (départs tôt le matin)." }
      ],
      activities: [
        { name: "Réserve de Paracas (tour ou vélo)", price: "~15–30 $ + entrée ~S/ 11", note: "Le vélo est top mais il fait chaud et il y a du vent : pars tôt dans l’après-midi avec beaucoup d’eau." }
      ],
      sleep: {
        city: "Paracas",
        intro: "Petit village balnéaire, peu d’options : réserve quelques jours avant.",
        options: [
          { name: "Kokopelli Hostel Paracas", tag: "Notre choix", vibe: "Sur la plage, piscine, ambiance festive", price: "Dortoir ~12–20 $" },
          { name: "Viajero Paracas", vibe: "Piscine, réductions pour les passagers Peru Hop", price: "Dortoir ~10–18 $" },
          { name: "Paracas Backpackers House", vibe: "Calme, cuisine partagée, proprios de bon conseil", price: "Dortoir ~9 $ (30 soles)" }
        ]
      },
      transport: [
        { from: "Lima", to: "Paracas", mode: "Bus Peru Hop ou Cruz del Sur / Oltursa", duration: "~4 h", price: "~15–40 $", how: "Peru Hop : prise en charge à l’hostel et assistance en anglais (plus cher, très pratique). Bus publics : moins chers, au départ des terminaux." }
      ],
      tips: [
        "Crème solaire, lunettes et foulard : le vent du désert soulève beaucoup de sable.",
        "Entrée de la réserve à payer à l’entrée (prévoir du liquide)."
      ]
    },
    {
      n: 3, image: "Oasis_de_Huacachina,_Ica,_Perú,_2015-07-29,_DD_18.JPG", title: "Îles Ballestas & oasis de Huacachina", base: "Huacachina",
      summary: "Bateau au milieu des lions de mer le matin, puis l’oasis de Huacachina pour du buggy et du sandboard au coucher du soleil.",
      stops: [
        { name: "Îles Ballestas", lat: -13.735, lng: -76.397 },
        { name: "Géoglyphe du Candélabre", lat: -13.79, lng: -76.31 },
        { name: "Huacachina", lat: -14.0875, lng: -75.7633 }
      ],
      schedule: [
        { time: "8 h", text: "Bateau pour les îles Ballestas (~2 h) : lions de mer, manchots de Humboldt, otaries et le géoglyphe du Candélabre sur la falaise." },
        { time: "11 h", text: "Route vers Huacachina (~1 h 15). Peru Hop entre directement dans l’oasis ; en bus public, descends à Ica puis taxi 15–20 min." },
        { time: "13 h", text: "Déjeuner, piscine de l’hostel, tour de la lagune." },
        { time: "16 h", text: "Buggy dans les dunes + sandboard (allongé puis debout pour les plus téméraires). Retour au coucher du soleil sur une crête." },
        { time: "Soir", text: "Huacachina a une vraie vie nocturne d’hostels. Option : dégustation de pisco dans une bodega d’Ica." }
      ],
      activities: [
        { name: "Bateau îles Ballestas", price: "~15–20 $ + taxes portuaires/réserve", note: "Départs le matin uniquement (mer plus calme)." },
        { name: "Buggy + sandboard", price: "~15–30 $ + petite taxe d’entrée des dunes", note: "Choisis le créneau de 16 h pour le coucher du soleil." }
      ],
      sleep: {
        city: "Huacachina",
        intro: "Minuscule oasis entourée de dunes : tout se fait à pied.",
        options: [
          { name: "Wild Rover Huacachina", tag: "Pour faire la fête", vibe: "L’hostel le plus festif du Pérou, piscine, bar animé", price: "Dortoir ~12–20 $" },
          { name: "Banana’s Adventure", tag: "Notre choix", vibe: "Très social, formules avec buggy inclus", price: "Dortoir ~15–25 $" },
          { name: "The Upcycled Hostel", vibe: "Déco recyclée, piscine, plus calme", price: "Dortoir ~12–20 $" }
        ]
      },
      transport: [
        { from: "Paracas", to: "Huacachina", mode: "Peru Hop (direct) ou bus jusqu’à Ica + taxi", duration: "~1 h 15 – 1 h 45", price: "~5–15 $", how: "Seul Peru Hop entre dans l’oasis ; les bus publics s’arrêtent à Ica (taxi ~15–20 min)." }
      ],
      tips: [
        "Garde ton téléphone dans une poche zippée en buggy : ça secoue fort.",
        "Prévois une tenue chaude pour les dunes au coucher du soleil, ça se rafraîchit vite."
      ]
    },
    {
      n: 4, image: "Sacred Valley of the Incas, Peru (7195471302).jpg", title: "Envol vers les Andes", base: "Ollantaytambo (Vallée sacrée, 2 800 m)",
      summary: "Journée de transfert : retour à Lima, vol pour Cusco puis descente directe dans la Vallée sacrée pour s’acclimater en douceur.",
      stops: [
        { name: "Aéroport de Lima", lat: -12.0219, lng: -77.1143 },
        { name: "Aéroport de Cusco", lat: -13.5357, lng: -71.9388 },
        { name: "Ollantaytambo", lat: -13.258, lng: -72.263 }
      ],
      schedule: [
        { time: "7 h", text: "Bus Ica → Lima (~5 h). Descends au plus près de l’aéroport ou prends un taxi depuis le terminal." },
        { time: "Après-midi", text: "Vol Lima → Cusco (~1 h 20). Prends un vol à partir de 16 h pour garder de la marge." },
        { time: "Soir", text: "Taxi ou transfert privé de l’aéroport de Cusco jusqu’à Ollantaytambo (~1 h 45–2 h). Dîner léger, coucher tôt." }
      ],
      activities: [],
      sleep: {
        city: "Ollantaytambo (2 nuits)",
        intro: "Village inca resté dans son plan d’origine, plus bas que Cusco : parfait pour s’habituer à l’altitude. Il y a peu de grands hostels : plutôt des hostales et guesthouses familiales à petit prix.",
        options: [
          { name: "Hostal Chaska Wasi", tag: "Notre choix", vibe: "Très bien noté, au cœur du village", price: "Chambre ~15–30 $" },
          { name: "Hostales et guesthouses du centre", vibe: "Nombreuses chambres simples autour de la Plaza de Armas", price: "~15–35 $ la chambre" }
        ]
      },
      transport: [
        { from: "Huacachina / Ica", to: "Lima", mode: "Bus Cruz del Sur / Oltursa (ou Peru Hop)", duration: "~5 h", price: "~15–30 $", how: "Départs tôt le matin depuis Ica." },
        { from: "Lima", to: "Cusco", mode: "Avion (LATAM, Sky, JetSMART)", duration: "~1 h 20", price: "~60–130 €", how: "Réserve dès que tes dates sont fixées : les prix montent vite." },
        { from: "Aéroport de Cusco", to: "Ollantaytambo", mode: "Taxi / transfert privé", duration: "~1 h 45 – 2 h", price: "~35–50 $ la voiture", how: "Fais-le réserver par ton hébergement pour ne pas négocier à l’arrivée de nuit." }
      ],
      tips: [
        "Journée chargée en transport : c’est le prix à payer pour enchaîner désert et Andes en 10 jours.",
        "Alternative plus reposante : sauter Huacachina et passer une nuit de plus dans la Vallée sacrée."
      ]
    },
    {
      n: 5, image: "Salineras_de_Maras,_Maras,_Perú,_2015-07-30,_DD_12.JPG", title: "Vallée sacrée : sel, terrasses et vide", base: "Ollantaytambo",
      summary: "Salines de Maras, terrasses circulaires de Moray et via ferrata suspendue au-dessus de la vallée.",
      stops: [
        { name: "Salines de Maras", lat: -13.303, lng: -72.155 },
        { name: "Moray", lat: -13.329, lng: -72.197 },
        { name: "Via ferrata (Pachar)", lat: -13.293, lng: -72.209 }
      ],
      schedule: [
        { time: "8 h", text: "Salines de Maras : des milliers de bassins de sel exploités depuis l’époque inca." },
        { time: "10 h", text: "Moray : terrasses agricoles circulaires, un laboratoire inca à ciel ouvert." },
        { time: "13 h", text: "Via ferrata (~300 m de paroi) puis descente en tyroliennes au-dessus de la vallée." },
        { time: "Soir", text: "Retour à Ollantaytambo, dîner sur la place." }
      ],
      activities: [
        { name: "Maras + Moray", price: "Taxi/tour ~15–30 $ + entrées (~S/ 10 Maras, boleto turístico pour Moray)", note: "Le boleto turístico de Cusco couvre aussi Ollantaytambo, Pisac et plusieurs sites de Cusco." },
        { name: "Via ferrata + tyroliennes", price: "~90–130 $", note: "Avec transport depuis Ollantaytambo ou Urubamba, à réserver la veille." }
      ],
      sleep: { sameAs: 4 },
      transport: [
        { from: "Ollantaytambo", to: "Maras / Moray / Pachar", mode: "Taxi à la journée ou tour", duration: "Journée", price: "~30–50 $ la voiture", how: "Négocie un taxi pour la journée ou combine avec le transfert de la via ferrata." }
      ],
      tips: [
        "Le soleil tape fort en altitude : chapeau et crème même s’il fait frais.",
        "Achète le boleto turístico (billet touristique de Cusco) si tu visites plusieurs sites incas."
      ]
    },
    {
      n: 6, image: "Urubamba river - Machu Picchu and Sacred Valley Peru (4876196508).jpg", title: "Forteresse inca et train dans le canyon", base: "Aguas Calientes",
      summary: "Ruines d’Ollantaytambo le matin, puis train panoramique le long de l’Urubamba jusqu’au pied du Machu Picchu.",
      stops: [
        { name: "Site archéologique d’Ollantaytambo", lat: -13.255, lng: -72.267 },
        { name: "Aguas Calientes", lat: -13.155, lng: -72.525 }
      ],
      schedule: [
        { time: "7 h", text: "Montée aux terrasses d’Ollantaytambo avant les groupes (ou ruines gratuites de Pinkuylluna, en face)." },
        { time: "Midi", text: "Train Ollantaytambo → Aguas Calientes (~1 h 30–1 h 50) à travers le canyon." },
        { time: "Après-midi", text: "Installation, achat des tickets du bus Consettur pour le lendemain matin, sources chaudes d’Aguas Calientes." },
        { time: "Soir", text: "Coucher tôt : premier bus vers 5 h 30." }
      ],
      activities: [
        { name: "Ruines d’Ollantaytambo", price: "Incluses dans le boleto turístico", note: "" },
        { name: "Sources chaudes", price: "~S/ 20", note: "Rien d’exceptionnel mais idéal après la via ferrata." }
      ],
      sleep: {
        city: "Aguas Calientes (Machu Picchu Pueblo)",
        intro: "Village touristique au pied du site. Prix un peu plus élevés qu’ailleurs.",
        options: [
          { name: "Supertramp Hostel Machupicchu", tag: "Notre choix", vibe: "Le classique backpacker, ambiance festive", price: "Dortoir ~15–25 $" },
          { name: "Casa Machu Picchu Hostel", vibe: "Parmi les lits les moins chers du village", price: "Dortoir dès ~7–10 $" },
          { name: "Nativus Hostel Machu Picchu", vibe: "Proche des sources chaudes, simple et propre", price: "Dortoir ~12–20 $" }
        ]
      },
      transport: [
        { from: "Ollantaytambo", to: "Aguas Calientes", mode: "Train PeruRail (Expedition) ou Inca Rail (Voyager)", duration: "1 h 25 – 1 h 50", price: "~50–90 $ l’aller (classe éco)", how: "Réserve sur perurail.com ou incarail.com. Bagage limité à ~5 kg : laisse le gros sac à Ollantaytambo ou à Cusco." }
      ],
      tips: [
        "Les trains pratiquent des prix variables : compare les deux compagnies et les horaires.",
        "Laisse ton gros sac en consigne à l’hostel de Cusco ou d’Ollantaytambo."
      ]
    },
    {
      n: 7, image: "Peru - Machu Picchu 005 - pre-sunrise shot (7367093638).jpg", title: "Machu Picchu au lever du jour", base: "Cusco",
      summary: "Montée au premier bus, visite de la citadelle dans la brume du matin, puis retour vers Cusco.",
      stops: [
        { name: "Machu Picchu", lat: -13.1631, lng: -72.545 },
        { name: "Cusco – Plaza de Armas", lat: -13.5167, lng: -71.9781 }
      ],
      schedule: [
        { time: "5 h 30", text: "Premier bus Consettur (~25–30 min) ou montée à pied (~1 h 30 de marches)." },
        { time: "6 h – 10 h", text: "Visite selon ton circuit (le circuit 2 offre la vue carte postale). Le temps sur place est limité, sois à l’heure de ton créneau." },
        { time: "Midi", text: "Redescente, déjeuner à Aguas Calientes." },
        { time: "Après-midi", text: "Train jusqu’à Ollantaytambo puis bus/colectivo jusqu’à Cusco (ou billet « bimodal » train + bus)." },
        { time: "Soir", text: "Installation à Cusco, balade sur la Plaza de Armas illuminée." }
      ],
      activities: [
        { name: "Billet Machu Picchu", price: "~40 $ (S/ 152)", note: "Uniquement sur tuboleto.cultura.pe, non remboursable, passeport original obligatoire à l’entrée." },
        { name: "Bus Consettur", price: "~12 $ l’aller / 24 $ A/R", note: "Seul bus autorisé entre Aguas Calientes et l’entrée du site." },
        { name: "Option Huayna Picchu", price: "Billet spécifique (circuit 3)", note: "Quota très limité, à réserver des semaines à l’avance." }
      ],
      sleep: {
        city: "Cusco (3 nuits)",
        intro: "Restez dans le Centro Histórico ou San Blas (charmant mais en pente). Dortoirs bon marché et très sociaux.",
        options: [
          { name: "Pariwana Hostel Cusco", tag: "Notre choix", vibe: "Grand hostel social dans une maison coloniale", price: "Dortoir ~10–18 $" },
          { name: "Wild Rover Cusco", tag: "Pour faire la fête", vibe: "Bar animé tous les soirs", price: "Dortoir ~10–16 $" },
          { name: "Kokopelli Hostel Cusco", vibe: "Idéal pour voyager seul", price: "Dortoir ~10–18 $" },
          { name: "Ecopackers Cusco", vibe: "Social sans être un hostel de fête", price: "Dortoir ~10–15 $" },
          { name: "Viajero Cusco Hostel", vibe: "Pratique pour rencontrer d’autres randonneurs", price: "Dortoir ~12–28 $" }
        ]
      },
      transport: [
        { from: "Aguas Calientes", to: "Machu Picchu", mode: "Bus Consettur", duration: "25–30 min", price: "12 $ / trajet", how: "Tickets au guichet du village la veille, file d’attente dès 5 h." },
        { from: "Aguas Calientes", to: "Cusco", mode: "Train + bus (bimodal) ou train + colectivo", duration: "~3 h 30 – 4 h 30", price: "Train ~50–90 $ + colectivo ~5–8 $", how: "Les colectivos partent devant la gare d’Ollantaytambo." }
      ],
      tips: [
        "Prends une couche chaude : il fait frais à l’aube, chaud vers 10 h.",
        "Pas de toilettes dans le site : prévois avant l’entrée."
      ]
    },
    {
      n: 8, image: "Humantay Lake.jpg", title: "Lac Humantay, 4 200 m", base: "Cusco",
      summary: "Randonnée jusqu’à un lac turquoise au pied du glacier du Salkantay.",
      stops: [
        { name: "Soraypampa (départ)", lat: -13.392, lng: -72.574 },
        { name: "Laguna Humantay", lat: -13.367, lng: -72.59 }
      ],
      schedule: [
        { time: "4 h – 5 h", text: "Prise en charge à l’hostel, route vers Mollepata (petit déjeuner) puis Soraypampa." },
        { time: "~8 h 30", text: "Montée raide (~1 h 30–2 h, +400 m) jusqu’au lac. Option cheval pour la montée." },
        { time: "10 h 30", text: "Temps libre au lac, vue sur le Salkantay (6 271 m)." },
        { time: "Après-midi", text: "Descente, déjeuner buffet à Mollepata, retour à Cusco vers 18 h." },
        { time: "Soir", text: "Quartier de San Blas, chocolat chaud ou pisco." }
      ],
      activities: [
        { name: "Excursion Humantay (transport + repas + guide)", price: "~40–60 $ + entrée locale", note: "Tours de 2 jours Humantay + Rainbow vendus dès ~60 $ (entrées non incluses)." }
      ],
      sleep: { sameAs: 7 },
      transport: [
        { from: "Cusco", to: "Soraypampa", mode: "Minibus du tour", duration: "~3 h", price: "Inclus dans le tour", how: "Réserve dans une agence de la place ou via ton hostel la veille." }
      ],
      tips: [
        "Mi-parcours idéal avant Rainbow Mountain : ton corps s’habitue encore un peu plus à l’altitude.",
        "Monte doucement : on est à plus de 4 000 m."
      ]
    },
    {
      n: 9, image: "Montañaarcoirisperuabanto.jpg", title: "Rainbow Mountain & Vallée rouge", base: "Cusco",
      summary: "La montagne aux bandes colorées à plus de 5 000 m, puis la Vallée rouge, souvent plus belle et moins fréquentée.",
      stops: [
        { name: "Vinicunca (Rainbow Mountain)", lat: -13.87, lng: -71.303 },
        { name: "Valle Rojo", lat: -13.865, lng: -71.31 }
      ],
      schedule: [
        { time: "4 h", text: "Départ de Cusco (~3 h de route)." },
        { time: "~8 h 30", text: "Montée depuis le parking de Quesiuno (~1 h 30) jusqu’au mirador à plus de 5 000 m." },
        { time: "10 h", text: "Extension vers la Vallée rouge (supplément, ~30 min de marche)." },
        { time: "Après-midi", text: "Descente, déjeuner, retour à Cusco vers 17–18 h." },
        { time: "Soir", text: "Dernière soirée : dîner péruvien (lomo saltado, alpaga) et pub crawl si tu as encore de l’énergie." }
      ],
      activities: [
        { name: "Excursion Rainbow Mountain", price: "~30–50 $ + entrée ~S/ 25", note: "Supplément Vallée rouge ~S/ 20. Location de cheval possible." }
      ],
      sleep: { sameAs: 7 },
      transport: [
        { from: "Cusco", to: "Rainbow Mountain", mode: "Minibus du tour", duration: "~3 h", price: "Inclus", how: "Choisis un tour qui part très tôt pour éviter la foule." }
      ],
      tips: [
        "Gants, bonnet et doudoune légère : il peut neiger même en mai.",
        "Si tu te sens mal (maux de tête forts, nausée), redescends : c’est le premier traitement du mal des montagnes."
      ]
    },
    {
      n: 10, image: "Sacsayhuamán,_Cusco,_Perú,_2015-07-31,_DD_27.JPG", title: "Cusco et retour", base: "Vol retour",
      summary: "Murailles incas de Sacsayhuamán, marché de San Pedro et vol vers Lima pour la correspondance.",
      stops: [
        { name: "Sacsayhuamán", lat: -13.509, lng: -71.982 },
        { name: "Marché de San Pedro", lat: -13.5225, lng: -71.9837 },
        { name: "Aéroport de Cusco", lat: -13.5357, lng: -71.9388 }
      ],
      schedule: [
        { time: "8 h", text: "Sacsayhuamán : blocs de pierre de plusieurs tonnes ajustés au millimètre, vue sur la ville." },
        { time: "10 h 30", text: "Coricancha et rue Hatun Rumiyoc (pierre aux 12 angles)." },
        { time: "12 h", text: "Marché de San Pedro : jus de fruits frais et déjeuner local." },
        { time: "Après-midi", text: "Vol Cusco → Lima, puis vol international." }
      ],
      activities: [
        { name: "Sacsayhuamán", price: "Inclus dans le boleto turístico", note: "" }
      ],
      sleep: null,
      transport: [
        { from: "Cusco", to: "Lima", mode: "Avion", duration: "~1 h 20", price: "~60–130 €", how: "Laisse au moins 3–4 h entre ce vol et ton vol international (retards fréquents)." }
      ],
      tips: [
        "À l’aéroport de Lima, méfie-toi des faux employés qui proposent de « réarranger » une correspondance ratée : passe toujours par le comptoir de ta compagnie."
      ]
    }
  ]
});
