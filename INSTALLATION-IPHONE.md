# Mettre l'appli sur votre iPhone

L'appli est un petit site web. On l'héberge gratuitement sur **GitHub Pages**,
puis on l'ajoute à l'écran d'accueil de l'iPhone. Vos données ne vont **jamais** sur GitHub :
seul le code y est, les données restent dans le téléphone.

## 1. Créer le dépôt sur GitHub (5 min, une seule fois)

1. Connectez-vous sur https://github.com
2. En haut à droite : **+** > **New repository**.
3. Nom : `suividiete`. Cochez **Public** (obligatoire pour GitHub Pages gratuit). Ne cochez rien d'autre.
   Cliquez **Create repository**.
4. Sur la page qui s'affiche, cliquez le lien **uploading an existing file**.
5. Dans le Finder, ouvrez le dossier `SuiviDiete`, sélectionnez **tout son contenu**
   (Cmd+A : `index.html`, `manifest.webmanifest`, `sw.js`, `.nojekyll`, les dossiers `css`, `js`, `icons`…)
   et glissez-le dans la page GitHub. Les images `apercu-*.png` ne sont pas nécessaires.
   Astuce : pour voir le fichier caché `.nojekyll` dans le Finder, faites Cmd+Shift+point.
6. En bas, cliquez **Commit changes**.

## 2. Activer GitHub Pages

1. Dans le dépôt : **Settings** (onglet en haut) > **Pages** (menu de gauche).
2. *Source* : **Deploy from a branch**. *Branch* : **main**, dossier **/ (root)**. **Save**.
3. Attendez 1 à 2 minutes et rechargez la page : l'adresse apparaît en haut,
   du type `https://VOTRE-NOM.github.io/suividiete/`.

## 3. Installer sur l'iPhone

1. Sur l'iPhone, ouvrez cette adresse dans **Safari** (pas Chrome).
2. Touchez le bouton **Partager** (carré avec une flèche), puis **Sur l'écran d'accueil**, puis **Ajouter**.
3. L'icône verte « Suivi Diète » apparaît. Ouvrez toujours l'appli **par cette icône** :
   les données saisies dans Safari et celles de l'icône ne sont pas les mêmes.

L'appli fonctionne ensuite **sans Internet**.

## Mettre à jour l'appli plus tard

Quand le code change : sur GitHub, ouvrez le dépôt > **Add file** > **Upload files**, glissez les fichiers
modifiés, **Commit changes**. Sur l'iPhone, fermez et rouvrez l'appli (deux fois si besoin) :
la nouvelle version se charge, **vos données sont conservées**.

## Sauvegarde

Les données sont effacées si vous supprimez l'icône de l'écran d'accueil.
Dans **⚙︎ > Sauvegarder toutes mes données**, vous pouvez enregistrer un fichier de sauvegarde
(dans Fichiers, iCloud Drive ou par mail) et le restaurer plus tard.
