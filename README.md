# Continuum des apprentissages en mathématiques, de la PS à la 6e

Page interactive qui suit chaque notion de mathématiques de la petite section à la 6e, d’après les programmes (cycles 1, 2, 3) et les documents d’accompagnement en vigueur.

Page publiée : https://arnaud-lierville.github.io/continuum-maths-PS-6e/

## Organisation

| Dossier | Contenu |
|---|---|
| `contenu/` | `_communs.js` (niveaux, sources, domaines, notions prévues) et un fichier par notion (`entiers.js`…) ; `audits/` : rapports de fidélité générés |
| `code/` | `app.js` (comportement), `style.css`, `icons.js` (Lucide, licence ISC), gabarits HTML |
| `outils/` | `build.py` (assemble la page), `verifier.py` (fidélité aux sources), `couverture.py` (objectifs non repris), `hooks/pre-commit` |
| `sources/` | PDF officiels (non versionnés) et `sources.md` (liste, empreintes, liens éduscol) |
| `docs/` | `index.html`, la page produite, publiée par GitHub Pages |
| `archives/` | continuum CM1–2de d’origine |

## Règles de rédaction (option B)

- Sans marque : texte repris mot pour mot de la source. Tout ce qui est entre « » est une citation exacte.
- `d’après` : texte abrégé ou reformulé ; la note dit ce qui a été fait.
- « Lecture proposée » : fil, bascules, entrées et codage, titres et synthèses.

Format d’un élément dans `contenu/<notion>.js` : `["texte",[entrées],"note"?]` ; exemples : `["source","texte",[entrées],"note"?]`. Pas de note = texte exact.

## Commandes

```sh
python3 outils/build.py              # reconstruit docs/index.html
python3 outils/verifier.py --rapport # vérifie la fidélité, écrit contenu/audits/
python3 outils/couverture.py --rapport # liste les objectifs des programmes non repris, écrit contenu/audits/couverture.md
```

Prérequis : Python 3, Node.js, `pdftotext` (`brew install poppler`). Le hook `pre-commit` lance ces commandes et refuse un commit si un texte sans marque n’est pas exact ; le contrôle de couverture est informatif et ne bloque pas.
