// Indonésie — 17 jours, du 1er au 17 mai 2027 (volcans, plongée, moto, Komodo)
window.TRIPS = window.TRIPS || [];

// Tracés routiers simplifiés (source : OSRM / OpenStreetMap)
(function () {
  const P = (s) => s.split(" ").map((p) => p.split(",").map(Number));
  const T = {
    dpsAmed: "-8.746,115.166 -8.744,115.183 -8.721,115.183 -8.704,115.258 -8.645,115.256 -8.647,115.275 -8.613,115.306 -8.570,115.367 -8.568,115.385 -8.534,115.397 -8.535,115.413 -8.554,115.433 -8.550,115.480 -8.531,115.496 -8.500,115.507 -8.492,115.522 -8.511,115.574 -8.491,115.587 -8.478,115.614 -8.455,115.601 -8.450,115.607 -8.435,115.590 -8.403,115.588 -8.385,115.607 -8.345,115.614 -8.337,115.623 -8.336,115.651",
    amedTulamben: "-8.336,115.651 -8.334,115.641 -8.337,115.623 -8.345,115.614 -8.336,115.612 -8.321,115.619 -8.319,115.616 -8.304,115.615 -8.287,115.604 -8.276,115.593",
    boucleAmed: "-8.336,115.651 -8.334,115.641 -8.337,115.623 -8.345,115.614 -8.350,115.615 -8.365,115.611 -8.385,115.607 -8.391,115.597 -8.401,115.595 -8.404,115.588 -8.425,115.594 -8.422,115.606 -8.426,115.609 -8.427,115.615 -8.415,115.617 -8.414,115.623 -8.406,115.618 -8.394,115.616 -8.390,115.627 -8.391,115.640",
    amedGili: "-8.336,115.655 -8.322,115.700 -8.322,116.020 -8.332,116.043 -8.351,116.042",
    giliTour: "-8.351,116.042 -8.336,116.046 -8.334,116.060 -8.350,116.052 -8.362,116.060 -8.366,116.074 -8.359,116.078",
    giliBangsal: "-8.351,116.042 -8.374,116.060 -8.403,116.087",
    bangsalSenaru: "-8.403,116.090 -8.404,116.105 -8.366,116.132 -8.351,116.168 -8.361,116.172 -8.356,116.181 -8.346,116.179 -8.336,116.193 -8.310,116.199 -8.279,116.223 -8.227,116.312 -8.215,116.372 -8.229,116.426 -8.259,116.431 -8.303,116.401",
    senaruSembalun: "-8.303,116.401 -8.300,116.408 -8.253,116.431 -8.264,116.466 -8.261,116.481 -8.297,116.483 -8.310,116.493 -8.319,116.490 -8.320,116.495 -8.341,116.501 -8.358,116.514 -8.360,116.533 -8.366,116.535",
    rinjani1: "-8.365,116.528 -8.370,116.510 -8.375,116.490 -8.380,116.473 -8.387,116.457",
    rinjani2: "-8.387,116.457 -8.398,116.466 -8.4116,116.4573 -8.398,116.466 -8.387,116.457 -8.391,116.440 -8.394,116.425",
    rinjani3: "-8.394,116.425 -8.378,116.426 -8.355,116.431 -8.330,116.437 -8.309,116.441",
    toreanKuta: "-8.309,116.441 -8.258,116.438 -8.261,116.481 -8.319,116.490 -8.384,116.543 -8.462,116.533 -8.524,116.574 -8.543,116.533 -8.558,116.538 -8.590,116.504 -8.609,116.505 -8.632,116.453 -8.641,116.408 -8.618,116.311 -8.663,116.286 -8.710,116.280 -8.715,116.257 -8.738,116.244 -8.799,116.293 -8.891,116.279",
    kutaLop: "-8.891,116.279 -8.879,116.274 -8.827,116.297 -8.799,116.293 -8.780,116.311 -8.766,116.302 -8.747,116.302 -8.756,116.277",
    komodo1: "-8.492,119.876 -8.514,119.845 -8.545,119.790 -8.600,119.760 -8.650,119.720 -8.617,119.690",
    komodo2: "-8.617,119.690 -8.630,119.630 -8.655,119.577 -8.625,119.530 -8.573,119.495 -8.605,119.513 -8.585,119.570 -8.550,119.600",
    komodo3: "-8.550,119.600 -8.542,119.637 -8.525,119.628 -8.505,119.690 -8.497,119.757 -8.480,119.820 -8.492,119.876",
    floresCunca: "-8.496,119.888 -8.498,119.893 -8.507,119.887 -8.526,119.893 -8.537,119.889 -8.547,119.900 -8.545,119.912 -8.555,119.933 -8.577,119.940 -8.602,119.963 -8.594,119.968 -8.595,119.980 -8.588,119.990 -8.562,119.998 -8.565,120.013",
    bajoDenge: "-8.496,119.888 -8.537,119.889 -8.555,119.933 -8.595,119.954 -8.595,119.980 -8.583,119.992 -8.592,120.015 -8.612,120.059 -8.653,120.078 -8.666,120.104 -8.666,120.144 -8.681,120.154 -8.692,120.142 -8.707,120.161 -8.699,120.197 -8.709,120.220 -8.713,120.213 -8.737,120.235 -8.766,120.228 -8.775,120.241 -8.785,120.223 -8.799,120.225 -8.814,120.192 -8.835,120.214 -8.851,120.277 -8.846,120.302 -8.807,120.303",
    dengeWaeRebo: "-8.807,120.303 -8.798,120.297 -8.788,120.294 -8.778,120.287 -8.769,120.284",
    rangko: "-8.496,119.888 -8.498,119.893 -8.477,119.903 -8.476,119.912 -8.467,119.920 -8.471,119.926 -8.466,119.926 -8.464,119.941 -8.452,119.957"
  };
  window.TRACES = window.TRACES || {};
  Object.keys(T).forEach((k) => { window.TRACES[k] = P(T[k]); });
})();

