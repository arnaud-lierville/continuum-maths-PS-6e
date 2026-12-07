/* Plan des lignes (vue « Plan » de l’accueil).
   Lecture proposée : couleurs, abréviations et correspondances sont rédigées pour ce continuum ;
   elles ne citent pas les programmes. Niveaux : 0 PS … 8 6e. */
const PLAN_LINES={
 entiers:{court:"Ent",c:"#b71c1c"},calcul:{court:"Calc",c:"#e53935"},operations:{court:"Op",c:"#f06292"},resolution:{court:"Rés",c:"#8e1b3f"},
 fractions:{court:"Frac",c:"#ff7043"},decimaux:{court:"Déc",c:"#c2185b"},
 algebre:{court:"Alg",c:"#1f5fbf"},proportionnalite:{court:"Prop",c:"#8a6a00"},
 monnaie:{court:"Mon",c:"#e0a100"},longueurs:{court:"Long",c:"#d97300"},temps:{court:"Tps",c:"#a65200"},aires:{court:"Aire",c:"#f4b860"},angles:{court:"Ang",c:"#7b4a12"},
 figures:{court:"Fig",c:"#2e7d32"},solides:{court:"Sol",c:"#66bb6a"},reperage:{court:"Rep",c:"#1b5e20"},
 donnees:{court:"Don",c:"#7a3fb0"},probabilites:{court:"Prob",c:"#b0306f"},programmation:{court:"Prog",c:"#0f8790"}
};
/* Ordre des couloirs : calculé pour rapprocher les lignes souvent reliées par une correspondance, en gardant autant que possible les domaines groupés. */
const PLAN_ORDER=["probabilites","donnees","proportionnalite","resolution","operations","calcul","entiers","fractions","decimaux","monnaie","longueurs","temps","algebre","programmation","figures","angles","aires","solides","reperage"];
const CORRESP=[
 {l:0,nm:"Comparer",lines:["entiers","longueurs"],t:"Avant 4 ans, comparer des collections et comparer des objets selon leur longueur relèvent du même geste : percevoir, puis vérifier par une action (correspondance terme à terme, mise à la même origine)."},
 {l:1,nm:"Piste et bande numérique",lines:["entiers","resolution"],t:"Le rang sur une piste du type jeu de l’oie sert à la fois à construire le nombre-position et à résoudre les premiers problèmes de déplacement."},
 {l:1,nm:"Partager, grouper",lines:["resolution","operations"],t:"Les problèmes de groupement et de partage équitable donnent un premier sens à ce qui deviendra la multiplication et la division."},
 {l:2,nm:"Compositions et décompositions",lines:["entiers","calcul","operations"],t:"« Cinq, c’est deux et trois » : les décompositions verbalisées servent à dénombrer, préparent les faits additifs et le sens de l’addition."},
 {l:3,nm:"Dizaines et euros",lines:["entiers","monnaie"],t:"Après le matériel multibase, la monnaie (dix pièces de 1 € valent un billet de 10 €) est un appui pour la numération décimale."},
 {l:3,nm:"Problèmes et opérations",lines:["resolution","operations","calcul"],t:"Le modèle en quatre phases relie la compréhension du problème, le choix de l’opération et le calcul, mental ou posé."},
 {l:4,nm:"Centimes et virgule",lines:["monnaie","decimaux"],t:"L’écriture à virgule d’une somme d’argent (2,05 €) est une première rencontre des décimaux, sans le nom des dixièmes et des centièmes."},
 {l:4,nm:"Moitiés et quarts",lines:["fractions","temps","calcul"],t:"Moitié, demi et quart circulent entre les fractions d’un tout, la demi-heure et les quarts d’heure, et les moitiés mémorisées en calcul mental."},
 {l:4,nm:"Angle droit",lines:["angles","figures"],t:"L’angle droit, vérifié à l’équerre et codé, sert à reconnaître et à justifier les carrés, les rectangles et les triangles rectangles."},
 {l:5,nm:"Mesurer avec des fractions",lines:["fractions","longueurs"],t:"Graduer une bande-unité en quarts ou en dixièmes permet de mesurer des longueurs non entières et donne aux fractions un statut de nombre."},
 {l:5,nm:"Montants posés",lines:["monnaie","operations","decimaux"],t:"Les additions et soustractions posées s’étendent aux montants en euro écrits avec une virgule."},
 {l:5,nm:"« Fois plus »",lines:["resolution","proportionnalite"],t:"La comparaison multiplicative installe les expressions « fois plus » et « fois moins », qui porteront les raisonnements de proportionnalité au cours moyen."},
 {l:5,nm:"Tableaux à double entrée",lines:["resolution","donnees"],t:"Le tableau qui recense les produits cartésiens est aussi celui qui organise des données selon deux critères."},
 {l:6,nm:"Fractions décimales",lines:["fractions","decimaux"],t:"Les décimaux sont réintroduits comme fractions décimales ; l’écriture à virgule code leur somme (35,78 = 35 + 7/10 + 8/100)."},
 {l:6,nm:"Conversions et numération",lines:["longueurs","decimaux"],t:"Convertir sans tableau (3,5 m = 350 cm) renforce la compréhension de la numération décimale, et les décimaux mesurent quand les entiers ne suffisent plus."},
 {l:6,nm:"Schéma en barre",lines:["resolution","algebre"],t:"Le schéma en barre, outil de modélisation des problèmes, représente aussi des relations entre nombres inconnus."},
 {l:6,nm:"Programmes",lines:["algebre","programmation","figures"],t:"Programmes de calcul et programmes de construction relèvent à la fois de l’algèbre, de la géométrie et de la pensée informatique."},
 {l:7,nm:"Multiples et diviseurs",lines:["entiers","fractions"],t:"Diviseurs et multiples communs sont renforcés pour comparer, additionner et soustraire des fractions."},
 {l:7,nm:"Issues en deux étapes",lines:["probabilites","donnees"],t:"Tableaux à double entrée et arbres recensent les issues d’une expérience aléatoire en deux étapes."},
 {l:8,nm:"Le quotient a/b",lines:["fractions","decimaux","probabilites"],t:"La fraction devient quotient ; « a chances sur b » devient le nombre a/b ; un quotient peut être décimal ou non."},
 {l:8,nm:"Pourcentages",lines:["proportionnalite","decimaux","fractions"],t:"Le pourcentage est une écriture d’un nombre (25 % = 0,25 = 1/4), une proportion et un opérateur appliqué à une grandeur."},
 {l:8,nm:"Formules",lines:["aires","longueurs","algebre"],t:"Les formules de périmètre et d’aire sont une première sensibilisation au calcul littéral : on substitue une valeur à une lettre."},
 {l:8,nm:"Médiatrice et angles",lines:["figures","angles"],t:"Distances et angles sont les deux sujets d’étude de la géométrie de 6e : médiatrice, bissectrice, angles du triangle."},
 {l:8,nm:"Assemblages de cubes",lines:["solides","aires"],t:"Voir dans l’espace des assemblages de cubes et les dénombrer conduit à déterminer des volumes en centimètres cubes."}
];
