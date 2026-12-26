// Prave rive vecjih mest: lega in dolzina po pravi obali, tlak, drevje, soncniki in znacilnosti, po katerih mesto spoznas.
// k: [x,z (sredina roba ob vodi), kot v notranjost, globina, dolzina, nov privez [x,z] ali 0, znacaj]
import {OBM} from './obmocje.js';
const BEL=[.80,.78,.72],ORA=[.85,.30,.09],RDEC=[.60,.06,.05],MOD=[.05,.20,.42],ZEL=[.07,.30,.16],RUM=[.88,.62,.10],TUR=[.06,.42,.45],VIO=[.34,.16,.50],PES=[.80,.66,.44],CRN=[.06,.07,.08];
export const RIVE={sever:{
 izola:[23981,28965,0,13,56,0,{n:'RIBARNICA PRI ZORI',tl:[.55,.52,.47],dr:'oljka',su:[MOD,BEL],me:3,ex:[['mreze',-22],['zaboji',-14],['mreze',14],['zaboji',21],['svetilnik',26,1.2,ZEL]],pl:[0,2,0,2,0,11]}],
 piran:[16994.2,30062.6,0,13,84,[16962,30063],{n:'KAVARNA TARTINI',tl:[.70,.67,.60],dr:'palma',su:[RDEC,BEL],me:6,ex:[['sladoled',-26],['violina',-8],['klopi',10],['zaboji',44],['kolesa',30]],pl:[0,3,0,1,0,3,2,1]}],
 trst:[32908.2,16825.9,58,13,120,[32891,16799],{n:'CAFFÈ MOLO',tl:[.50,.50,.49],dr:'',su:[CRN,BEL],me:7,ex:[['stebra',-40],['stebra',40],['klopi',-20],['klopi',22],['kolesa',50]],pl:[3,4,3,5,3,4,3,3]}],
 umag:[12754,40190,103,13,58.8,[12764,40147],{n:'KONOBA PRI MICI',tl:[.66,.58,.48],dr:'palma',su:[ORA,BEL],me:4,ex:[['zaboji',-34],['tenis',24],['klopi',34],['mreze',-26]],pl:[0,1,3,2,0,1]}],
 porec:[17758,63472.5,303,13,120,[17741,63499],{n:'KONOBA MOZAIK',tl:[.72,.69,.62],dr:'palma',su:[RUM,BEL],me:6,ex:[['mozaik',-4,6.5,[[.75,.55,.10],[.10,.25,.50],[.12,.40,.25],[.60,.10,.08]]],['sladoled',28],['klopi',-30],['stojnica',46,0,[ORA,RUM]]],pl:[1,3,4,3,1,5,3,0]}],
 rovinj:[20338.1,79721.6,245,13,70,[20355,79759],{n:'KONOBA BATANA',tl:[.62,.59,.53],dr:'',su:[RDEC,RUM],me:6,ex:[['slikar',-30],['slikar',-24],['slikar',28],['delavnica',46],['mreze',14],['zaboji',22]],pl:[0,0,2,0,0,3,0,2,0]}],
 pulj:[36349.3,103432.1,70,13,120,[36338,103402],{n:'KONOBA ARENA',tl:[.60,.57,.50],dr:'platana',su:[ORA,BEL],me:5,ex:[['vaze',-10],['klopi',-30],['zaboji',36],['sidro',22]],pl:[1,3,2,3,5,0,3]}],
 cres:[81012.1,95193.5,320,11,58.8,0,{n:'GOSTILNA KORMORAN',tl:[.66,.63,.56],dr:'oljka',su:[TUR,BEL],me:4,ex:[['mreze',-32],['zaboji',-24],['mreze',26],['klopi',14],['macka',4,3]],pl:[0,0,2,0,0,1]}]},
zadar:{
 mlosinj:[33301,27436.8,352,13,120,[33267,27421],{n:'KONOBA KAPITAN',tl:[.72,.68,.60],dr:'palma',dv:1,su:[MOD,BEL],me:6,ex:[['delfin',0,6.5],['sidro',-34],['sladoled',30],['klopi',-20],['stojnica',46,0,[VIO,BEL]]],pl:[3,4,3,0,1,3,5,3]}],
 zadar:[92472.6,75014.9,320,13,120,[92448,75036],{n:'BAR POZDRAV SONCU',tl:[.76,.75,.71],dr:'',su:[BEL,BEL],me:3,ex:[['sonce',-44,12],['orgle',-6],['klopi',28],['klopi',40],['kolesa',50]],pl:[3,3,4,1]}],
 biograd:[109790.2,95185.8,315,13,84,[109768,95208],{n:'BAR JADRO',tl:[.70,.66,.58],dr:'palma',su:[MOD,BEL],me:5,ex:[['zastave',-36],['zastave',36],['klopi',0],['stojnica',20,0,[MOD,BEL]]],pl:[3,3,5,3,3,3,5,3,3]}],
 murter:[121539.5,108040.5,65,16,58.8,[121521,108001],{n:'KONOBA LATINKA',tl:[.64,.60,.52],dr:'oljka',su:[BEL,ORA],me:4,ex:[['suhi',-36],['suhi',-24],['mreze',26],['zaboji',36],['klopi',8]],pl:[15,15,0,15,2,15,0]}],
 vodice:[137013.5,115336.1,355,13,84,[136975,115329],{n:'BEACH BAR VAL',tl:[.76,.70,.60],dr:'palma',dv:1,su:[TUR,RUM],me:7,ex:[['deske',-28],['sladoled',24],['kolesa',40],['klopi',4]],pl:[1,3,1,4,1,3,0]}],
 sibenik:[145592.3,117946.6,308,13,120,[145573,117972],{n:'KONOBA KUPOLA',tl:[.70,.69,.65],dr:'',su:[BEL,RDEC],me:5,ex:[['leva',-6],['klopi',-34],['klopi',30],['vaze',44]],pl:[3,1,4,3,0,2]}]},
dalm:{
 vis:[28311.5,64948.6,148,13,120,[28339,64932],{n:'KONOBA VIŠKA PEKA',tl:[.70,.67,.60],dr:'palma',su:[BEL,MOD],me:5,ex:[['sodi',-28],['klopi',16],['mreze',34],['zaboji',42],['topa',-46]],pl:[3,0,3,5,2,3,0]}],
 komiza:[20519,66725.2,30,13,84,[20491,66709],{n:'KONOBA FALKUŠA',tl:[.62,.59,.53],dr:'palma',su:[MOD,BEL],me:4,ex:[['suhi',-34],['mreze',-22],['mreze',20],['zaboji',28],['zaboji',36],['macka',2,3]],pl:[15,0,0,2,0,15,2,0,0]}],
 trogir:[33778,14468.5,263,13,120,[33782,14500],{n:'KONOBA OB MOSTU',tl:[.80,.78,.73],dr:'palma',dv:1,su:[BEL,BEL],me:7,ex:[['klopi',-26],['klopi',22],['vaze',44],['sladoled',4]],pl:[4,4,5,4,3,4]}],
 split:[49017.2,15405.3,308,22,132,[48997,15430],{n:'KAVARNA RIVA',tl:[.86,.86,.84],dr:'palma',dv:1,jadra:1,su:[BEL,BEL],me:9,ex:[['sivkaK',-50],['sivkaK',-18],['sivkaK',18],['sivkaK',50],['klopi',-34],['klopi',0],['klopi',34],['sladoled',58]],pl:[1,3,5,4,3,1,3,5]}],
 bmilna:[49765.9,35418.5,355,12,58.8,[49733,35411],{n:'KONOBA BELI KAMEN',tl:[.84,.83,.79],dr:'palma',su:[MOD,BEL],me:4,ex:[['bloki',-32],['mreze',22],['zaboji',30],['klopi',6]],pl:[3,0,3,2,3,0]}],
 makarska:[96052.6,38909.7,298,13,120,[96038,38938],{n:'BAR BIOKOVO',tl:[.78,.74,.66],dr:'palma',dv:1,su:[ORA,BEL],me:7,ex:[['kip',0,7],['sladoled',28],['deske',46],['klopi',-22],['stojnica',-42,0,[ORA,ZEL]]],pl:[1,3,4,1,3,1,0]}],
 hvar:[49203.7,52718.8,355,13,120,[49172,52722],{n:'KONOBA SIVKA',tl:[.84,.81,.73],dr:'palma',su:[BEL,VIO],me:7,ex:[['stojnica',-40,0,[VIO,BEL]],['stojnica',-34,0,[VIO,BEL]],['sivkaK',-16],['sivkaK',16],['klopi',34],['vaze',50]],pl:[4,4,5,4,1,3,4]}],
 korcula:[105669.9,75871.7,115,13,84,[105683,75843],{n:'KONOBA POŠIP',tl:[.72,.69,.61],dr:'palma',su:[ZEL,BEL],me:5,ex:[['sodi',-24],['stojnica',24,0,[ZEL,BEL]],['klopi',4],['topa',-44],['zaboji',40]],pl:[3,1,3,0,5,3]}],
 velaluka:[71704.6,75921.2,353,13,120,[71673,75925],{n:'RIBARNICA TEREZA',tl:[.70,.67,.61],dr:'palma',su:[TUR,BEL],me:5,ex:[['mozaik',-26,6.5,[[.10,.40,.55],[.85,.55,.10],[.70,.12,.10],[.85,.82,.72]]],['mozaik',14,6.5,[[.12,.35,.20],[.85,.70,.15],[.10,.25,.55],[.85,.82,.72]]],['mreze',34],['zaboji',42],['klopi',-6]],pl:[0,2,0,3,0,2,0]}],
 dubrovnik:[183923,108305.9,337,13,120,[183894,108318],{n:'KONOBA STARI ZID',tl:[.76,.73,.66],dr:'palma',su:[RDEC,BEL],me:5,ex:[['zastave',-40],['stojnica',-20,0,[ORA,ZEL]],['stojnica',-14,0,[RUM,RDEC]],['klopi',20],['sladoled',36]],pl:[4,3,5,4,3,1,4]}]}}[OBM]||{};
// tocka in smer iz lastnih osi rive (x v notranjost, z ob obali) v svet
export const vSvet=(q,x,z)=>{const a=q[2]*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return[q[0]+x*c-z*s,q[1]+x*s+z*c]},vRivo=(q,X,Z)=>{const a=q[2]*Math.PI/180,c=Math.cos(a),s=Math.sin(a),x=X-q[0],z=Z-q[1];return[x*c+z*s,z*c-x*s]};
const PL=Object.values(RIVE);
// na krajsi rivi se znacilnosti stisnejo skupaj
for(const q of PL){const m=Math.max(...q[6].ex.map(e=>Math.abs(e[1]))),l=q[4]/2-5;if(m>l)for(const e of q[6].ex)e[1]*=l/m}
// visina rive za fiziko; null zunaj nje
export const naRivi=(x,z)=>{for(const q of PL){if(Math.abs(x-q[0])>100||Math.abs(z-q[1])>100)continue;const[a,b]=vRivo(q,x,z);if(a>-.6&&a<q[3]+8&&Math.abs(b)<q[4]/2)return a<q[3]?1.3:1.3-(a-q[3])*.15}return null};
export const BARVE={BEL,ORA,RDEC,MOD,ZEL,RUM,TUR,VIO,PES,CRN};