(function () {
const CDG = [49.0097, 2.5479], DPS = [-8.7482, 115.1672], LOP = [-8.7573, 116.2767], LBJ = [-8.4866, 119.889];

window.TRIPS.push({
  id: "indonesie",
  duration: 17,
  start: "2027-05-01",
  hero: "Pulau_Padar_1.jpg",
  name: "Indonésie",
  title: "Rinjani, Komodo & Flores",
  tagline: "17 jours : l’épave du Liberty en bouteille, les Gili, trois jours sur le volcan Rinjani, trois jours de croisière à Komodo et une nuit dans le village perdu de Wae Rebo.",
  color: "#1d4ed8",
  colorSoft: "#dce6fd",
  scores: { visites: 6.5, paysages: 10, insolite: 9.5, hostels: 9, sport: 9 },
  verdict: "Les paysages les plus spectaculaires et la meilleure météo en mai, au prix d’une logistique plus lourde.",
  season: "Mai = début de la saison sèche : mer calme, ciel bleu, idéal pour Komodo. Le Rinjani est annoncé fermé du 1er janvier au 31 mars 2027 : il doit donc être ouvert à tes dates.",
  flight: "Paris → Bali (Denpasar, 1 escale, ~16–18 h). Départ le samedi 1er mai, retour le dimanche 16 au soir, arrivée à Paris le lundi 17 (férié).",
  budget: { total: "1 200 – 1 900 €", note: "par personne sur place, hors vol international (Paris–Bali A/R : compter ~700–1 100 €)" },
  highlights: [
    "Trois jours sur le Rinjani (3 726 m) : sommet au lever du soleil, lac de cratère, sources chaudes et vallée de Torean",
    "Trois jours en voilier phinisi dans le parc de Komodo : dragons, Padar à l’aube, raies manta et nuits au mouillage",
    "Une nuit dans une maison conique du village de Wae Rebo, accessible seulement à pied",
    "Plongée bouteille sur l’épave de l’USAT Liberty, accessible depuis la plage",
    "Snorkel avec les tortues et au-dessus des statues sous-marines de Gili Meno",
    "Boucles à moto dans l’est de Bali et dans l’intérieur de Flores"
  ],
  pros: [
    "Les paysages les plus « à couper le souffle » des six voyages",
    "Mai = timing parfait (saison sèche, Rinjani ouvert)",
    "Volcan, plongée, voilier, moto et village traditionnel dans le même voyage",
    "Ambiance backpacker forte aux Gili, à Kuta Lombok et à Labuan Bajo"
  ],
  cons: [
    "Une seule nuit aux Gili et peu de temps mort",
    "Logistique plus lourde (bateaux, deux vols intérieurs)",
    "Rinjani en 3 jours : très physique",
    "Parc de Komodo limité à 1 000 visiteurs par jour : place à réserver"
  ],

  // Raccourcis de zoom de la carte
  zones: [
    { label: "Bali (J2–J3)", bounds: [[-8.76, 115.10], [-8.25, 115.72]] },
    { label: "Gili et Lombok (J4–J9)", bounds: [[-8.92, 115.98], [-8.19, 116.62]] },
    { label: "Komodo et Flores (J9–J16)", bounds: [[-8.88, 119.45], [-8.40, 120.35]] }
  ],

  // ---------- prestataires ----------
  providersNote: "Repérés en ligne le 27 décembre 2026, sans les avoir testés. Conversions sur la base de 1 € ≈ 19 600 roupies. Compare les avis récents et confirme prix et inclusions par écrit avant de payer un acompte.",
  providers: [
    { id: "rinjani-jou", cat: "volcan", name: "Jou Trekking Rinjani", place: "Sembalun → Torean (Lombok)", days: [6, 7, 8], price: "280 $ (~240 €), acompte 50 $", badge: "Itinéraire exact du guide", text: "3 jours / 2 nuits : crête de Sembalun, sommet, lac Segara Anak, sortie par la vallée de Torean.", url: "https://www.wetravel.com/trips/trekking-rinjani-3-days-2-nights-sembalun-torean-jou-trekking-rinjani-15975103" },
    { id: "rinjani-rct", cat: "volcan", name: "Rinjani Climbing Tours", place: "Sembalun → Torean (Lombok)", days: [6, 7, 8], price: "276 $ (~237 €)", text: "Même parcours en 3 jours, réservable en ligne avec annulation gratuite.", url: "https://www.expedia.co.nz/things-to-do/mount-rinjani-trekking-3d-2n-via-sembalun-finish-torean.a51913301.activity-details" },
    { id: "rinjani-dhyns", cat: "volcan", name: "Dhyns Rinjani Hiking", place: "Sembalun → Torean (Lombok)", days: [6, 7, 8], price: "275 $ (~236 €) en privé", text: "Assurance, entrée du parc et nuit avant le trek annoncées comme incluses.", url: "https://www.wetravel.com/trips/trekking-mount-rinjani-start-sembalun-finish-torean-full-trek-rinjani-trekking-organizer-78116276" },

    { id: "croisiere-luxury", cat: "croisiere", name: "Komodo Luxury – 3 j / 2 nuits", place: "Labuan Bajo", days: [10, 11, 12], price: "Dès 3 550 000 IDR (~181 €)", badge: "Notre choix", text: "Départ fixe du lundi au mercredi, pile sur ton programme et plus calme que le week-end. Demande si les frais du parc sont inclus.", url: "https://www.komodoluxury.com/?p=118973" },
    { id: "croisiere-mmb", cat: "croisiere", name: "MMB Komodo Tour – Pelita Arunika", place: "Labuan Bajo", days: [10, 11, 12], price: "337 $ (~290 €)", badge: "Tout compris", text: "3 jours / 2 nuits partagés : repas, frais du parc et ranger inclus. Jour de départ à confirmer.", url: "https://www.orbitz.com/es/things-to-do/null.a51512920.detalles-actividades" },
    { id: "croisiere-gammara", cat: "croisiere", name: "Phinisi Gammara", place: "Labuan Bajo", days: [10, 11, 12], price: "Selon la cabine", text: "Départs du lundi au mercredi et du vendredi au dimanche. Conditions d’annulation strictes : lis-les avant l’acompte de 50 %.", url: "https://phinisitrip.com/?p=21496" },
    { id: "croisiere-sophie", cat: "croisiere", name: "Seek Sophie – phinisi de 32 m", place: "Labuan Bajo", days: [10, 11, 12], price: "À vérifier selon la date", badge: "Plus confortable", text: "Bateau neuf en 2026, jusqu’à 28 passagers, cabines climatisées avec salle de bains, frais du parc inclus.", url: "https://www.seeksophie.com/en/experiences/labuan-bajo-3d2n-private-komodo-cruise-on-gorgeous-new-phinisi-up-to-28-pax-47-o7mzxk81jo" },
    { id: "croisiere-nextdoor", cat: "croisiere", name: "Nextdoor – version courte 2 j / 1 nuit", place: "Labuan Bajo", days: [10, 11, 12], price: "2 979 000 IDR (~152 €)", badge: "Plan B", text: "Si aucun départ de 3 jours ne colle. Prends l’option avec les frais d’entrée du parc.", url: "https://www.expedia.co.uk/things-to-do/labuan-bajo-2d1n-komodo-pink-beach-shared-boat-tour.a51676999.activity-details" },

    { id: "plongee-amed", cat: "plongee", name: "Amed White Sand Divers", place: "Amed / Tulamben (Bali)", days: [3], price: "À vérifier (repère : ~62 € les 2 plongées)", badge: "En français", text: "Centre PADI 5 étoiles, petits groupes. Deux plongées du bord sur l’épave du Liberty (5 à 30 m).", url: "https://travel.padi.com/dive-trip/bali/2-dives-at-usat-liberty-wreck-tulamben-12475" },
    { id: "plongee-dune", cat: "plongee", name: "Dune Atlantis – baptême", place: "Tulamben (Bali)", days: [3], price: "À vérifier", badge: "Sans niveau", text: "Pour un premier essai : 2 plongées, 2 personnes maximum par guide, encadrement possible en français.", url: "https://travel.padi.com/dive-trip/bali/try-diving-in-tulamben-11918/" },
    { id: "plongee-klook", cat: "plongee", name: "Épave du Liberty via Klook", place: "Amed (Bali)", days: [3], price: "72 $ (~62 €) les 2 plongées", text: "Centre PADI 5 étoiles situé à Amed.", url: "https://www.klook.com/activity/92278-2-dives-usat-liberty-wreck-tulamben-with-padi-5-star-dive-resort" },
    { id: "plongee-manta", cat: "plongee", name: "Manta Dive", place: "Gili Trawangan", days: [4], price: "640 000 IDR la plongée (~33 €), baptême ~1 350 000 IDR (~70 €)", badge: "Notre choix", text: "Sorties de 2 h en bateau, plusieurs départs par jour. Propose aussi le freediving.", url: "https://manta-dive.com/fundives-mantadive-gili-2" },
    { id: "plongee-dragon", cat: "plongee", name: "Dragon Dive Komodo", place: "Labuan Bajo", days: [15], price: "Dès 3 050 000 IDR (~155 €) les 3 plongées", badge: "En français", text: "Équipement, repas et frais du parc inclus. Rendez-vous à 7 h, retour vers 16 h 30. Niveau Open Water demandé.", url: "https://dragondivekomodo.com/diving-komodo/" },
    { id: "plongee-marlin", cat: "plongee", name: "Blue Marlin Komodo", place: "Labuan Bajo", days: [15], price: "À vérifier", text: "3 plongées par jour, encadrement possible en français. Inscription au centre la veille avant 18 h.", url: "https://travel.padi.com/dive-trip/komodo/sortie-plongee-a-la-journee-48499/" },

    { id: "moto-amed", cat: "moto", name: "Loueurs d’Amed (via ta guesthouse)", place: "Amed (Bali)", days: [3], price: "~4–6 € par jour", badge: "Le plus pratique", text: "Presque chaque guesthouse loue ou appelle un voisin. Teste les freins et filme la moto avant de partir. Le lien donne les conseils de circulation locaux.", url: "https://www.baliholidaysecrets.com/getting-around-amed/" },
    { id: "moto-bajo", cat: "moto", name: "Cheap Motorbike Rental in Labuan Bajo", place: "Labuan Bajo", days: [15], price: "Dès 11 $ (~10 €) par jour", badge: "Réservable en ligne", text: "Ouvert de 7 h à 21 h. Les hostels du centre louent aussi des scooters, souvent moins cher.", url: "https://www.traveloka.com/en-en/activities/indonesia/product/6690369682808" },
    { id: "moto-atv", cat: "moto", name: "Quad autour de Labuan Bajo", place: "Labuan Bajo", days: [15], price: "À vérifier", text: "L’alternative si tu n’as pas de permis moto : rizières, rivières et pistes de village, court ou long parcours.", url: "https://www.klook.com/activity/175296-atv-ride-experience-in-labuan-bajo" },

    { id: "waerebo-salam", cat: "local", name: "Wae Rebo 2 j / 1 nuit – Salam Dari Timur", place: "Wae Rebo (Flores)", days: [13, 14], price: "~139–150 $ (~120–129 €)", badge: "Notre choix", text: "Transport depuis Labuan Bajo, guide et nuit en maison conique. Noté 9/10 et plus.", url: "https://www.expedia.com/zh/things-to-do/2d1n-exotic-waerebo-village-tour-from-labuan-bajo.a48060659.activity-details" },
    { id: "waerebo-ceneast", cat: "local", name: "Wae Rebo 2 j / 1 nuit – Ceneast Adventure", place: "Wae Rebo (Flores)", days: [13, 14], price: "106 £ (~122 €)", text: "Départ à 6 h 30, repas inclus. Noté 10/10, prix dégressif à plus de deux.", url: "https://www.expedia.co.uk/things-to-do/labuan-bajo-exploring-wae-rebo-village-2-day-tour.a52247857.activity-details" },
    { id: "waerebo-traveloka", cat: "local", name: "Wae Rebo 2 j / 1 nuit via Traveloka", place: "Wae Rebo (Flores)", days: [13, 14], price: "Dès 113 $ (~97 €)", badge: "Petit budget", text: "Pas encore d’avis : demande précisément ce qui est inclus.", url: "https://www.traveloka.com/en-en/activities/indonesia/product/7307925675085" },
    { id: "local-caci", cat: "local", name: "Danse caci, Cunca Wulang et Plias", place: "Village de Melo (Flores)", days: [15], price: "~74 €", badge: "Le plus local", text: "Combat rituel au fouet des Manggarai, puis baignade dans deux cascades. Nusantara Travel Experience, environ 6 h avec transport.", url: "https://www.expedia.ie/things-to-do/labuan-bajo-cunca-wulang-plias-waterfalls-melo-village.a52466230.activity-details" },
    { id: "local-florestoday", cat: "local", name: "Flores Today – journée découverte", place: "Labuan Bajo", days: [15], price: "Dès 38 $ (~33 €)", badge: "Petit budget", text: "Cunca Wulang, maison de tissage, grotte de Batu Cermin et grotte de Rangko dans la même journée.", url: "https://www.traveloka.com/en-en/activities/indonesia/product/7581495922885" },
    { id: "local-golomori", cat: "local", name: "Caci au coucher du soleil", place: "Golo Mori (Flores)", days: [9], price: "À vérifier", text: "Spectacle face à la mer en fin d’après-midi (créneau 14 h 50 – 18 h), par Flores Today.", url: "https://www.traveloka.com/en-en/activities/indonesia/product/6981085043189" }
  ],

  // ---------- plans B ----------
  variants: [
    { title: "Rinjani fermé ou complet", text: "Le parc peut fermer après un incendie ou un épisode météo (c’est arrivé en septembre 2026). Repli : la colline de Pergasingan à Sembalun au lever du soleil, puis deux jours de plus aux Gili ou à Kuta Lombok." },
    { title: "Quota de Komodo atteint ou pas de départ le lundi", text: "D’autres bateaux partent le jeudi ou le vendredi. Fais alors Wae Rebo les 10 et 11 mai et la croisière du jeudi 13 au samedi 15. Évite un départ le vendredi 14 : il rentre le dimanche, jour de ton vol." },
    { title: "Cendres du volcan Lewotobi", text: "Il est à 300 km à l’est de Labuan Bajo. Une grosse éruption peut annuler des vols, comme en 2025. Garde le vol du J16 le matin ou à midi, jamais le dernier." },
    { title: "Pas de permis moto", text: "Prends un chauffeur à Amed et la journée organisée à Flores. Les paysages sont les mêmes et tu restes couvert par ton assurance." },
    { title: "Une nuit de plus aux Gili", text: "Ne passe qu’une nuit à Bali et prends le bateau dès le J3. Tu gagnes une journée de tortues et de plongée aux Gili, mais tu perds l’épave du Liberty et la boucle à moto." },
    { title: "Ajouter le Batur ou le Bromo", text: "Ces volcans ont été retirés pour limiter Bali à deux nuits : le Rinjani est plus haut, plus sauvage et plus beau. Le Batur reste possible depuis Amed (départ vers 2 h du matin) à la place de la plongée." },
    { title: "Version 10 jours", text: "Garde J4 à J12 en arrivant directement aux Gili, puis rentre depuis Labuan Bajo. Tu gardes le Rinjani et Komodo, sans Wae Rebo." }
  ],

  practical: [
    { title: "Formalités", text: "Visa à l’arrivée ou e-visa en ligne avant le départ (payant), plus la taxe touristique de Bali. Vérifie les montants et les conditions sur diplomatie.gouv.fr." },
    { title: "Permis moto", text: "Il faut le permis français et le permis international, demandé en France avant le départ. Il doit couvrir la catégorie moto : sans elle, ton assurance peut refuser de payer en cas d’accident. On roule à gauche, casque obligatoire." },
    { title: "Plongée et altitude", text: "Attends 24 h entre ta dernière plongée et la montée au Rinjani, et au moins 18 h (24 h de préférence) avant un vol. L’itinéraire respecte ces délais : dernière plongée le J3 ou le J4 en début d’après-midi, vol du J16 à la mi-journée." },
    { title: "Komodo", text: "1 000 visiteurs par jour maximum depuis avril 2026, permis sur la plateforme SiORA et plus de vente au guichet. Frais pour un étranger : environ 375 000 IDR par jour (~19 €), hors plongée et ranger. Demande s’ils sont dans le prix du bateau." },
    { title: "Rinjani", text: "Trek avec guide et porteurs, billet via l’application eRinjani (l’agence s’en charge). Assurance demandée. Méfie-toi des prix très bas : ils se paient en général sur les tentes, la nourriture et les porteurs." },
    { title: "Jours fériés sur place", text: "L’Ascension tombe le 6 mai, jour du départ sur le Rinjani, avec un pont possible derrière, et l’Aïd al-Adha tombe autour du 16 mai 2027 : vols intérieurs chargés du 14 au 18. Réserve tôt." },
    { title: "Argent", text: "Roupie indonésienne (IDR). Liquide indispensable sur les Gili, à Sembalun et dans les villages de Flores." },
    { title: "Santé", text: "Répulsif anti-moustiques, crème solaire respectueuse des coraux, eau en bouteille. Vérifie tes vaccins avec ton médecin." },
    { title: "Sac", text: "Grand sac souple (les bateaux débarquent sur la plage), petit sac pour le Rinjani, Komodo et Wae Rebo, frontale, doudoune, gants, sac étanche. Les ATR de Wings Air limitent les bagages : vérifie la franchise." },
    { title: "Sur place", text: "eSIM ou SIM Telkomsel (meilleure couverture). Grab et Gojek à Bali et à Lombok, pas sur les Gili (sans voitures)." }
  ],
  links: [
    { label: "Conseils aux voyageurs – Indonésie", url: "https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/indonesie/" },
    { label: "Fermeture du Rinjani début 2027", url: "https://bali.live/p/rinjani-summit-routes-to-close-from-1-january-to-30-march" },
    { label: "Quota et frais de Komodo", url: "https://www.komodoresort.com/blog/komodo-national-park-entrance-fees/" },
    { label: "Volcan Lewotobi : état et vols", url: "https://www.komodoresort.com/fr/blog/volcan-lewotobi/" }
  ],

  days: [
    {
      n: 1, offmap: true, image: "MountAgung.jpg", title: "Paris → Bali", base: "Dans l’avion",
      summary: "Départ de Paris le samedi 1er mai, une escale, nuit en vol.",
      stops: [{ name: "Aéroport Paris-Charles-de-Gaulle", lat: CDG[0], lng: CDG[1] }, { name: "Aéroport de Bali (DPS)", lat: DPS[0], lng: DPS[1] }],
      schedule: [
        { time: "Avant", text: "E-visa, taxe de Bali et permis international imprimés, applis Grab, Gojek et WhatsApp installées." },
        { time: "Journée", text: "Vol Paris → Bali avec une escale (~16–18 h). Un départ à la mi-journée te fait arriver le 2 mai." }
      ],
      activities: [], sleep: null, nightLabel: "Nuit dans l’avion",
      transport: [{ from: "Paris (CDG)", to: "Bali (DPS)", mode: "Avion, 1 escale", m: "avion", line: [CDG, DPS], duration: "~16–18 h", price: "~700–1 100 € A/R", how: "Aller-retour simple Paris–Bali : la boucle finit aussi à Bali." }],
      tips: ["Prends un aller-retour avec retour en soirée le 16 mai : le vol intérieur du matin a alors de la marge."]
    },
    {
      n: 2, image: "Mount Agung and Amed Beach.jpg", title: "Arrivée à Bali, direction Amed", base: "Amed",
      summary: "Traversée directe vers la côte est, loin des embouteillages du sud : plages noires, pêcheurs et volcan Agung.",
      stops: [{ name: "Aéroport de Bali (DPS)", lat: DPS[0], lng: DPS[1] }, { name: "Baie de Jemeluk (Amed)", lat: -8.3357, lng: 115.6512 }],
      schedule: [
        { time: "Arrivée", text: "Immigration, retrait d’espèces, SIM, puis voiture directe vers Amed." },
        { time: "Fin de journée", text: "Baignade ou snorkel depuis la plage de Jemeluk, coucher de soleil derrière l’Agung." },
        { time: "Soir", text: "Passage au centre de plongée pour le matériel, dîner les pieds dans le sable, au lit tôt (6 h de décalage)." }
      ],
      activities: [{ name: "Snorkel à Jemeluk", price: "~2–3 € le masque", note: "Coraux à quelques mètres du bord." }],
      sleep: { city: "Amed (2 nuits)", intro: "Chapelet de villages de pêcheurs. Jemeluk est le plus pratique pour plonger.", options: [
        { name: "Bali Fab Dive Center", tag: "Pour plonger", vibe: "Dortoir dans un centre de plongée", price: "Dortoir dès ~3–6 €" },
        { name: "PACA'S Reggae Bar & Hostel", vibe: "Le plus festif d’Amed", price: "Dortoir dès ~2–5 €" },
        { name: "Amed Lili Hostel", vibe: "Petit et calme, chambres privées aussi", price: "Dortoir dès ~4–7 €" }
      ] },
      transport: [{ from: "Aéroport (DPS)", to: "Amed", mode: "Voiture avec chauffeur", m: "voiture", trace: "dpsAmed", duration: "103 km · ~2 h 30 – 3 h", price: "~35–45 € la voiture", how: "Réserve la veille via ta guesthouse, surtout si tu atterris tard. Grab fonctionne depuis l’aéroport, mais pas pour repartir d’Amed.", links: [{ label: "Grab", url: "https://www.grab.com/id/en/" }] }],
      tips: ["Si ton vol arrive après 20 h, dors à Sanur et pars pour Amed à 6 h le lendemain."]
    },
    {
      n: 3, image: "Growing Habitat (220482421).jpeg", title: "Épave du Liberty et l’est de Bali à moto", base: "Amed",
      summary: "Deux plongées sur un cargo de 120 m couvert de coraux, puis une boucle à scooter entre rizières et volcan Agung.",
      stops: [{ name: "Baie de Jemeluk (Amed)", lat: -8.3357, lng: 115.6512 }, { name: "Épave USAT Liberty (Tulamben)", lat: -8.2745, lng: 115.594 }, { name: "Palais d’eau de Tirta Gangga", lat: -8.4113, lng: 115.5881 }, { name: "Bukit Cinta (vue sur l’Agung)", lat: -8.4262, lng: 115.6087 }, { name: "Temple de Lempuyang", lat: -8.3913, lng: 115.6305 }],
      schedule: [
        { time: "7 h", text: "Départ tôt pour Tulamben, avant l’arrivée des groupes du sud." },
        { time: "7 h 45", text: "Deux plongées du bord : l’épave commence à 5 m et descend à 30 m. Baptême possible." },
        { time: "13 h", text: "Déjeuner, puis scooter : Tirta Gangga, rizières et Bukit Cinta." },
        { time: "16 h", text: "Portes de Lempuyang en fin de journée (longue file le matin), retour par la côte." }
      ],
      activities: [{ name: "2 plongées sur l’épave du Liberty", price: "~62–75 €", note: "En baptême ou avec un niveau Open Water. En snorkel, le haut de l’épave se voit déjà." }, { name: "Boucle à scooter dans l’est", price: "~5 € + 1 € d’essence", note: "48 km, routes étroites mais bonnes." }],
      providers: ["plongee-amed", "plongee-dune", "plongee-klook", "moto-amed"],
      sleep: { sameAs: 2 },
      transport: [
        { from: "Amed", to: "Tulamben", mode: "Véhicule du centre de plongée", m: "voiture", trace: "amedTulamben", duration: "14 km · ~25 min", price: "Inclus", how: "" },
        { from: "Amed", to: "Tirta Gangga, Bukit Cinta, Lempuyang", mode: "Scooter de location", m: "scooter", trace: "boucleAmed", duration: "48 km en boucle · ~2 h de route", price: "~5 € par jour", how: "Permis international catégorie moto et casque obligatoires. Sans permis, un chauffeur fait la même boucle." }
      ],
      tips: ["Plonge le matin et roule l’après-midi, pas l’inverse : tu seras plus frais pour la plongée.", "Au-delà de Lempuyang, la route grimpe très fort : reste à gauche et klaxonne dans les virages."]
    },
    {
      n: 4, image: "Beach - Gili Trawangan (16950555226).jpg", title: "Gili : tortues et statues sous-marines", base: "Gili Trawangan",
      summary: "Une heure de bateau depuis Amed, snorkel autour des trois îles, puis coucher de soleil face à l’Agung.",
      stops: [{ name: "Port d’Amed", lat: -8.336, lng: 115.655 }, { name: "Gili Trawangan – port", lat: -8.351, lng: 116.042 }, { name: "Statues sous-marines (Gili Meno)", lat: -8.35, lng: 116.052 }, { name: "Balançoires de la côte ouest", lat: -8.348, lng: 116.026 }],
      schedule: [
        { time: "9 h", text: "Enregistrement au port d’Amed, 30 minutes avant le départ." },
        { time: "9 h 30", text: "Bateau rapide direct, arrivée vers 10 h 30." },
        { time: "12 h 30", text: "Snorkel en bateau partagé : Turtle Point, statues de Gili Meno, Gili Air. Ou une plongée bouteille, terminée avant 15 h." },
        { time: "17 h 30", text: "Vélo jusqu’à la côte ouest : balançoires dans l’eau et coucher de soleil." },
        { time: "Soir", text: "Marché de nuit (poisson grillé), puis bars de la côte est." }
      ],
      activities: [{ name: "Snorkel partagé (3 îles)", price: "~10–15 $", note: "Location du masque incluse." }, { name: "Plongée bouteille", price: "~33 € la plongée", note: "Baptême ~70 €." }, { name: "Vélo à la journée", price: "~2–4 €", note: "" }],
      providers: ["plongee-manta"],
      sleep: { city: "Gili Trawangan", intro: "L’île la plus animée des trois. Les hostels sont concentrés côté est, près du port.", options: [
        { name: "M Box Gili Trawangan", tag: "Notre choix", vibe: "Happy hours, soirées tous les jours, on y reste plus longtemps que prévu", price: "Dortoir ~10–16 $" },
        { name: "Mad Monkey Gili Trawangan", tag: "Pour faire la fête", vibe: "Piscine, l’hostel le plus festif de l’île", price: "Dortoir ~10–19 $" },
        { name: "Gili Castle", vibe: "Petits dortoirs climatisés, plus calme", price: "Dortoir ~10–15 $" },
        { name: "My Mate’s Place", vibe: "Proche du port, très social", price: "Dortoir ~8–14 $" }
      ] },
      transport: [
        { from: "Amed", to: "Gili Trawangan", mode: "Bateau rapide", m: "bateau", trace: "amedGili", duration: "~1 h", price: "~23 € (450 000 IDR avec Kuda Hitam)", how: "Un seul départ par jour avec Amed Fast Boat (9 h 30) : réserve. 25 kg de bagage inclus, taxe de port en plus.", links: [{ label: "Amed Fast Boat", url: "https://www.gilibookings.com/amed-fast-boat" }, { label: "Kuda Hitam Express", url: "https://adeevatours.com/book-kuda-hitam-express-tickets-amed-to-gili" }] },
        { from: "Gili T", to: "Gili Meno et Gili Air", mode: "Bateau du tour", m: "bateau", trace: "giliTour", duration: "~3–4 h", price: "Inclus", how: "Réserve par WhatsApp la veille : tu arrives juste avant le départ de l’après-midi." },
        { from: "Port", to: "Tour de l’île", mode: "Vélo", m: "velo", line: [[-8.351, 116.042], [-8.342, 116.043], [-8.337, 116.036], [-8.342, 116.027], [-8.351, 116.026], [-8.360, 116.033], [-8.360, 116.040], [-8.351, 116.042]], duration: "~7 km · 1 h", price: "~2–4 € par jour", how: "" }
      ],
      tips: ["Bouteille : sors de l’eau avant 15 h, pour garder 24 h avant la montée vers Sembalun.", "Évite les cidomos (calèches) pour des raisons de bien-être animal.", "On débarque souvent les pieds dans l’eau : prends un sac facile à porter."]
    },
    {
      n: 5, image: "Tiu Kelep.jpg", title: "Cascades de Senaru et pied du volcan", base: "Sembalun (Lombok)",
      summary: "Bateau vers Lombok, baignade sous les cascades de la jungle, puis nuit dans la vallée au pied du Rinjani.",
      stops: [{ name: "Gili Trawangan", lat: -8.351, lng: 116.042 }, { name: "Port de Bangsal (Lombok)", lat: -8.4033, lng: 116.09 }, { name: "Cascades Sendang Gile et Tiu Kelep", lat: -8.3113, lng: 116.4037 }, { name: "Sembalun", lat: -8.3655, lng: 116.5349 }],
      schedule: [
        { time: "8 h", text: "Bateau public vers Bangsal (~30 min)." },
        { time: "9 h", text: "Route côtière vers Senaru (61 km)." },
        { time: "11 h", text: "Cascades de Sendang Gile et Tiu Kelep : marche dans la rivière et baignade." },
        { time: "15 h", text: "Route de montagne vers Sembalun, briefing et contrôle du matériel." }
      ],
      activities: [{ name: "Cascades de Senaru", price: "Entrée ~1–2 $ + guide local optionnel", note: "Des cascades du parc ferment en saison des pluies : fais confirmer leur ouverture." }],
      sleep: { city: "Sembalun", intro: "Village agricole au pied du volcan. Beaucoup d’agences incluent la nuit avant le départ.", options: [
        { name: "Guesthouse de ton agence de trek", tag: "Souvent inclus", vibe: "Départ directement le lendemain matin", price: "Inclus ou ~10–20 $" },
        { name: "Homestays de Sembalun", vibe: "Vue sur le volcan et les champs", price: "~10–25 $ la chambre" }
      ] },
      transport: [
        { from: "Gili Trawangan", to: "Bangsal", mode: "Bateau public ou speedboat", m: "bateau", trace: "giliBangsal", duration: "15–30 min", price: "~2–6 €", how: "Billets au guichet du port. Le bateau public part quand il est plein.", links: [{ label: "Karya Bahari sur 12Go", url: "https://12go.asia/en/ferry/lombok/gili-trawangan" }] },
        { from: "Bangsal", to: "Senaru", mode: "Voiture avec chauffeur", m: "voiture", trace: "bangsalSenaru", duration: "61 km · ~1 h 45", price: "~30–45 € la journée", how: "Demande à l’agence du trek de venir te chercher à Bangsal, c’est souvent compris." },
        { from: "Senaru", to: "Sembalun", mode: "Voiture avec chauffeur", m: "voiture", trace: "senaruSembalun", duration: "33 km · ~1 h", price: "Compris ci-dessus", how: "" }
      ],
      tips: ["À Bangsal, ignore les rabatteurs et rejoins ton chauffeur à l’extérieur du port."]
    },
    {
      n: 6, image: "Segara Anak from the Sembalun crater rim of Mount Rinjani at dawn.jpg", title: "Rinjani 1/3 – jusqu’à la crête", base: "Crête de Sembalun (2 639 m, tente)",
      summary: "Savane, puis montée raide jusqu’au bord du cratère : vue sur le lac Segara Anak et le cône du Barujari.",
      stops: [{ name: "Sembalun (départ)", lat: -8.365, lng: 116.528 }, { name: "Pos 3", lat: -8.375, lng: 116.49 }, { name: "Crête du cratère de Sembalun", lat: -8.387, lng: 116.457 }],
      schedule: [
        { time: "8 h", text: "Enregistrement au parc et départ à pied dans la savane." },
        { time: "12 h", text: "Déjeuner préparé par les porteurs vers Pos 2." },
        { time: "Après-midi", text: "Les « 7 collines du regret » : montée raide jusqu’à la crête (≈ +1 500 m dans la journée)." },
        { time: "17 h", text: "Arrivée au camp, coucher de soleil au-dessus des nuages." }
      ],
      activities: [{ name: "Trek Rinjani 3 j / 2 nuits (sommet, lac, Torean)", price: "~235–260 €", note: "Permis, guide, porteurs, repas, tente et sac de couchage. Vérifie que le transfert de sortie est compris." }],
      providers: ["rinjani-jou", "rinjani-rct", "rinjani-dhyns"],
      sleep: { city: "Tente au bord du cratère", intro: "Camp installé par les porteurs. Froid et vent la nuit (proche de 0 °C).", options: [{ name: "Tente fournie par l’agence", tag: "Inclus", vibe: "Vue sur le cratère au réveil", price: "Inclus" }] },
      transport: [{ from: "Sembalun", to: "Crête du cratère", mode: "À pied", m: "pied", trace: "rinjani1", duration: "~7–8 h", price: "Inclus", how: "" }],
      tips: ["La savane est en plein soleil : chapeau, crème, 3 L d’eau.", "Confie ton gros sac à l’agence : il doit t’attendre à Torean, pas à Sembalun."]
    },
    {
      n: 7, image: "KAGAGAHAN_RIJANI.jpg", title: "Rinjani 2/3 – sommet et lac de cratère", base: "Lac Segara Anak (2 000 m, tente)",
      summary: "Sommet à 3 726 m au lever du soleil, puis descente dans la caldeira et bain dans les sources chaudes.",
      stops: [{ name: "Crête du cratère de Sembalun", lat: -8.387, lng: 116.457 }, { name: "Sommet du Rinjani (3 726 m)", lat: -8.4116, lng: 116.4573 }, { name: "Lac Segara Anak et sources chaudes", lat: -8.394, lng: 116.425 }],
      schedule: [
        { time: "2 h", text: "Départ à la frontale : ~3 h dans la cendre volcanique, deux pas en avant, un en arrière." },
        { time: "~5 h 45", text: "Lever du soleil au sommet : ombre du volcan sur la mer, Agung à l’horizon." },
        { time: "9 h", text: "Retour au camp, petit déjeuner, repos." },
        { time: "12 h", text: "Descente raide jusqu’au lac (~3 h)." },
        { time: "16 h", text: "Sources chaudes, puis camp au bord de l’eau." }
      ],
      activities: [],
      sleep: { city: "Tente au bord du lac", intro: "Nuit plus douce que sur la crête.", options: [{ name: "Tente fournie par l’agence", tag: "Inclus", vibe: "Au pied du cône actif du Barujari", price: "Inclus" }] },
      transport: [{ from: "Crête", to: "Sommet, puis lac", mode: "À pied", m: "pied", trace: "rinjani2", duration: "~10–11 h au total", price: "Inclus", how: "" }],
      tips: ["C’est la journée la plus dure du voyage. Écoute le guide sur l’heure limite de demi-tour : le sommet est optionnel, pas la descente.", "Bâtons et guêtres changent tout dans la cendre."]
    },
    {
      n: 8, image: "Lembah Torean Rinjani.jpg", title: "Rinjani 3/3 – la vallée de Torean", base: "Kuta Lombok",
      summary: "Sortie par un canyon verdoyant, entre cascades et falaises, puis route vers les plages du sud.",
      stops: [{ name: "Lac Segara Anak", lat: -8.394, lng: 116.425 }, { name: "Village de Torean", lat: -8.3093, lng: 116.4414 }, { name: "Kuta Lombok", lat: -8.8913, lng: 116.279 }],
      schedule: [
        { time: "7 h", text: "Départ du lac le long de la rivière Kokok Putih." },
        { time: "Midi", text: "Passages étroits et cascades : la partie la plus photogénique du trek." },
        { time: "14 h", text: "Arrivée à Torean, douche et repas." },
        { time: "15 h", text: "Voiture vers Kuta Lombok, à 25 minutes de l’aéroport." }
      ],
      activities: [],
      providers: ["rinjani-jou", "rinjani-rct", "rinjani-dhyns"],
      sleep: { city: "Kuta Lombok", intro: "Village de surfeurs, parfait pour une nuit tranquille près de l’aéroport.", options: [
        { name: "Pipes Hostel", tag: "Notre choix", vibe: "Piscine, bar et salon commun, noté 8,7/10", price: "~14 € par personne" },
        { name: "Lost Inn Kuta Capsule Hostel", vibe: "Capsules, noté 9/10", price: "Dès ~12 €" },
        { name: "Bed On The Beach", vibe: "Très bien situé, noté sur plus de 400 avis", price: "~10 € par personne" }
      ] },
      transport: [
        { from: "Lac Segara Anak", to: "Torean", mode: "À pied", m: "pied", trace: "rinjani3", duration: "~6–7 h", price: "Inclus", how: "" },
        { from: "Torean", to: "Kuta Lombok", mode: "Voiture avec chauffeur", m: "voiture", trace: "toreanKuta", duration: "129 km · ~3 h 30", price: "~40–55 € la voiture", how: "À négocier avec l’agence du trek dès la réservation." }
      ],
      tips: ["Le sentier de Torean a des passages exposés avec échelles et cordes : à éviter s’il pleut fort."]
    },
    {
      n: 9, image: "Labuan_Bajo,_a_port_in_West_Flores,_Nusa_Tenggara,_Indonesia;_January_2020.jpg", title: "Vol vers Flores", base: "Labuan Bajo",
      summary: "Vol direct Lombok → Labuan Bajo, permis de Komodo en poche et coucher de soleil sur la baie.",
      stops: [{ name: "Kuta Lombok", lat: -8.8913, lng: 116.279 }, { name: "Aéroport de Lombok (LOP)", lat: LOP[0], lng: LOP[1] }, { name: "Labuan Bajo", lat: -8.496, lng: 119.888 }, { name: "Bukit Sylvia", lat: -8.473, lng: 119.87 }],
      schedule: [
        { time: "8 h 30", text: "Voiture vers l’aéroport (22 km)." },
        { time: "11 h 05", text: "Vol direct Wings Air, arrivée vers 12 h 20. Il y a aussi un départ vers 9 h 30 et un vers 14 h 30." },
        { time: "14 h", text: "Passage chez l’opérateur du bateau : solde, permis du parc et heure d’embarquement." },
        { time: "17 h 30", text: "Coucher de soleil depuis Bukit Sylvia, ou spectacle de caci à Golo Mori." },
        { time: "Soir", text: "Marché aux poissons grillés." }
      ],
      activities: [],
      providers: ["local-golomori"],
      sleep: { city: "Labuan Bajo (nuits 9, 12, 14 et 15)", intro: "Petite ville portuaire, porte d’entrée du parc de Komodo. Laisse ton gros sac à l’hostel pendant le bateau et Wae Rebo.", options: [
        { name: "Bajo Nature Backpackers", tag: "Notre choix", vibe: "Très bien noté, rue principale, à pied du port", price: "Dortoir dès ~4–8 $" },
        { name: "Seaesta Komodo Hotel & Hostel", tag: "Pour faire la fête", vibe: "Rooftop, bar, live music plusieurs soirs par semaine", price: "Dortoir ~10–18 $" },
        { name: "La Boheme Bajo", vibe: "Petit déjeuner inclus, ambiance festive", price: "Dortoir ~8–14 $" }
      ] },
      transport: [
        { from: "Kuta Lombok", to: "Aéroport de Lombok", mode: "Voiture (Grab ou hostel)", m: "voiture", trace: "kutaLop", duration: "22 km · ~30 min", price: "~6–10 €", how: "" },
        { from: "Lombok (LOP)", to: "Labuan Bajo (LBJ)", mode: "Avion Wings Air (direct)", m: "avion", line: [LOP, LBJ], duration: "~1 h 15", price: "~119–124 $ (~105 €)", how: "Seule compagnie en direct, 2 à 3 vols par jour en 2026. Vérifie la franchise de bagage.", links: [{ label: "Wings Air (Lion Air Group)", url: "https://www.lionair.co.id" }, { label: "Horaires du vol IW1951", url: "https://www.airpaz.com/en/flight/code/IW-1951" }] }
      ],
      tips: ["Prends le vol du matin : s’il est annulé, il reste celui de 14 h 30 avant le bateau du lendemain."]
    },
    {
      n: 10, image: "Typical boats with couches that take tourists to different islands (17118151282).jpg", title: "Croisière Komodo 1/3 – premières îles", base: "Nuit sur le bateau",
      summary: "Navigation entre les îles, points de vue, snorkel et envol des roussettes au coucher du soleil.",
      stops: [{ name: "Port de Labuan Bajo", lat: -8.492, lng: 119.876 }, { name: "Île de Kelor", lat: -8.514, lng: 119.845 }, { name: "Manjarite ou Rinca", lat: -8.65, lng: 119.72 }, { name: "Île de Kalong", lat: -8.617, lng: 119.69 }],
      schedule: [
        { time: "9 h", text: "Embarquement au port de Labuan Bajo." },
        { time: "Matin", text: "Kelor : montée courte et raide jusqu’au point de vue, puis snorkel." },
        { time: "Après-midi", text: "Snorkel à Manjarite ou marche à Rinca, selon le bateau." },
        { time: "18 h", text: "Kalong : des milliers de roussettes s’envolent au-dessus du bateau." },
        { time: "Nuit", text: "Dîner à bord et nuit au mouillage." }
      ],
      activities: [{ name: "Croisière partagée 3 j / 2 nuits", price: "~180–290 €", note: "Frais du parc : ~19 € par jour s’ils ne sont pas inclus." }],
      providers: ["croisiere-luxury", "croisiere-mmb", "croisiere-gammara", "croisiere-sophie", "croisiere-nextdoor"],
      sleep: { city: "Bateau (cabine partagée)", intro: "Cabines simples, toilettes partagées. Le pont est souvent l’endroit le plus agréable.", options: [{ name: "Cabine partagée du bateau", tag: "Inclus", vibe: "Ambiance de groupe, nuit en mer", price: "Inclus" }] },
      transport: [{ from: "Labuan Bajo", to: "Kelor, Manjarite, Kalong", mode: "Bateau en bois ou phinisi", m: "croisiere", trace: "komodo1", duration: "Journée", price: "Inclus", how: "Avant de payer : nombre de passagers, gilets, radio, permis du parc à ton nom et frais inclus ou non." }],
      tips: ["Sac léger : sac étanche, crème solaire, médicament contre le mal de mer.", "Deux nuits à bord : demande un pont dégagé pour dormir dehors."]
    },
    {
      n: 11, image: "202306_Varanus_komodoensis.jpg", title: "Croisière Komodo 2/3 – Padar, dragons, plage rose", base: "Nuit sur le bateau",
      summary: "Le panorama le plus célèbre d’Indonésie à l’aube, la marche parmi les dragons, puis la plage rose sans se presser.",
      stops: [{ name: "Île de Kalong", lat: -8.617, lng: 119.69 }, { name: "Île de Padar", lat: -8.655, lng: 119.577 }, { name: "Île de Komodo (Loh Liang)", lat: -8.573, lng: 119.495 }, { name: "Pink Beach", lat: -8.605, lng: 119.513 }],
      schedule: [
        { time: "5 h", text: "Montée de Padar à la frontale (~30–40 min) : lever du soleil sur les trois baies." },
        { time: "9 h 30", text: "Île de Komodo : marche avec un ranger au milieu des dragons." },
        { time: "14 h", text: "Pink Beach : sable rose et snorkel, une fois les bateaux à la journée repartis." },
        { time: "18 h", text: "Mouillage au calme, dîner à bord sous la Voie lactée." }
      ],
      activities: [{ name: "Ranger de Komodo", price: "Souvent compris dans les frais du parc", note: "Garde toujours tes distances avec les dragons." }],
      providers: ["croisiere-luxury", "croisiere-mmb", "croisiere-gammara", "croisiere-sophie", "croisiere-nextdoor"],
      sleep: { city: "Bateau (cabine partagée)", intro: "Cabines simples, toilettes partagées. Le pont est souvent l’endroit le plus agréable.", options: [{ name: "Cabine partagée du bateau", tag: "Inclus", vibe: "Ambiance de groupe, nuit en mer", price: "Inclus" }] },
      transport: [{ from: "Kalong", to: "Padar, Komodo, Pink Beach", mode: "Bateau en bois ou phinisi", m: "croisiere", trace: "komodo2", duration: "Journée", price: "Inclus", how: "L’ordre des îles varie selon le bateau et la mer." }],
      tips: ["Baskets pour Padar : la montée est courte mais glissante."]
    },
    {
      n: 12, image: "Sunset in Labuan Bajo (17118707882).jpg", title: "Croisière Komodo 3/3 – raies manta et retour", base: "Labuan Bajo",
      summary: "Nage avec les raies manta tôt le matin, banc de sable de Taka Makassar et dernier snorkel à Kanawa.",
      stops: [{ name: "Taka Makassar", lat: -8.542, lng: 119.637 }, { name: "Manta Point", lat: -8.525, lng: 119.628 }, { name: "Île de Kanawa", lat: -8.497, lng: 119.757 }, { name: "Port de Labuan Bajo", lat: -8.492, lng: 119.876 }],
      schedule: [
        { time: "7 h", text: "Taka Makassar : banc de sable au milieu du bleu, avant la foule." },
        { time: "8 h 30", text: "Manta Point : dérive dans le courant avec les raies." },
        { time: "12 h", text: "Snorkel à Kanawa et déjeuner à bord." },
        { time: "15 h", text: "Retour au port, douche à l’hostel et lessive express." }
      ],
      activities: [],
      providers: ["croisiere-luxury", "croisiere-mmb", "croisiere-gammara", "croisiere-sophie", "croisiere-nextdoor"],
      sleep: { sameAs: 9 },
      transport: [{ from: "Parc de Komodo", to: "Labuan Bajo", mode: "Bateau en bois ou phinisi", m: "croisiere", trace: "komodo3", duration: "~8 h avec arrêts", price: "Inclus", how: "" }],
      tips: ["Le courant est fort à Manta Point : gilet si tu n’es pas à l’aise, et reste près du guide.", "Prépare un petit sac pour Wae Rebo dès ce soir : départ à 7 h."]
    },
    {
      n: 13, image: "Wae Rebo village, Flores Island, Indonesia, 20250824 0625 2975.jpg", title: "Wae Rebo, le village au-dessus des nuages", base: "Wae Rebo (maison traditionnelle)",
      summary: "Route de montagne et de côte à travers Flores, puis marche dans la forêt jusqu’à sept maisons coniques.",
      stops: [{ name: "Labuan Bajo", lat: -8.496, lng: 119.888 }, { name: "Village de Denge", lat: -8.807, lng: 120.303 }, { name: "Wae Rebo", lat: -8.7693, lng: 120.284 }],
      schedule: [
        { time: "7 h", text: "Départ de Labuan Bajo : virages, rizières de Lembor, puis côte sud." },
        { time: "11 h 30", text: "Déjeuner à Denge." },
        { time: "12 h 30", text: "Montée à pied dans la forêt (2 à 3 h)." },
        { time: "15 h 30", text: "Accueil par les anciens dans la maison principale, avec le rituel waelu’u. Pas de photo avant la fin." },
        { time: "Soir", text: "Dîner et nuit sur des nattes dans une maison mbaru niang, sans réseau." }
      ],
      activities: [{ name: "Wae Rebo 2 j / 1 nuit", price: "~97–130 €", note: "Vérifie que transport, guide, entrée du village, nuit et repas sont compris." }],
      providers: ["waerebo-salam", "waerebo-ceneast", "waerebo-traveloka"],
      sleep: { city: "Wae Rebo", intro: "Grande maison en bois et chaume partagée avec les autres visiteurs. Nuits fraîches vers 1 100 m.", options: [{ name: "Nuit dans une maison mbaru niang", tag: "Inclus", vibe: "Nattes, couvertures et café local", price: "Inclus dans le tour" }] },
      transport: [
        { from: "Labuan Bajo", to: "Denge", mode: "Voiture avec chauffeur (tour)", m: "voiture", trace: "bajoDenge", duration: "116 km · 3 à 5 h", price: "Inclus", how: "À scooter, c’est faisable mais long, avec des portions abîmées : à réserver aux pilotes expérimentés." },
        { from: "Denge", to: "Wae Rebo", mode: "À pied", m: "pied", trace: "dengeWaeRebo", duration: "2–3 h", price: "Inclus", how: "Des motos-taxis locales raccourcissent parfois le début." }
      ],
      tips: ["Prends une polaire, une frontale, du répulsif et des chaussettes hautes (sangsues s’il a plu).", "Tenue couvrante dans le village, petites coupures pour le café et les tissages."]
    },
    {
      n: 14, image: "Wae Rebo village, Flores Island, Indonesia, 20250824 0751 3026.jpg", title: "Brume du matin et retour par les rizières", base: "Labuan Bajo",
      summary: "Lever du jour sur les toits coniques, descente dans la forêt et route du retour à travers Flores.",
      stops: [{ name: "Wae Rebo", lat: -8.7693, lng: 120.284 }, { name: "Village de Denge", lat: -8.807, lng: 120.303 }, { name: "Labuan Bajo", lat: -8.496, lng: 119.888 }],
      schedule: [
        { time: "6 h", text: "Le village sort de la brume : c’est le plus beau moment." },
        { time: "8 h 30", text: "Descente vers Denge (~2 h)." },
        { time: "11 h", text: "Route du retour. Certains tours ajoutent les rizières en toile d’araignée de Cancar : demande-le." },
        { time: "17 h", text: "Arrivée à Labuan Bajo, dîner au marché aux poissons." }
      ],
      activities: [],
      providers: ["waerebo-salam", "waerebo-ceneast", "waerebo-traveloka"],
      sleep: { sameAs: 9 },
      transport: [
        { from: "Wae Rebo", to: "Denge", mode: "À pied", m: "pied", trace: "dengeWaeRebo", duration: "~2 h", price: "Inclus", how: "" },
        { from: "Denge", to: "Labuan Bajo", mode: "Voiture avec chauffeur (tour)", m: "voiture", trace: "bajoDenge", duration: "116 km · 3 à 5 h", price: "Inclus", how: "" }
      ],
      tips: ["Si tu plonges demain, passe au centre de plongée avant 18 h pour l’inscription."]
    },
    {
      n: 15, image: "Caci Dance in Manggarai, Nusa Tenggara Timur, Indonesia.jpg", title: "Flores à moto – ou plongée à Komodo", base: "Labuan Bajo",
      summary: "L’intérieur de l’île en scooter : village manggarai de Melo, danse du fouet et cascades. Ou trois plongées dans le parc.",
      stops: [{ name: "Labuan Bajo", lat: -8.496, lng: 119.888 }, { name: "Village de Melo (Liang Ndara)", lat: -8.6022, lng: 119.9637 }, { name: "Cascades de Cunca Wulang", lat: -8.5646, lng: 120.0137 }, { name: "Grotte de Rangko", lat: -8.452, lng: 119.957 }],
      schedule: [
        { time: "8 h", text: "Scooter vers Melo (route Trans-Flores, beaux virages) : village manggarai et danse caci sur réservation." },
        { time: "11 h", text: "Cunca Wulang : canyon et sauts dans l’eau verte. Une fermeture a été signalée : fais confirmer l’accès la veille." },
        { time: "15 h", text: "Grotte de Rangko : route vers le village, puis petit bateau. L’eau est la plus turquoise l’après-midi." },
        { time: "Soir", text: "Dernier coucher de soleil sur la baie." },
        { time: "Variante plongée", text: "7 h – 16 h 30 : trois plongées dans le parc (Open Water). Prends alors le vol du J16 à la mi-journée." }
      ],
      activities: [{ name: "Scooter à la journée", price: "~5–10 €", note: "+ 2 € d’essence." }, { name: "Caci et cascades en tour organisé", price: "~33–75 €", note: "Selon l’opérateur et le transport." }, { name: "Grotte de Rangko", price: "~15–30 $", note: "Transport, bateau local et entrée." }, { name: "3 plongées dans le parc de Komodo", price: "~155 €", note: "Équipement et frais du parc inclus chez Dragon Dive." }],
      providers: ["moto-bajo", "moto-atv", "local-caci", "local-florestoday", "plongee-dragon", "plongee-marlin"],
      sleep: { sameAs: 9 },
      transport: [
        { from: "Labuan Bajo", to: "Melo et Cunca Wulang", mode: "Scooter de location", m: "scooter", trace: "floresCunca", duration: "32 km · ~1 h l’aller", price: "~5–10 € par jour", how: "Route de montagne avec camions : roule de jour uniquement." },
        { from: "Labuan Bajo", to: "Rangko", mode: "Scooter, puis bateau local", m: "scooter", trace: "rangko", duration: "12 km · ~30 min + bateau", price: "~15–30 $ avec le bateau", how: "" }
      ],
      tips: ["Fais le plein à Labuan Bajo, les stations sont rares ensuite."]
    },
    {
      n: 16, image: "Sunset in Labuan Bajo (17093720296).jpg", title: "Retour par Bali", base: "Dans l’avion",
      summary: "Vol Labuan Bajo → Bali à la mi-journée, puis vol international en soirée.",
      stops: [{ name: "Aéroport Komodo (LBJ)", lat: LBJ[0], lng: LBJ[1] }, { name: "Aéroport de Bali (DPS)", lat: DPS[0], lng: DPS[1] }],
      schedule: [
        { time: "Matin", text: "Vol Labuan Bajo → Bali. En 2026 : départs vers 9 h 30, 9 h 50, 12 h 45 et 13 h 40 selon la compagnie." },
        { time: "Après-midi", text: "Pause à Jimbaran, à 15 minutes de l’aéroport, ou consigne et massage à Tuban." },
        { time: "Soir", text: "Vol international vers Paris." }
      ],
      activities: [], sleep: null, nightLabel: "Nuit dans l’avion",
      transport: [{ from: "Labuan Bajo (LBJ)", to: "Bali (DPS)", mode: "Avion (Batik Air ou AirAsia)", m: "avion", line: [LBJ, DPS], duration: "~1 h 10", price: "~45–100 €", how: "Laisse au moins 5 h avant le vol international si les billets sont séparés.", links: [{ label: "AirAsia", url: "https://www.airasia.com/flights/from-labuan-bajo-lbj-to-bali-dps" }, { label: "Batik Air et comparatif", url: "https://www.traveloka.com/en-en/flight/route/Labuan-Bajo-Bali-Denpasar.LBJ.DPS" }] }],
      tips: ["L’Aïd al-Adha tombe autour de cette date : vols pleins, réserve plusieurs mois avant."]
    },
    {
      n: 17, offmap: true, image: "Padar Island, Komodo National Park, Indonesia, 20250822 0911 2638.jpg", title: "Arrivée à Paris", base: "Paris",
      summary: "Retour le lundi 17 mai, jour férié en France : de quoi atterrir en douceur.",
      stops: [{ name: "Aéroport de Bali (DPS)", lat: DPS[0], lng: DPS[1] }, { name: "Aéroport Paris-Charles-de-Gaulle", lat: CDG[0], lng: CDG[1] }],
      schedule: [{ time: "Matinée", text: "Arrivée à Paris, selon l’escale." }],
      activities: [], sleep: null, nightLabel: "Retour à la maison",
      transport: [{ from: "Bali (DPS)", to: "Paris (CDG)", mode: "Avion, 1 escale", m: "avion", line: [DPS, CDG], duration: "~17–20 h", price: "Compris dans l’aller-retour", how: "" }],
      tips: []
    }
  ]
});
})();
