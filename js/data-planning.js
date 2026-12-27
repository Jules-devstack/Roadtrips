// Données du budget interactif et de la checklist de réservations.
// Montants en euros, par personne (fourchette basse – haute).
// shared: "room" = coût d'une chambre (divisé entre 2 voyageurs max),
// shared: "car"  = coût d'une voiture/taxi (divisé entre 4 voyageurs max).
window.PLANNING = {
  perou: {
    lodging: {
      nights: 9,
      dorm: { label: "Lit en dortoir", min: 120, max: 220 },
      private: { label: "Chambre privée", min: 260, max: 460, shared: "room" }
    },
    fixed: [
      { label: "Bus de la côte (Lima → Paracas → Huacachina → Lima)", min: 40, max: 90 },
      { label: "Vols Lima ⇄ Cusco (2 trajets)", min: 120, max: 260 },
      { label: "Taxis et transferts (aéroports, Vallée sacrée)", min: 70, max: 120, shared: "car" },
      { label: "Train Ollantaytambo ⇄ Aguas Calientes", min: 100, max: 180 },
      { label: "Machu Picchu (billet + bus Consettur A/R)", min: 60, max: 65 },
      { label: "Boleto turístico de Cusco", min: 30, max: 35 },
      { label: "Repas et divers (10 jours)", min: 200, max: 280 }
    ],
    options: [
      { label: "Parapente à Lima", min: 65, max: 85, on: true },
      { label: "Îles Ballestas + réserve de Paracas", min: 35, max: 50, on: true },
      { label: "Buggy + sandboard à Huacachina", min: 15, max: 28, on: true },
      { label: "Via ferrata + tyroliennes", min: 85, max: 120, on: true },
      { label: "Excursion lac Humantay", min: 40, max: 60, on: true },
      { label: "Excursion Rainbow Mountain + Vallée rouge", min: 35, max: 55, on: true },
      { label: "Huayna Picchu (supplément)", min: 15, max: 20, on: false }
    ],
    bookings: [
      { label: "Vol international Paris ⇄ Lima", days: 150, note: "Les prix montent à l’approche de mai." },
      { label: "Billets Machu Picchu (circuit 2)", days: 100, note: "Uniquement sur le site officiel, non remboursables, passeport demandé.", url: "https://tuboleto.cultura.pe" },
      { label: "Train Ollantaytambo ⇄ Aguas Calientes", days: 90, note: "À caler sur l’horaire de ton billet Machu Picchu.", url: "https://www.perurail.com" },
      { label: "Vols Lima ⇄ Cusco", days: 90, note: "Aller l’après-midi du jour 4, retour le jour 10." },
      { label: "Assurance voyage (rapatriement, altitude, activités)", days: 60, note: "Vérifie que le parapente et la haute altitude sont couverts." },
      { label: "Hostels (Lima, Paracas, Huacachina, Aguas Calientes, Cusco)", days: 30, note: "Annulation gratuite de préférence." },
      { label: "Bus de la côte (Peru Hop ou Cruz del Sur)", days: 14, url: "https://www.peruhop.com" },
      { label: "Via ferrata + transfert dans la Vallée sacrée", days: 7 },
      { label: "Excursions Humantay et Rainbow Mountain", days: 3, note: "Se réserve sans souci à Cusco ou via ton hostel." }
    ]
  },
  vietnam: {
    lodging: {
      nights: 6,
      dorm: { label: "Lit en dortoir", min: 40, max: 80 },
      private: { label: "Chambre privée", min: 120, max: 240, shared: "room" }
    },
    fixed: [
      { label: "Boucle de Ha Giang 3 j avec easy rider (homestays inclus)", min: 95, max: 185 },
      { label: "Bus Hanoï → Ha Giang", min: 10, max: 18 },
      { label: "Bus de nuit Ha Giang → Ninh Binh", min: 11, max: 28 },
      { label: "Bus + ferry Ninh Binh → Cat Ba", min: 12, max: 14 },
      { label: "Bus + ferry Cat Ba → Hanoï", min: 10, max: 23 },
      { label: "Taxis aéroport (aller-retour)", min: 18, max: 28, shared: "car" },
      { label: "Repas et divers (10 jours)", min: 150, max: 220 }
    ],
    options: [
      { label: "Street food tour en scooter", min: 23, max: 37, on: true },
      { label: "Bateau sur la Nho Que", min: 5, max: 9, on: true },
      { label: "Tam Coc + Hang Mua + Trang An", min: 25, max: 35, on: true },
      { label: "Journée kayak dans la baie de Lan Ha", min: 23, max: 42, on: true },
      { label: "Marionnettes sur l’eau", min: 5, max: 9, on: true },
      { label: "Cours de cuisine à Hanoï", min: 23, max: 37, on: true },
      { label: "Croisière 2 j / 1 nuit à la place de la journée Lan Ha", min: 50, max: 90, on: false }
    ],
    bookings: [
      { label: "Vol international Paris ⇄ Hanoï", days: 150 },
      { label: "Assurance voyage (couvrant la moto en passager)", days: 60, note: "Point clé pour la boucle de Ha Giang." },
      { label: "Vérifier les formalités d’entrée", days: 45, url: "https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/vietnam/" },
      { label: "Hostels (Hanoï, Tam Coc, Cat Ba)", days: 21 },
      { label: "Boucle de Ha Giang + bus depuis Hanoï", days: 14, note: "Choisis l’opérateur sur la sécurité et les avis." },
      { label: "Bus de nuit Ha Giang → Ninh Binh", days: 5, url: "https://12go.asia" },
      { label: "Combo bus + ferry Ninh Binh → Cat Ba", days: 3, url: "https://catbaexpress.com" },
      { label: "Sortie en bateau dans la baie de Lan Ha", days: 2 }
    ]
  },
  indonesie: {
    v: 2,
    lodging: {
      nights: 11,
      dorm: { label: "Lit en dortoir / guesthouse", min: 85, max: 175 },
      private: { label: "Chambre privée", min: 230, max: 440, shared: "room" }
    },
    fixed: [
      { label: "Voitures à Bali (aéroport, Batur, Amed)", min: 70, max: 97, shared: "car" },
      { label: "Bateaux Amed → Gili → Lombok", min: 25, max: 32 },
      { label: "Voitures à Lombok (Senaru, Sembalun, Kuta)", min: 76, max: 110, shared: "car" },
      { label: "Trek du Batur avec guide", min: 20, max: 35 },
      { label: "Trek Rinjani 3 j / 2 nuits (tout compris)", min: 235, max: 260 },
      { label: "Vol Lombok → Labuan Bajo", min: 90, max: 125 },
      { label: "Vol Labuan Bajo → Bali", min: 45, max: 100 },
      { label: "Croisière Komodo 2 j / 1 nuit", min: 150, max: 200 },
      { label: "Frais du parc de Komodo (2 jours)", min: 0, max: 40 },
      { label: "Scooter à Amed et à Flores (2 jours, essence)", min: 12, max: 20 },
      { label: "Visa + taxe touristique de Bali", min: 35, max: 40 },
      { label: "Repas et divers (15 jours)", min: 230, max: 360 }
    ],
    options: [
      { label: "2 plongées sur l’épave du Liberty", min: 62, max: 75, on: true },
      { label: "Snorkel des 3 îles Gili", min: 9, max: 14, on: true },
      { label: "Caci, Cunca Wulang et Rangko (tour)", min: 33, max: 75, on: true },
      { label: "Sources chaudes du Batur", min: 10, max: 15, on: true },
      { label: "2 plongées aux Gili", min: 65, max: 70, on: false },
      { label: "Initiation au freediving", min: 45, max: 75, on: false },
      { label: "3 plongées dans le parc de Komodo", min: 155, max: 175, on: false }
    ],
    bookings: [
      { label: "Vol international Paris ⇄ Bali", days: 110, note: "Retour en soirée le 16 mai." },
      { label: "Permis de conduire international (catégorie moto)", days: 100, note: "Demande en ligne en France, délai parfois long.", url: "https://permisdeconduire.ants.gouv.fr/" },
      { label: "Vol Lombok → Labuan Bajo (12 mai)", days: 90, note: "Wings Air est la seule compagnie en direct.", url: "https://www.airpaz.com/en/flight/code/IW-1951" },
      { label: "Vol Labuan Bajo → Bali (16 mai)", days: 90, note: "Aïd al-Adha autour de cette date : vols chargés.", url: "https://www.airasia.com/flights/from-labuan-bajo-lbj-to-bali-dps" },
      { label: "Croisière Komodo + permis du parc", days: 75, note: "1 000 visiteurs par jour : demande la preuve du permis à ton nom.", url: "https://www.expedia.co.uk/things-to-do/labuan-bajo-2d1n-komodo-pink-beach-shared-boat-tour.a51676999.activity-details" },
      { label: "Trek Rinjani 3 j / 2 nuits (départ le 9 mai)", days: 60, note: "Réouverture attendue le 1er avril 2027 : vérifie-la.", url: "https://www.wetravel.com/trips/trekking-rinjani-3-days-2-nights-sembalun-torean-jou-trekking-rinjani-15975103" },
      { label: "Assurance voyage (trek à 3 726 m, plongée, moto)", days: 60, note: "Vérifie les trois garanties noir sur blanc." },
      { label: "Hostels (Ubud, Amed, Gili, Kuta Lombok, Labuan Bajo)", days: 30, note: "Week-end de l’Ascension aux Gili : réserve-les en premier." },
      { label: "Plongée sur le Liberty (5 mai)", days: 14, url: "https://travel.padi.com/dive-trip/bali/2-dives-at-usat-liberty-wreck-tulamben-12475" },
      { label: "Trek du Batur (4 mai)", days: 14, url: "https://www.klook.com/activity/7797-mount-batur-sunrise-trekking-bali/" },
      { label: "Bateau Amed → Gili Trawangan (6 mai)", days: 14, note: "Un seul départ direct par jour.", url: "https://www.gilibookings.com/amed-fast-boat" },
      { label: "e-visa d’entrée et taxe de Bali", days: 14, url: "https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/indonesie/" }
    ]
  }
};

