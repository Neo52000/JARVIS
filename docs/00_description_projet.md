# Description du projet — Hologram OS / Jarvis Display

## Résumé
Hologram OS est une plateforme logicielle destinée à piloter, superviser et faire évoluer un parc de ventilateurs holographiques LED 3D.

Le projet a trois objectifs :

1. **Piloter les devices holographiques**
   - remonter leur statut
   - suivre leur version
   - envoyer des états et des animations
   - préparer les mises à jour OTA

2. **Gérer le contenu holographique**
   - packs d’animations
   - mapping état → animation
   - releases
   - déploiements

3. **Poser les bases d’un produit SaaS**
   - console admin web
   - gestion de parc
   - supervision temps réel
   - futur multi-organisation

## Cas d’usage principaux
- vitrine commerciale
- animation événementielle
- borne immersive
- assistant visuel type Jarvis
- démonstration technologique en magasin, salon, musée ou agence

## Ce que contient ce dépôt
- une **console web admin** en Next.js
- un **device bridge** FastAPI pour heartbeat / WebSocket / check OTA
- un **runtime device simulé**
- un **socle Supabase** pour les données métier
- une **structure prête à pousser sur GitHub**

## Ce que le dépôt permet déjà
- lister des devices depuis Supabase
- créer un device
- écrire des audit logs
- visualiser un monitoring temps réel simple
- simuler un moteur d’état Jarvis
- simuler un runtime device

## Ce que le dépôt ne fait pas encore complètement
- auth Supabase finalisée
- RLS complète
- upload réel des assets holographiques
- releases / deployments complets
- OTA complet avec checksum et rollback
- player réel spécifique à un modèle précis de ventilateur holographique

## Vision produit
À terme, Hologram OS peut devenir :
- un OS pour hologram fans
- une console SaaS de gestion de parc
- une plateforme de contenu holographique
- un futur assistant visuel immersif
