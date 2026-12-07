#!/usr/bin/env python3
"""Assemble la page : code/ + contenu/ -> docs/index.html
Usage (depuis la racine du dépôt) : python3 outils/build.py"""
import glob,os,sys
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def lire(p): return open(os.path.join(R,p),encoding='utf-8').read()
tete=lire('code/gabarit-tete.html')
tete=tete[:tete.index('</style>')]+lire('code/style.css')+'\n</style>\n</head>\n'
notions=sorted(f for f in glob.glob(os.path.join(R,'contenu','*.js')) if not os.path.basename(f).startswith('_'))
js=lire('contenu/_communs.js')+'\n'+'\n'.join(open(f,encoding='utf-8').read() for f in notions)+'\n'+lire('contenu/_plan.js')+'\n'+lire('code/icons.js')+'\n'+lire('code/app.js')
html=tete+lire('code/gabarit-corps.html')+'\n<script>\n'+js+'</script>\n</body>\n</html>\n'
os.makedirs(os.path.join(R,'docs'),exist_ok=True)
open(os.path.join(R,'docs','index.html'),'w',encoding='utf-8').write(html)
print(f"docs/index.html : {len(notions)} notion(s), {len(html)//1024} Ko")
