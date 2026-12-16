# Suivi Diète

Appli web (PWA) de suivi diététique, pensée pour l'iPhone. Les données restent sur l'appareil.

## Lancer l'appli sur le Mac

1. Ouvrir ce dossier dans VS Code (Fichier > Ouvrir le dossier…).
2. Installer l'extension **Live Server** (icône Extensions à gauche, chercher « Live Server » de Ritwick Dey).
3. Clic droit sur `index.html` > **Open with Live Server**. L'appli s'ouvre dans le navigateur.
4. Pour la voir en format iPhone : dans Safari, menu Développement > Passer en mode conception adaptative ;
   dans Chrome, Cmd+Option+I puis l'icône téléphone. (Sans ça, elle s'affiche déjà dans une colonne de la largeur d'un iPhone.)

## Organisation du code

| Fichier | Rôle |
|---|---|
| `index.html` | Structure de la page (en-tête + zone où les pages s'affichent) |
| `css/style.css` | Apparence (couleurs, tailles, mode sombre automatique) |
| `js/foods.js` | Petite base d'aliments et de boissons (valeurs moyennes pour 100 g / 100 ml, inspirées de Ciqual) |
| `js/util.js` | Petites fonctions : dates, formatage des nombres |
| `js/store.js` | Les données : objectifs, saisies, pas, sommeil (enregistrées dans le navigateur) |
| `js/app.js` | Les pages et la navigation |
| `sw.js` | Fonctionnement hors ligne |
| `manifest.webmanifest`, `icons/` | Nom et icône quand l'appli est ajoutée à l'écran d'accueil |

## Avancement

- [x] Étape 2 : accueil, objectifs, barres de progression, pas, sommeil (avec choix du jour)
- [x] Étape 3 : saisie aliments (5 repas, favoris ⭐, plus utilisés, recherche, repas types, création manuelle) et boissons (contenances)
- [x] Étape 4 : bilan jour / 7 jours, export CSV entre deux dates, sauvegarde / restauration complète
- [ ] Mise en ligne et installation sur iPhone : voir `INSTALLATION-IPHONE.md`
