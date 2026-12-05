/* Données du continuum PS–6e
   Chaque item : ["texte",[entrées],note?] (exemples : ["source","texte",[entrées],note?]) ; sans note = texte exact de la source, avec note = « d’après » (la note dit ce qui a été fait), entrées numérotées à partir de 0 dans f ; [] = item général — rédigées à partir des programmes en vigueur
   (cycles 1 et 2 : arrêté du 22 octobre 2024, BO du 31 octobre 2024 ; cycle 3 : BO du 17 avril 2025),
   des livrets d'accompagnement (avant 4 ans à 6e) et des guides fondamentaux.
   Codes des entrées : un chiffre par niveau, avant 4 ans, dès 4 ans, dès 5 ans, CP, CE1, CE2, CM1, CM2, 6e
   0 = absent · 1 = préparé ou mobilisé · 2 = objectif d'apprentissage · 3 = acquis attendu (fin de maternelle) ou automatisme */
const LEVELS=["Avant 4 ans (PS)","Dès 4 ans (MS)","Dès 5 ans (GS)","CP","CE1","CE2","CM1","CM2","6e"];
const LBIG=["PS","MS","GS","CP","CE1","CE2","CM1","CM2","6e"];
const LSMALL=["avant 4 ans","dès 4 ans","dès 5 ans","","","","","",""];
const SOURCES={P1:"Programme du cycle 1",P2:"Programme du cycle 2",P3:"Programme du cycle 3",L3:"Livret d’accompagnement, avant 4 ans",L4:"Livret d’accompagnement, à partir de 4 ans",L5:"Livret d’accompagnement, à partir de 5 ans",LCP:"Livret d’accompagnement CP",LCE1:"Livret d’accompagnement CE1",LCE2:"Livret d’accompagnement CE2",LCM1:"Livret d’accompagnement CM1",LCM2:"Livret d’accompagnement CM2",L6:"Livret d’accompagnement 6e",GM:"Guide « La construction du nombre à l’école maternelle »",GCP:"Guide « Pour enseigner les nombres, le calcul et la résolution de problèmes au CP »"};
/* Domaines : intitulés des rubriques du programme du cycle 3, qui énumère lui-même ces domaines
   (« Organisation du programme »). eq = équivalents aux cycles 1 et 2 : rapprochement proposé (lecture proposée). */
const DOMAINS=[
 {id:"nc",nom:"Nombres, calcul et résolution de problèmes",c:"#d62839",eq:{c1:"Découvrir les nombres · Utiliser les nombres pour résoudre des problèmes",c2:"Nombres, calcul et résolution de problèmes"}},
 {id:"al",nom:"Algèbre",c:"#1f5fbf",eq:{c1:"Se familiariser avec les motifs organisés",c2:"pas de rubrique propre ; les suites sont étudiées avec les nombres ordinaux"}},
 {id:"gm",nom:"Grandeurs et mesures",c:"#d97300",eq:{c1:"Explorer des grandeurs : la longueur, la masse",c2:"Grandeurs et mesures"}},
 {id:"eg",nom:"Espace et géométrie",c:"#2e7d32",eq:{c1:"Explorer les solides et les formes planes",c2:"Espace et géométrie"}},
 {id:"od",nom:"Organisation et gestion de données",c:"#7a3fb0",eq:{c1:"pas de domaine",c2:"Organisation et gestion de données"}},
 {id:"pb",nom:"Les probabilités",c:"#b0306f",eq:{c1:"pas de domaine",c2:"pas de domaine"}},
 {id:"pr",nom:"La proportionnalité",c:"#8a6a00",eq:{c1:"pas de domaine",c2:"pas de rubrique propre ; problèmes multiplicatifs"}},
 {id:"pi",nom:"Initiation à la pensée informatique",c:"#0f8790",eq:{c1:"pas de domaine",c2:"pas de rubrique propre ; codage de déplacements"}}
];
/* Notions prévues, pas encore rédigées */
const PLANNED=[["nc","Les quatre opérations"],["nc","Fractions"],["nc","Nombres décimaux"],["nc","Résolution de problèmes"],["al","Motifs, suites et pensée algébrique"],["gm","Longueurs, masses, contenances"],["gm","Monnaie"],["gm","Temps et durées"],["gm","Aires et volumes"],["gm","Angles"],["eg","Solides et figures planes"],["eg","Repérage et déplacements dans l’espace"],["od","Données"],["pb","Probabilités"],["pr","Proportionnalité"],["pi","Programmation"]];
const NOTIONS=[];

/* Sources : références, dates et rentrées d'application (fenêtre « Sources »).
   Programmes : date du texte officiel. Livrets et guides : date de la version du fichier (métadonnées du PDF).
   fichier + empreinte (SHA-256, 16 caractères) : contrôlés par outils/verifier.py */
