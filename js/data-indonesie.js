// Indonésie — 17 jours, du 1er au 17 mai 2027 (volcans, plongée, moto, Komodo)
window.TRIPS = window.TRIPS || [];

// Tracés routiers simplifiés (source : OSRM / OpenStreetMap)
(function () {
  const P = (s) => s.split(" ").map((p) => p.split(",").map(Number));
  const T = {
    dpsUbud: "-8.746,115.166 -8.744,115.183 -8.706,115.183 -8.655,115.210 -8.656,115.217 -8.649,115.218 -8.648,115.242 -8.632,115.260 -8.605,115.253 -8.566,115.262 -8.507,115.263",
    ubudBatur: "-8.507,115.263 -8.509,115.271 -8.479,115.279 -8.416,115.281 -8.383,115.301 -8.292,115.341 -8.277,115.351 -8.283,115.366 -8.277,115.373 -8.279,115.380 -8.267,115.383 -8.257,115.395",
    baturRando: "-8.257,115.395 -8.250,115.389 -8.244,115.382 -8.2394,115.378",
    baturAmed: "-8.257,115.395 -8.217,115.416 -8.199,115.448 -8.177,115.463 -8.240,115.561 -8.287,115.604 -8.321,115.619 -8.345,115.614 -8.337,115.623 -8.336,115.651",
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
    komodo2: "-8.617,119.690 -8.630,119.630 -8.655,119.577 -8.625,119.530 -8.605,119.513 -8.573,119.495 -8.530,119.560 -8.542,119.637 -8.525,119.628 -8.495,119.720 -8.480,119.820 -8.492,119.876",
    floresCunca: "-8.496,119.888 -8.498,119.893 -8.507,119.887 -8.526,119.893 -8.537,119.889 -8.547,119.900 -8.545,119.912 -8.555,119.933 -8.577,119.940 -8.602,119.963 -8.594,119.968 -8.595,119.980 -8.588,119.990 -8.562,119.998 -8.565,120.013",
    floresCancar: "-8.583,119.992 -8.613,120.044 -8.612,120.059 -8.647,120.071 -8.657,120.102 -8.666,120.104 -8.666,120.144 -8.681,120.154 -8.692,120.142 -8.707,120.163 -8.688,120.231 -8.691,120.303 -8.677,120.294 -8.672,120.304 -8.685,120.329 -8.657,120.328 -8.639,120.338 -8.645,120.356 -8.589,120.379",
    rangko: "-8.496,119.888 -8.498,119.893 -8.477,119.903 -8.476,119.912 -8.467,119.920 -8.471,119.926 -8.466,119.926 -8.464,119.941 -8.452,119.957"
  };
  window.TRACES = window.TRACES || {};
  Object.keys(T).forEach((k) => { window.TRACES[k] = P(T[k]); });
})();

