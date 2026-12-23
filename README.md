# Éclosion — application web personnelle

Version V3, basée sur la V2 bleu et corail, conçue uniquement pour un écran de téléphone. Ajoute les projets, deux nouveaux exercices de pause et les messages non envoyés. Les affirmations restent accessibles depuis l’accueil ; la bibliothèque audio est retirée.

La V3 conserve la clé de stockage de la V2. Une mise à jour au même URL GitHub Pages et dans le même navigateur conserve les anciennes données. Fais d’abord une sauvegarde JSON dans Réglages : changer d’adresse, de navigateur ou effacer les données du site peut entraîner une perte des données.

## Publier gratuitement sur GitHub Pages

1. Crée un dépôt GitHub nommé `eclosion` (public pour GitHub Free).
2. Décompresse le fichier ZIP puis dépose **tous les fichiers** à la racine du dépôt. Le fichier `index.html` doit être directement à la racine.
3. Dans les paramètres du dépôt : **Settings → Pages → Build and deployment → Deploy from a branch**.
4. Choisis la branche `main` et le dossier `/(root)`, puis **Save**.
5. Ouvre l'URL de publication affichée dans Pages, avec Safari sur l'iPhone.
6. Appuie sur **Partager → Sur l'écran d'accueil**, puis ajoute l'icône.

Une connexion est nécessaire au premier chargement. Après celui-ci, le service worker met en cache les ressources principales pour un usage hors ligne lorsque Safari le permet. La synthèse vocale dépend du téléphone.

## Données

Le code et le site peuvent être publics sur GitHub Pages, mais les informations que tu saisis restent dans le stockage local du navigateur, sans synchronisation ni chiffrement. Exporter une sauvegarde dans les réglages permet de conserver une copie. Ne dépose jamais une sauvegarde contenant tes informations personnelles dans GitHub.
