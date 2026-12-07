#!/usr/bin/env python3
"""Vérifie la fidélité du contenu aux sources (option B).
Règles : un élément sans note doit se retrouver mot pour mot dans les PDF de sources/ ;
tout passage entre « » doit être exact ; structure (9 niveaux, codes, entrées, sources) cohérente.
Usage : python3 outils/verifier.py [--rapport]   (--rapport écrit contenu/audits/<notion>.md)
Prérequis : python3, node, pdftotext (poppler : brew install poppler)."""
import glob,hashlib,json,os,re,shutil,subprocess,sys,unicodedata
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def norm(s):
    s=s.replace('’',"'").replace('‘',"'").replace('œ','oe').replace('Œ','oe').replace(' ',' ').replace(' ',' ')
    s=re.sub(r'-\n','',s).lower()
    s=''.join(c for c in unicodedata.normalize('NFD',s) if unicodedata.category(c)!='Mn')
    s=re.sub(r'[«»"“”]',' ',s); s=re.sub(r"[^a-z0-9=<>+×()/,;:.?' ]",' ',s.replace('\n',' '))
    return re.sub(r'\s+',' ',s).strip()
def corpus():
    if not shutil.which('pdftotext'): sys.exit("pdftotext introuvable : installez poppler (brew install poppler).")
    cache=os.path.join(R,'.cache'); os.makedirs(cache,exist_ok=True); parts=[]
    pdfs=glob.glob(os.path.join(R,'sources','*.pdf'))
    if not pdfs: sys.exit("Aucun PDF dans sources/ : voir sources/sources.md.")
    for p in pdfs:
        h=hashlib.sha256(open(p,'rb').read()).hexdigest()[:16]; c=os.path.join(cache,h+'.txt')
        if not os.path.exists(c):
            t=''
            for mode in (['-raw'],['-layout']):
                t+=subprocess.run(['pdftotext',*mode,p,'-'],capture_output=True,text=True).stdout+'\n'
            open(c,'w',encoding='utf-8').write(norm(t))
        parts.append(open(c,encoding='utf-8').read())
    return ' '.join(parts)
def charger():
    fs=[os.path.join(R,'contenu','_communs.js')]+sorted(f for f in glob.glob(os.path.join(R,'contenu','*.js')) if not os.path.basename(f).startswith('_'))
    js='\n'.join(open(f,encoding='utf-8').read() for f in fs)+'\nconsole.log(JSON.stringify({LEVELS,SOURCES,NOTIONS,SOURCES_DOCS}))'
    r=subprocess.run(['node','-'],input=js,capture_output=True,text=True)
    if r.returncode: sys.exit("Erreur de syntaxe dans contenu/ :\n"+r.stderr[-1500:])
    return json.loads(r.stdout)
RUB={'o':'Objectif','a':'À mémoriser','m':'Matériel','e':'Exemple','v':'Vigilance','p':'Culture'}
def main():
    D=charger(); LV=D['LEVELS']; src=corpus(); pb=[]; rapport='--rapport' in sys.argv
    srcns=src.replace(' ','')  # tolère les césures (« est-\nelle » → « estelle »)
    mf=os.path.join(R,'outils','verifies-a-la-main.txt')
    MAIN={norm(l).strip(' .') for l in open(mf,encoding='utf-8') if l.strip() and not l.startswith('#')} if os.path.exists(mf) else set()
    docs=[c['prog'] for c in D['SOURCES_DOCS']['cycles']]+[d for c in D['SOURCES_DOCS']['cycles'] for d in c['docs']]+D['SOURCES_DOCS']['autres']
    for d in docs:
        p=os.path.join(R,'sources',d['fichier'])
        if not os.path.exists(p): print(f"Attention : fichier absent dans sources/ : {d['fichier']}"); continue
        h=hashlib.sha256(open(p,'rb').read()).hexdigest()[:16]
        if h!=d['sha']: print(f"Attention : {d['titre']} a changé (empreinte {h} au lieu de {d['sha']}). Mettez à jour sa date et son empreinte dans contenu/_communs.js.")
    for n in D['NOTIONS']:
        nid=n['id']; nf=len(n['f']); ok=ex=da=0; lignes=[]
        if len(n['L'])!=len(LV): pb.append(f"{nid} : {len(n['L'])} niveaux au lieu de {len(LV)}")
        for nm,c in n['f']:
            if len(c)!=len(LV) or not set(c)<=set('0123'): pb.append(f"{nid} : codes invalides pour « {nm} »")
        for i,x in enumerate(n['L']):
            for k in RUB:
                for it in x.get(k,[]):
                    if k=='e':
                        s,t,g=it[0],it[1],it[2]; note=it[3] if len(it)>3 else None
                        if s not in D['SOURCES']: pb.append(f"{nid} {LV[i]} : source inconnue {s}")
                    else:
                        t,g=it[0],it[1]; note=it[2] if len(it)>2 else None
                    if any((not isinstance(v,int)) or v<0 or v>=nf for v in g): pb.append(f"{nid} {LV[i]} {RUB[k]} : entrée invalide {g}")
                    lieu=f"{nid} · {LV[i]} · {RUB[k]}"
                    if note is None:
                        ex+=1
                        if norm(t).strip(' .') not in src and norm(t).strip(' .').replace(' ','') not in srcns and norm(t).strip(' .') not in MAIN: pb.append(f"{lieu} : texte sans marque introuvable mot pour mot → {t[:90]}")
                    else: da+=1
                    for q in re.findall(r'«\s*(.*?)\s*»',t):
                        nq=norm(q).strip(' .,;:?')
                        if len(nq)>=8 and nq not in src: pb.append(f"{lieu} : citation non exacte « {q[:80]} »")
                    lignes.append((LV[i],RUB[k],t,'d’après' if note else 'Texte exact',note or ''))
        print(f"{nid} : {ex} textes exacts, {da} « d’après »")
        if rapport:
            md=f"# Audit de fidélité — {n['nom']}\n\nGénéré par outils/verifier.py. Sans marque = texte exact de la source ; « d’après » = abrégé ou reformulé (note affichée dans la page). Non listés : fil, bascules, entrées et codage, titres et synthèses (« Lecture proposée »).\n\n| Niveau | Rubrique | Texte | Statut | Note |\n|---|---|---|---|---|\n"
            md+=''.join(f"| {a} | {b} | {c.replace('|','/')} | {d} | {e} |\n" for a,b,c,d,e in lignes)
            os.makedirs(os.path.join(R,'contenu','audits'),exist_ok=True)
            open(os.path.join(R,'contenu','audits',nid+'.md'),'w',encoding='utf-8').write(md)
    if pb:
        print(f"\n{len(pb)} problème(s) :"); [print(' -',p) for p in pb]; sys.exit(1)
    print("Fidélité vérifiée : aucun écart.")
if __name__=='__main__': main()
