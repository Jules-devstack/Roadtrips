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
    lodging: {
      nights: 7,
      dorm: { label: "Lit en dortoir / guesthouse", min: 70, max: 140 },
      private: { label: "Chambre privée", min: 180, max: 350, shared: "room" }
    },
    fixed: [
      { label: "Bateaux Bali → Gili → Lombok", min: 22, max: 35 },
      { label: "Transferts en voiture à Lombok", min: 60, max: 110, shared: "car" },
      { label: "Trek Rinjani 2 j / 1 nuit (tout compris)", min: 165, max: 255 },
      { label: "Vol Lombok → Labuan Bajo", min: 85, max: 120 },
      { label: "Vol Labuan Bajo → Bali", min: 60, max: 100 },
      { label: "Bateau Komodo 2 j / 1 nuit + frais du parc", min: 170, max: 260 },
      { label: "Visa + taxe touristique de Bali", min: 35, max: 40 },
      { label: "Repas et divers (10 jours)", min: 180, max: 250 }
    ],
    options: [
      { label: "Snorkel trip des 3 îles Gili", min: 9, max: 14, on: true },
      { label: "Initiation au freediving", min: 45, max: 75, on: true },
      { label: "Grotte de Rangko", min: 14, max: 28, on: true },
      { label: "2 plongées dans le parc de Komodo", min: 95, max: 140, on: false }
    ],
    bookings: [
      { label: "Vol international Paris ⇄ Bali", days: 150 },
      { label: "Vols Lombok → Labuan Bajo et Labuan Bajo → Bali", days: 90, note: "Peu de vols directs Lombok → Labuan Bajo (Wings Air)." },
      { label: "Bateau Komodo 2 j / 1 nuit + permis du parc", days: 60, note: "Quota de 1 000 visiteurs par jour : demande si l’opérateur gère le permis." },
      { label: "Trek Rinjani (vérifier que le parc est ouvert)", days: 45 },
      { label: "Assurance voyage (trek en altitude, snorkel)", days: 45 },
      { label: "Hostels (Gili, Sembalun, Labuan Bajo) + nuit à Bali la veille", days: 30 },
      { label: "e-visa d’entrée et taxe de Bali", days: 14, url: "https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/indonesie/" },
      { label: "Bateau rapide Padang Bai → Gili Trawangan", days: 7, url: "https://12go.asia" }
    ]
  }
};
