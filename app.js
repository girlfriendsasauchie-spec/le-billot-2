const M={G:"Griller / poêler",R:"Rôtir",B:"Braiser / mijoter",P:"Pocher / bouillir",S:"Salaison / charcuterie",T:"Abats",H:"Hacher / farce"};
const parse=t=>t.trim().split("\n").map(l=>{const[z,n,m,d]=l.split("|");return{z,n,m,d:d||""}});
// zone|morceau|cuissons|détail
const CUTS={
boeuf:parse(`
Collier|Collier|BP|bourguignon, pot-au-feu
Collier|Pièce parée|G|muscle extrait du collier
Basses côtes|Basse côte|GB|suite de l'entrecôte vers le collier
Basses côtes|Persillé de basse côte|G|
Côtes|Côte de bœuf|GR|avec os
Côtes|Entrecôte|G|côte désossée
Côtes|Dessus de côte|P|
Aloyau|Filet|GR|le plus tendre
Aloyau|Chateaubriand|G|cœur de filet, tranche épaisse
Aloyau|Tournedos|G|tranche de filet bardée
Aloyau|Faux-filet (contre-filet)|GR|
Aloyau|T-bone|G|faux-filet et filet avec l'os
Aloyau|Bavette d'aloyau|G|
Rumsteck|Rumsteck|GR|cœur : milieu de rumsteck
Rumsteck|Aiguillette de rumsteck|GR|
Rumsteck|Aiguillette baronne|GR|
Cuisse|Tende de tranche|GR|avec la poire et le merlan
Cuisse|Poire|GR|
Cuisse|Merlan|G|
Cuisse|Rond de tranche|GR|tranche grasse
Cuisse|Mouvant de tranche|GR|tranche grasse
Cuisse|Plat de tranche|GR|tranche grasse
Cuisse|Dessus de tranche|G|
Cuisse|Araignée|G|logée dans l'os du bassin
Cuisse|Gîte à la noix|GRB|
Cuisse|Rond de gîte|RB|
Cuisse|Nerveux de gîte-noix|GB|
Cuisse|Jarret arrière (gîte)|PB|
Queue|Queue|BP|
Épaule|Paleron|BG|griller si le nerf est retiré
Épaule|Macreuse à braiser|BP|
Épaule|Macreuse à bifteck (dessous)|GR|
Épaule|Jumeau à bifteck|GR|
Épaule|Jumeau à pot-au-feu|BP|
Épaule|Dessus de palette (surprise)|G|
Poitrine et flanc|Plat de côtes|PB|
Poitrine et flanc|Poitrine (gros bout)|PB|
Poitrine et flanc|Tendron|PB|
Poitrine et flanc|Flanchet|PB|
Poitrine et flanc|Bavette de flanchet|G|
Poitrine et flanc|Onglet|G|pilier du diaphragme (abat)
Poitrine et flanc|Hampe|G|bord du diaphragme (abat)
Jarret avant|Jarret avant (gîte)|PB|
Tête et abats|Joue|BP|
Tête et abats|Langue|PT|
Tête et abats|Cœur|GT|
Tête et abats|Foie|GT|
Tête et abats|Rognons|GT|
Tête et abats|Tripes (panse, bonnet, feuillet, caillette)|BT|
Tête et abats|Os à moelle|P|`),
veau:parse(`
Collier|Collier|BP|blanquette, sauté
Côtes|Côtes découvertes|GB|
Côtes|Côtes secondes|G|
Côtes|Côtes premières|G|
Côtes|Carré de veau|R|
Longe|Côte filet|G|
Longe|Longe|R|
Longe|Filet mignon|GR|
Longe|Rognonnade|R|longe roulée avec le rognon
Quasi|Quasi (cul de veau)|R|
Cuisseau|Noix|GR|escalopes
Cuisseau|Sous-noix|GR|
Cuisseau|Noix pâtissière|GR|
Cuisseau|Grenadin|G|taillé dans la noix ou le filet
Cuisseau|Fricandeau|RB|
Jarrets|Jarret arrière|BP|osso buco
Jarrets|Jarret avant|BP|
Épaule|Épaule roulée|RB|
Épaule|Macreuse|RB|
Épaule|Palette|BR|
Poitrine|Poitrine|BR|souvent farcie
Poitrine|Tendron|BG|
Poitrine|Flanchet|BP|
Queue|Queue|B|
Tête et abats|Tête de veau|PT|
Tête et abats|Langue|PT|
Tête et abats|Cervelle|T|
Tête et abats|Ris de veau (thymus)|BT|
Tête et abats|Foie|GT|
Tête et abats|Rognons|GT|
Tête et abats|Cœur|T|
Tête et abats|Fraise|PT|
Tête et abats|Pieds|PT|`),
agneau:parse(`
Collier|Collier|B|navarin
Côtes|Côtes découvertes|G|
Côtes|Côtes secondes|G|
Côtes|Côtes premières|G|
Côtes|Carré|R|
Selle et filet|Côtes filet|G|
Selle et filet|Mutton chop (double côte filet)|G|
Selle et filet|Selle|R|
Selle et filet|Filet|GR|
Selle et filet|Filet mignon|G|
Selle et filet|Canon|GR|longe désossée
Selle et filet|Noisettes|G|
Gigot|Gigot entier|R|
Gigot|Gigot raccourci|R|
Gigot|Selle de gigot|R|
Gigot|Souris|B|
Gigot|Tranche de gigot|G|
Épaule|Épaule|RB|
Épaule|Épaule roulée|R|
Épaule|Souris d'épaule|B|
Poitrine|Poitrine|BG|
Poitrine|Haut de côtes|BG|épigrammes
Poitrine|Baron (deux gigots et la selle)|R|pièce de gros
Tête et abats|Ris|T|
Tête et abats|Cervelle|T|
Tête et abats|Langue|PT|
Tête et abats|Foie|GT|
Tête et abats|Rognons|GT|
Tête et abats|Cœur|GT|
Tête et abats|Animelles|T|
Tête et abats|Pieds (et tripoux)|BT|`),
porc:parse(`
Tête|Tête|PS|fromage de tête
Tête|Joue|B|
Tête|Oreilles|PT|
Tête|Groin|PT|
Tête|Langue|PT|
Gorge|Gorge|HS|pâtés, saucisses
Échine|Échine|GRB|
Échine|Côtes d'échine|G|
Carré et filet|Côtes premières|G|
Carré et filet|Côtes filet|G|
Carré et filet|Carré|R|
Carré et filet|Filet (longe)|R|
Carré et filet|Filet mignon|GR|
Carré et filet|Pointe de filet|R|
Gras de dos|Bardière (lard gras)|S|bardes, lardons
Jambon|Jambon|SR|cuit ou sec
Jambon|Rouelle|RB|tranche épaisse de jambon
Jambon|Noix, sous-noix, noix pâtissière|GRS|
Épaule|Palette|PRB|
Épaule|Épaule|RBS|
Jarrets|Jambonneau (jarret) avant|PS|
Jarrets|Jambonneau (jarret) arrière|PS|
Poitrine|Poitrine (lard)|GBS|lardons, ventrèche
Poitrine|Travers|GR|
Poitrine|Plat de côtes|PB|petit salé
Pieds et queue|Pieds|PT|
Pieds et queue|Queue|PT|
Abats|Foie|GT|
Abats|Rognons|GT|
Abats|Cœur|T|
Abats|Crépine|H|enveloppe les crépinettes
Abats|Boyaux|S|saucisses, andouilles
Abats|Panne|S|graisse pour le saindoux`)};
const BOV="Abondance,Armoricaine,Aubrac,Bazadaise,Béarnaise,Bleue de Bazougers,Bleue du Nord,Blonde d'Aquitaine,Bordelaise,Brave (de combat),Bretonne pie noir,Casta (Aure et Saint-Girons),Charolaise,Corse,Créole,Ferrandaise,Froment du Léon,Gasconne des Pyrénées,Gasconne aréolée (Mirandaise),INRA 95,Limousine,Lourdaise,Maraîchine,Marine landaise,Montbéliarde,Nantaise,Normande,Parthenaise,Pie rouge des plaines,Raço di Biou (Camargue),Rouge des Prés (Maine-Anjou),Rouge flamande,Salers,Saosnoise,Simmental française,Tarentaise (Tarine),Villard-de-Lans,Vosgienne";
const RACES={boeuf:BOV,veau:BOV,
agneau:"Aure et Campan,Avranchin,Barégeoise,Basco-béarnaise,Belle-Île,Berrichon de l'Indre,Berrichon du Cher,Bizet,Blanche du Massif central,Bleu du Maine,Boulonnaise,Brigasque,Castillonnaise,Caussenarde des garrigues,Causses du Lot,Charmoise,Charollais,Corse,Cotentin,Est à laine mérinos,Grivette,Île-de-France,Lacaune lait,Lacaune viande,Landaise,Landes de Bretagne,Limousine,Lourdaise,Manech tête noire,Manech tête rousse,Martinik,Mérinos d'Arles,Mérinos de Rambouillet,Mérinos précoce,Montagne Noire,Mourérous,Mouton vendéen,Noire du Velay,Ouessant,Préalpes du Sud,Raïole,Rava,Romane (INRA 401),Rouge de l'Ouest,Rouge du Roussillon,Roussin de la Hague,Solognote,Southdown français,Tarasconnaise,Thônes et Marthod",
porc:"Basque (Kintoa),Bayeux,Blanc de l'Ouest,Cul noir du Limousin,Gascon (Noir de Bigorre),Nustrale (Corse)"};
const NOTE={veau:"Le veau n'a pas de races à part : ce sont les races bovines. En viande, on rencontre souvent le Limousin, la Blonde d'Aquitaine et les veaux de races laitières.",
porc:"Ce sont les 6 races locales. En élevage courant, on trouve surtout Large White, Landrace, Piétrain et Duroc, et leurs croisements.",
agneau:"Les races étrangères élevées en France (Texel, Suffolk…) ne sont pas listées.",boeuf:"Les races étrangères élevées en France (Angus, Hereford, Holstein…) ne sont pas listées."};
// schéma : zone,x,y,w,h
const MAP={
boeuf:"Tête et abats,0,0,70,110;Collier,70,0,45,140;Basses côtes,115,0,40,100;Côtes,155,0,45,100;Aloyau,200,0,50,100;Rumsteck,250,0,40,100;Cuisse,290,0,70,160;Queue,360,0,40,160;Épaule,115,100,70,60;Poitrine et flanc,185,100,105,100;Jarret avant,70,140,115,60;Cuisse,290,160,110,40",
veau:"Tête et abats,0,0,70,110;Collier,70,0,50,140;Côtes,120,0,80,100;Longe,200,0,55,100;Quasi,255,0,35,100;Cuisseau,290,0,70,160;Queue,360,0,40,160;Épaule,120,100,65,60;Poitrine,185,100,105,100;Jarrets,70,140,115,60;Jarrets,290,160,110,40",
agneau:"Tête et abats,0,0,70,110;Collier,70,0,50,140;Côtes,120,0,85,100;Selle et filet,205,0,80,100;Gigot,285,0,115,200;Épaule,70,140,115,60;Épaule,120,100,65,40;Poitrine,185,100,100,100",
porc:"Tête,0,0,70,110;Gorge,70,100,45,40;Échine,70,0,75,100;Carré et filet,145,30,145,70;Gras de dos,145,0,145,30;Jambon,290,0,110,160;Épaule,115,100,75,60;Poitrine,190,100,100,100;Jarrets,70,140,120,60;Jarrets,290,160,55,40;Pieds et queue,345,160,55,40;Abats,0,110,70,90"};
const BODY="M8 58Q14 30 46 28L66 14Q80 8 100 18Q200 6 300 18Q362 16 380 44Q396 70 390 105L378 196H346L338 140Q300 128 276 142Q220 158 168 144L150 196H118L110 138Q78 124 70 92L48 96Q12 96 8 58Z";
const SP={boeuf:"Bœuf",veau:"Veau",agneau:"Agneau",porc:"Porc"};
let st={sp:"boeuf",v:"m",z:null,m:null};
try{const s=localStorage.getItem("billot");if(s&&SP[s])st.sp=s}catch(e){}
const $=id=>document.getElementById(id);
const norm=s=>s.toLowerCase().replace(/œ/g,"oe").normalize("NFD").replace(/[̀-ͯ]/g,"");
const card=(c,sp)=>`<div class="it"><b>${c.n}</b><small>${sp?SP[sp]+" · ":""}${c.z}${c.d?" · "+c.d:""}</small>${[...c.m].map(k=>`<span class="tag">${M[k]}</span>`).join("")}</div>`;
const chips=(o,cur,k)=>Object.entries(o).map(([v,l])=>`<button data-k="${k}" data-v="${v}" aria-pressed="${v===cur}">${l}</button>`).join("");
function svg(){
 const boxes=MAP[st.sp].split(";").map(s=>s.split(","));
 const main={};boxes.forEach(([z,x,y,w,h])=>{if(!main[z]||w*h>main[z][0])main[z]=[w*h,+x+w/2,+y+h/2]});
 // étiquettes courtes
 const short={"Tête et abats":"Tête","Poitrine et flanc":"Poitrine","Basses côtes":"B. côtes","Carré et filet":"Carré, filet","Pieds et queue":"Pieds","Selle et filet":"Selle, filet","Jarret avant":"Jarret"};
 const pos={porc:{"Abats":[35,185],"Tête":[38,62],"Jarrets":[134,172]},boeuf:{"Basses côtes":[135,72],"Aloyau":[225,36],"Rumsteck":[268,72],"Jarret avant":[134,170],"Tête et abats":[40,62],"Queue":[376,90]},veau:{"Jarrets":[134,170],"Tête et abats":[40,62],"Queue":[376,90]},agneau:{"Tête et abats":[40,62],"Épaule":[134,128]}}[st.sp];
 return `<svg viewBox="0 0 400 200" role="img" aria-label="Schéma de découpe, ${SP[st.sp]}"><clipPath id="c"><path d="${BODY}"/>${st.sp==="porc"?'<rect x="0" y="120" width="60" height="70" rx="14"/>':""}</clipPath><g clip-path="url(#c)">${boxes.map(([z,x,y,w,h])=>`<rect class="z${st.z===z?" on":""}" data-z="${z}" x="${x}" y="${y}" width="${w}" height="${h}"/>`).join("")}</g>${Object.entries(main).map(([z,[,x,y]])=>{const p=pos[z]||[x,y];return`<text class="zt${st.z===z?" on":""}" x="${p[0]}" y="${p[1]}">${short[z]||z}</text>`}).join("")}</svg>`}
