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
const DOMAINS=[
 {id:"nc",nom:"Nombres et calcul",c:"#d62839"},
 {id:"rp",nom:"Résolution de problèmes",c:"#b0306f"},
 {id:"gm",nom:"Grandeurs et mesures",c:"#d97300"},
 {id:"eg",nom:"Espace et géométrie",c:"#2e7d32"},
 {id:"ma",nom:"Motifs, algèbre et données",c:"#1f5fbf"},
 {id:"pi",nom:"Pensée informatique",c:"#0f8790"}
];
/* Notions prévues, pas encore rédigées */
const PLANNED=[["nc","Calcul mental et faits numériques"],["nc","Les quatre opérations"],["nc","Fractions"],["nc","Nombres décimaux"],["rp","Problèmes additifs, multiplicatifs, de partage"],["gm","Longueurs, masses, contenances"],["gm","Monnaie"],["gm","Temps et durées"],["eg","Solides et figures planes"],["eg","Repérage dans l’espace"],["ma","Motifs organisés et pensée algébrique"],["ma","Proportionnalité"],["ma","Données"],["pi","Programmation de déplacements"]];
const NOTIONS=[];
