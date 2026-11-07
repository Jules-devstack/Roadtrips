// Açores — 10 jours en mai
window.TRIPS = window.TRIPS || [];
window.TRIPS.push({
  id: "acores",
  hero: "Lagoa das Sete Cidades, São Miguel.jpg",
  name: "Açores",
  title: "Volcans, baleines & voilier",
  tagline: "São Miguel en scooter entre lacs de cratère et sources chaudes, l’ascension du Pico (2 351 m), les baleines bleues de mai et une sortie en voilier depuis la marina mythique de Horta.",
  color: "#047857",
  colorSoft: "#d6f2e6",
  scores: { visites: 6, paysages: 9.5, insolite: 9, hostels: 7.5, sport: 9.5 },
  verdict: "L’aventure la plus proche de Paris (4 h de vol) : sport, volcans et baleines en pleine saison. La météo est changeante et il y a peu de visites culturelles.",
  season: "Mai = printemps doux (17–20 °C), hortensias qui commencent à fleurir, mer encore fraîche (~17 °C). Météo très changeante (« 4 saisons en un jour ») : garde de la marge pour le Pico. C’est surtout LE mois des baleines bleues, rorquals et baleines de Sei en migration.",
  flight: "Paris → Ponta Delgada (vol direct Azores Airlines ou avec escale à Lisbonne/Porto, ~4 h en direct). Vols inter-îles avec SATA Air Açores.",
  budget: { total: "", note: "par personne sur place, hors vol Paris ⇄ Ponta Delgada (compter ~250–400 € A/R)" },
  highlights: [
    "Tour du cratère de Sete Cidades à pied puis kayak sur le lac",
    "Baleines bleues et cachalots en mai",
    "Canyoning dans les cascades de Ribeira dos Caldeirões",
    "Bain chaud nocturne dans les sources de Furnas et cozido cuit dans le volcan",
    "Ascension du Pico, le plus haut sommet du Portugal",
    "Sortie en voilier dans le canal Faial–Pico, verre au Peter Café Sport"
  ],
  pros: [
    "Vol court et direct depuis Paris, pas de décalage horaire important (−2 h)",
    "Mai = pic de la saison des baleines",
    "Sports variés : rando, canyoning, kayak, surf, voilier, scooter",
    "Bons hostels à Ponta Delgada"
  ],
  cons: [
    "Météo imprévisible : le Pico peut être annulé (prévois un jour tampon)",
    "Peu de visites culturelles",
    "Vols inter-îles assez chers",
    "Mer fraîche en mai pour se baigner"
  ],
  practical: [
    { title: "Formalités", text: "Portugal, Union européenne : carte d’identité suffit." },
    { title: "Pico", text: "Ascension soumise à autorisation (réservation en ligne sur le site officiel de la montagne) et enregistrement à la Casa da Montanha, avec un traceur GPS obligatoire. Accès au sommet (Piquinho) limité à 30 personnes à la fois." },
    { title: "Se déplacer", text: "Scooter ou petite voiture sur chaque île. Entre Pico et Faial, ferry Atlânticoline (~30 min) toute l’année. Entre São Miguel et Pico, avion SATA Air Açores (~40 min)." },
    { title: "Météo", text: "Consulte les webcams (SpotAzores) avant d’aller voir un lac de cratère : souvent dans les nuages le matin, dégagé l’après-midi, ou l’inverse." },
    { title: "Argent", text: "Euro. Les prix sont proches de la métropole, un peu moins chers au restaurant." },
    { title: "Respect", text: "Choisis un opérateur de whale-watching certifié qui respecte les distances d’approche." }
  ],
  links: [
    { label: "Réserver l’ascension du Pico (officiel)", url: "https://montanhapico.azores.gov.pt" },
    { label: "Azores Airlines / SATA", url: "https://www.azoresairlines.pt" },
    { label: "Ferries Atlânticoline", url: "https://www.atlanticoline.pt" },
    { label: "Visit Azores", url: "https://www.visitazores.com" }
  ],
  days: [
    {
      n: 1, image: "Portas da Cidade, Ponta Delgada, isla de San Miguel, Azores, Portugal, 2020-07-29, DD 123-125 HDR.jpg", title: "Ponta Delgada et le scooter", base: "Ponta Delgada (São Miguel)",
      summary: "Arrivée, location du scooter, premier coucher de soleil dans les piscines naturelles volcaniques.",
      stops: [
        { name: "Aéroport de Ponta Delgada", lat: 37.7412, lng: -25.6979 },
        { name: "Portas da Cidade", lat: 37.7396, lng: -25.6687 },
        { name: "Piscines naturelles de Ponta Delgada", lat: 37.738, lng: -25.66 }
      ],
      schedule: [
        { time: "Midi", text: "Arrivée, récupération du scooter ou de la voiture." },
        { time: "14 h", text: "Centre historique : Portas da Cidade, pavés noir et blanc, marché da Graça." },
        { time: "17 h", text: "Baignade (fraîche) dans les piscines naturelles taillées dans la lave." },
        { time: "Soir", text: "Dîner de poisson grillé, réservation des activités de la semaine." }
      ],
      activities: [],
      sleep: {
        city: "Ponta Delgada (4 nuits)",
        intro: "La seule vraie ville des Açores, avec plusieurs bons hostels en centre-ville.",
        options: [
          { name: "Out of the Blue Azores", tag: "Notre choix", vibe: "Terrasse, piscine, desk activités, très bien situé", price: "Dortoir ~20–35 €" },
          { name: "A Bica Hostel", vibe: "Maison du XIXe siècle rénovée, idéal pour voyager seul", price: "Dortoir ~20–30 €" },
          { name: "Island Bliss Hostel", vibe: "Notes excellentes, au cœur de la ville", price: "Dortoir ~22–35 €" },
          { name: "Azores Youth Hostels São Miguel", vibe: "Auberge de jeunesse officielle, la moins chère", price: "Dortoir ~15–25 €" }
        ]
      },
      transport: [
        { from: "Aéroport", to: "Ponta Delgada", mode: "Taxi ou navette", duration: "~10 min", price: "~10–15 €", how: "L’aéroport est à 3–4 km du centre." },
        { from: "Ponta Delgada", to: "Toute l’île", mode: "Scooter 125 cm³ ou voiture", duration: "—", price: "Scooter ~25–35 €/jour", how: "Le scooter est parfait pour les routes de crête ; prévois un vêtement de pluie." }
      ],
      tips: ["Pour un scooter 125 cm³, vérifie avec le loueur les conditions de permis (souvent permis B depuis plusieurs années, parfois permis A1). Un 50 cm³ se loue en général avec le permis B."]
    },
    {
      n: 2, image: "View of Sete Cidades and Lagoa Azul 2011.jpg", title: "Le cratère de Sete Cidades", base: "Ponta Delgada",
      summary: "Rando sur la crête du cratère de Sete Cidades, kayak sur les lacs bleu et vert, bain chaud à la Ferraria au coucher du soleil.",
      stops: [
        { name: "Miradouro da Vista do Rei", lat: 37.8366, lng: -25.7905 },
        { name: "Lagoa Azul (Sete Cidades)", lat: 37.857, lng: -25.79 },
        { name: "Ponta da Ferraria", lat: 37.86, lng: -25.853 }
      ],
      schedule: [
        { time: "8 h", text: "Scooter jusqu’à Vista do Rei (~30 min)." },
        { time: "9 h", text: "Rando sur la crête du cratère jusqu’au village de Sete Cidades (~12 km, ~4 h)." },
        { time: "14 h", text: "Kayak ou paddle sur la Lagoa Azul." },
        { time: "18 h", text: "Ponta da Ferraria : une source chaude se mélange à l’océan dans une crique de lave (à marée basse)." }
      ],
      activities: [
        { name: "Location kayak / paddle à Sete Cidades", price: "~15–30 €", note: "" },
        { name: "Ferraria", price: "Gratuit (ou petit tarif pour les bassins aménagés)", note: "Baignade dans l’océan uniquement si la mer est calme, accroché aux cordes." }
      ],
      sleep: { sameAs: 1 },
      transport: [{ from: "Ponta Delgada", to: "Sete Cidades", mode: "Scooter", duration: "~30 min", price: "—", how: "" }],
      tips: ["Regarde la webcam de Sete Cidades avant de partir : si le cratère est dans les nuages, inverse avec le jour 3."]
    },
    {
      n: 3, image: "View overlooking Lagoa do Fogo, São Miguel island, Azores (Portugal).jpg", title: "Baleines bleues et Lagoa do Fogo", base: "Ponta Delgada",
      summary: "Sortie baleines le matin (mai est la meilleure période), descente au bord du lac de cratère Lagoa do Fogo l’après-midi.",
      stops: [
        { name: "Marina de Ponta Delgada", lat: 37.738, lng: -25.663 },
        { name: "Lagoa do Fogo", lat: 37.765, lng: -25.483 }
      ],
      schedule: [
        { time: "9 h", text: "Whale watching (~3 h) : cachalots toute l’année, baleines bleues, rorquals et baleines de Sei en migration au printemps." },
        { time: "14 h", text: "Scooter jusqu’au belvédère de Lagoa do Fogo, puis descente à pied jusqu’à la plage du lac (~1 h aller)." },
        { time: "Soir", text: "Retour à Ponta Delgada." }
      ],
      activities: [
        { name: "Whale watching depuis Ponta Delgada", price: "~55–75 €", note: "Bateau ouvert ou zodiac, prévois une couche coupe-vent." }
      ],
      sleep: { sameAs: 1 },
      transport: [{ from: "Ponta Delgada", to: "Lagoa do Fogo", mode: "Scooter", duration: "~35 min", price: "—", how: "" }],
      tips: ["Médicament contre le mal de mer si tu y es sensible : l’Atlantique bouge."]
    },
    {
      n: 4, image: "Caldeiras das Furnas 2023-02-25.jpg", title: "Canyoning et sources chaudes", base: "Ponta Delgada",
      summary: "Canyoning dans les cascades de Ribeira dos Caldeirões, puis Furnas : fumerolles, cozido cuit sous terre et bain chaud de nuit.",
      stops: [
        { name: "Ribeira dos Caldeirões", lat: 37.82, lng: -25.21 },
        { name: "Caldeiras de Furnas", lat: 37.772, lng: -25.305 },
        { name: "Poça da Dona Beija", lat: 37.768, lng: -25.318 }
      ],
      schedule: [
        { time: "8 h 30", text: "Canyoning de Ribeira dos Caldeirões (~3 h), sauts et rappels dans des cascades couvertes de végétation." },
        { time: "13 h", text: "Cozido das Furnas : ragoût cuit plusieurs heures dans la terre chauffée par le volcan." },
        { time: "15 h", text: "Fumerolles des Caldeiras et lac de Furnas." },
        { time: "20 h", text: "Poça da Dona Beija : bassins d’eau chaude ferrugineuse ouverts le soir." }
      ],
      activities: [
        { name: "Canyoning Ribeira dos Caldeirões", price: "~70–90 €", note: "Niveau découverte, équipement fourni." },
        { name: "Poça da Dona Beija", price: "~8–10 €", note: "Maillot foncé : l’eau ferrugineuse tache." }
      ],
      sleep: { sameAs: 1 },
      transport: [{ from: "Ponta Delgada", to: "Nordeste / Furnas", mode: "Scooter", duration: "~1 h 15", price: "—", how: "Retour de nuit : roule prudemment." }],
      tips: []
    },
    {
      n: 5, image: "Ilhéu de vila Franca do Campo, vista geral, Vila Franca do Campo. ilha de São Miguel, Açores.JPG", title: "Îlot volcanique puis vol vers Pico", base: "Madalena (île de Pico)",
      summary: "Snorkel dans le cratère inondé de l’îlot de Vila Franca, puis vol vers l’île de Pico.",
      stops: [
        { name: "Îlot de Vila Franca do Campo", lat: 37.705, lng: -25.442 },
        { name: "Aéroport de Pico", lat: 38.554, lng: -28.441 },
        { name: "Madalena", lat: 38.536, lng: -28.527 }
      ],
      schedule: [
        { time: "9 h", text: "Bateau (~10 min) vers l’îlot de Vila Franca : snorkel dans un lagon circulaire au cœur d’un ancien cratère." },
        { time: "13 h", text: "Retour du scooter, vol Ponta Delgada → Pico (~40 min)." },
        { time: "Soir", text: "Madalena face à Faial, coucher de soleil sur le canal." }
      ],
      activities: [
        { name: "Bateau + accès à l’îlot", price: "~10–20 €", note: "Nombre de visiteurs limité : réserve tôt." }
      ],
      sleep: {
        city: "Madalena (3 nuits)",
        intro: "Petite ville portuaire au pied du Pico, au plus près de la Casa da Montanha et du ferry pour Faial.",
        options: [
          { name: "Loving Strangers Hostel", tag: "Notre choix", vibe: "Ambiance chaleureuse, jardin, cuisine, soirées karaoké", price: "Dortoir ~25–35 €" },
          { name: "Porto Velho Boutique Hostel", vibe: "Sur le port de pêche face à Faial, cuisine partagée", price: "Chambre ~50–80 €" },
          { name: "Azores Youth Hostels – Pico", vibe: "Dans un couvent du XVIIe siècle à São Roque", price: "Dortoir ~15–25 €" }
        ]
      },
      transport: [
        { from: "Ponta Delgada", to: "Pico", mode: "Avion SATA Air Açores", duration: "~40 min", price: "~60–130 €", how: "Plusieurs vols par jour en été, moins en mai : réserve en même temps que le vol depuis Paris." },
        { from: "Aéroport de Pico", to: "Madalena", mode: "Taxi / voiture de location", duration: "~15 min", price: "~15 €", how: "Loue une voiture ou un scooter pour 3 jours à Pico." }
      ],
      tips: []
    },
    {
      n: 6, image: "Montanha do Pico Piquinho.jpg", title: "Ascension du Pico", base: "Madalena",
      summary: "La montée la plus sportive du voyage : 1 100 m de dénivelé sur la lave jusqu’au Piquinho, le sommet du Portugal.",
      stops: [
        { name: "Casa da Montanha (1 230 m)", lat: 38.471, lng: -28.399 },
        { name: "Cratère du Pico", lat: 38.469, lng: -28.4 },
        { name: "Piquinho (2 351 m)", lat: 38.4686, lng: -28.3994 }
      ],
      schedule: [
        { time: "6 h", text: "Enregistrement à la Casa da Montanha, briefing et remise du traceur GPS." },
        { time: "6 h 30", text: "Montée raide sur la roche volcanique (~4 km, ~1 100 m de dénivelé)." },
        { time: "~10 h 30", text: "Cratère puis Piquinho : vue sur Faial, São Jorge et l’océan sous les nuages." },
        { time: "Après-midi", text: "Descente (la plus dure pour les jambes), retour vers 14–15 h." },
        { time: "Soir", text: "Vin de Pico (vignes UNESCO) pour récupérer." }
      ],
      activities: [
        { name: "Ascension guidée", price: "~80–100 €", note: "Guide certifié, taxe de la réserve et bâtons inclus." },
        { name: "Ascension en autonomie", price: "~25 € (taxe jusqu’au Piquinho)", note: "Réservation en ligne obligatoire ; réservé aux randonneurs expérimentés." }
      ],
      sleep: { sameAs: 5 },
      transport: [{ from: "Madalena", to: "Casa da Montanha", mode: "Voiture / taxi", duration: "~25 min", price: "~25 € en taxi", how: "Parking limité, arrive tôt." }],
      tips: ["Option magique : montée de nuit pour le lever du soleil au sommet (avec guide).", "Garde le jour 7 comme jour de secours si la météo bloque l’ascension."]
    },
    {
      n: 7, image: "Baleia de Bossa.jpg", title: "Baleines de Lajes et vignes de lave", base: "Madalena",
      summary: "Journée de récupération active : whale watching depuis l’ancien port baleinier de Lajes, piscines naturelles et vignes classées UNESCO.",
      stops: [
        { name: "Lajes do Pico", lat: 38.395, lng: -28.255 },
        { name: "Vignes de Criação Velha (UNESCO)", lat: 38.52, lng: -28.54 },
        { name: "Gruta das Torres (tube de lave)", lat: 38.506, lng: -28.497 }
      ],
      schedule: [
        { time: "9 h", text: "Whale watching en zodiac depuis Lajes do Pico (~3 h), là où les eaux profondes sont tout près de la côte." },
        { time: "13 h", text: "Musée des baleiniers de Lajes." },
        { time: "15 h", text: "Gruta das Torres : le plus long tube de lave du Portugal (visite guidée)." },
        { time: "17 h", text: "Balade dans les vignes de Criação Velha, murets de pierre noire." }
      ],
      activities: [
        { name: "Whale watching depuis Lajes", price: "~35–70 €", note: "Plus d’annulations à cause de la houle qu’à São Miguel : garde de la souplesse." },
        { name: "Gruta das Torres", price: "~10 €", note: "" }
      ],
      sleep: { sameAs: 5 },
      transport: [{ from: "Madalena", to: "Lajes do Pico", mode: "Voiture / scooter", duration: "~40 min", price: "—", how: "" }],
      tips: []
    },
    {
      n: 8, image: "Horta Marina on Faial Island, Azores, 2014.jpg", title: "Horta et le voilier", base: "Horta (île de Faial)",
      summary: "Ferry vers Faial, puis sortie en voilier dans le canal Faial–Pico depuis la marina des marins transatlantiques.",
      stops: [
        { name: "Marina de Horta", lat: 38.533, lng: -28.627 },
        { name: "Canal Faial–Pico", lat: 38.52, lng: -28.57 },
        { name: "Peter Café Sport", lat: 38.531, lng: -28.626 }
      ],
      schedule: [
        { time: "9 h", text: "Ferry Madalena → Horta (~30 min)." },
        { time: "10 h 30", text: "Sortie en voilier (demi-journée) : baignade, prise de barre, vue sur le Pico depuis l’eau." },
        { time: "16 h", text: "Fresques peintes par les équipages sur les quais de la marina." },
        { time: "Soir", text: "Gin tonic au Peter Café Sport (ouvert en 1918, passage obligé des marins) et musée de scrimshaw." }
      ],
      activities: [
        { name: "Voilier demi-journée dans le canal", price: "~60–120 €", note: "Sorties privées ou partagées depuis la marina ; options 1 à 2 jours avec nuit à bord." }
      ],
      sleep: {
        city: "Horta (2 nuits)",
        intro: "Escale historique des voiliers qui traversent l’Atlantique.",
        options: [
          { name: "Largo Bispo Boutique Hostel", tag: "Notre choix", vibe: "Dortoirs spacieux, cuisine, jardin, à 6 min de la plage", price: "Dortoir ~25–40 €" },
          { name: "Guesthouses du centre de Horta", vibe: "Vue sur la marina et le Pico", price: "~50–80 €" }
        ]
      },
      transport: [{ from: "Madalena (Pico)", to: "Horta (Faial)", mode: "Ferry Atlânticoline", duration: "~30 min", price: "~4–8 €", how: "Plusieurs traversées par jour toute l’année." }],
      tips: []
    },
    {
      n: 9, image: "Vista da Caldeira do Faial.jpg", title: "Caldeira et volcan de Capelinhos", base: "Horta",
      summary: "Tour à pied du cratère géant de la Caldeira, puis le volcan de Capelinhos, né de la mer en 1957.",
      stops: [
        { name: "Caldeira do Faial", lat: 38.585, lng: -28.712 },
        { name: "Volcan de Capelinhos", lat: 38.6, lng: -28.83 },
        { name: "Monte da Guia", lat: 38.52, lng: -28.627 }
      ],
      schedule: [
        { time: "8 h", text: "Scooter jusqu’à la Caldeira, tour du cratère (~7 km, ~2 h 30)." },
        { time: "12 h", text: "Capelinhos : paysage de cendres, phare à moitié enseveli, centre d’interprétation souterrain." },
        { time: "17 h", text: "Monte da Guia et plage de Porto Pim au coucher du soleil." }
      ],
      activities: [
        { name: "Centre d’interprétation de Capelinhos", price: "~10 €", note: "" }
      ],
      sleep: { sameAs: 8 },
      transport: [{ from: "Horta", to: "Caldeira / Capelinhos", mode: "Scooter", duration: "~30 min chacun", price: "~25–35 €/jour", how: "" }],
      tips: ["Le sentier de la Caldeira est exposé au vent : vérifie qu’il est ouvert (Azores Trails)."]
    },
    {
      n: 10, image: "Vulcão dos Capelinhos 2023-03-04.jpg", title: "Retour", base: "Vol retour",
      summary: "Vol Horta → Ponta Delgada (ou Lisbonne), puis vol vers Paris.",
      stops: [
        { name: "Aéroport de Horta", lat: 38.52, lng: -28.716 },
        { name: "Aéroport de Ponta Delgada", lat: 37.7412, lng: -25.6979 }
      ],
      schedule: [
        { time: "Matin", text: "Dernier café face au Pico." },
        { time: "Midi", text: "Vol Horta → Ponta Delgada (ou Lisbonne), correspondance vers Paris." }
      ],
      activities: [],
      sleep: null,
      transport: [{ from: "Horta", to: "Ponta Delgada / Lisbonne", mode: "Avion SATA", duration: "~45 min / ~2 h 30", price: "~60–130 €", how: "Mets tout le parcours sur un seul billet pour être protégé en cas de retard." }],
      tips: []
    }
  ]
});
