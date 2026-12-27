#!/usr/bin/env python3
"""Met à jour les numéros de version (?v=...) des fichiers du dossier assets.

Le numéro est calculé sur le contenu du fichier : il change si, et seulement si,
le fichier change. Les navigateurs ne gardent donc jamais une ancienne version.

    python3 outils/versions.py            met les fichiers à jour
    python3 outils/versions.py --verifier signale un oubli, sans rien modifier
"""
import hashlib
import re
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
verifier = '--verifier' in sys.argv[1:]
contenus, retard, absents = {}, [], []


def version(fichier):
    # Le retrait des retours chariot donne le même numéro sous Windows et sous Linux.
    brut = contenus.get(fichier) or fichier.read_bytes()
    if fichier.suffix in {'.css', '.js'}:
        brut = brut.replace(b'\r\n', b'\n')
    return hashlib.sha256(brut).hexdigest()[:10]


def traiter(page, motif):
    avant = page.read_bytes()

    def remplacer(m):
        cible = page.parent / m[2].decode()
        if not cible.is_file():
            absents.append(f'{page.name} : {m[2].decode()}')
            return m[0]
        return m[1] + m[2] + b'?v=' + version(cible).encode() + m[3]

    apres = re.sub(motif, remplacer, avant)
    contenus[page] = apres
    if apres != avant:
        retard.append(str(page.relative_to(RACINE)))
        if not verifier:
            page.write_bytes(apres)


# Les CSS d'abord : leur numéro dépend de celui des polices et des images qu'elles citent.
for css in sorted((RACINE / 'assets').glob('*.css')):
    traiter(css, rb"""(url\(['"]?)(?!data:|https?:|#)([^'")?]+)(?:\?v=\w*)?(['"]?\))""")
for html in sorted(RACINE.glob('*.html')):
    traiter(html, rb"""((?:src|href)=")(assets/[^"?#]+)(?:\?v=\w*)?(")""")

if absents:
    sys.exit('Fichiers introuvables :\n' + '\n'.join(absents))
if retard:
    print(('Versions à mettre à jour : ' if verifier else 'Versions mises à jour : ') + ', '.join(retard))
    sys.exit(1 if verifier else 0)
print('Toutes les versions sont à jour.')
