#!/usr/bin/env python3
"""Contrôle de couverture : liste les objectifs d'apprentissage des trois programmes
qui ne sont repris dans aucune notion du continuum (texte exact ou proche).
Usage : python3 outils/couverture.py [--rapport]   (--rapport écrit contenu/audits/couverture.md)
Informatif : ne bloque pas le commit. Prérequis : ceux de verifier.py."""
import difflib,os,re,subprocess,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from verifier import R,norm,charger
NIV={1:[("avant 4 ans","PS"),("partir de 4 ans","MS"),("partir de 5 ans","GS")],
     2:[("Cours préparatoire","CP"),("Cours élémentaire première année","CE1"),("Cours élémentaire deuxième année","CE2")],
     3:[("Cours moyen première année","CM1"),("Cours moyen deuxième année","CM2"),("Sixième","6e")]}
def texte(f):
    return subprocess.run(['pdftotext','-layout',os.path.join(R,'sources',f),'-'],capture_output=True,text=True).stdout
def objectifs(c,t):
    """Renvoie [(niveau, rubrique, objectif)] extraits du texte -layout d'un programme."""
    out=[];niv=None;rub="";lines=t.split('\n');i=0
    while i<len(lines):
        ln=lines[i];s=ln.strip()
        for k,v in NIV[c]:
            if (s.startswith(k) or (c==1 and s.startswith('•') and k in s)) and len(s)<120:
                niv=v
        if s and not ln.startswith(' ') and len(s)<90 and not s.endswith(('.',':',';',',')) and not s.startswith('-') and 'Objectifs' not in s:
            rub=s
        if s.startswith("Objectifs d’apprentissage") and niv:
            col=ln.find("Exemples"); i+=1; cur=None
            if col<0:   # cycle 3 : liste simple
                while i<len(lines) and not lines[i].strip(): i+=1
                while i<len(lines) and lines[i].strip():
                    x=lines[i].strip()
                    nx=next((l.strip() for l in lines[i+1:i+4] if l.strip()),"")
                    if nx.startswith("Objectifs d’apprentissage") or len(x.split())<3: i+=1; continue
                    if cur is not None and (x[0].islower() or x[0].isdigit()): out[-1]=(niv,rub,out[-1][2]+' '+x)
                    else: out.append((niv,rub,x)); cur=1
                    i+=1
                continue
            j=i;rows=[]
            while j<len(lines):  # cycles 1 et 2 : on délimite d'abord le tableau
                l2=lines[j]
                if l2.strip() and not l2.startswith(' ') and not l2.lstrip().startswith('-') and not re.search(r'\S\s{3,}\S',l2): break
                rows.append(l2); j+=1
            pos={}
            for l2 in rows:
                m=re.search(r'\S(\s{3,})(\S)',l2)
                if m and m.start(2)<70: pos[m.start(2)]=pos.get(m.start(2),0)+1
            col=min((p for p,n in pos.items() if n>=max(pos.values())*.5),default=col) if pos else col
            for l2 in rows:
                left=l2[:col].rstrip()
                if not left.strip(): continue
                ind=len(left)-len(left.lstrip())
                if left.lstrip().startswith('- ') and ind<4:
                    out.append((niv,rub,left.strip()[2:].strip())); cur=1
                elif ind>=1 and cur and ind<6:
                    out[-1]=(niv,rub,out[-1][2]+' '+left.strip())
            i=j
            continue
        i+=1
    return out
def main():
    D=charger(); items=[]
    for n in D['NOTIONS']:
        for x in n['L']:
            for k in 'oamevp':
                for it in x.get(k,[]) or []:
                    t=it if isinstance(it,str) else (it[1] if k=='e' else it[0])
                    items.append(norm(t))
    big=' | '.join(items); res=[]
    for cy in D['SOURCES_DOCS']['cycles']:
        c=cy['c']; obs=objectifs(c,texte(cy['prog']['fichier']))
        for niv,rub,o in obs:
            o2=norm(o)
            if len(o2)<8 or any(o.strip()==k for v in NIV.values() for k,_ in v) or o.startswith(('«','En classe de 6e')): continue
            ok=o2 in big or any(len(t)>=40 and t in o2 for t in items)
            if not ok:
                sm=difflib.SequenceMatcher(None,o2,'')
                for t in items:
                    sm.set_seq2(t)
                    if sm.quick_ratio()>=.8 and sm.ratio()>=.8: ok=True;break
            res.append((c,niv,rub,o,ok))
    tot=len(res);man=[r for r in res if not r[4]]
    print(f"Couverture : {tot-len(man)} objectifs repris sur {tot} ({len(man)} non repris).")
    par={}
    for c,niv,rub,o,ok in man: par.setdefault(niv,[]).append((rub,o))
    ordre=["PS","MS","GS","CP","CE1","CE2","CM1","CM2","6e"]
    print("  "+" · ".join(f"{v} {len(par[v])}" for v in ordre if v in par))
    if '--rapport' in sys.argv:
        L=["# Couverture des objectifs d'apprentissage","",f"{tot-len(man)} objectifs repris sur {tot}. Objectifs non repris (texte exact ou proche) dans aucune notion :",""]
        for v in ordre:
            if v not in par: continue
            L+=[f"## {v}",""]; r0=None
            for rub,o in par[v]:
                if rub!=r0: L.append(f"- **{rub}**"); r0=rub
                L.append(f"  - {o}")
            L.append("")
        os.makedirs(os.path.join(R,'contenu','audits'),exist_ok=True)
        open(os.path.join(R,'contenu','audits','couverture.md'),'w',encoding='utf-8').write('\n'.join(L))
if __name__=='__main__': main()