const SOURCES_DOCS={
 cycles:[
  {c:1,nom:"Cycle 1",niveaux:"Maternelle : avant 4 ans, dès 4 ans, dès 5 ans",url:"https://eduscol.education.gouv.fr/4674/acquerir-les-premiers-outils-mathematiques-cycle-1",
   prog:{k:"P1",titre:"Programme d’enseignement pour l’acquisition des premiers outils mathématiques du cycle 1",ref:"Arrêté du 22 octobre 2024",bo:"BOENJS du 31 octobre 2024",vig:"Rentrée 2025",fichier:"Annexe 2 – Programme d’enseignement pour l’acquisition des premiers outils mathématiques du cycle 1-403815.pdf",sha:"d1473025200ad2f5"},
   docs:[
    {k:"L3",titre:"Livret d’accompagnement « avant 4 ans »",date:"Version de janvier 2026",fichier:"2025livretaccompagnementmathavant4ans-111939.pdf",sha:"cde97e6da7de36a0"},
    {k:"L4",titre:"Livret d’accompagnement « à partir de 4 ans »",date:"Version de juillet 2025",fichier:"2025livretaccompagnementmathapartirde4anspdf-112368.pdf",sha:"8ff585ea7c7f2d6d"},
    {k:"L5",titre:"Livret d’accompagnement « à partir de 5 ans »",date:"Version de novembre 2025",fichier:"2025livretaccompagnementmathapartirde5anspdf-123112.pdf",sha:"8ee67837e60fd085"}]},
  {c:2,nom:"Cycle 2",niveaux:"CP, CE1, CE2",url:"https://eduscol.education.gouv.fr/4746/ressources-d-accompagnement-du-programme-de-mathematiques-au-cycle-2",
   prog:{k:"P2",titre:"Programme de mathématiques du cycle 2",ref:"Arrêté du 22 octobre 2024",bo:"BOENJS du 31 octobre 2024",vig:"Rentrée 2025 : CP, CE1, CE2",fichier:"Annexe 4 – Programme de mathématiques du cycle 2-403821.pdf",sha:"0fe8dfba39f78215"},
   docs:[
    {k:"LCP",titre:"Livret d’accompagnement CP",date:"Version de juillet 2025",fichier:"2025livretaccompagnementmathcppdf-111984.pdf",sha:"ad5d669451653232"},
    {k:"LCE1",titre:"Livret d’accompagnement CE1",date:"Version d’octobre 2025",fichier:"2025livretaccompagnementmathce1pdf-116325.pdf",sha:"150f0724bc2cfcce"},
    {k:"LCE2",titre:"Livret d’accompagnement CE2",date:"Version de novembre 2025",fichier:"2025livretaccompagnementmathce2pdf-122974.pdf",sha:"711e6512c1100728"}]},
  {c:3,nom:"Cycle 3",niveaux:"CM1, CM2, 6e",url:"https://eduscol.education.gouv.fr/5712/ressources-d-accompagnement-du-programme-de-mathematiques-au-cycle-3",
   prog:{k:"P3",titre:"Programme de mathématiques du cycle 3",ref:"",bo:"BOENJS du 17 avril 2025",vig:"Rentrée 2025 : CM1, 6e · rentrée 2026 : CM2",fichier:"programme-de-math-matiques-pour-le-cycle-3-439827.pdf",sha:"f3f79a75ca8be7f5"},
   docs:[
    {k:"LCM1",titre:"Livret d’accompagnement CM1",date:"Version de septembre 2026",fichier:"2026livretaccompagnementmathematiquescm1-129268.pdf",sha:"d25d524b3efc31bb"},
    {k:"LCM2",titre:"Livret d’accompagnement CM2",date:"Version d’août 2026",fichier:"2026-livret-accompagnement-mathematiques-cm2-128556.pdf",sha:"49c42efad4c6117a"},
    {k:"L6",titre:"Livret d’accompagnement 6e",date:"Version d’avril 2026",fichier:"2026livretaccompagnementmaths6e-pdf-126656.pdf",sha:"c85a956238666921"}]}
 ],
 autres:[
  {k:"GM",titre:"Guide « La construction du nombre à l’école maternelle »",date:"Version de septembre 2023",fichier:"guide-pour-enseigner-la-construction-du-nombre-l-ecole-maternelle-100773.pdf",sha:"540ae1740c9ded13"},
  {k:"GCP",titre:"Guide « Pour enseigner les nombres, le calcul et la résolution de problèmes au CP »",date:"Version de septembre 2021",fichier:"guide-pour-enseigner-les-nombres-le-calcul-et-la-resolution-de-problemes-au-cp-68664.pdf",sha:"f2722f2db4f859a5"},
  {k:"GCM",titre:"Guide « La résolution de problèmes mathématiques au cours moyen »",date:"Version de janvier 2022",fichier:"guide-resolution-de-problemes-cours-moyen-90990.pdf",sha:"e2d0649aab79bca3"},
  {k:"GCOL",titre:"Guide « La résolution de problèmes mathématiques au collège »",date:"Version de janvier 2022",fichier:"guide-resolution-de-problemes-mathematiques-au-college-73914.pdf",sha:"d9832953fcfde74a"},
  {k:"CAL",titre:"Calendrier de mise en œuvre des nouveaux programmes",date:"Document de juillet 2026",fichier:"calendriernouveauxprogrammes-129025.pdf",sha:"cdbefc6818f58933"}
 ]
};
