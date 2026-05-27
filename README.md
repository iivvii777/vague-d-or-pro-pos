# Vague d'Or Pro POS (Expo + React Native + Socket.io)

Application restaurant multi-rôles (serveur, cuisine, bar, caisse) avec thème sombre & doré premium.

## Structure
- `screens/` : écrans métier
- `components/` : composants UI réutilisables
- `data/` : données mock (utilisateurs + menu)
- `navigation/` : navigation React Navigation
- `services/` : logique temps réel / routage commandes
- `backend/` : serveur Socket.io + stockage mock

## Lancer
1. Installer les dépendances : `npm install`
2. Lancer le backend temps réel : `node backend/server.js`
3. Lancer l'app Expo : `npm run start`

## Logique métier auto
- Boissons ➜ Bar
- Repas / autres ➜ Cuisine
- Total ➜ Caisse

Implémenté dans `services/orderLogic.js` puis diffusé en temps réel via Socket.io.
