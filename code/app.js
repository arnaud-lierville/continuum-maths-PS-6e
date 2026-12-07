{
const WORD="entrée";
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const SLUG=["ps","ms","gs","cp","ce1","ce2","cm1","cm2","6e"];
const LAST=LEVELS.length-1;
const CYC=[["Cycle 1 · repères par âge",3],["Cycle 2",3],["Cycle 3",3]];
const HINGE=[3,6];
const STAT=["absente","préparée ou mobilisée","objectif d’apprentissage","acquis attendu ou automatisme"];
const FIELDS=["o","a","m","e","v"];
const DSHORT={nc:"Nombres",al:"Algèbre",gm:"Grandeurs",eg:"Géométrie",od:"Données",pb:"Probas",pr:"Proport.",pi:"Info."};
const DOMICON={nc:"calculator",al:"variable",gm:"ruler",eg:"shapes",od:"chart-column",pb:"dices",pr:"percent",pi:"code-xml"};
const domNote=d=>`Intitulé du programme du cycle 3.\nCycle 2 : ${d.eq.c2}.\nCycle 1 : ${d.eq.c1}.\nRapprochement entre cycles : lecture proposée.`;
const EDUSCOL={1:"https://eduscol.education.gouv.fr/4674/acquerir-les-premiers-outils-mathematiques-cycle-1",2:"https://eduscol.education.gouv.fr/4746/ressources-d-accompagnement-du-programme-de-mathematiques-au-cycle-2",3:"https://eduscol.education.gouv.fr/5712/ressources-d-accompagnement-du-programme-de-mathematiques-au-cycle-3"};
const SRCCYC={P1:1,L3:1,L4:1,L5:1,P2:2,LCP:2,LCE1:2,LCE2:2,P3:3,LCM1:3,LCM2:3,L6:3};
const srcLink=(k,low)=>{const l0=SOURCES[k]||k,lab=esc(low?"le "+l0[0].toLowerCase()+l0.slice(1):l0),c=SRCCYC[k];return c?`<a href="${EDUSCOL[c]}" target="_blank" rel="noopener" title="Ouvrir la page éduscol du cycle ${c} (nouvel onglet)">${lab} <span aria-hidden="true">↗</span></a>`:lab};
const parts=it=>!Array.isArray(it)?{t:it,g:[],n:null}:Array.isArray(it[1])?{t:it[0],g:it[1],n:it[2]||null}:{s:it[0],t:it[1],g:it[2]||[],n:it[3]||null};
const txt=it=>parts(it).t;
const tagsOf=it=>parts(it).g;
const LPNOTE="Rédigé pour ce continuum à partir des textes officiels : ce n’est pas une citation.";
const lp=(note)=>`<span class="lp" tabindex="0" role="note" data-note="${esc(note||LPNOTE)}">Lecture proposée</span>`;
const da=(note,label)=>`<span class="da" tabindex="0" role="note" data-note="${esc(note)}">${label||"d’après"}</span>`;
const eNote=p=>{const [a,...b]=p.n.split(" ; ");return a+" d’après "+srcName(p.s)+(b.length?" ; "+b.join(" ; ")+".":" : ce n’est pas une citation exacte.")};
const srcName=k=>{const l=SOURCES[k]||k;return "le "+l[0].toLowerCase()+l.slice(1)};
const norm=s=>String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
const domOf=id=>DOMAINS.find(d=>d.id===id);
const cycOf=i=>i<3?"Cycle 1":i<6?"Cycle 2":"Cycle 3";
const st={pd:null,view:"plan",px:null,origin:null,last:null,n:null,l:null,c:null,hl:"",from:null,full:false,show:{o:true,a:true,m:true,e:true,v:true}};
try{const v=localStorage.getItem("cont-ps6-vue");if(v==="liste")st.view="liste";const s=JSON.parse(localStorage.getItem("cont-ps6-show")||"null");if(s)Object.assign(st.show,s);st.full=localStorage.getItem("cont-ps6-full")==="1"}catch(e){}
const notion=()=>NOTIONS.find(x=>x.id===st.n);
const codes=n=>n.f.map(([nm,c])=>({nm,v:[...c].map(Number)}));
const introAt=v=>v.findIndex(x=>x>=2);
const hl=(t,q)=>{t=String(t);if(!q)return esc(t);const nt=norm(t),nq=norm(q);let out="",k=0,j;while((j=nt.indexOf(nq,k))>=0){out+=esc(t.slice(k,j))+"<mark>"+esc(t.slice(j,j+nq.length))+"</mark>";k=j+nq.length}return out+esc(t.slice(k))};

/* ---------- étape 1 : menu et recherche ---------- */
function frise(n){ /* niveau par année : 2 objectif (ou 3 acquis), 1 préparé, 0 absent */
 const lv=[...Array(9)].map((_,i)=>Math.max(...n.f.map(f=>+f[1][i])));
 const ob=lv.map((v,i)=>v>=2?LBIG[i]:null).filter(Boolean),pr=lv.map((v,i)=>v===1?LBIG[i]:null).filter(Boolean);
 return {html:`<span class="frise" aria-hidden="true">${lv.map(v=>`<i class="f${Math.min(v,2)}"></i>`).join("")}</span>`,
  tip:`En objectif : ${ob.join(", ")||"—"}`+(pr.length?` · préparée : ${pr.join(", ")}`:"")};
}
function renderPicker(hits){
 const cnt=d=>NOTIONS.filter(n=>n.dom===d.id).length;
 const doms=[...DOMAINS.filter(d=>cnt(d)>1),...DOMAINS.filter(d=>cnt(d)===1)];
 $("#doms").innerHTML=doms.map(d=>{const k=cnt(d),sz=k>=6?"xl":k>1?"md k"+k:"sm";return `<div class="dom ${sz}" style="--dc:${d.c};--k:${k}"><h3><span class="dic">${ic(DOMICON[d.id])}</span><span class="dq" tabindex="0" role="note" data-note="${esc(domNote(d))}">${esc(d.nom)}</span></h3><div class="chips">${
  NOTIONS.filter(n=>n.dom===d.id).map(n=>{const c=hits?(hits.has(n.id)?" hit":" dim"):"",f=frise(n);return `<button class="chip${c}" type="button" data-n="${n.id}" aria-pressed="${n.id===st.n}" title="${esc(f.tip)}"><span class="cn">${esc(n.nom)}${hits&&hits.has(n.id)?`<small>${hits.get(n.id)}</small>`:""}</span>${f.html}</button>`}).join("")
 }${PLANNED.filter(p=>p[0]===d.id).map(p=>`<span class="chip soon${hits?" dim":""}" title="Notion à venir">${esc(p[1])}</span>`).join("")}</div></div>`}).join("")
 +`<p class="domleg"><span class="frise"><i class="f2"></i></span> objectif au programme <span class="frise"><i class="f1"></i></span> notion préparée ou mobilisée <span class="frise"><i class="f0"></i></span> absente · neuf points, de la PS à la 6e</p>`;
}
function search(q){
 const r=$("#results");q=q.trim();
 if(norm(q).length<3){r.innerHTML="";renderPicker(null);return}
 const nq=norm(q),groups=[],count=new Map(),sug=[];
 NOTIONS.forEach(n=>{
  const g={n,top:[],lv:[]};
  if(norm(n.nom).includes(nq))sug.push({n});else if(norm(n.fil).includes(nq))g.top.push({k:"notion",t:n.fil});
  n.f.forEach(([nm,cd],ci)=>{if(norm(nm).includes(nq))sug.push({n,nm,cd,ci})});
  n.L.forEach((x,i)=>{
   const items=[["synthèse",x.t+" — "+x.s]];
   FIELDS.forEach(k=>(x[k]||[]).forEach(it=>items.push([{o:"objectif",a:"à mémoriser",m:"matériel",e:"exemple",v:"vigilance"}[k],txt(it)])));
   (x.p||[]).forEach(t=>items.push(["culture",txt(t)]));
   const h=items.filter(([,t])=>norm(t).includes(nq));
   if(h.length)g.lv.push({i,h});
  });
  const tot=g.top.length+sug.filter(x=>x.n===n).length+g.lv.reduce((s,x)=>s+x.h.length,0);
  if(tot){if(g.top.length||g.lv.length)groups.push(g);count.set(n.id,tot)}
 });
 renderPicker(count);
 const span=v=>{const a=v.findIndex(x=>x>0),b=v.length-1-[...v].reverse().findIndex(x=>x>0);return a<0?"":a===b?LBIG[a]:`${LBIG[a]} → ${LBIG[b]}`};
 const sh=sug.sort((x,y)=>(x.nm!=null)-(y.nm!=null)).slice(0,12).map(x=>{if(x.nm==null)return `<button class="fc" type="button" data-n="${x.n.id}">${plBadge(x.n.id)}<span><b>${hl(x.n.nom,q)}</b><small>toute la ligne · ${esc(span(pmax(x.n)))}</small></span></button>`;
  const v=[...x.cd].map(Number),l0=v.findIndex(c=>c>=2)>=0?v.findIndex(c=>c>=2):v.findIndex(c=>c>0);
  return `<button class="fc" type="button" data-n="${x.n.id}" data-l="${l0}" data-c="${x.ci}">${plBadge(x.n.id)}<span><b>${hl(x.nm,q)}</b><small>${WORD} · ${esc(span(v))} · ${esc(x.n.nom)}</small></span></button>`}).join("");
 const sugH=sh?`<div class="sug"><p>Suivre directement</p><div>${sh}</div></div>`:"";
 if(!groups.length){r.innerHTML=sugH?`<div class="res">${sugH}</div>`:`<div class="res"><p>Aucune occurrence de « ${esc(q)} ».</p></div>`;return}
 r.innerHTML=`<div class="res">${sugH}${groups.map(g=>`<section><h4>${esc(g.n.nom)}</h4>${
  g.top.map(h=>`<button type="button" data-n="${g.n.id}"${h.c!=null?` data-c="${h.c}"`:""}><b>${h.k==="notion"?"Notion":"Entrée"}</b> ${hl(h.t,q)}</button>`).join("")
 }${g.lv.map(({i,h})=>`<div class="rl"><span class="rlv">${esc(LBIG[i])}</span><div>${h.slice(0,6).map(([k,t])=>`<button type="button" data-n="${g.n.id}" data-l="${i}"><b>${k}</b> ${hl(t,q)}</button>`).join("")}${h.length>6?`<button type="button" data-n="${g.n.id}" data-l="${i}" class="more">… et ${h.length-6} autres en ${esc(LBIG[i])}</button>`:""}</div></div>`).join("")}</section>`).join("")}</div>`;
}

/* ---------- étape 2 : le tableau ---------- */
function renderNotion(){
 const n=notion(),d=domOf(n.dom);
 document.documentElement.style.setProperty("--c",`light-dark(${d.c},color-mix(in srgb,${d.c} 70%,#fff))`);
 $("#crumbbar").innerHTML=crumbOrigin()+`<span class="dic">${ic(DOMICON[n.dom])}</span><span>${esc(d.nom)}</span>${ic("chevron-right","sep")}<b>${esc(n.nom)}</b>`;
 $(".nname i").innerHTML=ic(DOMICON[n.dom]);
 $("#nname").textContent=n.nom;
 $("#fil").innerHTML=esc(n.fil)+" "+lp("Le fil de la notion est rédigé pour ce continuum : ce n’est pas une citation.");
 $("#bas").innerHTML=n.bascules.map(([l,t])=>`<li><b title="${esc(LEVELS[l])}">${LBIG[l]}</b><span>${esc(t)}</span></li>`).join("");
 const fs=codes(n);
 let h=`<div class="corner"></div>`+CYC.map(([c,k])=>`<div class="cyc" style="grid-column:span ${k}">${c}</div>`).join("");
 h+=`<div class="corner ehead" style="border-bottom:2px solid var(--line)"><span>Entrées</span>${lp("Le découpage en entrées et le codage des voies (0 à 3) sont une lecture proposée des programmes.")}</div>`+LBIG.map((L,i)=>`<button class="lvl${HINGE.includes(i)?" hinge":""}" type="button" data-l="${i}" data-col="${i}" aria-label="Tout lire : ${esc(LEVELS[i])}">${L}${LSMALL[i]?`<small>${LSMALL[i]}</small>`:""}</button>`).join("");
 fs.forEach((f,ci)=>{
  const ia=introAt(f.v);
  h+=`<button class="flab" type="button" data-row="${ci}" data-c="${ci}" data-l="${ia<0?0:ia}" title="Lire cette ${WORD} à partir de sa première année">${esc(f.nm)}</button>`;
  f.v.forEach((v,i)=>{
   const p=f.v[i-1]||0,q=f.v[i+1]||0;
   let c="cell s"+v;
   if(v&&!p)c+=" st";
   if(v&&!q)c+=" en";
   if(i===ia)c+=" intro";
   if(HINGE.includes(i))c+=" hinge";
   const lab=`${f.nm}, ${LEVELS[i]} : ${STAT[v]}${i===ia?" (première année)":""}`;
   h+=`<button class="${c}" type="button" data-l="${i}" data-c="${ci}" data-col="${i}" data-row="${ci}" title="${esc(lab)}" aria-label="${esc(lab)}">${v?'<i class="dot"></i>':""}</button>`;
  });
 });
 h+=`<div class="sumlab">En bref ${lp("Les titres et synthèses « En bref » sont rédigés pour ce continuum.")}</div>`+n.L.map((x,i)=>`<button class="sum${HINGE.includes(i)?" hinge":""}" type="button" data-l="${i}" data-col="${i}" data-sum="${i}"><b>${esc(x.t)}</b></button>`).join("");
 $("#map").innerHTML=h;
}
function markMap(){
 document.querySelectorAll("#map [data-col]").forEach(e=>e.classList.toggle("on",st.l!=null&&+e.dataset.col===st.l));
 document.querySelectorAll("#map [data-row]").forEach(e=>e.classList.toggle("row",st.l!=null&&st.c!=null&&+e.dataset.row===st.c));
 document.querySelectorAll("#map .cell").forEach(e=>e.classList.toggle("cur",st.l!=null&&st.c!=null&&+e.dataset.row===st.c&&+e.dataset.col===st.l));
}
/* infobulle « En bref » */
const tip=$("#tip");let tipFor=null;
function showTip(el){
 const n=notion(),i=+el.dataset.sum,x=n.L[i];
 tip.innerHTML=`<b>${esc(LEVELS[i])} · ${esc(x.t)}</b><span>${esc(x.s)}</span><small>${x.o.length} objectif${x.o.length>1?"s":""} · ${(x.e||[]).length} exemple${(x.e||[]).length>1?"s":""} · ${(x.m||[]).length} matériel</small>`;
 tip.classList.add("show");tipFor=el;
 const r=el.getBoundingClientRect(),w=Math.min(340,innerWidth-24);
 tip.style.width=w+"px";
 let left=Math.min(Math.max(12,r.left+r.width/2-w/2),innerWidth-w-12);
 tip.style.left=left+"px";
 const th=tip.offsetHeight;
 tip.style.top=(r.top-th-10>8?r.top-th-10:r.bottom+10)+"px";
}
function showNote(el){
 tip.classList.remove("small");tip.innerHTML=`<span>${esc(el.dataset.note)}</span>`;tip.classList.add("show");tipFor=el;
 const r=el.getBoundingClientRect(),w=Math.min(300,innerWidth-24);tip.style.width=w+"px";
 tip.style.left=Math.min(Math.max(12,r.left+r.width/2-w/2),innerWidth-w-12)+"px";
 const th=tip.offsetHeight;tip.style.top=(r.top-th-8>8?r.top-th-8:r.bottom+8)+"px";
}
function hideTip(){tip.classList.remove("show");tipFor=null}
/* Infobulles maison à la place des infobulles natives : l’attribut title (et le <title> des SVG) devient data-tip au premier survol ou focus */
function tipTarget(t){
 for(let el=t;el&&el!==document.body&&el.nodeType===1;el=el.parentNode){
  if(el.dataset&&el.dataset.tip)return el;
  if(el.hasAttribute&&el.hasAttribute("title")){const v=el.getAttribute("title");el.removeAttribute("title");if(v){el.dataset.tip=v;if(!el.getAttribute("aria-label")&&!el.textContent.trim())el.setAttribute("aria-label",v);return el}}
  const st=el.querySelector&&el.querySelector(":scope>title");if(st&&el.closest("svg")&&!el.matches("svg[role=img]")){const v=st.textContent;st.remove();el.dataset.tip=v;return el}
 }
 return null;
}
function showGTip(el){
 tip.innerHTML=`<span>${esc(el.dataset.tip)}</span>`;tip.classList.add("show","small");tipFor=el;
 const r=el.getBoundingClientRect(),w=Math.min(Math.max(80,el.dataset.tip.length*7+24),280,innerWidth-24);tip.style.width=w+"px";
 tip.style.left=Math.min(Math.max(12,r.left+r.width/2-w/2),innerWidth-w-12)+"px";
 const th=tip.offsetHeight;tip.style.top=(r.top-th-8>8?r.top-th-8:r.bottom+8)+"px";
}

const FIGS={phases:{cap:"Modèle de résolution de problèmes en quatre phases : schéma repris du programme du cycle 2 (le même schéma figure au programme du cycle 3).",svg:`<svg viewBox="0 0 520 330" role="img" aria-labelledby="figt"><title id="figt">Modèle en quatre phases : problème verbal, comprendre, situation comprise, modéliser, modèle mathématique, calculer, résultat des calculs, répondre, réponse communiquée, régulation</title>
<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker><marker id="ahb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1f6fc0"/></marker></defs>
<g font-size="14" text-anchor="middle">
<rect x="195" y="8" width="130" height="54" rx="8" fill="#7030a0"/><text x="260" y="31" fill="#fff">Problème</text><text x="260" y="50" fill="#fff">verbal</text>
<rect x="20" y="128" width="130" height="54" rx="8" fill="#1f6fc0"/><text x="85" y="151" fill="#fff">Situation</text><text x="85" y="170" fill="#fff">comprise</text>
<rect x="340" y="128" width="130" height="54" rx="8" fill="#1a9a4f"/><text x="405" y="151" fill="#fff">Modèle</text><text x="405" y="170" fill="#fff">mathématique</text>
<rect x="20" y="236" width="130" height="54" rx="8" fill="#1f6fc0"/><text x="85" y="259" fill="#fff">Réponse</text><text x="85" y="278" fill="#fff">communiquée</text>
<rect x="340" y="236" width="130" height="54" rx="8" fill="#1a9a4f"/><text x="405" y="259" fill="#fff">Résultat</text><text x="405" y="278" fill="#fff">des calculs</text>
</g>
<g stroke="currentColor" stroke-width="2" fill="none"><path d="M235 66L110 124" marker-end="url(#ah)"/><path d="M152 155H336" marker-end="url(#ah)"/><path d="M405 184V232" marker-end="url(#ah)"/><path d="M338 263H154" marker-end="url(#ah)"/></g>
<path d="M85 188V230" stroke="#1f6fc0" stroke-width="2" fill="none" marker-start="url(#ahb)" marker-end="url(#ahb)"/>
<g font-size="13" fill="currentColor"><text x="160" y="86" transform="rotate(-25 160 86)" text-anchor="middle">Comprendre</text><text x="244" y="146" text-anchor="middle">Modéliser</text><text x="413" y="212">Calculer</text><text x="246" y="254" text-anchor="middle">Répondre</text><text x="93" y="213" fill="#1f6fc0">Régulation</text></g>
<g fill="none" stroke-width="1.5"><path d="M24 298q0 6 6 6h49l6 6l6-6h49q6 0 6-6" stroke="#1f6fc0"/><path d="M344 298q0 6 6 6h49l6 6l6-6h49q6 0 6-6" stroke="#1a9a4f"/></g>
<g font-size="13" text-anchor="middle"><text x="85" y="326" fill="#1f6fc0">Monde réel</text><text x="405" y="326" fill="#1a9a4f">Domaine des mathématiques</text></g>
</svg>`}};
/* ---------- étape 3 : le panneau de détail ---------- */
function box(title,arr,fmt,cls,c){
 const all=arr||[],shown=c==null?all:all.filter(it=>tagsOf(it).includes(c));
 return {n:all.length-shown.length,html:shown.length?`<div class="box ${cls||""}"><h3>${title}<small>${shown.length}</small></h3><ul>${shown.map(fmt).join("")}</ul></div>`:""};
}
function renderDrawer(){
 const n=notion(),i=st.l,x=n.L[i],fs=codes(n),c=st.c,q=st.hl;
 $("#crumb").textContent=`${n.nom} · ${cycOf(i)}`;
 $("#dtitle").textContent=`${LEVELS[i]} · ${x.t}`;
 $("#dsyn").innerHTML=esc(x.s)+" "+lp("Le titre et la synthèse de l’année sont rédigés pour ce continuum à partir des textes officiels : ce ne sont pas des citations.");
 let fh="";
 if(c!=null){
  const f=fs[c],v=f.v[i],ia=introAt(f.v);
  fh=`<div class="filt"><div><span>${WORD[0].toUpperCase()+WORD.slice(1)}</span><b>${esc(f.nm)}</b><em>${STAT[v]}${i===ia?", première année":v===2&&ia<i?", approfondie":""}</em></div><button type="button" id="unfilt">Tout voir pour l’année</button></div>`;
 }else{
  const nw=fs.map((f,k)=>[f,k]).filter(([f])=>introAt(f.v)===i);
  const tw=fs.map((f,k)=>[f,k]).filter(([f])=>f.v[i]===2&&introAt(f.v)!==i);
  const au=fs.map((f,k)=>[f,k]).filter(([f])=>f.v[i]===3&&(f.v[i-1]||0)!==3);
  const T=(arr,cls)=>arr.map(([f,k])=>`<button type="button" class="tag${cls}" data-c="${k}">${esc(f.nm)}</button>`).join("");
  if(nw.length)fh+=`<em>Nouveau :</em>${T(nw," n")}`;
  if(tw.length)fh+=`<em>Approfondi :</em>${T(tw,"")}`;
  if(au.length)fh+=`<em>${i<3?"Attendu en fin de maternelle :":"Devient automatisme :"}</em>${T(au,"")}`;
  fh=fh?`<div class="tags">${fh}</div><p class="tagh">Cliquez sur une ${WORD} pour ne lire que ce qui la concerne.</p>`:"";
 }
 $("#filt").innerHTML=fh;
 const F=st.from&&st.from.to===n.id?st.from:null,HE=F&&F.e&&F.e.length?F.e:null,H=it=>HE&&tagsOf(it).some(k=>HE.includes(k))?' class="rvhl"':"";
 const S=st.show,L=it=>{const p=parts(it);return `<li${H(it)}>${hl(p.t,q)}${p.n?" "+da(/guillemets/.test(p.n)?p.n.replace(" ; ",", texte reformulé ; ")+".":p.n+" : texte abrégé ou reformulé, ce n’est pas une citation exacte."):""}</li>`};
 const P=(k,p)=>p?Object.assign(p,{k}):null;
 const blks=[
  S.o&&P("L",box("Objectifs d’apprentissage",x.o,it=>L(it),"",c)),
  S.v&&P("L",box("Points de vigilance",x.v,it=>L(it),"",c)),
  S.v&&c==null&&x.p&&P("L",box("Mises en perspective historiques et culturelles",x.p,it=>L(it),"",null)),
  S.a&&P("R",box(i<3?"À mémoriser (comptine, compositions)":i<6?"Faits et procédures à mémoriser":"Automatismes",x.a,it=>L(it),"",c)),
  S.m&&P("R",box("Matériel et représentations",x.m,it=>L(it),"mat",c)),
  S.e&&P("R",box(i<6?"Exemples de réussite et situations":"Exemples de mise en œuvre",x.e,it=>{const p=parts(it);return `<li${H(it)}>${hl(p.t,q)}<small>${p.n?da(eNote(p),"D’après")+" ":""}${srcLink(p.s,!!p.n)}</small></li>`},"ex",c))
 ].filter(Boolean);
 const colL=blks.filter(p=>p.k==="L").map(p=>p.html).join(""),colR=blks.filter(p=>p.k==="R").map(p=>p.html).join("");
 let body=colL||colR?`<div class="dcols${colL&&colR?"":" one"}">${colL?`<div class="dcol">${colL}</div>`:""}${colR?`<div class="dcol">${colR}</div>`:""}</div>`:"";
 const hidden=blks.reduce((s,p)=>s+p.n,0);
 const rv=(x.r||[]).filter(([nid])=>NOTIONS.some(n=>n.id===nid));
 if(c!=null&&fs[c].v[i]===0){
  const near=fs[c].v.map((v,k)=>[v,k]).filter(([v])=>v>0).map(([,k])=>LBIG[k]);
  body=`<p class="empty">Cette ${WORD} n’apparaît pas explicitement dans le programme de ${esc(LEVELS[i])}.${near.length?` Elle est présente en ${near.join(", ")}.`:""}</p>`+body;
 }else if(!body&&!rv.length)body=`<p class="empty">Rien d’explicite dans les documents pour cette année${c!=null?" et cette "+WORD:""}.</p>`;
 if(c!=null&&hidden)body+=`<p class="more"><button type="button" id="unfilt2">${hidden} autre${hidden>1?"s":""} élément${hidden>1?"s":""} de l’année ne concerne${hidden>1?"nt":""} pas cette ${WORD} · tout voir</button></p>`;
 if(!seen("astuce"))body=`<p class="astuce"><span>Astuce : <kbd>←</kbd> <kbd>→</kbd> pour changer d’année, <kbd>Échap</kbd> pour fermer, bouton ${ic("maximize")} pour le plein écran.</span><button type="button" id="astok" aria-label="Masquer l’astuce">×</button></p>`+body;
 if(x.fig&&FIGS[x.fig]&&c==null){const F=FIGS[x.fig];body=`<figure class="dfig">${F.svg}<figcaption>${esc(F.cap)} ${srcLink(i<6?"P2":"P3")}</figcaption></figure>`+body}
 if(rv.length)body=`<div class="renvoi"><p class="rvh">Ailleurs dans le continuum</p>${rv.map(([nid,t,e])=>`<p class="rvl">${ic("chevron-right")}<button type="button" class="linkbtn" data-goto="${nid}" data-l="${i}" data-e="${(e||[]).join(",")}" data-t="${esc(t)}">${esc(t)}</button></p>`).join("")}</div>`+body;
 if(st.from&&st.from.to===n.id){const o=NOTIONS.find(m=>m.id===st.from.n),fs2=codes(n),E=(st.from.e||[]).filter(k=>fs2[k]);
  body=`<div class="arrive"><p class="arh">${ic("undo-2")}<span>Depuis « ${esc(o?o.nom:"")} · ${esc(LBIG[st.from.l])} »</span></p><p class="art">${esc(st.from.t.replace(/ : notion «.*»$/,""))}</p>${E.length?`<p class="are"><span>${E.length>1?"Entrées concernées":"Entrée concernée"} :</span>${E.map(k=>`<button type="button" class="tag rvt" data-c="${k}">${esc(fs2[k].nm)}</button>`).join("")}</p>`:""}<button type="button" class="rvback" id="rvback">${ic("chevron-left")}Revenir à « ${esc(o?o.nom:"")} »</button></div>`+body}
 $("#dbody").innerHTML=body;
 const has={o:x.o,a:x.a,m:x.m,e:x.e,v:(x.v||[]).concat(c==null?(x.p||[]).map(t=>[txt(t),[]]):[])};
 let any=false;
 document.querySelectorAll(".tog").forEach(t=>{const k=t.dataset.k,arr=has[k]||[],n=c==null?arr.length:arr.filter(it=>tagsOf(it).includes(c)).length;t.hidden=!n;if(n)any=true;t.setAttribute("aria-pressed",S[k])});
 $("#tools").hidden=!any;
 const cy=i<3?1:i<6?2:3;$("#edu").innerHTML=`<button type="button" class="linkbtn" data-sources="${cy}">${ic("book-open")}Sources du cycle ${cy}</button>`;
 const pv=$("#prev"),nx=$("#next");
 pv.disabled=i===0;nx.disabled=i===LAST;
 pv.innerHTML=i?`<small>${ic("chevron-left")}${esc(LEVELS[i-1])}</small>${esc(n.L[i-1].t)}`:"";
 nx.innerHTML=i<LAST?`<small>${esc(LEVELS[i+1])}${ic("chevron-right")}</small>${esc(n.L[i+1].t)}`:"";
}
function scrollToCol(){
 const sc=$("#scroll"),cell=document.querySelector(`#map .lvl[data-col="${st.l}"]`);if(!cell)return;
 const lab=document.querySelector("#map .flab"),lw=lab?lab.offsetWidth:0;
 const x=cell.offsetLeft-lw-(sc.clientWidth-lw-cell.offsetWidth)/2;
 sc.scrollTo({left:Math.max(0,x),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
}

/* ---------- état et navigation ---------- */
function apply(focusDrawer){
 const b=document.body,has=!!st.n,open=has&&st.l!=null;
 b.classList.toggle("s1",!has);b.classList.toggle("s2",has);
 b.classList.toggle("d-open",open);
 b.classList.toggle("d-full",open&&st.full);
 const fb=$("#full");fb.setAttribute("aria-pressed",String(st.full));fb.setAttribute("aria-label",st.full?"Quitter le plein écran":"Afficher le détail en plein écran");fb.title=st.full?"Quitter le plein écran":"Plein écran";
 $("#drawer").setAttribute("aria-hidden",String(!open));
 $("#drawer").inert=!open;
 if(!has){b.classList.remove("pick-open")}
 $("#change").setAttribute("aria-expanded",String(b.classList.contains("pick-open")));
 if(has)markMap();
 if(open){renderDrawer();const dr=$("#drawer");dr.scrollTop=0;const mk=st.hl&&dr.querySelector("#dbody mark")||st.from&&dr.querySelector("#dbody .rvhl");if(mk)requestAnimationFrame(()=>mk.scrollIntoView({block:"center"}));requestAnimationFrame(scrollToCol);if(focusDrawer)$("#dtitle").focus({preventScroll:true})}
 setHash();
}
function go(o,focus){
 NAV.push=("n" in o&&o.n!==st.n)||("l" in o&&(o.l==null)!==(st.l==null));NAV.pl=NAV.push&&!("n" in o&&o.n!==st.n)&&o.l!=null;
 if("origin" in o)st.origin=o.origin;
 if("n" in o&&o.n!==st.n){st.n=o.n;st.l=null;st.c=null;if(st.n)renderNotion()}
 if("l" in o)st.l=o.l;
 if("c" in o)st.c=o.c;
 if("hl" in o)st.hl=o.hl;
 st.from=o.from||null;
 if(o.n)document.body.classList.remove("pick-open");
 renderPicker(null);if($("#q").value.trim().length>=3)search($("#q").value);
 apply(focus);
}
/* Historique : ouvrir une notion, ouvrir ou fermer le panneau ajoutent une étape ; les petits changements la remplacent */
const NAV={push:false,pl:false,pop:false,popAt:0};
function navState(){const h=history.state||{};return{n:st.n,l:st.l,c:st.c,view:st.view,px:st.px,origin:st.origin,q:st.n?h.q:$("#q").value,depth:h.depth||0,pl:h.pl||false,y:h.y}}
function setHash(){
 if(NAV.pop)return;
 let h=st.n?`#${st.n}${st.l!=null?"-"+SLUG[st.l]+(st.c!=null?"-c"+st.c:""):""}`:(st.view==="liste"?"#liste":"");
 const url=h||location.pathname+location.search;
 try{
  if(NAV.push){const cur=Object.assign({},history.state||{},{y:scrollY});if(!st.n||!cur.n)cur.q=$("#q").value;history.replaceState(cur,"",location.href);
   const s=navState();s.depth=(cur.depth||0)+1;s.pl=NAV.pl;s.y=0;s.q=cur.q;history.pushState(s,"",url)}
  else{const s=navState();history.replaceState(s,"",url)}
 }catch(e){}
 NAV.push=false;NAV.pl=false;
}
function crumbOrigin(){
 const o=st.origin,lab=!o?"Accueil":o.k==="plan"?"Plan des lignes":o.k==="liste"?"Liste des notions":`Recherche « ${o.q} »`;
 return `<button type="button" class="corig" id="corig">${ic(o&&o.k==="plan"?"route":o&&o.k==="recherche"?"search":"house")}${esc(lab)}</button>${ic("chevron-right","sep")}`;
}
function backToOrigin(){
 const h=history.state||{},d=h.depth||0;
 if(d>0&&st.origin){history.go(-d);return}
 const o=st.origin;st.last=st.n;st.origin=null;
 NAV.push=true;st.n=null;st.l=null;st.c=null;st.hl="";
 if(o&&(o.k==="plan"||o.k==="liste"))st.view=o.k;
 $("#q").value=o&&o.k==="recherche"?o.q:"";renderPicker(null);apply();renderView();if($("#q").value)search($("#q").value);else $("#results").innerHTML="";
 scrollTo(0,0);flashLast();
}
function flashLast(){
 const id=st.last;if(!id)return;
 if(st.view==="plan"){const svg=$("#psvg");svg.classList.add("dim");svg.querySelectorAll(".ln").forEach(x=>x.classList.toggle("hl",x.dataset.n===id));clearTimeout(flashLast.t);flashLast.t=setTimeout(()=>{svg.classList.remove("dim");svg.querySelectorAll(".ln.hl").forEach(x=>x.classList.remove("hl"))},2600)}
 const ch=document.querySelector(`#doms .chip[data-n="${id}"]`);document.querySelectorAll("#doms .chip.last").forEach(c=>c.classList.remove("last"));if(ch)ch.classList.add("last");
}
addEventListener("popstate",ev=>{
 const s=ev.state;if(!s)return; /* navigation par une ancre (#plan, #sources, lien) : laissée au gestionnaire hashchange */
 NAV.pop=true;NAV.popAt=Date.now();NAV.popHash=location.hash;
 const was=st.n;
 st.view=s.view||st.view;st.px=s.px==null?null:s.px;st.origin=s.origin||null;st.n=s.n||null;st.l=s.l==null?null:s.l;st.c=s.c==null?null:s.c;
 st.hl="";st.from=null;
 if(st.n&&st.n!==was)renderNotion();
 if(!st.n&&was)st.last=was;
 document.body.classList.remove("pick-open");
 if(!st.n){const q=s&&s.q||"";$("#q").value=q;if(q.trim().length>=3)search(q);else{$("#results").innerHTML="";renderPicker(null)}}
 apply();renderView();NAV.pop=false;
 requestAnimationFrame(()=>{scrollTo(0,s&&s.y||0);if(!st.n)flashLast()});
});
function fromHash(){
 const m=(location.hash||"").slice(1).match(/^([a-z]+)(?:-(ps|ms|gs|cp|ce1|ce2|cm1|cm2|6e)(?:-c(\d+))?)?$/);
 if(m&&NOTIONS.some(n=>n.id===m[1])){st.n=m[1];st.l=m[2]?SLUG.indexOf(m[2]):null;st.c=m[3]!=null&&m[2]?+m[3]:null;return true}
 return false;
}
function copyText(){
 const n=notion(),fs=n.f.map(f=>f[0]);
 let t=`${n.nom}\n\n${n.fil}\n`;
 n.L.forEach((x,i)=>{t+=`\n${LEVELS[i]} · ${x.t}\n${x.s}\n`;
  [["o","Objectifs"],["a","À mémoriser"],["m","Matériel"]].forEach(([k,lab])=>{if(x[k]&&x[k].length)t+=lab+" :\n"+x[k].map(it=>"- "+txt(it)+(parts(it).n?" [d’après]":"")).join("\n")+"\n"})});
 return t;
}
document.addEventListener("click",ev=>{
 const nt=ev.target.closest(".da,.lp,.dq");if(nt){ev.preventDefault();ev.stopPropagation();if(tipFor===nt)hideTip();else showNote(nt);return}
 const s=ev.target.closest(".sum");
 if(s&&s._skip){s._skip=false;ev.preventDefault();return}
 const ch=ev.target.closest(".chip[data-n]");if(ch){go({n:ch.dataset.n,l:null,c:null,hl:"",origin:{k:"liste"}});window.scrollTo(0,0);return}
 const r=ev.target.closest(".res button");if(r){const q=$("#q").value.trim();go({origin:{k:"recherche",q},n:r.dataset.n,l:r.dataset.l!=null?+r.dataset.l:null,c:r.dataset.c!=null?+r.dataset.c:null,hl:r.dataset.l!=null?q:""},true);return}
 const tg=ev.target.closest("#filt .tag");if(tg){go({c:+tg.dataset.c});return}
 const m=ev.target.closest("#map [data-l]");if(m){hideTip();go({l:+m.dataset.l,c:m.dataset.c!=null?+m.dataset.c:null,hl:""},true);return}
 if(ev.target.closest("#astok")){mark("astuce");const a=document.querySelector(".astuce");if(a)a.remove();return}
 const vt=ev.target.closest(".vtabs [data-view]");if(vt){setView(vt.dataset.view);return}
 if(ev.target.closest("#pxclose")){st.px=null;renderPX();drawPlan();return}
 const pdg=ev.target.closest("#psvg .dg");if(pdg){st.pd=st.pd===pdg.dataset.d?null:pdg.dataset.d;drawPlan();const f=$(`#psvg .dg[data-d="${pdg.dataset.d}"]`);if(f&&ev.detail===0)f.focus();return}
 const pxc=ev.target.closest("#psvg .xc,#pxlist [data-x]");if(pxc){st.px=+pxc.dataset.x;renderPX();drawPlan();if(pxc.closest("#pxlist"))$("#pfig").scrollIntoView({behavior:"smooth",block:"nearest"});return}
 const pst=ev.target.closest("#psvg .stn");if(pst){go({origin:{k:"plan"},n:pst.dataset.n,l:+pst.dataset.l,c:null,hl:""},true);return}
 const pln=ev.target.closest("#psvg .ln");if(pln){go({origin:{k:"plan"},n:pln.dataset.n,l:null,c:null,hl:""});window.scrollTo(0,0);return}
 const pg=ev.target.closest("[data-pgo]");if(pg){go({origin:{k:"plan"},n:pg.dataset.pgo,l:pg.dataset.l!=null?+pg.dataset.l:null,c:null,hl:""},pg.dataset.l!=null);if(pg.dataset.l==null)window.scrollTo(0,0);return}
 const gt=ev.target.closest("[data-goto]");if(gt){const e=gt.dataset.e?gt.dataset.e.split(",").map(Number):[];go({n:gt.dataset.goto,l:+gt.dataset.l,c:null,hl:"",from:{n:st.n,l:st.l,to:gt.dataset.goto,t:gt.dataset.t,e}},true);return}
 const bk=ev.target.closest("#rvback");if(bk&&st.from){const f=st.from;go({n:f.n,l:f.l,c:null,hl:""},true);return}
 if(ev.target.closest("#unfilt,#unfilt2")){go({c:null});return}
 const g=ev.target.closest(".tog");if(g){st.show[g.dataset.k]=!st.show[g.dataset.k];try{localStorage.setItem("cont-ps6-show",JSON.stringify(st.show))}catch(e){}renderDrawer();return}
 if(ev.target.closest("#prev")&&st.l>0){go({l:st.l-1});return}
 if(ev.target.closest("#next")&&st.l<LAST){go({l:st.l+1});return}
 if(ev.target.closest("#full")){st.full=!st.full;try{localStorage.setItem("cont-ps6-full",st.full?"1":"0")}catch(e){}apply();$("#full").focus();return}
 if(ev.target.closest("#close")){const l=st.l;if(history.state&&history.state.pl&&history.state.n===st.n){history.back();setTimeout(()=>{const b=document.querySelector(`#map .lvl[data-col="${l}"]`);if(b)b.focus({preventScroll:true})},60);return}go({l:null,c:null,hl:""});const b=document.querySelector(`#map .lvl[data-col="${l}"]`);if(b)b.focus({preventScroll:true});return}
 if(ev.target.closest("#change")){document.body.classList.toggle("pick-open");apply();renderView();if(document.body.classList.contains("pick-open"))$("#q").focus();return}
 if(ev.target.closest("#home")){goHome();return}
 if(ev.target.closest("#corig")){backToOrigin();return}
 if(ev.target.closest("[data-help]")){if($("#sources").open)$("#sources").close();openHelp();return}
 const sb=ev.target.closest("[data-sources]");if(sb){if($("#help").open)$("#help").close();openSources(+sb.dataset.sources||0);return}
 if(ev.target.closest("[data-closesources]")){$("#sources").close();return}
 if(ev.target.closest("[data-closehelp]")){$("#help").close();return}
 if(ev.target.closest("[data-tour]")){seenWelcome();if($("#help").open)$("#help").close();startTour();return}
 if(ev.target.closest("#nothanks")){seenWelcome();return}
 if(ev.target.closest("#copy")){const b=$("#copy");Promise.resolve().then(()=>navigator.clipboard.writeText(copyText())).then(()=>{b.textContent="Copié"},()=>{b.textContent="Copie refusée"}).finally(()=>setTimeout(()=>{b.textContent="Copier le continuum"},1800))}
});
document.addEventListener("pointerdown",ev=>{const s=ev.target.closest(".sum");if(s&&ev.pointerType==="touch"&&tipFor!==s){showTip(s);s._skip=true}});
document.addEventListener("mouseover",ev=>{if(T.on)return;const nt=ev.target.closest(".da,.lp,.dq");if(nt){if(tipFor!==nt)showNote(nt);return}const s=ev.target.closest(".sum");if(s){if(tipFor!==s){tip.classList.remove("small");showTip(s)}return}const g=tipTarget(ev.target);if(g){if(tipFor!==g)showGTip(g);return}if(tipFor)hideTip()});
document.addEventListener("focusin",ev=>{if(T.on)return;const nt=ev.target.closest(".da,.lp,.dq");if(nt){showNote(nt);return}const s=ev.target.closest(".sum");if(s){tip.classList.remove("small");showTip(s);return}const g=tipTarget(ev.target);if(g){showGTip(g);return}if(tipFor)hideTip()});
document.addEventListener("pointerdown",ev=>{if(tipFor&&tipFor.dataset&&tipFor.dataset.tip&&!ev.target.closest(".sum"))hideTip()},true);
addEventListener("scroll",()=>{if(!T.on)hideTip()},true);
document.addEventListener("keydown",ev=>{
 if(T.on){if(ev.key==="Escape"){endTour();ev.preventDefault()}else if(ev.key==="ArrowRight"&&!ev.target.matches("button")){stepTour(1)}else if(ev.key==="ArrowLeft"&&!ev.target.matches("button")){stepTour(-1)}return}
 if($("#help").open||$("#sources").open)return;
 if(ev.key==="Escape"){if(tipFor){hideTip();return}if(st.l!=null&&st.full){$("#full").click();return}if(st.l!=null){$("#close").click();return}if(document.body.classList.contains("pick-open")&&st.n){document.body.classList.remove("pick-open");apply()}return}
 if(ev.target.matches("input"))return;
 if(st.l!=null&&ev.target.closest("#drawer")){if(ev.key==="ArrowLeft"&&st.l>0)go({l:st.l-1});if(ev.key==="ArrowRight"&&st.l<LAST)go({l:st.l+1})}
});
$("#q").addEventListener("input",e=>search(e.target.value));

addEventListener("hashchange",()=>{if(Date.now()-NAV.popAt<400&&location.hash===NAV.popHash)return;if(location.hash==="#sources"){openSources(0);return}const hv=location.hash.slice(1);if(hv==="plan"||hv==="liste"){if(st.n)goHome();setView(hv);return}const a=st.n;if(fromHash()){if(a!==st.n)renderNotion();apply()}});

/* ---------- fenêtre Sources ---------- */
function renderSources(){
 const S=SOURCES_DOCS,ext=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t} <span aria-hidden="true">↗</span></a>`;
 const old=d=>`<span class="sold">antérieur aux programmes en vigueur</span>`;
 $("#srcbody").innerHTML=`
 <section class="hsec"><h3>Programmes en vigueur</h3>
  <div class="sprog">${S.cycles.map(c=>`<article class="stile" id="src-c${c.c}" tabindex="-1">
   <p class="scyc"><b>${c.nom}</b><span>${esc(c.niveaux)}</span></p>
   <p class="stit">${esc(c.prog.titre)}</p>
   <p class="sbo">${esc(c.prog.bo)}</p>
   ${c.prog.ref?`<p class="sref">${esc(c.prog.ref)}</p>`:`<p class="sref">&nbsp;</p>`}
   <p class="svig"><span>En vigueur</span>${esc(c.prog.vig)}</p>
   <p class="slnk">${ext(c.url,"Textes et ressources sur éduscol")}</p>
  </article>`).join("")}</div>
 </section>
 <section class="hsec"><h3>Livrets d’accompagnement</h3>
  <div class="sliv">${S.cycles.map(c=>`<div class="scol" data-c="${c.c}"><p class="scyc"><b>${c.nom}</b></p><ul>${c.docs.map(d=>`<li><span>${esc(d.titre.replace("Livret d’accompagnement ",""))}</span><em>${esc(d.date.replace("Version d","").replace(/^e /,"").replace(/^’/,""))}</em></li>`).join("")}</ul></div>`).join("")}</div>
 </section>
 <section class="hsec"><h3>Autres documents</h3>
  <table class="stab"><tbody>${S.autres.map(d=>`<tr><td>${esc(d.titre)}</td><td>${esc(d.date)}</td><td>${d.k[0]==="G"?old(d):""}</td></tr>`).join("")}</tbody></table>
 </section>
 <section class="hsec hlast"><h3>Comment les dates sont établies</h3>
  <ul class="hnotes"><li><b>Programmes</b> : date de l’arrêté et du Bulletin officiel ; rentrées d’application d’après le calendrier de mise en œuvre.</li>
  <li><b>Livrets et guides</b> : date de la version du fichier utilisé (le document lui-même n’est pas daté). Une nouvelle version publiée sur éduscol peut modifier un exemple.</li></ul>
 </section>`;
}
function openSources(c){
 hideTip();renderSources();const d=$("#sources");if(!d.open)d.showModal();
 try{history.replaceState(history.state,"","#sources")}catch(e){}
 const t=c?document.getElementById("src-c"+c):null;
 document.querySelectorAll("#sources .on").forEach(e=>e.classList.remove("on"));
 if(t){t.classList.add("on");document.querySelector(`#sources .scol[data-c="${c}"]`)?.classList.add("on");t.scrollIntoView({block:"nearest"});t.focus({preventScroll:true})}
 else d.querySelector(".close").focus();
}
$("#sources").addEventListener("close",()=>{setHash()});
$("#sources").addEventListener("click",e=>{if(e.target===$("#sources"))$("#sources").close()});

/* ---------- aide, bandeau, visite guidée ---------- */
const seen=k=>{try{return localStorage.getItem("cont-ps6-"+k)==="1"}catch(e){return true}};
const mark=k=>{try{localStorage.setItem("cont-ps6-"+k,"1")}catch(e){}};
function seenWelcome(){mark("welcome");$("#welcome").hidden=true}
function goHome(){if(st.n){st.last=st.n;NAV.push=true}st.origin=null;$("#q").value="";$("#results").innerHTML="";st.n=null;st.l=null;st.c=null;st.hl="";renderPicker(null);apply();renderView();window.scrollTo(0,0);flashLast()}
let helpFrom=null;
function openHelp(){helpFrom=document.activeElement;hideTip();$("#help").showModal();$("#help .hhead .close").focus()}
$("#help").addEventListener("close",()=>{if(helpFrom&&helpFrom.focus)helpFrom.focus({preventScroll:true})});
$("#help").addEventListener("click",e=>{if(e.target===$("#help"))$("#help").close()});
const T={on:false,i:0,snap:null};

/* ---------- vue « Plan des lignes » (accueil) ---------- */
const PLAN_LP="Couleurs, abréviations, tracé et correspondances sont rédigés pour ce continuum à partir des codes des entrées : ce ne sont pas des citations.";
const pmax=n=>Array.from({length:9},(_,i)=>Math.max(0,...n.f.map(f=>+f[1][i])));
const plFirst=n=>{const m=pmax(n);return m.findIndex(v=>v>=2)};
const plBadge=id=>{const L=PLAN_LINES[id],n=NOTIONS.find(x=>x.id===id);return `<i class="pbd" style="background:${L.c}">${ic(DOMICON[n.dom])}${esc(L.court)}</i>`};
function setView(v){st.view=v;try{localStorage.setItem("cont-ps6-vue",v)}catch(e){}renderView();setHash()}
function renderView(){
 const pl=st.view==="plan";
 $("#tabList").setAttribute("aria-selected",String(!pl));$("#tabPlan").setAttribute("aria-selected",String(pl));
 $("#picker").classList.toggle("vplan",pl);$("#planwrap").hidden=!pl;$("#llede").hidden=pl;
 if(pl){$("#plp").innerHTML=lp(PLAN_LP);drawPlan();renderPX();renderPLeg()}
}
function drawPlan(){
 const svg=$("#psvg"),fig=$("#pfig");if(!fig.clientWidth)return;
 const ids=PLAN_ORDER.filter(id=>NOTIONS.some(n=>n.id===id)),N=ids.length,W=fig.clientWidth,left=58,right=24;
 const lane=Math.max(36,Math.min(60,(W-left-right)/N)),width=Math.max(W,Math.round(left+right+lane*N));
 const X=k=>left+lane/2+k*lane,top=106,laneOf=id=>ids.indexOf(id),lw=lane>=46?6:5,gap=lw+3;
 const lines=ids.map(id=>NOTIONS.find(n=>n.id===id)),M={};lines.forEach(n=>M[n.id]=pmax(n));
 /* 1. correspondances : centre, positions serrées des lignes reliées, rangée dans l’année */
 const pills=CORRESP.map((x,k)=>{const ls=x.lines.slice().sort((p,q)=>laneOf(p)-laneOf(q));let cx=ls.reduce((s,id)=>s+laneOf(id),0)/ls.length;
  const others=ids.filter(id=>!ls.includes(id)&&M[id][x.l]>0).map(id=>X(laneOf(id))),half=(ls.length-1)/2*gap+14;
  const base=cx;for(const d of [0,.5,-.5,1,-1,1.5,-1.5]){const c=base+d;if(!others.some(ox=>Math.abs(ox-X(c))<half)){cx=c;break}}
  const xs=ls.map((id,j)=>X(cx)+(j-(ls.length-1)/2)*gap);return{x,k,ls,xs,a:Math.min(...xs)-11,b:Math.max(...xs)+11}});
 const ns=[];
 for(let i=0;i<9;i++){const row=pills.filter(p=>p.x.l===i),slots=[];
  row.forEach(p=>{let j=0;const clash=q=>q.ls.some(id=>p.ls.includes(id))||!(p.b<q.a-6||p.a>q.b+6);while(slots[j]&&slots[j].some(clash))j++;(slots[j]=slots[j]||[]).push(p);p.j=j});
  ns[i]=Math.max(1,slots.length);row.forEach(p=>{p.dy=(p.j-(ns[i]-1)/2)*30})}
 const hh=ns.map(n=>66+n*30),yc=[];let acc=top+8;hh.forEach((h,i)=>{yc[i]=acc+h/2;acc+=h});
 const Y=i=>yc[i],H=acc+30,bandTop=i=>yc[i]-hh[i]/2,bandBot=i=>yc[i]+hh[i]/2;
 svg.setAttribute("width",width);svg.setAttribute("height",H);svg.setAttribute("viewBox",`0 0 ${width} ${H}`);
 let s="";
 [[0,2,"Cycle 1"],[3,5,"Cycle 2"],[6,8,"Cycle 3"]].forEach(([a,b,nm],z)=>{const y0=bandTop(a),y1=bandBot(b);s+=`<rect x="0" y="${y0}" width="${width}" height="${y1-y0}" fill="${z%2?"var(--bg)":"color-mix(in srgb,var(--ink) 4%,transparent)"}"/><text class="halo" x="8" y="${y0+16}" font-size="12" fill="var(--soft)">${nm}</text>`});
 for(let i=0;i<9;i++)s+=`<text class="halo" x="8" y="${Y(i)+6}" font-size="15" font-weight="700" fill="var(--ink)">${LBIG[i]}</text>`;
 /* 2. points de passage de chaque ligne */
 const wp=id=>{const m=M[id],f=m.findIndex(v=>v>0),last=8-[...m].reverse().findIndex(v=>v>0),pts=[];if(f<0)return pts;
  for(let i=f;i<=last;i++){const ps=pills.filter(p=>p.x.l===i&&p.ls.includes(id)).sort((p,q)=>p.dy-q.dy);
   if(ps.length)ps.forEach(p=>pts.push({x:p.xs[p.ls.indexOf(id)],y:Y(i)+p.dy,i,st:false}));
   else pts.push({x:X(laneOf(id)),y:Y(i),i,st:m[i]>0})}
  return pts};
 const seg=(p,q)=>{if(Math.abs(p.x-q.x)<.5)return `M${p.x},${p.y} V${q.y}`;const d=Math.min(26,(q.y-p.y)/3),a=p.y+d,b=q.y-d,m=(a+b)/2;return `M${p.x},${p.y} V${a} C${p.x},${m} ${q.x},${m} ${q.x},${b} V${q.y}`};
 const order=lines.slice().sort((a,b)=>(a.id===st.n)-(b.id===st.n));
 order.forEach(n=>{const L=PLAN_LINES[n.id],m=M[n.id],pts=wp(n.id),ia=plFirst(n);if(!pts.length)return;
  let g=`<g class="ln${n.id===st.n?" cur":""}${n.dom===st.pd?" hd":""}" data-n="${n.id}"><title>${esc(n.nom)} · ouvrir la notion</title>`;
  for(let k=0;k<pts.length-1;k++){const p=pts[k],q=pts[k+1],a=m[p.i],b=m[q.i],d=seg(p,q);
   const sty=p.i===q.i?(a>=2?"":` stroke-dasharray="7 6"`):(!a||!b?` stroke-dasharray="2 7" opacity=".45"`:(a>=2&&b>=2?"":` stroke-dasharray="7 6"`));
   g+=`<path d="${d}" fill="none" stroke="var(--bg)" stroke-width="${lw+5}"/><path d="${d}" fill="none" stroke="${L.c}" stroke-width="${lw}" stroke-linecap="round"${sty}/><path d="${d}" fill="none" stroke="transparent" stroke-width="14"/>`}
  const e=pts[pts.length-1];g+=`<path d="M${e.x},${e.y} V${e.y+16} M${e.x-9},${e.y+16} h18" stroke="${L.c}" stroke-width="${lw}" stroke-linecap="round"/>`;
  pts.forEach(p=>{if(!p.st)return;const big=p.i===ia,r=big?8:m[p.i]>=2?5.5:4;
   g+=`<circle class="stn" data-n="${n.id}" data-l="${p.i}" cx="${p.x}" cy="${p.y}" r="${r}" fill="${big?L.c:"var(--bg)"}" stroke="${big?"var(--bg)":L.c}" stroke-width="3"><title>${esc(n.nom)} · ${esc(LEVELS[p.i])} : ${esc(n.L[p.i].t)} · ouvrir l’année</title></circle>`;
   if(big)g+=`<circle cx="${p.x}" cy="${p.y}" r="11" fill="none" stroke="${L.c}" stroke-width="2.5" pointer-events="none"/>`});
  s+=g+"</g>";
 });
 /* 3. pastilles des correspondances, par-dessus les lignes */
 pills.forEach(p=>{const y=Y(p.x.l)+p.dy,on=p.k===st.px,lab=String(p.k+1),w=Math.max(p.b-p.a,lab.length*8+20),a=(p.a+p.b)/2-w/2;
  s+=`<g class="xc${on?" on":""}${p.ls.some(id=>NOTIONS.find(n=>n.id===id).dom===st.pd)?" hd":""}" data-x="${p.k}" tabindex="0" role="button" aria-label="Correspondance ${p.k+1} : ${esc(p.x.nm)}, ${esc(LEVELS[p.x.l])}"><title>${p.k+1}. ${esc(p.x.nm)} (${esc(LEVELS[p.x.l])})</title><rect x="${a}" y="${y-11}" width="${w}" height="22" rx="11" fill="${on?"light-dark(#fff6c7,#3a3412)":"var(--bg)"}" stroke="var(--ink)" stroke-width="${on?3.5:2.5}"/><text x="${a+w/2}" y="${y+4.5}" font-size="12" font-weight="700" text-anchor="middle" fill="var(--ink)">${lab}</text></g>`});
 lines.forEach(n=>{const L=PLAN_LINES[n.id],x=X(laneOf(n.id)),bw=Math.min(lane-4,52);
  s+=`<g class="ln${n.dom===st.pd?" hd":""}" data-n="${n.id}"><title>${esc(n.nom)}</title><rect x="${x-bw/2}" y="40" width="${bw}" height="48" rx="7" fill="${L.c}"/><svg x="${x-9}" y="44" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[DOMICON[n.dom]]}</svg><text x="${x}" y="80" font-size="12" font-weight="700" text-anchor="middle" fill="#fff">${esc(L.court)}</text></g>`});
 /* 4. accolades des domaines, au-dessus des pictogrammes : un clic isole le domaine */
 const runs=[];ids.forEach((id,k)=>{const d=NOTIONS.find(n=>n.id===id).dom,r=runs[runs.length-1];if(r&&r.d===d)r.b=k;else runs.push({d,a:k,b:k})});
 runs.forEach(r=>{const D=DOMAINS.find(z=>z.id===r.d),x0=X(r.a)-lane/2+3,x1=X(r.b)+lane/2-3,cx=(x0+x1)/2,lab=DSHORT[r.d],fits=lab.length*6.6+26<x1-x0,on=st.pd===r.d,iw=fits?lab.length*6.6+20:15,ix=cx-iw/2,col=on?"var(--ink)":"var(--soft)";
  s+=`<g class="dg${on?" on":""}" data-d="${r.d}" tabindex="0" role="button" aria-pressed="${on}" aria-label="${esc(D.nom)} : ${on?"réafficher toutes les lignes":"isoler les lignes de ce domaine"}"><title>${esc(D.nom)} · ${on?"réafficher toutes les lignes":"isoler les lignes de ce domaine"}</title><rect x="${x0}" y="0" width="${x1-x0}" height="36" fill="transparent"/><path d="M${x0},34 V28 H${x1} V34" fill="none" stroke="${on?D.c:"var(--soft)"}" stroke-width="${on?3:1.5}" stroke-linejoin="round"/><svg x="${ix}" y="7" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="${on?D.c:"var(--soft)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[DOMICON[r.d]]}</svg>${fits?`<text x="${ix+19}" y="19" font-size="12" font-weight="${on?700:500}" fill="${col}">${esc(lab)}</text>`:""}</g>`});
 svg.innerHTML=s;svg.classList.toggle("dimd",!!st.pd);svg.classList.toggle("hascur",!!st.n&&document.body.classList.contains("s2"));
}
function renderPX(){
 const x=st.px==null?null:CORRESP[st.px];
 if(!x)$("#pxp").innerHTML=`<p class="k">Correspondances</p><p>Cliquez sur une pastille numérotée du plan, ou sur une correspondance de la liste sous le plan, pour voir ce qui relie ces notions cette année-là.</p><ul class="pkey"><li><i class="kp"></i>trait plein : objectif d’apprentissage</li><li><i class="kd"></i>pointillés : préparé ou mobilisé</li><li><i class="kb"></i>grosse station : première année d’objectif</li></ul>`;
 else $("#pxp").innerHTML=`<button type="button" class="pxclose" id="pxclose" aria-label="Fermer la correspondance">${ic("x")}</button>`+`<p class="k">Correspondance ${st.px+1} · ${esc(LEVELS[x.l])}</p><h3>${esc(x.nm)}</h3><p>${esc(x.t)} ${lp(PLAN_LP)}</p><div class="go">${x.lines.map(id=>{const n=NOTIONS.find(m=>m.id===id);return `<button type="button" data-pgo="${id}" data-l="${x.l}">${plBadge(id)}<span>${esc(n.nom)} · ${esc(LBIG[x.l])}</span></button>`}).join("")}</div>`;
 $("#pxp").classList.toggle("on",!!x);
 $("#pxlist").innerHTML=`<h3>Les correspondances</h3>`+Array.from({length:9},(_,i)=>{const r=CORRESP.map((z,k)=>z.l===i?`<button class="pxb" type="button" data-x="${k}" aria-pressed="${k===st.px}"><s>${z.lines.map(id=>`<i style="background:${PLAN_LINES[id].c}"></i>`).join("")}</s>${k+1}. ${esc(z.nm)}</button>`:"").join("");return r?`<div class="pxrow"><b>${LBIG[i]}</b><div>${r}</div></div>`:""}).join("");
 document.querySelectorAll("#psvg .xc").forEach(g=>g.classList.toggle("on",+g.dataset.x===st.px));
}
function renderPLeg(){
 $("#pleg").innerHTML=DOMAINS.map(d=>{const ns=PLAN_ORDER.map(id=>NOTIONS.find(n=>n.id===id)).filter(n=>n&&n.dom===d.id);return ns.length?`<div><h3>${ic(DOMICON[d.id])}${esc(d.nom)}</h3><div class="plegl">${ns.map(n=>`<button class="plb" type="button" data-pgo="${n.id}">${plBadge(n.id)}<span>${esc(n.nom)}</span></button>`).join("")}</div></div>`:""}).join("");
}
(()=>{const svg=$("#psvg");
 svg.addEventListener("mouseover",e=>{const g=e.target.closest(".ln");svg.classList.toggle("dim",!!g);svg.querySelectorAll(".ln").forEach(x=>x.classList.toggle("hl",!!g&&x.dataset.n===g.dataset.n))});
 svg.addEventListener("mouseleave",()=>svg.classList.remove("dim"));
 svg.addEventListener("keydown",e=>{const dg=e.target.closest(".dg");if(dg&&(e.key==="Enter"||e.key===" ")){e.preventDefault();dg.dispatchEvent(new MouseEvent("click",{bubbles:true}));return}const x=e.target.closest(".xc");if(x&&(e.key==="Enter"||e.key===" ")){e.preventDefault();st.px=+x.dataset.x;renderPX();drawPlan();const g=$(`#psvg .xc[data-x="${st.px}"]`);if(g)g.focus()}});
 new ResizeObserver(()=>{if(st.view==="plan"&&!$("#planwrap").hidden)drawPlan()}).observe($("#pfig"));
})();
const STEPS=[
 {sel:"#q",t:"Chercher dans tous les programmes",x:"Tapez un mot, par exemple « dizaine » ou « bande numérique ». Les résultats s’affichent par notion et par année ; un clic ouvre directement le passage, surligné.",set:()=>{tourHome()}},
 {sel:"#pfig",t:"Le plan des lignes",x:"L’onglet « Plan des lignes » montre chaque notion comme une ligne de métro, de la PS à la 6e. Trait plein : objectif ; pointillés : préparé ou mobilisé. Un clic sur une ligne ouvre la notion, sur une station l’année ; les pastilles numérotées relient des notions qui se travaillent ensemble.",set:()=>{tourHome();setView("plan")}},
 {sel:"#doms",t:"Choisir une notion",x:"Les notions sont classées en huit domaines, ceux du programme du cycle 3, chacun avec sa couleur. Survolez un domaine pour voir ses équivalents aux cycles 1 et 2.",set:()=>{tourHome();setView("liste")}},
 {sel:"#scroll",t:"Le tableau de la notion",x:"Une ligne par entrée, une colonne par année, de la PS à la 6e. Trait plein : objectif d’apprentissage. Pointillés : préparé ou mobilisé. Gros point : première année. Les traits verticaux marquent les charnières GS→CP et CE2→CM1.",set:()=>{tourNotion(null,null)}},
 {sel:".sum[data-sum='4']",t:"En bref",x:"Survolez le titre d’une année pour lire sa synthèse. Sur tablette, un premier toucher l’affiche, un second ouvre le détail.",set:()=>{tourNotion(null,null);requestAnimationFrame(()=>{const e=document.querySelector(".sum[data-sum='4']");if(e)showTip(e)})},tip:true,right:true},
 {sel:".cell[data-row='6'][data-col='4']",t:"Une case = une entrée, une année",x:"Cliquer sur une case ouvre le détail de cette entrée pour cette année-là : ici « Rang et nombres ordinaux » en CE1. Cliquer sur le nom de l’année ouvre tout le contenu de l’année.",set:()=>{tourNotion(null,null)}},
 {sel:"#drawer",t:"Le détail, filtré",x:"Seuls les objectifs, exemples et points de vigilance de l’entrée choisie sont affichés ; « Tout voir pour l’année » retire le filtre. Les pastilles « Afficher » masquent ou montrent une rubrique : ici « Objectifs » est active, « Exemples » est barrée, donc masquée ; un clic la réaffiche.",set:()=>{tourNotion(4,6,{e:false})},side:true},
 {sel:"#full",t:"Projeter et partager",x:"Le bouton plein écran agrandit le détail pour une projection ; ← → changent d’année, Échap revient en arrière. L’adresse de la page garde ce que vous regardez : copiez-la pour partager. Le bouton « Aide », en haut à droite, rouvre l’aide à tout moment.",set:()=>{tourNotion(4,6,{e:false})}},
 {sel:"#bar [data-sources]",t:"Les sources et leurs dates",x:"Le bouton « Sources » présente les textes utilisés, cycle par cycle : programmes avec leur Bulletin officiel et leur rentrée d’application, livrets et guides avec la date de leur version. Dans le détail d’une année, le lien « Sources du cycle » y mène directement.",set:()=>{tourNotion(null,null)}}
];
function tourHome(){if(st.n||st.l!=null){st.n=null;st.l=null;st.c=null;st.hl="";apply()}$("#q").value="";$("#results").innerHTML="";renderPicker(null);document.body.classList.remove("pick-open")}
function tourNotion(l,c,show){st.full=false;st.show=Object.assign({o:true,a:true,m:true,e:true,v:true},show||{});if(st.n!=="entiers"){st.n="entiers";st.l=null;st.c=null;renderNotion()}st.l=l;st.c=c;st.hl="";document.body.classList.remove("pick-open");apply()}
function startTour(){
 hideTip();
 T.snap={view:st.view,show:Object.assign({},st.show),n:st.n,l:st.l,c:st.c,hl:st.hl,full:st.full,pick:document.body.classList.contains("pick-open"),q:$("#q").value,y:scrollY,focus:document.activeElement};
 T.on=true;T.i=0;$("#tour").hidden=false;document.body.classList.add("touring");showStep();
}
function endTour(){
 T.on=false;$("#tour").hidden=true;document.body.classList.remove("touring");hideTip();mark("welcome");
 const s=T.snap;st.full=s.full;st.show=s.show;if(s.view!==st.view)setView(s.view);
 if(s.n){if(st.n!==s.n){st.n=s.n;renderNotion()}st.l=s.l;st.c=s.c;st.hl=s.hl;apply()}else{st.n=null;st.l=null;st.c=null;st.hl="";apply()}
 document.body.classList.toggle("pick-open",s.pick);apply();
 $("#q").value=s.q;search(s.q);
 window.scrollTo(0,s.y);if(s.focus&&s.focus.focus)s.focus.focus({preventScroll:true});
}
function stepTour(d){const j=T.i+d;if(j<0)return;if(j>=STEPS.length){endTour();return}T.i=j;showStep()}
function showStep(){
 const S=STEPS[T.i];if(!S.tip)hideTip();S.set();
 $("#tstep").textContent=`Étape ${T.i+1} sur ${STEPS.length}`;
 $("#ttitle").textContent=S.t;$("#ttext").textContent=S.x;
 $("#tprev").disabled=T.i===0;$("#tnext").textContent=T.i===STEPS.length-1?"Terminer":"Suivant";
 const el=document.querySelector(S.sel);
 if(el&&!S.side&&el.closest("#drawer")==null)el.scrollIntoView({block:"center",behavior:"auto"});
 setTimeout(()=>{placeStep();$("#tnext").focus({preventScroll:true});if(S.tip){const e=document.querySelector(S.sel);if(e)showTip(e)}},S.side?260:60);
}
function placeStep(){
 if(!T.on)return;
 const S=STEPS[T.i],el=document.querySelector(S.sel),h=$("#thole"),p=$("#tpop");
 if(!el){h.style.cssText="display:none";p.style.cssText="left:50%;top:50%;transform:translate(-50%,-50%)";return}
 const r=el.getBoundingClientRect(),pad=6,vw=innerWidth,vh=innerHeight;
 const x=Math.max(4,r.left-pad),y=Math.max(4,r.top-pad),w=Math.min(vw-8,r.right+pad)-x,hh=Math.min(vh-8,r.bottom+pad)-y;
 h.style.cssText=`display:block;left:${x}px;top:${y}px;width:${w}px;height:${hh}px`;
 const pw=Math.min(380,vw-24);p.style.width=pw+"px";p.style.transform="none";
 const ph=p.offsetHeight;let left,top;
 if(S.right){const tr=tip.classList.contains("show")?tip.getBoundingClientRect():null;const rx=Math.max(x+w,tr?tr.right:0)+16;if(rx+pw<vw-12){p.style.left=rx+"px";p.style.top=Math.min(Math.max(12,(tr?tr.top:y)),vh-ph-12)+"px";return}const lx=Math.min(x,tr?tr.left:x)-pw-16;if(lx>12){p.style.left=lx+"px";p.style.top=Math.min(Math.max(12,(tr?tr.top:y)),vh-ph-12)+"px";return}}
 if(S.side&&x-pw-16>12){left=x-pw-16;top=Math.min(Math.max(12,vh/2-ph/2),vh-ph-12)}
 else if(y+hh+12+ph<vh-8){top=y+hh+12;left=Math.min(Math.max(12,x+w/2-pw/2),vw-pw-12)}
 else if(y-12-ph>8){top=y-12-ph;left=Math.min(Math.max(12,x+w/2-pw/2),vw-pw-12)}
 else{top=vh-ph-12;left=Math.min(Math.max(12,x+w/2-pw/2),vw-pw-12)}
 p.style.left=left+"px";p.style.top=top+"px";
}
$("#tnext").addEventListener("click",()=>stepTour(1));
$("#tprev").addEventListener("click",()=>stepTour(-1));
$("#tskip").addEventListener("click",endTour);
addEventListener("resize",()=>{if(T.on)placeStep()});
addEventListener("scroll",()=>{if(T.on)placeStep()},true);
$("#tpop").addEventListener("keydown",e=>{if(e.key!=="Tab")return;const f=[...$("#tpop").querySelectorAll("button:not(:disabled)")];const a=f.indexOf(document.activeElement);if(e.shiftKey&&a<=0){f[f.length-1].focus();e.preventDefault()}else if(!e.shiftKey&&a===f.length-1){f[0].focus();e.preventDefault()}});
const H0=location.hash;
if(H0==="#plan")st.view="plan";if(H0==="#liste")st.view="liste";
renderPicker(null);renderView();
const deep=fromHash();if(deep)renderNotion();
apply();try{const s=navState();s.depth=0;history.replaceState(s,"",location.href)}catch(e){}
if(H0==="#sources")openSources(0);
else if(!seen("welcome")&&!deep)$("#welcome").hidden=false;
}
