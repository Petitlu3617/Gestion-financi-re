# Linfa

Linfa (« sève » en italien) est une application web de suivi de budget, installable sur téléphone et ordinateur (PWA). Thème clair « Forêt » (fond gris-vert, accent vert sapin).

## Fonctionnalités

- **Tableau de bord** : reste à vivre jusqu'à la prochaine paie (et par jour), prélèvements à venir, limites du mois qui approchent (80 % et plus), flux du mois, répartition, conseils, petits plaisirs, vacances et graphique sur douze mois.
- **Saisie** : dépenses (catégorie, sous-catégorie, photo du ticket, montant en devise étrangère converti en euros), revenus, charges fixes mensuelles, trimestrielles, annuelles ou tous les 2 ans avec jour de prélèvement et échéances courantes en un geste, avances entre proches et remboursements.
- **Budget** : budget type par poste, revenus sur 6 mois (revenus irréguliers), répartition 50/30/20, carte « Mes objectifs » qui réunit limites par catégorie (alertes à 80 % et 100 %), projets d'épargne, objectifs de l'année et objectif final, coût annuel des charges et abonnements.
- **Réglages** : jour de paie, sauvegarde et import JSON (avec rappel et envoi vers Drive ou mail), import de relevés bancaires CSV ou OFX avec doublons repérés, export CSV, verrouillage par code et empreinte, remise à zéro.
- **Leçons** : fiches de gestion, calcul des frais kilométriques au barème fiscal, poids des crédits.
- **Rappels** : notification 2 jours avant un prélèvement (à l'ouverture de l'appli, et en arrière-plan quand Chrome le permet pour l'appli installée).
- **Langues** : français, anglais, chinois, hindi, espagnol, arabe (de droite à gauche), bengali, portugais, russe, indonésien et italien, avec dates et nombres au format de chaque langue. Les traductions sont dans `i18n/` (une clé = le texte français).
- **Pays et monnaie** : choisis au premier lancement (proposés d'après le téléphone) et modifiables dans Réglages. Tous les montants suivent la monnaie. Hors de France, les contenus propres à la France (Livret A, PEA, barème kilométrique, règle des 35 %, échéances françaises) laissent place à des versions neutres.
- **Tri du ticket** : pour les courses, chaque article lu sur la photo est rangé en Nécessaire, Plaisir, Hygiène et entretien ou Alcool, puis une dépense est créée par sorte. Ce qui n'est pas reconnu reste dans Nécessaire, le total est toujours celui du ticket et les corrections sont retenues. Première version : à affiner avec de vrais tickets.
- **Captures d'écran de la banque** : sans fichier CSV, Linfa lit les opérations sur des captures (jusqu'à 12), sans réglage par banque, et écarte celles déjà notées. Lecture sur l'appareil. À affiner avec de vraies captures.
- **Dictée** (en français) : « 12,50 boulangerie hier », « 40 euros de courses chez Lidl dont 6 de bonbons » ; montant, date, nom et catégorie sont remplis, plusieurs dépenses à la fois sont possibles.
- **Apparence** : les 7 thèmes de Ferro (Forêt par défaut, Braise, Sable, Ciel, Bonbon, Espace, Amalfi) ou ses propres couleurs.
- **PWA** : installation sur Android et iOS, fonctionne hors connexion après la première ouverture.
- **Plusieurs comptes** : banque principale, carte Revolut, livrets… Chaque dépense, revenu, charge fixe ou virement est rattaché à un compte, et chacun a son solde attendu dans Mon compte. Un virement entre deux comptes à soi n'est saisi qu'une fois.
- **Patrimoine** (onglet, collection `patrimoine`) : comptes, livrets, placements (PEA, assurance vie, PER… en France), crypto, or, immobilier, véhicules et prêts en cours. Patrimoine net du mois, évolution sur 24 mois, répartition, et rappel des montants à mettre à jour. Un compte courant ou un livret peut être relié à Mon compte pour se mettre à jour tout seul. Aucune connexion bancaire : tout est saisi à la main et reste sur l'appareil.
- **Crédits** : le reste dû baisse tout seul chaque mois, à partir de la mensualité, du taux et du jour, ou du tableau d'amortissement de la banque (PDF, scan ou photos, lus sur l'appareil avec pdf.js et Tesseract). Les colonnes sont retrouvées par le calcul (reste dû précédent − capital = reste dû), pas par leur titre. La mensualité peut être ajoutée aux charges fixes jusqu'à la fin du crédit.
- **Découvert** : quand le solde d'un compte (noté depuis la banque ou attendu) passe sous zéro, Mon compte affiche le découvert à combler et suit le rattrapage depuis le 1er ; un conseil le rappelle sur le Tableau. En début de mois, « Partir de ce solde » reprend le dernier solde du mois précédent.
- **Favoris** : dans l'ajout rapide, « Garder en favori » enregistre une dépense habituelle (plein, boulangerie, coiffeur…) qu'on redonne ensuite en un geste.
- **Raccourci** : un appui long sur l'icône de l'appli installée propose « Ajouter une dépense » (`?ajout=1`).
- **Ta pousse** : une plante sur le Tableau grandit à chaque mois terminé dans le vert (sorties sous les revenus, plafonds respectés) et recule d'un cran après un mois dans le rouge.
- **Bilan de l'année** (onglet Budget, et rappel sur le Tableau en décembre et en janvier) : revenus, dépenses, épargne et taux d'épargne en moyennes mensuelles comparées à l'année précédente, évolution année après année, catégories qui ont le plus bougé. Une année terminée est figée à sa première ouverture (collection `bilans`), recalculable à la demande.
- **Objectifs de l'année** (collection `objannee`) : montant à mettre de côté, taux d'épargne, plafond annuel d'une catégorie ou mois dans le vert. Ils repartent de zéro chaque 1er janvier (les charges fixes continuent) et peuvent être repris d'une année sur l'autre.
- **Objectif final** (`reglages/objfinal`) : grand objectif d'épargne sur plusieurs années, qui suit par défaut l'argent noté dans Patrimoine (au choix : tout le patrimoine net, ou seulement l'épargne notée), avec la date estimée au rythme des 12 derniers mois et l'effort mensuel pour l'atteindre en 3 ou 5 ans.
- **Aide** : bouton ? en haut pour le mode d'emploi (une carte par fonction), et visite de bienvenue en cinq écrans à la première ouverture (« Revoir la visite » dans Réglages ou dans le mode d'emploi).
- **Copies automatiques** : une copie par jour sur l'appareil (IndexedDB, 7 jours gardés, plus une copie avant chaque import ou restauration), restaurable depuis Réglages.

## Données et confidentialité

Politique de confidentialité : `privacy.html`. Les données sont enregistrées uniquement dans le navigateur de l'appareil (`localStorage`). Il n'y a ni compte, ni serveur, ni synchronisation : rien n'est envoyé sur internet et rien n'est stocké dans ce dépôt. Seule exception : pour une dépense en devise, l'appli demande le taux du jour de la BCE à api.frankfurter.dev (aucune donnée personnelle envoyée). Pensez à télécharger une sauvegarde JSON régulièrement ; elle sert aussi à passer les données d'un appareil à l'autre.

## Installation

1. Ouvrir l'adresse GitHub Pages du dépôt dans Chrome (Android) ou Safari (iPhone).
2. Android : menu ⋮ → « Installer l'application ». iPhone : Partager → « Sur l'écran d'accueil ».

## Publication

Chaque envoi sur la branche `main` déploie le site sur GitHub Pages (workflow `.github/workflows/deploy-pages.yml`). Après une modification de `index.html`, augmenter le numéro de `CACHE` dans `sw.js` pour que les appareils récupèrent la nouvelle version.
