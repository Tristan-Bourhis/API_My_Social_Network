# API My Social Network

## Contexte
Facebook lance un nouveau service social centré sur l'organisation d'événements, la vie de groupe et les interactions autour de ces événements. L’objectif de ce projet est de concevoir et livrer une API REST complète et cohérente qui respecte les besoins fonctionnels, tout en proposant des mécanismes clairs lorsque les spécifications sont incomplètes.

L’API doit :
- Couvrir la gestion des utilisateurs, groupes, événements, discussions, albums, sondages et billetterie.
- Intégrer des fonctionnalités bonus (shopping list, covoiturage) lorsque activées par l’organisateur.
- Valider strictement les entrées.
- Garantir l’unicité de certaines données métier.

## Objectifs fonctionnels
### Utilisateurs
- Définition d’attributs de base (identité et contact).
- Unicité stricte sur l’email.

### Groupes
- Types de groupe : `public`, `private`, `secret`.
- Paramètres configurables : description, icône, photo de couverture, permissions de publication et de création d’événements.
- Un groupe possède des membres et est géré par un ou plusieurs administrateurs.

### Événements
- Créés par un ou plusieurs organisateurs.
- Plusieurs participants possibles.
- Peut être lié à un groupe.
- Peut activer des options : partage social, shopping list, covoiturage, billetterie.

### Fils de discussion et messages
- Un fil de discussion est lié à un groupe OU un événement, jamais les deux.
- Les messages peuvent être des réponses à d’autres messages.

### Albums photo
- Un album est associé à un événement.
- Les photos sont publiées par des participants.
- Les photos peuvent être commentées.

### Sondages
- Un événement peut avoir plusieurs sondages.
- Chaque sondage contient une ou plusieurs questions.
- Chaque question propose plusieurs choix, un seul peut être sélectionné.
- Un participant peut répondre à chaque question une seule fois.

### Billetterie
- Optionnel, uniquement pour certains événements publics.
- L’organisateur crée un ou plusieurs types de billets (nom, montant, quantité).
- Une personne extérieure ne peut acheter qu’un seul billet par événement.

### Bonus
- Shopping list : chaque item est unique par événement.
- Covoiturage : enregistrement de trajets avec contraintes de départ et de places.

## Fonctionnement général de l’API
- API REST JSON, construite avec Express et MongoDB (Mongoose).
- Validation stricte via Zod sur les endpoints de création et mise à jour.
- Gestion centralisée des erreurs et des validations.
- Préfixe de base : `/api`.

## Modèle de données (résumé)
- User : identité, email unique, téléphone, avatar.
- Group : nom, type, admins, membres, paramètres.
- Event : nom, dates, lieu, visibilité, organisateurs, participants, options.
- Thread : lié à `groupId` ou `eventId`.
- Message : lié à un thread, auteur, contenu, réponse possible.
- Album : lié à un événement.
- Photo : liée à un album et un événement, auteur, URL.
- PhotoComment : photo, auteur, contenu.
- Poll : événement, titre, créateur.
- PollQuestion / PollChoice / PollResponse : structure hiérarchique avec réponse unique par participant.
- TicketType : événement, nom, prix, quantité.
- TicketPurchase : type, acheteur, date d’achat.
- ShoppingItem : événement, utilisateur, item unique, quantité, heure d’arrivée.
- CarpoolRide : événement, conducteur, lieu/heure de départ, prix, places, détour max.

## Validation et règles métier
- Validation des entrées via Zod.
- ObjectId obligatoire pour les références.
- Unicités appliquées côté base :
  - Email utilisateur.
  - Réponse unique par question et participant.
  - Achat unique par email et événement.
  - Shopping item unique par événement.
- Un thread doit avoir `groupId` OU `eventId`.

## Gestion des erreurs
- 400 : validation ou identifiant invalide.
- 409 : violation d’unicité.
- 500 : erreur interne non prévue.

## Documentation des endpoints (POSTMAN)
https://documenter.getpostman.com/view/49047857/2sBXc8pPNx

## Lancer le projet
### Prérequis
- Node.js
- MongoDB en local

### Installation
```bash
npm install
```

### Configuration
Copier le fichier d’exemple d’environnement :
```bash
cp .env.example .env
```
Puis ajuster :
- `MONGODB_URI`
- `PORT` (optionnel)

### Démarrage
```bash
npm run dev
```

### Tests
```bash
npm test
```

## Structure du projet
- `src/app.js` : configuration Express et middlewares.
- `src/server.js` : bootstrap serveur + connexion DB.
- `src/routes/` : routes par ressource.
- `src/controllers/` : logique métier par ressource.
- `src/models/` : schémas Mongoose.
- `src/validators/` : schémas Zod.
- `src/middleware/` : validation et gestion d’erreurs.
- `tests/` : tests d’intégration.

## Notes de conception
- Les endpoints CRUD suivent une logique REST claire.
- Les options d’événement (shopping, covoiturage, billetterie) sont activables via les attributs dédiés de l’événement.
- La cohérence globale repose sur une validation stricte et des règles d’unicité en base.
