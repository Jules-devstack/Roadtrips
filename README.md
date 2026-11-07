# Roadtrips de mai

Site statique qui présente trois roadtrips backpacker de 10 jours en mai (Pérou, Nord Vietnam, Indonésie) : itinéraire jour par jour, carte, hostels, transports, budget et classement.

## Structure

- `index.html` : modèle de page (adresses `/perou`, `/perou/jour-3`…)
- `tools/build.mjs` : génère `dist/` avec une page par voyage et par jour (titre, description et image d’aperçu pour le partage). Lancé par Netlify à chaque mise à jour ; en local : `node tools/build.mjs`
- `js/data-planning.js` : montants du budget interactif et liste des réservations
- `css/styles.css` : styles
- `js/data-*.js` : contenu de chaque voyage (à modifier pour changer le texte, les hostels, les prix…)
- `js/app.js` : affichage des pages et des cartes
- `vendor/leaflet/` : bibliothèque de cartes Leaflet 1.9.4 (fonds de carte OpenStreetMap et OpenTopoMap, sans clé d'API)
- Photos : fichiers Wikimedia Commons référencés par leur nom (`hero` par voyage, `image` par jour) ; l'auteur et la licence sont récupérés automatiquement

## Modifier un voyage

Ouvre le fichier `js/data-<voyage>.js`. Chaque jour contient : `title`, `summary`, `stops` (points de la carte avec latitude/longitude), `schedule` (programme), `activities`, `sleep` (hébergements), `transport` et `tips`.

## Déploiement

Hébergé sur Netlify : `node tools/build.mjs` puis publication du dossier `dist/`. Les photos passent par le CDN d’images de Netlify (`/.netlify/images`).
