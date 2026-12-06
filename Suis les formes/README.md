# Suis et reste dans les formes

Jeu multi-utilisateurs en une seule page HTML, sans dépendance ni installation.

Suivez la forme à l’écran avec la souris ou avec vos mains devant la caméra. La forme bouge, tourne, change de taille et se transforme (rond, carré, rectangles, œil, triangle, étoile, losange). Si vous sortez de la forme, une batterie stridente retentit et le cadre clignote en bleu.

## Jouer en ligne (GitHub Pages)

1. Créez un dépôt GitHub et ajoutez-y `index.html`, `README.md` et `.nojekyll`.
2. Dans **Settings → Pages**, choisissez **Deploy from a branch**, la branche `main` et le dossier `/ (root)`.
3. Après une minute, le jeu est disponible sur `https://<votre-nom>.github.io/<nom-du-depot>/`.

La caméra demande une connexion HTTPS, ce que GitHub Pages fournit.

## Jouer en local

Ouvrez `index.html` dans un navigateur. Pour la caméra, lancez plutôt un petit serveur local : `python3 -m http.server`, puis ouvrez `http://localhost:8000`.

## Contrôles

- **Souris ou doigt** : joueur 1.
- **Caméra** : deux zones de mouvement (moitié gauche et moitié droite de l’image) servent de joueurs 2 et 3. La détection repose sur le mouvement, pas sur la reconnaissance de la main : bougez les mains devant un fond fixe.
- **Arrêter** : met fin à la partie, coupe la caméra et affiche les scores.
