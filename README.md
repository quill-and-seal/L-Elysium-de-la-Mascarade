# L'Élysium de la Mascarade

Site de référence en français pour *Vampire : La Mascarade*, 1re édition, 3e édition, V20 et V5 : règles, clans, disciplines, société, outils de Conteur et créateur de personnage.

Site statique, sans étape de construction : ouvrez `index.html` dans un navigateur.

- `*.html` : une page par thème. L'attribut `data-for="1 3 20 5"` indique les éditions concernées par un passage.
- `assets/donnees.js` : clans, disciplines, traits et coûts. La V20 (clé `20`) part des données de la 3e édition : ses différences sont dans le bloc « V20 », à la fin du fichier. Une correction ici met à jour les pages Clans et Disciplines et le créateur.
- `assets/createur.js`, `assets/createur.css` : créateur, expérience et fiche.
- `table.html`, `assets/table.js`, `assets/table.css` : codes de table du MJ, livres, générations et année de campagne. Le code contient les choix du MJ, rien n'est envoyé sur un serveur. L'ordre des listes `E.livres` et `ORDRE` fait partie du code : on ajoute à la fin, on ne déplace rien.
- `assets/carte.js`, `assets/carte.css`, `assets/carte-monde.js` : carte du monde de la page politique et du code de table. Chaque lieu de `E.lieux` y a son point, placé par `lat` et `lon`. Fond : Natural Earth, domaine public.
- `pnj.html`, `assets/pnj.js`, `assets/pnj.css` : fiche de PNJ pour le MJ. `assets/pnj-officiels.js` contient les personnages de Chicago, avec les valeurs de la 1re édition ; `depuis()` les adapte aux autres éditions.
- `assets/foundry.js` : export des fiches vers Foundry VTT. La V5 vise le système `wod5e` 5.3.29 (acteurs vampire, ghoul, mortal), les autres éditions le système `worldofdarkness` 7.7.1 (acteur PC). `createur.js` et `pnj.js` lui passent la même description du personnage. Si un système change de format, tout se corrige dans ce fichier.
- `monde.html`, `assets/monde.js`, `assets/monde.css` : situation politique par lieu et par année. La liste `E.lieux` suit la même règle : on ajoute à la fin, la place sert de numéro dans le code de table.
- `assets/app.js`, `assets/style.css` : choix d'édition, filtres, lanceur de dés, habillage.
- `outils/versions.py` : à lancer après chaque modification d'un fichier de `assets/` (`python3 outils/versions.py`). Il met à jour les numéros `?v=` pour que les navigateurs ne gardent pas une ancienne version. La publication le relance par sécurité.
- `.github/workflows/pages.yml` : publie le site sur GitHub Pages à chaque push sur `main`. Dans les réglages du dépôt, la source de Pages doit être « GitHub Actions ».

Site de fan non officiel. Vampire : La Mascarade et le Monde des Ténèbres sont des marques de Paradox Interactive AB. Polices sous licence SIL OFL, html-to-image sous licence MIT (voir les fichiers `LICENCE-*`).
