# Éclosion — application web personnelle

Version conçue pour un écran de téléphone, sans abonnement et avec des données locales.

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
