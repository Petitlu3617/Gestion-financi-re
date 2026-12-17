# Dépenses

Application web de suivi de budget, installable sur téléphone et ordinateur (PWA). Thème sombre, accent vert citron.

## Fonctionnalités

- **Tableau de bord** : dépenses, revenus et restant du mois, flux du mois (d'où vient l'argent et où il part), répartition en anneau par groupe, conseils, petits plaisirs, vacances de l'année et graphique sur douze mois.
- **Saisie** : dépenses (catégorie, sous-catégorie, libellé, imprévu), revenus rattachés au mois travaillé, charges fixes ajoutées automatiquement chaque mois.
- **Budget** : budget type par poste (dépenses obligatoires, abonnements et dons, argent de vie, imprévus, vacances, épargne), comparaison prévu / réel du mois et objectif 50/30/20 réglable.
- **Données** : sauvegarde et import JSON, export CSV pour Excel ou LibreOffice, remise à zéro.
- **PWA** : installation sur Android et iOS, fonctionne hors connexion après la première ouverture.

## Données et confidentialité

Les données sont enregistrées uniquement dans le navigateur de l'appareil (`localStorage`). Il n'y a ni compte, ni serveur, ni synchronisation : rien n'est envoyé sur internet et rien n'est stocké dans ce dépôt. Pensez à télécharger une sauvegarde JSON régulièrement ; elle sert aussi à passer les données d'un appareil à l'autre.

## Installation

1. Ouvrir l'adresse GitHub Pages du dépôt dans Chrome (Android) ou Safari (iPhone).
2. Android : menu ⋮ → « Installer l'application ». iPhone : Partager → « Sur l'écran d'accueil ».

## Publication

Chaque envoi sur la branche `main` déploie le site sur GitHub Pages (workflow `.github/workflows/deploy-pages.yml`). Après une modification de `index.html`, augmenter le numéro de `CACHE` dans `sw.js` pour que les appareils récupèrent la nouvelle version.