// ----- Nouveaux voyages -----
Object.assign(window.PLANNING, {
  "reunion-maurice": {
    lodging: {
      nights: 9,
      dorm: { label: "Gîtes, dortoirs et guesthouses", min: 300, max: 460 },
      private: { label: "Chambres privées", min: 520, max: 880, shared: "room" }
    },
    fixed: [
      { label: "Voiture de location à la Réunion (7 jours)", min: 210, max: 320, shared: "car" },
      { label: "Essence et parkings (Réunion)", min: 60, max: 90, shared: "car" },
      { label: "Vol Réunion → Maurice", min: 220, max: 430 },
      { label: "Voiture ou scooter à Maurice (3 jours)", min: 80, max: 140, shared: "car" },
      { label: "Repas et divers (10 jours)", min: 250, max: 350 }
    ],
    options: [
      { label: "Parapente à Saint-Leu", min: 110, max: 120, on: true },
      { label: "Canyoning du Trou Blanc (Salazie)", min: 90, max: 110, on: true },
      { label: "Canyoning du Fleur Jaune (Cilaos)", min: 85, max: 100, on: true },
      { label: "Cours de kitesurf au Morne", min: 105, max: 175, on: true },
      { label: "Randonnée guidée au Morne Brabant", min: 45, max: 80, on: false },
      { label: "Catamaran île aux Bénitiers", min: 55, max: 95, on: true },
      { label: "Tunnels de lave guidés", min: 50, max: 70, on: false },
      { label: "Terres des sept couleurs (Chamarel)", min: 15, max: 15, on: true }
    ],
    bookings: [
      { label: "Billet multi-destinations Paris → Réunion / Maurice → Paris", days: 180, note: "Compare avec un aller-retour Paris ⇄ Réunion + un aller-retour Réunion ⇄ Maurice." },
      { label: "Vol Réunion → Maurice", days: 150, note: "Le poste le plus variable (~220–430 €)." },
      { label: "Passeport valide pour Maurice", days: 120, note: "Obligatoire même pour 3 jours (la carte d’identité suffit pour la Réunion)." },
      { label: "Refuge de la Caverne Dufour (Piton des Neiges)", days: 90, note: "Très demandé en mai : réserve dès l’ouverture.", url: "https://www.reunion.fr" },
      { label: "Gîte à La Nouvelle (Mafate) en demi-pension", days: 90, url: "https://www.reunion.fr" },
      { label: "Voiture de location (Réunion, 7 jours)", days: 75 },
      { label: "Autres hébergements (Saint-Leu, Hell-Bourg, Cilaos, Plaine des Cafres, Saint-Pierre, Maurice)", days: 60 },
      { label: "Canyonings (Trou Blanc et Fleur Jaune)", days: 21 },
      { label: "Parapente à Saint-Leu", days: 7, note: "Garde une date de repli selon la météo." },
      { label: "Vérifier l’accès au volcan (bulletin OVPF)", days: 1, url: "https://www.ipgp.fr/observation/ovpf/" }
    ]
  },
  acores: {
    lodging: {
      nights: 9,
      dorm: { label: "Lit en dortoir", min: 205, max: 340 },
      private: { label: "Chambre privée", min: 420, max: 720, shared: "room" }
    },
    fixed: [
      { label: "Vols inter-îles (Ponta Delgada → Pico, Horta → Ponta Delgada)", min: 120, max: 260 },
      { label: "Ferry Pico → Faial", min: 4, max: 8 },
      { label: "Scooter ou voiture à São Miguel (4 jours)", min: 100, max: 200, shared: "car" },
      { label: "Scooter ou voiture à Pico et Faial (5 jours)", min: 120, max: 220, shared: "car" },
      { label: "Taxis et navettes aéroport", min: 30, max: 50, shared: "car" },
      { label: "Repas et divers (10 jours)", min: 220, max: 300 }
    ],
    options: [
      { label: "Whale watching à São Miguel", min: 55, max: 75, on: true },
      { label: "Kayak / paddle à Sete Cidades", min: 15, max: 30, on: true },
      { label: "Canyoning Ribeira dos Caldeirões", min: 70, max: 90, on: true },
      { label: "Poça da Dona Beija + cozido", min: 25, max: 35, on: true },
      { label: "Îlot de Vila Franca (bateau)", min: 10, max: 20, on: true },
      { label: "Ascension guidée du Pico (taxe incluse)", min: 80, max: 100, on: true },
      { label: "Whale watching à Lajes do Pico", min: 35, max: 70, on: true },
      { label: "Gruta das Torres + Capelinhos", min: 20, max: 20, on: true },
      { label: "Voilier demi-journée depuis Horta", min: 60, max: 120, on: true }
    ],
    bookings: [
      { label: "Vol Paris ⇄ Ponta Delgada", days: 120, note: "Vols directs Azores Airlines certains jours, sinon via Lisbonne." },
      { label: "Vols inter-îles SATA (Ponta Delgada → Pico, Horta → Ponta Delgada)", days: 90, note: "Si possible sur le même billet que le vol international." },
      { label: "Autorisation d’ascension du Pico (ou guide)", days: 45, url: "https://montanhapico.azores.gov.pt" },
      { label: "Hostels (Ponta Delgada, Madalena, Horta)", days: 45 },
      { label: "Location scooter / voiture (São Miguel et Pico)", days: 30 },
      { label: "Canyoning Ribeira dos Caldeirões", days: 14 },
      { label: "Voilier à Horta", days: 10 },
      { label: "Whale watching (São Miguel et Lajes)", days: 7, note: "Garde de la souplesse selon la houle." },
      { label: "Ferry Atlânticoline Pico → Faial", days: 2, url: "https://www.atlanticoline.pt" }
    ]
  },
  croatie: {
    lodging: {
      nights: 9,
      dorm: { label: "Dortoir / chambre chez l’habitant", min: 210, max: 360 },
      private: { label: "Chambre privée", min: 460, max: 800, shared: "room" }
    },
    fixed: [
      { label: "Ferries et catamarans (Split ⇄ Vis, Split ⇄ Hvar)", min: 35, max: 65 },
      { label: "Bus (Omiš, Makarska, aéroport)", min: 35, max: 50 },
      { label: "Scooter à Vis (2 jours) et Hvar (1 jour)", min: 80, max: 125 },
      { label: "Repas et divers (10 jours)", min: 250, max: 330 }
    ],
    options: [
      { label: "Canyoning dans la Cetina", min: 50, max: 70, on: true },
      { label: "Tyroliennes d’Omiš", min: 60, max: 70, on: true },
      { label: "Petit bateau sans permis à Vis (journée)", min: 70, max: 110, on: true, shared: "car" },
      { label: "Grotte bleue de Biševo (entrée)", min: 15, max: 25, on: true },
      { label: "Tour militaire en jeep à Vis", min: 40, max: 50, on: true },
      { label: "Kayak de mer aux îles Pakleni", min: 45, max: 65, on: true },
      { label: "Journée en voilier (sortie partagée)", min: 80, max: 130, on: true },
      { label: "Parc du Biokovo + Skywalk", min: 8, max: 15, on: true }
    ],
    bookings: [
      { label: "Vol Paris ⇄ Split", days: 90 },
      { label: "Hostels à Split et Hvar", days: 45, note: "Hostel Dvor n’ouvre qu’à partir de mai." },
      { label: "Chambres à Vis/Komiža et Makarska", days: 30 },
      { label: "Ferries Split → Vis et Split ⇄ Hvar", days: 14, url: "https://www.jadrolinija.hr" },
      { label: "Canyoning Cetina + tyroliennes", days: 10 },
      { label: "Journée en voilier à Hvar", days: 5 },
      { label: "Petit bateau sans permis à Komiža", days: 2, note: "Demande la puissance du moteur." }
    ]
  }
});