function render(){
 $("sp").innerHTML=chips(SP,st.sp,"sp");
 $("vw").innerHTML=chips({m:"Morceaux",r:"Races françaises"},st.v,"v");
 const q=norm($("q").value.trim());let h="";
 if(q){
  const hits=[];for(const s in CUTS)CUTS[s].forEach(c=>{if(norm(c.n+" "+c.z+" "+c.d).includes(q))hits.push(card(c,s))});
  for(const[s,l]of[["boeuf","Race bovine"],["agneau","Race ovine"],["porc","Race porcine"]])RACES[s].split(",").forEach(r=>{if(norm(r).includes(q))hits.push(`<div class="it"><b>${r}</b><small>${l}</small></div>`)});
  h=hits.join("")||"<p class=n>Aucun résultat.</p>";
 }else if(st.v==="r"){
  const l=RACES[st.sp].split(",");
  h=`<h2>${l.length} races</h2><p class="n">${NOTE[st.sp]}</p>`+l.map(r=>`<div class="it"><b>${r}</b></div>`).join("");
 }else{
  let l=CUTS[st.sp].filter(c=>(!st.z||c.z===st.z)&&(!st.m||c.m.includes(st.m)));
  h=svg()+`<p class="n">Touche une zone du schéma (schéma simplifié).</p><div class="row">${chips(Object.fromEntries(Object.entries(M).filter(([k])=>CUTS[st.sp].some(c=>c.m.includes(k)))),st.m,"m")}</div><h2>${st.z||"Tous les morceaux"} (${l.length})</h2>${st.z?'<button data-k="z" data-v="">Voir toutes les zones</button>':""}`+(l.map(c=>card(c)).join("")||"<p class=n>Aucun morceau avec ce filtre.</p>");
 }
 $("out").innerHTML=h}
document.addEventListener("click",e=>{
 const z=e.target.closest("[data-z]"),b=e.target.closest("[data-k]");
 if(z)st.z=st.z===z.dataset.z?null:z.dataset.z;
 else if(b){const{k,v}=b.dataset;
  if(k==="sp"){st.sp=v;st.z=st.m=null;try{localStorage.setItem("billot",v)}catch(e){}}
  else if(k==="m")st.m=st.m===v?null:v;
  else if(k==="z")st.z=null;else st.v=v;
  $("q").value=""}
 else return;
 render()});
$("q").addEventListener("input",render);
render();
if("serviceWorker"in navigator&&location.hostname.endsWith("github.io"))navigator.serviceWorker.register("sw.js");