(function () {
const CDG = [49.0097, 2.5479], DPS = [-8.7482, 115.1672], LOP = [-8.7573, 116.2767], LBJ = [-8.4866, 119.889];
const L12GO = { label: "12Go", url: "https://12go.asia/en/operator/perama-tour" };

window.TRIPS.push({
  id: "indonesie",
  duration: 17,
  start: "2027-05-01",
  hero: "Pulau_Padar_1.jpg",
  name: "Indonésie",
  title: "Volcans, plongée, moto & Komodo",
  tagline: "17 jours de Bali à Flores : lever de soleil sur le Batur, épave du Liberty en bouteille, trois jours sur le Rinjani, l’intérieur des îles à moto et deux jours en bateau parmi les dragons.",
  color: "#1d4ed8",
  colorSoft: "#dce6fd",
  scores: { visites: 6, paysages: 10, insolite: 9.5, hostels: 9, sport: 9 },
  verdict: "Les paysages les plus spectaculaires et la meilleure météo en mai, mais peu de visites culturelles et une logistique plus lourde.",
  season: "Mai = début de la saison sèche : mer calme, ciel bleu, idéal pour Komodo. Le Rinjani est annoncé fermé du 1er janvier au 31 mars 2027 : il doit donc être ouvert à tes dates.",
  flight: "Paris → Bali (Denpasar, 1 escale, ~16–18 h). Départ le 1er mai, arrivée le 2, retour à Paris le 17 (lundi de Pentecôte).",
  budget: { total: "1 200 – 1 900 €", note: "par personne sur place, hors vol international (Paris–Bali A/R : compter ~700–1 100 €)" },
  highlights: [
    "Deux volcans à pied : le Batur (1 717 m) au lever du soleil, puis le Rinjani (3 726 m) en 3 jours avec le lac de cratère et les sources chaudes",
    "Plongée bouteille sur l’épave de l’USAT Liberty, accessible depuis la plage",
    "Boucles à moto dans l’est de Bali et dans l’intérieur de Flores",
    "Snorkel avec les tortues et au-dessus des statues sous-marines de Gili Meno",
    "Marche au milieu des dragons de Komodo et lever du soleil sur Padar",
    "Nage avec les raies manta et envol de milliers de roussettes au coucher du soleil"
  ],
  pros: [
    "Les paysages les plus « à couper le souffle » des six voyages",
    "Mai = timing parfait (saison sèche, Rinjani ouvert)",
    "Volcans, plongée, moto et bateau dans le même voyage",
    "Ambiance backpacker forte aux Gili, à Kuta Lombok et à Labuan Bajo"
  ],
  cons: [
    "Peu de visites culturelles sur cet itinéraire",
    "Logistique plus lourde (bateaux, deux vols intérieurs)",
    "Rinjani en 3 jours : très physique",
    "Parc de Komodo limité à 1 000 visiteurs par jour : place à réserver"
  ],

  // Raccourcis de zoom de la carte
  zones: [
    { label: "Bali (J2–J5)", bounds: [[-8.76, 115.10], [-8.16, 115.72]] },
    { label: "Gili et Lombok (J6–J12)", bounds: [[-8.92, 115.98], [-8.19, 116.62]] },
    { label: "Komodo et Flores (J12–J16)", bounds: [[-8.75, 119.45], [-8.40, 120.42]] }
  ],

  // ---------- prestataires ----------
  providersNote: "Repérés en ligne le 27 décembre 2026, sans les avoir testés. Conversions sur la base de 1 € ≈ 19 600 roupies. Compare les avis récents et confirme prix et inclusions par écrit avant de payer un acompte.",
  providers: [
    { id: "batur-klook", cat: "volcan", name: "Trek du Batur via Klook", place: "Toya Bungkah (Bali)", days: [4], price: "Droit d’entrée ~5 € + guide ~15–30 € par groupe", badge: "Le plus simple", text: "Choisis la formule « meet at meeting point » : tu dors déjà au pied du volcan, donc pas de transfert de nuit à payer. Noté 4,7/5 sur près de 5 000 avis.", url: "https://www.klook.com/activity/7797-mount-batur-sunrise-trekking-bali/" },
    { id: "batur-local", cat: "volcan", name: "Guides de Toya Bungkah (Airbnb)", place: "Toya Bungkah (Bali)", days: [4], price: "À vérifier selon la date", text: "Guides du village, rendez-vous sur place. Noté 4,97/5 sur 91 avis.", url: "https://www.airbnb.com/experiences/3683587" },
    { id: "rinjani-jou", cat: "volcan", name: "Jou Trekking Rinjani", place: "Sembalun → Torean (Lombok)", days: [9, 10, 11], price: "280 $ (~240 €), acompte 50 $", badge: "Itinéraire exact du guide", text: "3 jours / 2 nuits : crête de Sembalun, sommet, lac Segara Anak, sortie par la vallée de Torean.", url: "https://www.wetravel.com/trips/trekking-rinjani-3-days-2-nights-sembalun-torean-jou-trekking-rinjani-15975103" },
    { id: "rinjani-rct", cat: "volcan", name: "Rinjani Climbing Tours", place: "Sembalun → Torean (Lombok)", days: [9, 10, 11], price: "276 $ (~237 €)", text: "Même parcours en 3 jours, réservable en ligne avec annulation gratuite.", url: "https://www.expedia.co.nz/things-to-do/mount-rinjani-trekking-3d-2n-via-sembalun-finish-torean.a51913301.activity-details" },
    { id: "rinjani-dhyns", cat: "volcan", name: "Dhyns Rinjani Hiking", place: "Sembalun → Torean (Lombok)", days: [9, 10, 11], price: "275 $ (~236 €) en privé", text: "Assurance, entrée du parc et nuit avant le trek annoncées comme incluses.", url: "https://www.wetravel.com/trips/trekking-mount-rinjani-start-sembalun-finish-torean-full-trek-rinjani-trekking-organizer-78116276" },

    { id: "croisiere-nextdoor", cat: "croisiere", name: "Nextdoor Tour & Travel – 2 j / 1 nuit", place: "Labuan Bajo", days: [13, 14], price: "2 979 000 IDR (~152 €)", badge: "Notre choix", text: "Bateau partagé, cabine partagée : Kelor, Manjarite, Kalong, Padar, Pink Beach, Komodo. Prends l’option avec les frais d’entrée du parc.", url: "https://www.expedia.co.uk/things-to-do/labuan-bajo-2d1n-komodo-pink-beach-shared-boat-tour.a51676999.activity-details" },
    { id: "croisiere-dreamland", cat: "croisiere", name: "Komodo Dreamland – 2 j / 1 nuit", place: "Labuan Bajo", days: [13, 14], price: "Sur demande", text: "Agence locale. Elle conseille de réserver son 2 jours / 1 nuit une à deux semaines avant l’arrivée : utile en plan B.", url: "https://komododreamland.com/?p=12864" },
    { id: "croisiere-sophie", cat: "croisiere", name: "Seek Sophie – 3 j / 2 nuits en phinisi", place: "Labuan Bajo", days: [13, 14], price: "À vérifier selon la date", badge: "Plus confortable", text: "Grand voilier récent, jusqu’à 28 passagers, frais du parc inclus. Demande un jour de plus : il remplace alors la journée à moto du J15.", url: "https://www.seeksophie.com/en/experiences/labuan-bajo-3d2n-private-komodo-cruise-on-gorgeous-new-phinisi-up-to-28-pax-47-o7mzxk81jo" },
    { id: "croisiere-mmb", cat: "croisiere", name: "MMB Komodo Tour – 3 j / 2 nuits", place: "Labuan Bajo", days: [13, 14], price: "337 $ (~290 €)", text: "Bateau partagé Pelita Arunika : repas, frais du parc et ranger inclus.", url: "https://www.orbitz.com/es/things-to-do/null.a51512920.detalles-actividades" },

    { id: "plongee-amed", cat: "plongee", name: "Amed White Sand Divers", place: "Amed / Tulamben (Bali)", days: [5], price: "À vérifier (repère : ~62 € les 2 plongées)", badge: "En français", text: "Centre PADI 5 étoiles, petits groupes. Deux plongées du bord sur l’épave du Liberty (5 à 30 m).", url: "https://travel.padi.com/dive-trip/bali/2-dives-at-usat-liberty-wreck-tulamben-12475" },
    { id: "plongee-dune", cat: "plongee", name: "Dune Atlantis – baptême", place: "Tulamben (Bali)", days: [5], price: "À vérifier", badge: "Sans niveau", text: "Pour un premier essai : 2 plongées, 2 personnes maximum par guide, encadrement possible en français.", url: "https://travel.padi.com/dive-trip/bali/try-diving-in-tulamben-11918/" },
    { id: "plongee-klook", cat: "plongee", name: "Épave du Liberty via Klook", place: "Amed (Bali)", days: [5], price: "72 $ (~62 €) les 2 plongées", text: "Centre PADI 5 étoiles situé à Amed.", url: "https://www.klook.com/activity/92278-2-dives-usat-liberty-wreck-tulamben-with-padi-5-star-dive-resort" },
    { id: "plongee-manta", cat: "plongee", name: "Manta Dive", place: "Gili Trawangan", days: [7], price: "640 000 IDR la plongée (~33 €), baptême ~1 350 000 IDR (~70 €)", badge: "Notre choix", text: "Sorties de 2 h en bateau, plusieurs départs par jour. Propose aussi le freediving.", url: "https://manta-dive.com/fundives-mantadive-gili-2" },
    { id: "plongee-dragon", cat: "plongee", name: "Dragon Dive Komodo", place: "Labuan Bajo", days: [15], price: "Dès 3 050 000 IDR (~155 €) les 3 plongées", badge: "En français", text: "Équipement, repas et frais du parc inclus. Rendez-vous à 7 h, retour vers 16 h 30. Niveau Open Water demandé.", url: "https://dragondivekomodo.com/diving-komodo/" },
    { id: "plongee-marlin", cat: "plongee", name: "Blue Marlin Komodo", place: "Labuan Bajo", days: [15], price: "À vérifier", text: "3 plongées par jour, encadrement possible en français. Inscription au centre la veille avant 18 h.", url: "https://travel.padi.com/dive-trip/komodo/sortie-plongee-a-la-journee-48499/" },

    { id: "moto-bikago", cat: "moto", name: "Bikago", place: "Bali", days: [4, 5], price: "À vérifier selon le modèle", text: "Loueur connu du sud de Bali, livraison à l’hôtel. Intéressant si tu veux garder la même moto sur toute la partie Bali.", url: "https://www.klook.com/activity/114733-bali-scooter-and-motorbike-rental-by-bikago/" },
    { id: "moto-amed", cat: "moto", name: "Loueurs d’Amed (via ta guesthouse)", place: "Amed (Bali)", days: [4, 5], price: "~4–6 € par jour", badge: "Le plus pratique", text: "Presque chaque guesthouse loue ou appelle un voisin. Teste les freins et filme la moto avant de partir. Le lien donne les conseils de circulation locaux.", url: "https://www.baliholidaysecrets.com/getting-around-amed/" },
    { id: "moto-bajo", cat: "moto", name: "Cheap Motorbike Rental in Labuan Bajo", place: "Labuan Bajo", days: [15], price: "Dès 11 $ (~10 €) par jour", badge: "Réservable en ligne", text: "Ouvert de 7 h à 21 h. Les hostels du centre louent aussi des scooters, souvent moins cher.", url: "https://www.traveloka.com/en-en/activities/indonesia/product/6690369682808" },
    { id: "moto-atv", cat: "moto", name: "Quad autour de Labuan Bajo", place: "Labuan Bajo", days: [15], price: "À vérifier", text: "L’alternative si tu n’as pas de permis moto : rizières, rivières et pistes de village, court ou long parcours.", url: "https://www.klook.com/activity/175296-atv-ride-experience-in-labuan-bajo" },

    { id: "local-caci", cat: "local", name: "Danse caci, Cunca Wulang et Plias", place: "Village de Melo (Flores)", days: [15], price: "~74 €", badge: "Le plus local", text: "Combat rituel au fouet des Manggarai, puis baignade dans deux cascades. Nusantara Travel Experience, environ 6 h avec transport.", url: "https://www.expedia.ie/things-to-do/labuan-bajo-cunca-wulang-plias-waterfalls-melo-village.a52466230.activity-details" },
    { id: "local-florestoday", cat: "local", name: "Flores Today – journée découverte", place: "Labuan Bajo", days: [15], price: "Dès 38 $ (~33 €)", badge: "Petit budget", text: "Cunca Wulang, maison de tissage, grotte de Batu Cermin et grotte de Rangko dans la même journée.", url: "https://www.traveloka.com/en-en/activities/indonesia/product/7581495922885" },
    { id: "local-golomori", cat: "local", name: "Caci au coucher du soleil", place: "Golo Mori (Flores)", days: [12, 15], price: "À vérifier", text: "Spectacle face à la mer en fin d’après-midi (créneau 14 h 50 – 18 h), par Flores Today.", url: "https://www.traveloka.com/en-en/activities/indonesia/product/6981085043189" }
  ],

  // ---------- plans B ----------
  variants: [
    { title: "Rinjani fermé ou complet", text: "Le parc peut fermer après un incendie ou un épisode météo (c’est arrivé en septembre 2026). Repli : la colline de Pergasingan à Sembalun au lever du soleil, puis deux jours de plus aux Gili ou à Kuta Lombok." },
    { title: "Quota de Komodo atteint", text: "Demande à l’opérateur la preuve du permis à ton nom. Sans permis, inverse J13–J14 et J15, ou garde les îles hors du parc et la plongée." },
    { title: "Cendres du volcan Lewotobi", text: "Il est à 300 km à l’est de Labuan Bajo. Une grosse éruption peut annuler des vols, comme en 2025. Garde le vol du J16 le matin ou à midi, jamais le dernier." },
    { title: "Pas de permis moto", text: "Prends un chauffeur à Amed et la journée organisée à Flores. Les paysages sont les mêmes et tu restes couvert par ton assurance." },
    { title: "Encore plus de volcans : Bromo et Ijen", text: "Arrive à Surabaya (Java) au lieu de Bali : J2 Surabaya → Bromo, J3 lever du soleil puis route vers Ijen, J4 Ijen de nuit et ferry pour Bali, J5 plongée à Amed. Tu perds Ubud et le Batur, et les trajets sont longs." },
    { title: "Version 10 jours", text: "Garde J6 à J16 en arrivant directement à Bali puis aux Gili, et fais le Rinjani en 2 jours / 1 nuit (sans le lac)." }
  ],

  practical: [
    { title: "Formalités", text: "Visa à l’arrivée ou e-visa en ligne avant le départ (payant), plus la taxe touristique de Bali. Vérifie les montants et les conditions sur diplomatie.gouv.fr." },
    { title: "Permis moto", text: "Il faut le permis français et le permis international, demandé en France avant le départ. Il doit couvrir la catégorie moto : sans elle, ton assurance peut refuser de payer en cas d’accident. On roule à gauche, casque obligatoire." },
    { title: "Plongée et altitude", text: "Attends 24 h entre ta dernière plongée et la montée au Rinjani, et au moins 18 h (24 h de préférence) avant un vol. L’itinéraire respecte ces délais : dernière plongée le J7 au matin, vol du J16 à la mi-journée." },
    { title: "Komodo", text: "1 000 visiteurs par jour maximum depuis avril 2026, permis sur la plateforme SiORA et plus de vente au guichet. Frais pour un étranger : environ 375 000 IDR par jour (~19 €), hors plongée et ranger. Demande s’ils sont dans le prix du bateau." },
    { title: "Rinjani", text: "Trek avec guide et porteurs, billet via l’application eRinjani (l’agence s’en charge). Assurance demandée. Méfie-toi des prix très bas : ils se paient en général sur les tentes, la nourriture et les porteurs." },
    { title: "Jours fériés sur place", text: "L’Ascension (6 mai) crée un week-end prolongé aux Gili, et l’Aïd al-Adha tombe autour du 16 mai 2027 : vols intérieurs chargés du 14 au 18. Réserve tôt." },
    { title: "Argent", text: "Roupie indonésienne (IDR). Liquide indispensable à Toya Bungkah, sur les Gili, à Sembalun et dans les villages de Flores." },
    { title: "Santé", text: "Répulsif anti-moustiques, crème solaire respectueuse des coraux, eau en bouteille. Vérifie tes vaccins avec ton médecin." },
    { title: "Sac", text: "Grand sac souple (les bateaux débarquent sur la plage), petit sac pour le Rinjani et Komodo, frontale, doudoune, gants, sac étanche. Les ATR de Wings Air limitent les bagages : vérifie la franchise." },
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
      n: 2, image: "Rice terraces, Bali.jpg", title: "Arrivée et première soirée à Ubud", base: "Ubud",
      summary: "Transfert vers l’intérieur de l’île, balade dans les rizières et récupération du décalage horaire.",
      stops: [{ name: "Aéroport de Bali (DPS)", lat: DPS[0], lng: DPS[1] }, { name: "Ubud", lat: -8.5069, lng: 115.2625 }],
      schedule: [
        { time: "Arrivée", text: "Immigration, retrait d’espèces, SIM, puis voiture vers Ubud." },
        { time: "17 h", text: "Crête de Campuhan : marche facile de 2 km entre deux rivières, au coucher du soleil." },
        { time: "Soir", text: "Dîner dans un warung, au lit tôt : c’est le meilleur remède au décalage de 6 h." }
      ],
      activities: [{ name: "Crête de Campuhan", price: "Gratuit", note: "" }],
      sleep: { city: "Ubud", intro: "Une seule nuit : choisis près du centre pour tout faire à pied.", options: [
        { name: "Puri Garden Hotel & Hostel", tag: "Notre choix", vibe: "Piscine, jardin, activités en groupe", price: "Dortoir ~12–20 €" },
        { name: "Arya Wellness Retreat", vibe: "Calme, central, orienté yoga", price: "Dortoir ~8–15 €" }
      ] },
      transport: [{ from: "Aéroport (DPS)", to: "Ubud", mode: "Voiture (Grab, Gojek ou chauffeur)", m: "voiture", trace: "dpsUbud", duration: "35 km · ~1 h 15 – 1 h 45", price: "~15–22 € la voiture", how: "Zone Grab officielle à la sortie des arrivées.", links: [{ label: "Grab", url: "https://www.grab.com/id/en/" }, { label: "Gojek", url: "https://www.gojek.com/" }] }],
      tips: ["Le trafic du sud de Bali est dense entre 16 h et 19 h : prévois large."]
    },
    {
      n: 3, image: "Gunung Batur Kintamani Bali.jpg", title: "Cap sur la caldeira du Batur", base: "Toya Bungkah (lac Batur)",
      summary: "Rizières de Tegallalang, balcon de Penelokan et sources chaudes au bord du lac, au pied du volcan.",
      stops: [{ name: "Ubud", lat: -8.5069, lng: 115.2625 }, { name: "Rizières de Tegallalang", lat: -8.4316, lng: 115.2793 }, { name: "Belvédère de Penelokan", lat: -8.2788, lng: 115.356 }, { name: "Toya Bungkah", lat: -8.256, lng: 115.396 }],
      schedule: [
        { time: "8 h", text: "Départ d’Ubud, rizières en terrasses de Tegallalang avant les bus." },
        { time: "11 h", text: "Penelokan : le volcan, ses coulées noires de 1963 à 1974 et le lac dans une caldeira de plus de 10 km." },
        { time: "14 h", text: "Installation à Toya Bungkah, sources chaudes au bord du lac." },
        { time: "20 h", text: "Briefing avec le guide et coucher tôt : réveil à 3 h 30." }
      ],
      activities: [{ name: "Sources chaudes du lac Batur", price: "~10–15 €", note: "Plusieurs bassins face au lac." }, { name: "Rizières de Tegallalang", price: "~1–3 €", note: "" }],
      sleep: { city: "Toya Bungkah", intro: "Dormir sur place t’évite de partir d’Ubud à 2 h du matin.", options: [
        { name: "Homestay choisi au bord du lac", tag: "Conseillé", vibe: "Guesthouses familiales à pied du départ du trek", price: "~12–25 € la chambre" }
      ] },
      transport: [{ from: "Ubud", to: "Toya Bungkah", mode: "Chauffeur à la journée (avec arrêts)", m: "voiture", trace: "ubudBatur", duration: "38 km · ~1 h 30 de route", price: "~30–40 € la voiture", how: "Moins cher : la navette Perama Ubud → Kintamani, une fois par jour (~1 h 30), puis un trajet local jusqu’au lac.", links: [{ label: "Perama Tour", url: "https://www.peramatour.com" }, L12GO] }],
      tips: ["Il fait 15 °C la nuit au bord du lac : garde une couche chaude."]
    },
    {
      n: 4, image: "Sunrise from Mount Batur.jpg", title: "Lever de soleil sur le Batur, puis Amed", base: "Amed",
      summary: "Premier volcan du voyage à la frontale, fumerolles du cratère, puis descente vers la côte est et ses plages noires.",
      stops: [{ name: "Toya Bungkah", lat: -8.256, lng: 115.396 }, { name: "Sommet du Batur (1 717 m)", lat: -8.2394, lng: 115.378 }, { name: "Baie de Jemeluk (Amed)", lat: -8.3357, lng: 115.6512 }],
      schedule: [
        { time: "4 h", text: "Départ avec le guide : ~2 h de montée, 500 à 700 m de dénivelé." },
        { time: "6 h", text: "Lever du soleil face à l’Abang, à l’Agung et au Rinjani, que tu graviras cinq jours plus tard." },
        { time: "7 h", text: "Tour du cratère et de ses fumerolles, puis descente." },
        { time: "11 h", text: "Route vers Amed par la côte nord-est." },
        { time: "16 h", text: "Snorkel dans la baie de Jemeluk et coucher de soleil derrière l’Agung." }
      ],
      activities: [{ name: "Trek du Batur au lever du soleil", price: "~20–35 €", note: "Droit d’entrée 100 000 IDR par personne et guide local obligatoire, 300 000 à 600 000 IDR par groupe." }],
      providers: ["batur-klook", "batur-local"],
      sleep: { city: "Amed (2 nuits)", intro: "Chapelet de villages de pêcheurs. Jemeluk est le plus pratique pour plonger.", options: [
        { name: "Bali Fab Dive Center", tag: "Pour plonger", vibe: "Dortoir dans un centre de plongée", price: "Dortoir dès ~3–6 €" },
        { name: "PACA'S Reggae Bar & Hostel", vibe: "Le plus festif d’Amed", price: "Dortoir dès ~2–5 €" },
        { name: "Amed Lili Hostel", vibe: "Petit et calme, chambres privées aussi", price: "Dortoir dès ~4–7 €" }
      ] },
      transport: [
        { from: "Toya Bungkah", to: "Sommet du Batur", mode: "À pied avec guide", m: "pied", trace: "baturRando", duration: "~4 h A/R", price: "Compris dans le trek", how: "" },
        { from: "Toya Bungkah", to: "Amed", mode: "Voiture avec chauffeur", m: "voiture", trace: "baturAmed", duration: "49 km · ~1 h 30", price: "~25–35 € la voiture", how: "Demande à ton guide ou à ta guesthouse la veille. Pas de bus pratique entre les deux." }
      ],
      tips: ["Sans guide, les associations locales peuvent te refuser l’accès au sentier."]
    },
    {
      n: 5, image: "Growing Habitat (220482421).jpeg", title: "Épave du Liberty et l’est de Bali à moto", base: "Amed",
      summary: "Deux plongées sur un cargo de 120 m couvert de coraux, puis une boucle à scooter entre rizières et volcan Agung.",
      stops: [{ name: "Baie de Jemeluk (Amed)", lat: -8.3357, lng: 115.6512 }, { name: "Épave USAT Liberty (Tulamben)", lat: -8.2745, lng: 115.594 }, { name: "Palais d’eau de Tirta Gangga", lat: -8.4113, lng: 115.5881 }, { name: "Bukit Cinta (vue sur l’Agung)", lat: -8.4262, lng: 115.6087 }, { name: "Temple de Lempuyang", lat: -8.3913, lng: 115.6305 }],
      schedule: [
        { time: "7 h", text: "Départ tôt pour Tulamben, avant l’arrivée des groupes du sud." },
        { time: "7 h 45", text: "Deux plongées du bord : l’épave commence à 5 m et descend à 30 m. Baptême possible." },
        { time: "13 h", text: "Déjeuner, puis scooter : Tirta Gangga, rizières et Bukit Cinta." },
        { time: "16 h", text: "Portes de Lempuyang en fin de journée (longue file le matin), retour par la côte." }
      ],
      activities: [{ name: "2 plongées sur l’épave du Liberty", price: "~62–75 €", note: "En baptême ou avec un niveau Open Water. En snorkel, le haut de l’épave se voit déjà." }, { name: "Boucle à scooter dans l’est", price: "~5 € + 1 € d’essence", note: "48 km, routes étroites mais bonnes." }],
      providers: ["plongee-amed", "plongee-dune", "plongee-klook", "moto-amed", "moto-bikago"],
      sleep: { sameAs: 4 },
      transport: [
        { from: "Amed", to: "Tulamben", mode: "Véhicule du centre de plongée", m: "voiture", trace: "amedTulamben", duration: "14 km · ~25 min", price: "Inclus", how: "" },
        { from: "Amed", to: "Tirta Gangga, Bukit Cinta, Lempuyang", mode: "Scooter de location", m: "scooter", trace: "boucleAmed", duration: "48 km en boucle · ~2 h de route", price: "~5 € par jour", how: "Permis international catégorie moto et casque obligatoires. Sans permis, un chauffeur fait la même boucle." }
      ],
      tips: ["Plonge le matin et roule l’après-midi, pas l’inverse : tu seras plus frais pour la plongée.", "Au-delà de Lempuyang, la route grimpe très fort : reste à gauche et klaxonne dans les virages."]
    },
    {
      n: 6, image: "Beach - Gili Trawangan (16950555226).jpg", title: "Traversée vers Gili Trawangan", base: "Gili Trawangan",
      summary: "Une heure de bateau depuis Amed, tour de l’île à vélo et coucher de soleil sur les balançoires face à l’Agung.",
      stops: [{ name: "Port d’Amed", lat: -8.336, lng: 115.655 }, { name: "Gili Trawangan – port", lat: -8.351, lng: 116.042 }, { name: "Balançoires de la côte ouest", lat: -8.348, lng: 116.026 }],
      schedule: [
        { time: "9 h", text: "Enregistrement au port d’Amed, 30 minutes avant le départ." },
        { time: "9 h 30", text: "Bateau rapide direct, arrivée vers 10 h 30." },
        { time: "Midi", text: "Sacs à l’hostel, tour de l’île à vélo (~1 h, ni voitures ni scooters)." },
        { time: "17 h 30", text: "Coucher de soleil sur la côte ouest, balançoires dans l’eau." },
        { time: "Soir", text: "Marché de nuit (poisson grillé), puis bars de la côte est." }
      ],
      activities: [{ name: "Vélo à la journée", price: "~2–4 €", note: "" }],
      sleep: { city: "Gili Trawangan (2 nuits)", intro: "L’île la plus animée des trois. Les hostels sont concentrés côté est, près du port.", options: [
        { name: "M Box Gili Trawangan", tag: "Notre choix", vibe: "Happy hours, soirées tous les jours, on y reste plus longtemps que prévu", price: "Dortoir ~10–16 $" },
        { name: "Mad Monkey Gili Trawangan", tag: "Pour faire la fête", vibe: "Piscine, l’hostel le plus festif de l’île", price: "Dortoir ~10–19 $" },
        { name: "Gili Castle", vibe: "Petits dortoirs climatisés, plus calme", price: "Dortoir ~10–15 $" },
        { name: "My Mate’s Place", vibe: "Proche du port, très social", price: "Dortoir ~8–14 $" }
      ] },
      transport: [
        { from: "Amed", to: "Gili Trawangan", mode: "Bateau rapide", m: "bateau", trace: "amedGili", duration: "~1 h", price: "~23 € (450 000 IDR avec Kuda Hitam)", how: "Un seul départ par jour avec Amed Fast Boat (9 h 30) : réserve. 25 kg de bagage inclus, taxe de port en plus.", links: [{ label: "Amed Fast Boat", url: "https://www.gilibookings.com/amed-fast-boat" }, { label: "Kuda Hitam Express", url: "https://adeevatours.com/book-kuda-hitam-express-tickets-amed-to-gili" }] },
        { from: "Port", to: "Tour de l’île", mode: "Vélo", m: "velo", line: [[-8.351, 116.042], [-8.342, 116.043], [-8.337, 116.036], [-8.342, 116.027], [-8.351, 116.026], [-8.360, 116.033], [-8.360, 116.040], [-8.351, 116.042]], duration: "~7 km · 1 h", price: "~2–4 € par jour", how: "" }
      ],
      tips: ["Évite les cidomos (calèches) pour des raisons de bien-être animal.", "On débarque souvent les pieds dans l’eau : prends un sac facile à porter."]
    },
    {
      n: 7, image: "Curious Turtle A Curtle (225008535).jpeg", title: "Tortues, statues et plongée aux Gili", base: "Gili Trawangan",
      summary: "Plongée ou freediving le matin, puis snorkel autour des trois îles : tortues, coraux et statues de Gili Meno.",
      stops: [{ name: "Gili Trawangan", lat: -8.351, lng: 116.042 }, { name: "Turtle Point", lat: -8.336, lng: 116.046 }, { name: "Statues sous-marines (Gili Meno)", lat: -8.35, lng: 116.052 }, { name: "Gili Air", lat: -8.359, lng: 116.078 }],
      schedule: [
        { time: "8 h", text: "Au choix : une ou deux plongées bouteille, ou une initiation au freediving. Sors de l’eau avant midi." },
        { time: "13 h", text: "Snorkel en bateau partagé : Turtle Point, statues de Gili Meno, Gili Air." },
        { time: "17 h", text: "Retour, coucher de soleil." },
        { time: "Soir", text: "Dernière soirée avant trois jours de volcan." }
      ],
      activities: [{ name: "Snorkel partagé (3 îles)", price: "~10–15 $", note: "Location du masque incluse." }, { name: "Plongée bouteille", price: "~33 € la plongée", note: "Baptême ~70 €." }, { name: "Initiation au freediving", price: "~50–80 $", note: "" }],
      providers: ["plongee-manta"],
      sleep: { sameAs: 6 },
      transport: [{ from: "Gili T", to: "Gili Meno et Gili Air", mode: "Bateau du tour", m: "bateau", trace: "giliTour", duration: "~4 h", price: "Inclus", how: "Réserve la veille dans les agences de la rue principale." }],
      tips: ["Pas de plongée bouteille l’après-midi : il faut 24 h avant de monter vers Sembalun puis au Rinjani.", "Ne touche pas les tortues et garde tes distances."]
    },
    {
      n: 8, image: "Tiu Kelep.jpg", title: "Cascades de Senaru et pied du volcan", base: "Sembalun (Lombok)",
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
      n: 9, image: "Segara Anak from the Sembalun crater rim of Mount Rinjani at dawn.jpg", title: "Rinjani 1/3 – jusqu’à la crête", base: "Crête de Sembalun (2 639 m, tente)",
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
      n: 10, image: "KAGAGAHAN_RIJANI.jpg", title: "Rinjani 2/3 – sommet et lac de cratère", base: "Lac Segara Anak (2 000 m, tente)",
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
      n: 11, image: "Lembah Torean Rinjani.jpg", title: "Rinjani 3/3 – la vallée de Torean", base: "Kuta Lombok",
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
      n: 12, image: "Labuan_Bajo,_a_port_in_West_Flores,_Nusa_Tenggara,_Indonesia;_January_2020.jpg", title: "Vol vers Flores", base: "Labuan Bajo",
      summary: "Vol direct Lombok → Labuan Bajo, permis de Komodo en poche et coucher de soleil sur la baie.",
      stops: [{ name: "Kuta Lombok", lat: -8.8913, lng: 116.279 }, { name: "Aéroport de Lombok (LOP)", lat: LOP[0], lng: LOP[1] }, { name: "Labuan Bajo", lat: -8.496, lng: 119.888 }, { name: "Bukit Sylvia", lat: -8.473, lng: 119.87 }],
      schedule: [
        { time: "8 h 30", text: "Voiture vers l’aéroport (22 km)." },
        { time: "11 h 05", text: "Vol direct Wings Air, arrivée vers 12 h 20. Il y a aussi un départ vers 9 h 30 et un vers 14 h 30." },
        { time: "14 h", text: "Passage chez l’opérateur du bateau : solde, permis et heure d’embarquement." },
        { time: "17 h 30", text: "Coucher de soleil depuis Bukit Sylvia, ou spectacle de caci à Golo Mori." },
        { time: "Soir", text: "Marché aux poissons grillés." }
      ],
      activities: [],
      providers: ["local-golomori"],
      sleep: { city: "Labuan Bajo (nuits 12, 14 et 15)", intro: "Petite ville portuaire, porte d’entrée du parc de Komodo. Laisse ton gros sac à l’hostel pendant le bateau.", options: [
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
      n: 13, image: "Typical boats with couches that take tourists to different islands (17118151282).jpg", title: "Croisière Komodo – jour 1", base: "Nuit sur le bateau",
      summary: "Navigation entre les îles, points de vue, snorkel et envol des roussettes au coucher du soleil.",
      stops: [{ name: "Port de Labuan Bajo", lat: -8.492, lng: 119.876 }, { name: "Île de Kelor", lat: -8.514, lng: 119.845 }, { name: "Manjarite ou Rinca", lat: -8.65, lng: 119.72 }, { name: "Île de Kalong", lat: -8.617, lng: 119.69 }],
      schedule: [
        { time: "9 h", text: "Embarquement au port de Labuan Bajo." },
        { time: "Matin", text: "Kelor : montée courte et raide jusqu’au point de vue, puis snorkel." },
        { time: "Après-midi", text: "Snorkel à Manjarite ou marche à Rinca, selon le bateau." },
        { time: "18 h", text: "Kalong : des milliers de roussettes s’envolent au-dessus du bateau." },
        { time: "Nuit", text: "Dîner à bord et nuit au mouillage." }
      ],
      activities: [{ name: "Croisière partagée 2 j / 1 nuit", price: "~150–200 €", note: "Frais du parc : ~19 € par jour s’ils ne sont pas inclus." }],
      providers: ["croisiere-nextdoor", "croisiere-dreamland", "croisiere-sophie", "croisiere-mmb"],
      sleep: { city: "Bateau (cabine partagée)", intro: "Cabines simples, toilettes partagées. Le pont est souvent l’endroit le plus agréable.", options: [{ name: "Cabine partagée du bateau", tag: "Inclus", vibe: "Ambiance de groupe, nuit en mer", price: "Inclus" }] },
      transport: [{ from: "Labuan Bajo", to: "Kelor, Manjarite, Kalong", mode: "Bateau en bois ou phinisi", m: "croisiere", trace: "komodo1", duration: "Journée", price: "Inclus", how: "Avant de payer : nombre de passagers, gilets, radio, permis du parc à ton nom et frais inclus ou non." }],
      tips: ["Sac léger : sac étanche, crème solaire, médicament contre le mal de mer.", "Demande un itinéraire avec Padar au lever du soleil le lendemain."]
    },
    {
      n: 14, image: "202306_Varanus_komodoensis.jpg", title: "Croisière Komodo – Padar, dragons et mantas", base: "Labuan Bajo",
      summary: "Le panorama le plus célèbre d’Indonésie à l’aube, la plage rose, les dragons et les raies manta.",
      stops: [{ name: "Île de Kalong", lat: -8.617, lng: 119.69 }, { name: "Île de Padar", lat: -8.655, lng: 119.577 }, { name: "Pink Beach", lat: -8.605, lng: 119.513 }, { name: "Île de Komodo (Loh Liang)", lat: -8.573, lng: 119.495 }, { name: "Taka Makassar", lat: -8.542, lng: 119.637 }, { name: "Manta Point", lat: -8.525, lng: 119.628 }, { name: "Labuan Bajo", lat: -8.492, lng: 119.876 }],
      schedule: [
        { time: "5 h", text: "Montée de Padar à la frontale (~30–40 min) : lever du soleil sur les trois baies." },
        { time: "8 h", text: "Pink Beach : sable rose et snorkel." },
        { time: "10 h", text: "Île de Komodo : marche avec un ranger au milieu des dragons." },
        { time: "13 h", text: "Banc de sable de Taka Makassar, puis raies manta à Manta Point." },
        { time: "17 h", text: "Retour à Labuan Bajo." }
      ],
      activities: [{ name: "Ranger de Komodo", price: "Souvent compris dans les frais du parc", note: "Garde toujours tes distances avec les dragons." }],
      providers: ["croisiere-nextdoor", "croisiere-dreamland", "croisiere-sophie", "croisiere-mmb"],
      sleep: { sameAs: 12 },
      transport: [{ from: "Kalong", to: "Padar, Komodo, Manta Point, Labuan Bajo", mode: "Bateau en bois ou phinisi", m: "croisiere", trace: "komodo2", duration: "Journée", price: "Inclus", how: "" }],
      tips: ["Le courant est fort à Manta Point : gilet si tu n’es pas à l’aise, et reste près du guide."]
    },
    {
      n: 15, image: "Caci Dance in Manggarai, Nusa Tenggara Timur, Indonesia.jpg", title: "Flores à moto – ou plongée à Komodo", base: "Labuan Bajo",
      summary: "L’intérieur de l’île en scooter : village manggarai de Melo, danse du fouet et cascades. Ou trois plongées dans le parc.",
      stops: [{ name: "Labuan Bajo", lat: -8.496, lng: 119.888 }, { name: "Village de Melo (Liang Ndara)", lat: -8.6022, lng: 119.9637 }, { name: "Cascades de Cunca Wulang", lat: -8.5646, lng: 120.0137 }, { name: "Grotte de Rangko", lat: -8.452, lng: 119.957 }, { name: "Option : rizières en toile d’araignée (Cancar)", lat: -8.5887, lng: 120.3789 }],
      schedule: [
        { time: "8 h", text: "Scooter vers Melo (route Trans-Flores, beaux virages) : village manggarai et danse caci sur réservation." },
        { time: "11 h", text: "Cunca Wulang : canyon et sauts dans l’eau verte. Une fermeture a été signalée : fais confirmer l’accès la veille." },
        { time: "15 h", text: "Grotte de Rangko : route vers le village, puis petit bateau. L’eau est la plus turquoise l’après-midi." },
        { time: "Soir", text: "Dernier coucher de soleil sur la baie." },
        { time: "Variante plongée", text: "7 h – 16 h 30 : trois plongées dans le parc (Open Water). Prends alors le vol du J16 à la mi-journée." }
      ],
      activities: [{ name: "Scooter à la journée", price: "~5–10 €", note: "+ 2 € d’essence." }, { name: "Caci et cascades en tour organisé", price: "~33–75 €", note: "Selon l’opérateur et le transport." }, { name: "Grotte de Rangko", price: "~15–30 $", note: "Transport, bateau local et entrée." }, { name: "3 plongées dans le parc de Komodo", price: "~155 €", note: "Équipement et frais du parc inclus chez Dragon Dive." }],
      providers: ["moto-bajo", "moto-atv", "local-caci", "local-florestoday", "plongee-dragon", "plongee-marlin"],
      sleep: { sameAs: 12 },
      transport: [
        { from: "Labuan Bajo", to: "Melo et Cunca Wulang", mode: "Scooter de location", m: "scooter", trace: "floresCunca", duration: "32 km · ~1 h l’aller", price: "~5–10 € par jour", how: "Route de montagne avec camions : roule de jour uniquement." },
        { from: "Labuan Bajo", to: "Rangko", mode: "Scooter, puis bateau local", m: "scooter", trace: "rangko", duration: "12 km · ~30 min + bateau", price: "~15–30 $ avec le bateau", how: "" },
        { from: "Option : Melo", to: "Cancar", mode: "Scooter ou voiture avec chauffeur", m: "scooter", opt: true, trace: "floresCancar", duration: "110 km depuis Labuan Bajo · ~3 h l’aller", price: "~45–60 € la voiture", how: "Belle route mais journée entière : elle remplace Cunca Wulang et Rangko." }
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
      n: 17, offmap: true, image: "Pink Beach, Padar Island, Komodo National Park, Indonesia, 20250822 1108 2680.jpg", title: "Arrivée à Paris", base: "Paris",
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
