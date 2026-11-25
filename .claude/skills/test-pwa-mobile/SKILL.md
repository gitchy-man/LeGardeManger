---
name: test-pwa-mobile
description: Procédure de test manuel de la PWA sur les téléphones de l'utilisateur (Android et iPhone) : installation, plein écran, hors ligne, export/import JSON, vérification des données. À utiliser avant une mise en ligne (push sur main, fin d'étape du plan) ou quand l'utilisateur dit vouloir tester l'appli sur son téléphone. Ne sert pas pour les tests automatisés seuls (npm test, npm run test:e2e).
---

# Test manuel de la PWA sur téléphone

Tu guides l'utilisateur pendant qu'il teste sur ses téléphones. C'est lui qui manipule : donne
une section à la fois, attends son retour, note les résultats. Ne fais aucun commit ni push.

**Règle absolue : l'utilisateur a de vraies données sur ses téléphones.** Aucune étape qui efface
des données (section 5) ne commence avant un export vérifié.

## 0. Préparation (sur l'ordinateur)

1. `npm test` puis `npm run test:e2e`. En cas d'échec, s'arrêter : on ne teste pas à la main
   une version qui échoue déjà en automatique.
2. Lire la version dans `package.json` et l'étape en cours dans `docs/PLAN.md` (colonne « Test »).
   En déduire ce qui est nouveau à vérifier en plus de cette procédure.
3. Où tester :
   - **Test complet = version en ligne** (https://gitchy-man.github.io/LeGardeManger/), après le
     push et la fin du workflow de déploiement (`gh run list --limit 1`). Le service worker exige
     HTTPS : installation et hors ligne ne se testent pas autrement.
   - Avant le push, seulement pour l'affichage : `npm run build` puis `npx vite preview --host`,
     ouvrir l'adresse réseau sur le téléphone (même Wi-Fi). Sans service worker, sauter les
     sections 1, 3 et 4.
4. Rappeler à l'utilisateur de vérifier en bas de l'écran des listes que la **version affichée**
   est bien la nouvelle (sinon : fermer complètement l'appli et la rouvrir, la mise à jour est
   automatique au lancement suivant).

## 1. Installation

- **Android (Chrome)** : menu ⋮ → « Installer l'application » (ou « Ajouter à l'écran d'accueil »).
- **iPhone (Safari)** : bouton Partager → « Sur l'écran d'accueil ».

À vérifier : icône correcte et nette, nom « Garde-Manger » sous l'icône, l'appli s'ouvre depuis
l'icône. Si elle est déjà installée, ne pas désinstaller : vérifier seulement la mise à jour (0.4).

## 2. Plein écran et affichage

- Pas de barre d'adresse ; barre d'état de la couleur du thème (vert).
- Rien de caché sous l'encoche ou la barre du bas (iPhone surtout).
- Toucher un champ de saisie : **pas de zoom** automatique (iPhone).
- Boutons et cases faciles à toucher au pouce ; pas de défilement horizontal.
- Rotation paysage puis retour : rien de cassé.
- Navigation : listes → une liste → retour ; Historique ; Sauvegarde ; bouton retour Android.

## 3. Hors ligne

Ouvrir l'appli une fois en ligne, la fermer complètement, puis **mode avion** :

1. Rouvrir depuis l'icône : l'appli se charge (pas de page d'erreur du navigateur).
2. Ajouter un article, cocher, décocher, cocher à nouveau.
3. « Courses terminées » : les articles cochés partent dans l'historique ; « Annuler » juste après
   fonctionne.
4. Fermer complètement, rouvrir toujours en mode avion : tout est conservé.
5. Désactiver le mode avion : rien ne change, rien ne disparaît.

Utiliser une liste ou des articles de test (par ex. « Test ») pour ne pas polluer l'historique réel,
puis les supprimer à la fin.

## 4. Export

Depuis l'**appli installée** (sur iPhone, ses données sont séparées de celles de Safari) :
Sauvegarde → « Exporter mes données ».

- Noter le résumé affiché « Sur ce téléphone : N listes, N articles, N séances ».
- Android : le fichier arrive dans Téléchargements. iPhone : la feuille de partage propose
  « Enregistrer dans Fichiers ».
- Vérifier que le fichier existe et n'est pas vide (l'ouvrir dans Fichiers, ou se l'envoyer
  sur l'ordinateur ; je peux alors en vérifier le contenu).

## 5. Aller-retour export → vider → import (seulement si l'étape le demande)

Ne commencer qu'après la section 4 réussie, fichier vérifié et **copié ailleurs que sur le
téléphone** (ordinateur, mail). Demander confirmation explicite à l'utilisateur avant de vider.

- Vider : Android : Paramètres Chrome → Paramètres des sites → données du site → effacer
  (ou désinstaller l'appli). iPhone : supprimer l'icône de l'écran d'accueil efface ses données,
  puis réinstaller (section 1).
- Vérifier que l'appli est bien vide.
- Sauvegarde → « Importer une sauvegarde » → choisir le fichier.
- Le message doit annoncer ce qui est ajouté ; le résumé doit retrouver les mêmes nombres qu'à
  l'export.
- Réimporter le même fichier : « Rien à ajouter : ces données sont déjà là. »

## 6. Vérification des données

Comparer avec ce qui était là avant le test :

- mêmes listes, mêmes articles, notes conservées (« x2 », « bio »…), coches à leur place ;
- historique : séances par date, vue par produit, aucune séance en double ;
- pas d'article en double dans une liste (même produit écrit avec une autre casse ou accent).

## 7. Bilan

Faire un tableau par téléphone (Android / iPhone) × section : OK, KO, non testé — avec, pour
chaque KO, ce que l'utilisateur a vu exactement.

- Tout OK sur les deux téléphones : proposer (sans le faire d'office) de passer l'étape à « fait »
  dans `docs/PLAN.md` et de mettre le ✅ dans `CLAUDE.md`.
- Un KO : ne rien marquer ; proposer d'écrire d'abord un test qui reproduit le problème
  (unitaire ou Playwright), puis la correction.
