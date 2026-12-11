[English](README.en.md)

# API pour le service en salle d'un restaurant (Ogodo)

API REST en couches (routes, contrôleurs, services, modèles, middlewares, gestion d'erreurs HTTP) pour le personnel, les tables, le menu et les commandes d'un restaurant.

## Contexte

- **Cours** : Microservices Web
- **Session** : Automne 2026
- **Établissement** : Collège Ahuntsic (AEC Programmation web)

## Fonctionnalités

- Gestion du personnel (création, lecture, mise à jour, suppression)
- Gestion des tables (disponibilité, réservation)
- Gestion du menu (catégories, items)
- Gestion des commandes (création, suivi, modification)
- Authentification et autorisation (middleware `identifierStaff`)
- Gestion centralisée des erreurs HTTP (`HttpError`, `errorsHandler`)

## Technologies

- Node.js
- Express
- JavaScript (ES modules)
- Vitest (tests)
- Architecture en couches (routes → contrôleurs → services → modèles)

## Lancer le projet

```bash
npm install
npm start
```

Tests :
```bash
npm test
```

Le code est à la racine du dépôt (pas de dossier `code/`).

## Structure

- `src/controleurs/` — contrôleurs (lister, trouver, creer)
- `src/data/` — seed (données de départ)
- `src/errors/` — gestion d'erreurs HTTP
- `src/middlewares/` — middlewares (errorsHandler, identifierStaff)
- `src/modeles/` — modèles (Items, Orders, Staff, Tables)
- `src/services/` — services métier (listerItems, trouverItems, validerItems, etc.)

## Licence

MIT (voir LICENSE)

## Auteur

William Duplessis