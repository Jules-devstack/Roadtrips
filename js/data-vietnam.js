// Nord Vietnam — 10 jours en mai
window.TRIPS = window.TRIPS || [];
window.TRIPS.push({
  id: "vietnam",
  hero: "Ma_Pi_Leng_Pass_winding_road_Ha_Giang_Vietnam.jpg",
  rank: 2,
  name: "Nord Vietnam",
  title: "Ha Giang, Ninh Binh & baie de Lan Ha",
  tagline: "La boucle mythique de Ha Giang à moto, les pitons karstiques de Ninh Binh et la baie de Lan Ha en kayak.",
  color: "#0f766e",
  colorSoft: "#d5f0ec",
  scores: { visites: 9, paysages: 9, insolite: 9, hostels: 10, sport: 7 },
  total: 37,
  verdict: "Le meilleur rapport aventure/prix : ambiance backpacker partout, logistique simple et budget le plus bas.",
  season: "Mai = chaud et humide (30 °C et plus en plaine), avec des orages ponctuels. C’est aussi la saison où les rizières sont en eau. Il fait plus frais sur les hauts plateaux de Ha Giang.",
  flight: "Paris → Hanoï (vol direct ou 1 escale, ~12–14 h).",
  budget: {
    total: "550 – 800 €",
    note: "par personne sur place, hors vol international (Paris–Hanoï A/R : compter ~600–950 €)",
    items: [
      { label: "Hostels (6 nuits, dortoir) + homestays du loop", amount: "60 – 120 €" },
      { label: "Boucle de Ha Giang 3 j / 2 nuits avec easy rider", amount: "100 – 200 €" },
      { label: "Bus (Hanoï–Ha Giang, bus de nuit, Cat Ba)", amount: "45 – 80 €" },
      { label: "Activités (Tam Coc, Trang An, Lan Ha, Hang Mua…)", amount: "80 – 130 €" },
      { label: "Repas & divers (phở ~2 €, bia hơi ~0,50 €)", amount: "150 – 220 €" }
    ]
  },
  highlights: [
    "La boucle de Ha Giang à l’arrière d’un pilote local",
    "Soirées karaoké et « happy water » chez l’habitant",
    "Le col de Ma Pi Leng et le canyon de la Nho Que en bateau",
    "Les pitons de Ninh Binh en barque et le dragon de Hang Mua",
    "Kayak et baignade entre les falaises de la baie de Lan Ha",
    "La Train Street et la street food de Hanoï"
  ],
  pros: [
    "Le budget le plus bas des trois",
    "Hostels excellents et très sociaux, logistique « clé en main »",
    "Beaucoup de variété en peu de distance",
    "Culture très présente (minorités ethniques, temples, cuisine)"
  ],
  cons: [
    "Chaleur humide en mai, quelques orages",
    "Boucle de Ha Giang en 3 jours : un peu compressée",
    "Deux longs trajets en bus (dont un de nuit)",
    "Routes de montagne : le choix d’un opérateur sérieux est important"
  ],
  practical: [
    { title: "Formalités", text: "Les Français sont exemptés de visa pour les séjours touristiques courts (durée maximale à vérifier sur diplomatie.gouv.fr avant le départ, ainsi que la validité du passeport)." },
    { title: "À réserver", text: "La boucle de Ha Giang (via ton hostel à Hanoï ou à Ha Giang), le bus de nuit Ha Giang → Ninh Binh et le combo bus + ferry pour Cat Ba. Tout se réserve facilement 1–3 jours avant (12Go, Baolau, hostels)." },
    { title: "Moto", text: "Rouler soi-même demande un permis valable au Vietnam et une assurance qui couvre la moto. Pour la plupart des voyageurs, l’easy rider (tu es passager) est l’option la plus sûre." },
    { title: "Argent", text: "Dong vietnamien (VND). Distributeurs dans les villes ; liquide indispensable sur la boucle de Ha Giang." },
    { title: "Santé", text: "Moustiques : répulsif. Eau en bouteille. Vérifie tes vaccins avec ton médecin ou un centre de vaccinations internationales." },
    { title: "Sur place", text: "eSIM ou SIM locale (Viettel a la meilleure couverture en montagne). Grab pour les taxis et motos-taxis en ville." }
  ],
  links: [
    { label: "12Go (bus, trains, ferries)", url: "https://12go.asia" },
    { label: "Baolau (bus & trains)", url: "https://www.baolau.com" },
    { label: "Cat Ba Express (bus + ferry)", url: "https://catbaexpress.com" },
    { label: "Conseils aux voyageurs – Vietnam", url: "https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/vietnam/" }
  ],
  days: [
    {
      n: 1, image: "Hanoi Train Street (51955804948).jpg", title: "Plongée dans Hanoï", base: "Hanoï (vieux quartier)",
      summary: "Arrivée dans le chaos joyeux du vieux quartier : café à l’œuf, Train Street, street food et bia hơi au coin de la rue.",
      stops: [
        { name: "Lac Hoan Kiem", lat: 21.0287, lng: 105.8524 },
        { name: "Train Street", lat: 21.027, lng: 105.843 },
        { name: "Rue Ta Hien (bia hơi)", lat: 21.0358, lng: 105.8518 }
      ],
      schedule: [
        { time: "Matin", text: "Arrivée à Noi Bai, Grab ou bus 86 jusqu’au vieux quartier (~45 min)." },
        { time: "Midi", text: "Bún chả (le plat préféré des Hanoïens) puis café à l’œuf." },
        { time: "Après-midi", text: "Tour du lac Hoan Kiem, temple Ngoc Son, marché Dong Xuan." },
        { time: "Fin d’après-midi", text: "Train Street : un café sur les rails et le train qui passe à quelques centimètres (horaires variables, renseigne-toi sur place)." },
        { time: "Soir", text: "Street food tour à l’arrière d’un scooter, puis bière fraîche sur un tabouret en plastique rue Ta Hien." }
      ],
      activities: [
        { name: "Street food tour en scooter", price: "~25–40 $", note: "Réservable via ton hostel." }
      ],
      sleep: {
        city: "Hanoï – vieux quartier",
        intro: "Tous les hostels sont dans le vieux quartier. Beaucoup vendent aussi la boucle de Ha Giang avec le bus inclus.",
        options: [
          { name: "Old Quarter View Hanoi Hostel", tag: "Notre choix", vibe: "Visite à pied gratuite, happy hour, très social", price: "Dortoir dès ~10 $" },
          { name: "Lotuz Hanoi Hostel – Ha Giang Loop Office", vibe: "Bureau officiel de la boucle de Ha Giang sur place", price: "Dortoir ~5–10 $" },
          { name: "Hanoi Loopers Hostel & Rooftop Bar", vibe: "Rooftop, nuit offerte si tu réserves la boucle chez eux", price: "Dortoir ~6–10 $" },
          { name: "NEXY Hostel", vibe: "Moderne, propre, bonne ambiance", price: "Dortoir ~8–12 $" }
        ]
      },
      transport: [
        { from: "Aéroport Noi Bai", to: "Vieux quartier", mode: "Grab / taxi ou bus 86", duration: "~45 min", price: "Grab ~10–15 $, bus ~1,50 $", how: "Le bus 86 (orange) part devant le terminal international." }
      ],
      tips: [
        "Traverser la rue : avance lentement et régulièrement, les scooters t’éviteront.",
        "Réserve ta boucle de Ha Giang dès ce soir (bus du lendemain inclus chez beaucoup d’opérateurs)."
      ]
    },
    {
      n: 2, image: "Thitrantamson.jpg", title: "Cap au nord", base: "Ha Giang (ville)",
      summary: "Route vers l’extrême nord en bus limousine, briefing avec ton pilote et première nuit au pied de la boucle.",
      stops: [
        { name: "Hanoï", lat: 21.034, lng: 105.85 },
        { name: "Ha Giang", lat: 22.823, lng: 104.984 }
      ],
      schedule: [
        { time: "7 h", text: "Bus limousine ou bus-cabine Hanoï → Ha Giang (~6 h 30–7 h)." },
        { time: "Après-midi", text: "Arrivée, installation, briefing avec l’opérateur, essayage du casque." },
        { time: "Soir", text: "Dîner avec ton groupe, nuit complète avant le départ (bien mieux que d’arriver à 4 h du matin en bus de nuit)." }
      ],
      activities: [],
      sleep: {
        city: "Ha Giang (ville)",
        intro: "Beaucoup d’hostels organisent eux-mêmes la boucle : ce sont souvent leurs tours qui font leur réputation.",
        options: [
          { name: "Bong Backpackers & Bikes", tag: "Notre choix", vibe: "Très social, petit déjeuner inclus, tours de la boucle maison", price: "Dortoir dès ~13 $" },
          { name: "Ha Giang Donkey Backpackers Hostel", vibe: "Excellentes notes, petit déjeuner inclus", price: "Dortoir dès ~4–8 $" },
          { name: "Hostels des opérateurs (Jasmine, Mama’s Homestay…)", vibe: "Nuit souvent incluse si tu fais la boucle avec eux", price: "Variable" }
        ]
      },
      transport: [
        { from: "Hanoï", to: "Ha Giang", mode: "Bus limousine / bus-cabine (Bằng Phấn, Daiichi, Vin Bus…)", duration: "6 h 30 – 7 h", price: "~10–19 $", how: "Réserve sur 12Go ou Vexere, ou via ton hostel. Les cabines VIP valent le petit supplément." }
      ],
      tips: [
        "Prends des médicaments contre le mal des transports : la route devient très sinueuse.",
        "Vérifie sur le ticket que le point de dépôt est bien en centre-ville."
      ]
    },
    {
      n: 3, image: "Autumn comes on TerraceField-YenMinh HaGiang Vietnam.jpg", title: "Boucle de Ha Giang – jour 1", base: "Yen Minh / Du Gia (homestay)",
      summary: "Premiers cols, la Porte du Ciel de Quan Ba et ses collines jumelles, forêt de pins de Yen Minh.",
      stops: [
        { name: "Col de Bac Sum", lat: 22.9, lng: 104.98 },
        { name: "Porte du Ciel de Quan Ba", lat: 23.07, lng: 104.995 },
        { name: "Yen Minh", lat: 23.118, lng: 105.138 }
      ],
      schedule: [
        { time: "8 h 30", text: "Départ sur la « route du bonheur », premiers lacets du col de Bac Sum." },
        { time: "Matin", text: "Porte du Ciel de Quan Ba, vue sur les collines jumelles (« Fairy Bosom »)." },
        { time: "Après-midi", text: "Forêt de pins de Yen Minh, villages hmong, arrêts photos." },
        { time: "Soir", text: "Homestay : dîner familial, karaoké et « happy water » (alcool de riz local) avec les pilotes." }
      ],
      activities: [
        { name: "Boucle 3 j / 2 nuits avec easy rider", price: "~100–200 $", note: "Comprend généralement pilote, moto, essence, homestays et repas. Vérifie ce qui est inclus." }
      ],
      sleep: {
        city: "Homestay sur la boucle",
        intro: "Inclus dans le tour : dortoir simple chez l’habitant, couvertures épaisses, ambiance de groupe.",
        options: [
          { name: "Homestay choisi par ton opérateur", tag: "Inclus", vibe: "Repas partagé et soirée festive", price: "Inclus" }
        ]
      },
      transport: [
        { from: "Ha Giang", to: "Yen Minh", mode: "Moto (passager d’un easy rider)", duration: "~5–6 h avec arrêts", price: "Inclus", how: "Petit sac uniquement : le gros sac reste à l’hostel de Ha Giang." }
      ],
      tips: [
        "Choisis l’opérateur sur la sécurité et les avis, pas sur le prix le plus bas.",
        "Vêtements de pluie et couche chaude : la météo change vite en montagne."
      ]
    },
    {
      n: 4, image: "Lung Cu flag tower of Ha Giang in 2014 04.jpg", title: "Boucle de Ha Giang – jour 2", base: "Dong Van (homestay)",
      summary: "Le palais du roi hmong, la tour du drapeau de Lung Cu à la frontière chinoise et le plateau karstique de Dong Van.",
      stops: [
        { name: "Palais de la famille Vuong", lat: 23.2, lng: 105.27 },
        { name: "Tour du drapeau de Lung Cu", lat: 23.364, lng: 105.318 },
        { name: "Dong Van", lat: 23.278, lng: 105.362 }
      ],
      schedule: [
        { time: "Matin", text: "Palais de la famille Vuong (ancien « roi » hmong), tout en bois et pierre." },
        { time: "Midi", text: "Tour du drapeau de Lung Cu, point le plus au nord du Vietnam." },
        { time: "Après-midi", text: "Plateau karstique de Dong Van (géoparc UNESCO), villages en pierre." },
        { time: "Soir", text: "Vieux quartier de Dong Van, dîner au homestay." }
      ],
      activities: [
        { name: "Entrées (Palais Vuong, Lung Cu)", price: "Quelques euros", note: "Souvent non incluses dans le tour." }
      ],
      sleep: {
        city: "Homestay à Dong Van",
        intro: "Nuits les plus fraîches de la boucle, même en mai.",
        options: [
          { name: "Homestay choisi par ton opérateur", tag: "Inclus", vibe: "Ambiance de groupe", price: "Inclus" }
        ]
      },
      transport: [
        { from: "Yen Minh", to: "Dong Van via Lung Cu", mode: "Moto", duration: "Journée", price: "Inclus", how: "" }
      ],
      tips: [
        "Si tu passes un dimanche à Dong Van, le marché ethnique du matin vaut le réveil."
      ]
    },
    {
      n: 5, image: "Sông_Nho_Quế_2022_-_NKS.jpg", title: "Col de Ma Pi Leng & bus de nuit", base: "Bus de nuit vers Ninh Binh",
      summary: "La route en corniche la plus spectaculaire du Vietnam, le canyon de la Nho Que en bateau, puis bus-couchette vers le sud.",
      stops: [
        { name: "Col de Ma Pi Leng", lat: 23.225, lng: 105.411 },
        { name: "Rivière Nho Que (canyon de Tu San)", lat: 23.22, lng: 105.415 },
        { name: "Ha Giang", lat: 22.823, lng: 104.984 }
      ],
      schedule: [
        { time: "Matin", text: "Col de Ma Pi Leng : route taillée dans la falaise au-dessus du canyon." },
        { time: "Fin de matinée", text: "Bateau sur la Nho Que, eau émeraude entre des parois de plusieurs centaines de mètres." },
        { time: "Après-midi", text: "Retour vers Ha Giang (~5 h), douche à l’hostel." },
        { time: "19 h – 20 h", text: "Bus-couchette direct vers Ninh Binh / Tam Coc (arrivée vers 5 h)." }
      ],
      activities: [
        { name: "Bateau sur la Nho Que", price: "~5–10 $", note: "Parfois inclus dans le tour." }
      ],
      sleep: {
        city: "Nuit dans le bus",
        intro: "Bus-couchette ou cabine VIP. Économise une nuit d’hébergement.",
        options: [
          { name: "Cabine VIP (Bằng Phấn, Cầu Mè…)", tag: "Conseillé", vibe: "Plus d’intimité et de confort qu’une couchette classique", price: "~12–15 $" }
        ]
      },
      transport: [
        { from: "Ha Giang", to: "Ninh Binh / Tam Coc", mode: "Bus de nuit direct", duration: "~7–10 h (arrivée vers 5 h)", price: "~11–30 $", how: "Réserve sur 12Go, Baolau ou via ton hostel. Les bus passent par Hanoï : parfois un changement de véhicule à l’entrée de la ville." }
      ],
      tips: [
        "Bouchons d’oreilles + masque de nuit.",
        "Réserve aussi la nuit du jour 6 à Tam Coc et demande un early check-in."
      ]
    },
    {
      n: 6, image: "Tam_Coc_from_Summit_-_August_2023.jpg", title: "Ninh Binh, la baie d’Halong terrestre", base: "Tam Coc",
      summary: "Barque ramée au pied entre les pitons de Tam Coc, vélo dans les rizières et coucher de soleil depuis le dragon de Hang Mua.",
      stops: [
        { name: "Embarcadère de Tam Coc", lat: 20.216, lng: 105.933 },
        { name: "Pagode Bich Dong", lat: 20.212, lng: 105.912 },
        { name: "Hang Mua", lat: 20.228, lng: 105.937 }
      ],
      schedule: [
        { time: "5 h", text: "Arrivée, sieste à l’hostel." },
        { time: "10 h", text: "Barque de Tam Coc (~2 h) : les rameuses pagaient… avec les pieds." },
        { time: "Après-midi", text: "Vélo dans les rizières jusqu’à la pagode Bich Dong, nichée dans la falaise." },
        { time: "17 h", text: "Les 500 marches de Hang Mua pour le coucher du soleil sur la vallée." },
        { time: "Soir", text: "Rue des bars de Tam Coc." }
      ],
      activities: [
        { name: "Barque de Tam Coc", price: "~10–15 $ (billet + bateau)", note: "" },
        { name: "Hang Mua", price: "~4 $", note: "Monte 1 h avant le coucher du soleil." }
      ],
      sleep: {
        city: "Tam Coc (2 nuits possibles)",
        intro: "Tam Coc est le meilleur point de chute : tout se fait à vélo.",
        options: [
          { name: "The Banana Tree Hostel", tag: "Notre choix", vibe: "Social, idéal pour voyager seul", price: "Dortoir ~6–10 $" },
          { name: "The Hive Hostel – Tam Coc", vibe: "Piscine, bar-restaurant", price: "Dortoir ~6–10 $" },
          { name: "Tamcoc Backpackers Hostel Homestay", vibe: "Sur la rivière, excellent emplacement", price: "Dortoir ~5–9 $" },
          { name: "Tam Coc White Swan Homestay", vibe: "Homestay familial très bien noté", price: "Chambre ~15–25 $" }
        ]
      },
      transport: [
        { from: "Tam Coc", to: "Sites alentour", mode: "Vélo (souvent prêté par l’hostel) ou scooter", duration: "—", price: "Vélo ~2 $/jour, scooter ~6–8 $/jour", how: "Tout est à moins de 10 km." }
      ],
      tips: [
        "Il fait chaud : barque le matin, Hang Mua en fin de journée.",
        "Alternative à Tam Coc : la réserve de Van Long, plus sauvage et moins fréquentée."
      ]
    },
    {
      n: 7, image: "Trang An - 04.jpg", title: "Grottes de Trang An → île de Cat Ba", base: "Cat Ba",
      summary: "Barque sous les grottes inondées de Trang An (UNESCO), puis bus + ferry jusqu’à l’île de Cat Ba.",
      stops: [
        { name: "Trang An", lat: 20.253, lng: 105.896 },
        { name: "Hoa Lu (ancienne capitale)", lat: 20.284, lng: 105.906 },
        { name: "Cat Ba (ville)", lat: 20.726, lng: 107.048 }
      ],
      schedule: [
        { time: "7 h 30", text: "Barque de Trang An (~2 h 30) : on passe sous des grottes dans la roche." },
        { time: "10 h 30", text: "Option : temples de Hoa Lu, l’ancienne capitale impériale." },
        { time: "14 h", text: "Bus + ferry combiné Tam Coc → Cat Ba (~4 h 30)." },
        { time: "Soir", text: "Front de mer de Cat Ba, réservation de la sortie en baie du lendemain." }
      ],
      activities: [
        { name: "Barque de Trang An", price: "~10 $", note: "Choisis la route 1 pour le plus de grottes." }
      ],
      sleep: {
        city: "Cat Ba (2 nuits)",
        intro: "Reste dans Cat Ba Town : départ des bateaux, restos et bars.",
        options: [
          { name: "Cat Ba Buffalo Hostel", tag: "Notre choix", vibe: "Piscine, location de scooters, réservation des tours", price: "Dortoir ~6–10 $" },
          { name: "Guesthouses du front de mer", vibe: "Chambres avec vue sur la baie à petit prix", price: "~15–25 $ la chambre" }
        ]
      },
      transport: [
        { from: "Tam Coc / Ninh Binh", to: "Cat Ba", mode: "Bus + ferry combiné (Cat Ba Express, Good Morning Cat Ba…)", duration: "~4 h – 4 h 30", price: "~13–15 $", how: "Un seul billet comprend bus + ferry. Prise en charge près de l’embarcadère de Tam Coc (départs 7 h, 9 h et 14 h chez Cat Ba Express)." }
      ],
      tips: [
        "Vérifie que ton billet mentionne bien « + ferry »."
      ]
    },
    {
      n: 8, image: "Lan Ha bay jonques.jpg", title: "Baie de Lan Ha en kayak", base: "Cat Ba",
      summary: "Journée en bateau dans la partie la plus sauvage de la baie d’Halong : kayak, baignade, villages flottants.",
      stops: [
        { name: "Baie de Lan Ha", lat: 20.768, lng: 107.105 },
        { name: "Monkey Island", lat: 20.748, lng: 107.088 },
        { name: "Village flottant", lat: 20.76, lng: 107.08 }
      ],
      schedule: [
        { time: "8 h 30", text: "Embarquement : pitons karstiques à perte de vue, beaucoup moins de bateaux qu’à Halong." },
        { time: "Matin", text: "Kayak entre les falaises, passages sous des arches rocheuses jusqu’à des lagons cachés." },
        { time: "Midi", text: "Déjeuner à bord, baignade depuis le pont." },
        { time: "Après-midi", text: "Plage de Monkey Island, village flottant. Option : escalade au-dessus de l’eau (deep water soloing) avec un opérateur d’escalade local, selon disponibilité." },
        { time: "Soir", text: "Retour au port, soirée sur le front de mer." }
      ],
      activities: [
        { name: "Sortie journée Lan Ha (bateau + kayak + repas)", price: "~25–45 $", note: "Option croisière 2 j / 1 nuit si tu veux dormir sur la baie." }
      ],
      sleep: { sameAs: 7 },
      transport: [
        { from: "Cat Ba Town", to: "Baie de Lan Ha", mode: "Bateau du tour", duration: "Journée", price: "Inclus", how: "Réserve via ton hostel ou une agence du front de mer la veille." }
      ],
      tips: [
        "Écran solaire résistant à l’eau, et sac étanche pour le téléphone.",
        "Compare le nombre de passagers par bateau : les petits groupes sont plus agréables."
      ]
    },
    {
      n: 9, image: "Cat_Ba_town.JPG", title: "Jungle de Cat Ba → Hanoï", base: "Hanoï",
      summary: "Randonnée matinale dans le parc national, vue panoramique depuis Cannon Fort, puis retour à Hanoï.",
      stops: [
        { name: "Parc national de Cat Ba", lat: 20.8, lng: 106.998 },
        { name: "Cannon Fort", lat: 20.723, lng: 107.043 },
        { name: "Hanoï – théâtre de marionnettes", lat: 21.0318, lng: 105.8532 }
      ],
      schedule: [
        { time: "7 h", text: "Rando jusqu’au sommet Ngu Lam (~1 h aller), vue sur la jungle." },
        { time: "10 h", text: "Cannon Fort : point de vue à 360° sur la baie." },
        { time: "Midi", text: "Bus + ferry vers Hanoï (~4 h)." },
        { time: "Soir", text: "Spectacle de marionnettes sur l’eau au théâtre Thang Long, puis bún bò ou phở de nuit." }
      ],
      activities: [
        { name: "Parc national de Cat Ba", price: "~2–4 $", note: "" },
        { name: "Marionnettes sur l’eau", price: "~5–10 $", note: "Réserve pour le soir même." }
      ],
      sleep: { sameAs: 1 },
      transport: [
        { from: "Cat Ba", to: "Hanoï", mode: "Bus + ferry combiné", duration: "~4 h – 4 h 30", price: "~10–25 $", how: "Prise en charge à l’hôtel à Cat Ba, dépôt dans le vieux quartier." }
      ],
      tips: [
        "Rando du parc : pars tôt, il fait vite très chaud et humide."
      ]
    },
    {
      n: 10, image: "Hanoi_Temple_of_Literature_(cropped).jpg", title: "Derniers bols de phở", base: "Vol retour",
      summary: "Temple de la Littérature, cours de cuisine ou prison de Hoa Lo, puis aéroport.",
      stops: [
        { name: "Temple de la Littérature", lat: 21.0277, lng: 105.8355 },
        { name: "Prison de Hoa Lo", lat: 21.0253, lng: 105.8466 },
        { name: "Aéroport Noi Bai", lat: 21.2212, lng: 105.8072 }
      ],
      schedule: [
        { time: "8 h", text: "Temple de la Littérature, première université du Vietnam." },
        { time: "10 h", text: "Cours de cuisine (marché + 3 plats) ou prison-musée de Hoa Lo." },
        { time: "Après-midi", text: "Dernier café, puis Grab vers Noi Bai (~45 min)." }
      ],
      activities: [
        { name: "Cours de cuisine", price: "~25–40 $", note: "" }
      ],
      sleep: null,
      transport: [
        { from: "Vieux quartier", to: "Aéroport Noi Bai", mode: "Grab ou bus 86", duration: "~45 min – 1 h", price: "~10–15 $ / ~1,50 $", how: "Prévois de la marge aux heures de pointe." }
      ],
      tips: []
    }
  ]
});
