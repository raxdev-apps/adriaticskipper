// Prave rive vecjih mest: lega in dolzina po pravi obali, tlak, drevje, soncniki in znacilnosti, po katerih mesto spoznas.
// k: [x,z (sredina roba ob vodi), kot v notranjost, globina, dolzina, nov privez [x,z] ali 0, znacaj]
import {OBM} from './obmocje.js';
const BEL=[.80,.78,.72],ORA=[.85,.30,.09],RDEC=[.60,.06,.05],MOD=[.05,.20,.42],ZEL=[.07,.30,.16],RUM=[.88,.62,.10],TUR=[.06,.42,.45],VIO=[.34,.16,.50],PES=[.80,.66,.44],CRN=[.06,.07,.08];
export const RIVEV={sever:{
 izola:[23981,28965,0,13,56,0,{n:'RIBARNICA PRI ZORI',tl:[.55,.52,.47],dr:'oljka',su:[MOD,BEL],me:3,ex:[['mreze',-22],['zaboji',-14],['mreze',14],['zaboji',21],['svetilnik',26,1.2,ZEL]],pl:[0,2,0,2,0,11]}],
 piran:[16994.2,30062.6,0,13,84,[16962,30063],{n:'KAVARNA TARTINI',tl:[.70,.67,.60],dr:'palma',su:[RDEC,BEL],me:6,ex:[['sladoled',-26],['violina',-8],['klopi',10],['zaboji',44],['kolesa',30]],pl:[0,3,0,1,0,3,2,1]}],
 trst:[32908.2,16825.9,58,13,120,[32891,16799],{n:'CAFFÈ MOLO',tl:[.50,.50,.49],dr:'',su:[CRN,BEL],me:7,ex:[['stebra',-40],['stebra',40],['klopi',-20],['klopi',22],['kolesa',50]],pl:[3,4,3,5,3,4,3,3]}],
 umag:[12754,40190,103,13,58.8,[12764,40147],{n:'KONOBA PRI MICI',tl:[.66,.58,.48],dr:'palma',su:[ORA,BEL],me:4,ex:[['zaboji',-34],['tenis',24],['klopi',34],['mreze',-26]],pl:[0,1,3,2,0,1]}],
 porec:[17758,63472.5,303,13,120,[17741,63499],{n:'KONOBA MOZAIK',tl:[.72,.69,.62],dr:'palma',su:[RUM,BEL],me:6,ex:[['mozaik',-4,6.5,[[.75,.55,.10],[.10,.25,.50],[.12,.40,.25],[.60,.10,.08]]],['sladoled',28],['klopi',-30],['stojnica',46,0,[ORA,RUM]]],pl:[1,3,4,3,1,5,3,0]}],
 rovinj:[20338.1,79721.6,245,13,70,[20355,79759],{n:'KONOBA BATANA',tl:[.62,.59,.53],dr:'',su:[RDEC,RUM],me:6,ex:[['slikar',-30],['slikar',-24],['slikar',28],['delavnica',46],['mreze',14],['zaboji',22]],pl:[0,0,2,0,0,3,0,2,0]}],
 pulj:[36349.3,103432.1,70,13,120,[36338,103402],{n:'KONOBA ARENA',tl:[.60,.57,.50],dr:'platana',su:[ORA,BEL],me:5,ex:[['vaze',-10],['klopi',-30],['zaboji',36],['sidro',22]],pl:[1,3,2,3,5,0,3]}],
 cres:[81012.1,95193.5,320,11,58.8,0,{n:'GOSTILNA KORMORAN',tl:[.66,.63,.56],dr:'oljka',su:[TUR,BEL],me:4,ex:[['mreze',-32],['zaboji',-24],['mreze',26],['klopi',14],['macka',4,3]],pl:[0,0,2,0,0,1]}],
 // manjsi kraji
 ankaran:[29919.6,24765.7,335,11,44,[29894,24777],{mala:1,kl:14,n:'PRI VILIJU',tl:[.66,.63,.56],dr:'bor',su:[MOD,BEL],me:2,ex:[['mreze',-13],['zaboji',14],['klopi',2]],pl:[0,2,0,1,0]}],
 strunjan:[19619.6,29756,335,11,44,[19589,29770],{mala:1,n:'SOLINSKA KLET',tl:[.74,.66,.52],dr:'oljka',su:[BEL,TUR],me:2,ex:[['sol',-12],['sol',-5],['klopi',12]],pl:[0,0,1,0]}],
 portoroz:[18920.1,31855.6,15,11,44,[18890,31848],{mala:1,kl:12,n:'BAR SENČNIK',tl:[.80,.78,.72],dr:'palma',su:[RUM,BEL],me:3,ex:[['lezalniki',-13],['sladoled',4],['lezalniki',14]],pl:[1,4,1,3,1]}],
 milje:[33048.2,21961.2,100,11,44,[33054,21928],{mala:1,n:'OSTERIA RITA',tl:[.56,.53,.48],dr:'',su:[RDEC,BEL],me:3,ex:[['zaboji',-14],['violina',2],['mreze',14]],pl:[0,2,0,2,0,1]}],
 savudrija:[11360.3,33033.1,50,11,44,[11342,33012],{mala:1,n:'PRI SVETILNIKU',tl:[.56,.53,.48],dr:'',su:[MOD,BEL],me:2,ex:[['gredi',-12],['gredi',-2],['mreze',13]],pl:[0,0,2,0]}],
 novigrad:[15427.7,53261.2,45,11,44,[15406,53239],{mala:1,n:'PRI ZVONU',tl:[.66,.63,.56],dr:'platana',su:[ORA,BEL],me:2,ex:[['zid',0],['mreze',-14],['zaboji',14]],pl:[2,0,2,1,0]}],
 vrsar:[18195.7,72071.2,330,11,44,[18169,72087],{mala:1,kl:12,n:'ATELJE TOMA',tl:[.66,.63,.56],dr:'oljka',su:[BEL,ORA],me:2,ex:[['kip',-10,7],['slikar',2],['klopi',12]],pl:[3,1,3,1,0]}],
 fazana:[33029.2,97220.3,345,11,44,[32988,97231],{mala:1,kl:14,n:'SARDELA BAR',tl:[.56,.53,.48],dr:'',su:[MOD,BEL],me:3,ex:[['sardela',-9,6],['mreze',4],['zaboji',14]],pl:[2,0,2,0,2,0]}],
 medulin:[42734.7,110113.6,70,11,44,[42721,110076],{mala:1,n:'PRI ANTETU',tl:[.66,.63,.56],dr:'bor',su:[TUR,BEL],me:2,ex:[['deske',-13],['mreze',2],['zaboji',13]],pl:[0,1,2,0,1]}],
 martinscica:[76280.3,110732.6,300,11,44,[76265,110759],{mala:1,n:'FUMINA MIZA',tl:[.74,.66,.52],dr:'oljka',su:[RUM,BEL],me:2,ex:[['lezalniki',-12],['klopi',4],['mreze',14]],pl:[0,1,0,0]}],
 valun:[77160.9,101154.3,140,11,44,[77182,101136],{mala:1,kl:10,n:'PRI PLOŠČI',tl:[.66,.63,.56],dr:'',su:[BEL,ZEL],me:3,ex:[['plosca',-10,6],['klopi',4],['mreze',14]],pl:[0,0,2,0]}],
 osor:[78886.9,124477.5,25,11,44,[78862,124466],{mala:1,n:'PRI TONČIJU',tl:[.66,.63,.56],dr:'platana',su:[BEL,MOD],me:2,ex:[['violina',-10],['klopi',2],['zid',13]],pl:[0,3,0,2,0]}],
 rabac:[61734,81671,355,11,44,[61706,81673],{mala:1,n:'BISERNI ZALIV',tl:[.80,.78,.72],dr:'palma',su:[ORA,BEL],me:3,ex:[['lezalniki',-13],['sladoled',2],['kajaki',14]],pl:[1,1,3,1,0]}]},
zadar:{
 mlosinj:[33301,27436.8,352,13,120,[33267,27421],{kl:14,n:'KONOBA KAPITAN',tl:[.72,.68,.60],dr:'palma',dv:1,su:[MOD,BEL],me:6,ex:[['delfin',0,6.5],['sidro',-34],['sladoled',30],['klopi',-20],['stojnica',46,0,[VIO,BEL]]],pl:[3,4,3,0,1,3,5,3]}],
 zadar:[92472.6,75014.9,320,13,120,[92448,75036],{n:'BAR POZDRAV SONCU',tl:[.76,.75,.71],dr:'',su:[BEL,BEL],me:3,ex:[['sonce',-44,12],['orgle',-6],['klopi',28],['klopi',40],['kolesa',50]],pl:[3,3,4,1]}],
 biograd:[109790.2,95185.8,315,13,84,[109768,95208],{n:'BAR JADRO',tl:[.70,.66,.58],dr:'palma',su:[MOD,BEL],me:5,ex:[['zastave',-36],['zastave',36],['klopi',0],['stojnica',20,0,[MOD,BEL]]],pl:[3,3,5,3,3,3,5,3,3]}],
 murter:[121539.5,108040.5,65,16,58.8,[121521,108001],{n:'KONOBA LATINKA',tl:[.64,.60,.52],dr:'oljka',su:[BEL,ORA],me:4,ex:[['suhi',-36],['suhi',-24],['mreze',26],['zaboji',36],['klopi',8]],pl:[15,15,0,15,2,15,0]}],
 vodice:[137013.5,115336.1,355,13,84,[136975,115329],{n:'BEACH BAR VAL',tl:[.76,.70,.60],dr:'palma',dv:1,su:[TUR,RUM],me:7,ex:[['deske',-28],['sladoled',24],['kolesa',40],['klopi',4]],pl:[1,3,1,4,1,3,0]}],
 sibenik:[145592.3,117946.6,308,13,120,[145573,117972],{n:'KONOBA KUPOLA',tl:[.70,.69,.65],dr:'',su:[BEL,RDEC],me:5,ex:[['leva',-6],['klopi',-34],['klopi',30],['vaze',44]],pl:[3,1,4,3,0,2]}],
 // manjsi kraji
 osor:[27844.3,9506.1,250,11,44,[27858,9544],{mala:1,n:'PRI MOSTU',tl:[.66,.63,.56],dr:'platana',su:[BEL,MOD],me:2,ex:[['violina',-10],['klopi',2],['zid',13]],pl:[0,3,0,2,0]}],
 nerezine:[28181.1,13372.8,200,11,44,[28213,13384],{mala:1,kl:14,n:'PRI KALAFATU',tl:[.66,.63,.56],dr:'oljka',su:[MOD,BEL],me:2,ex:[['suhi',-12],['suhi',-1],['mreze',13]],pl:[15,0,15,3,0]}],
 susak:[20631.2,29698.8,160,11,44,[20658,29689],{mala:1,n:'TRTA IN PESEK',tl:[.74,.66,.52],dr:'',su:[RUM,RDEC],me:2,ex:[['trta',-11],['sodi',1],['lezalniki',13]],pl:[0,0,1,0]}],
 vlosinj:[35779.2,28483.3,175,11,44,[35807,28481],{mala:1,kl:8,n:'PRI DELFINIH',tl:[.80,.78,.72],dr:'palma',su:[RDEC,BEL],me:3,ex:[['delfin',-10,6.5],['klopi',3],['mreze',14]],pl:[0,0,2,1,0]}],
 ilovik:[39412,35404.2,165,11,44,[39439,35397],{mala:1,n:'OTOK ROŽ',tl:[.66,.63,.56],dr:'palma',su:[VIO,BEL],me:2,ex:[['roze',-13],['roze',-3],['roze',7],['klopi',15]],pl:[3,0,3,3,0]}],
 silba:[50690.5,45479.8,325,11,44,[50668,45496],{mala:1,n:'BREZ AVTOV',tl:[.66,.63,.56],dr:'oljka',su:[ZEL,BEL],me:2,ex:[['samokolnica',-13],['samokolnica',-9],['klopi',3],['zaboji',14]],pl:[0,1,3,0,0]}],
 olib:[57457.2,45116.2,20,11,44,[57425,45105],{mala:1,n:'OLJKA IN SOL',tl:[.74,.66,.52],dr:'oljka',su:[BEL,ZEL],me:2,ex:[['klopi',-12],['mreze',3],['samokolnica',13]],pl:[0,0,2,0]}],
 premuda:[43455.4,48280.4,160,11,44,[43482,48271],{mala:1,n:'ZADNJE SIDRO',tl:[.56,.53,.48],dr:'',su:[MOD,BEL],me:2,ex:[['sidro',-10],['mreze',3],['klopi',13]],pl:[3,0,3,0]}],
 ist:[56339.5,56952,300,11,44,[56323,56981],{mala:1,n:'MARIJINA HIŠA',tl:[.66,.63,.56],dr:'oljka',su:[BEL,MOD],me:2,ex:[['klopi',-13],['macka',-3,3],['mreze',4],['zaboji',14]],pl:[3,3,0,3,2]}],
 molat:[65273.2,63041.8,130,11,44,[65293,63018],{mala:1,n:'ŠIMETOVA LUČ',tl:[.56,.53,.48],dr:'bor',su:[ZEL,BEL],me:2,ex:[['svetilnik',-12,6,ZEL],['mreze',2],['macka',12,3]],pl:[0,0,2,0]}],
 bozava:[67413.6,71922.9,290,11,44,[67404,71949],{mala:1,n:'BOJA ŠTEVILKA 7',tl:[.66,.63,.56],dr:'bor',su:[TUR,BEL],me:2,ex:[['klopi',-12],['kajaki',2],['sidro',13]],pl:[0,3,1,0,2]}],
 veliiz:[83366.1,82092.3,160,11,44,[83398,82081],{mala:1,kl:26,n:'PRI LONČARJU',tl:[.66,.63,.56],dr:'oljka',su:[ORA,BEL],me:2,ex:[['vaze',-13],['vaze',-5],['mreze',5],['zaboji',14]],pl:[0,2,0,2,0]}],
 preko:[89712.6,78668.8,140,11,44,[89734,78651],{mala:1,n:'PRED ZADROM',tl:[.80,.78,.72],dr:'palma',su:[MOD,BEL],me:3,ex:[['sladoled',-13],['klopi',0],['kolesa',10]],pl:[1,3,0,1,3]}],
 kukljica:[94391.1,83994.6,220,11,44,[94413,84013],{mala:1,n:'RIBIČ IN SIN',tl:[.56,.53,.48],dr:'',su:[RDEC,BEL],me:2,ex:[['suhi',-12],['mreze',2],['zaboji',9],['zaboji',15]],pl:[2,2,0,2,0]}],
 sali:[87304.8,94517.1,40,11,44,[87283,94499],{mala:1,n:'TRKA MAGARACA',tl:[.66,.63,.56],dr:'',su:[ORA,BEL],me:3,ex:[['osel',-10,6],['mreze',2],['zaboji',9],['sardela',16,6]],pl:[2,2,0,2,3,2]}],
 vrulje:[98646.7,109061.4,280,11,44,[98641,109095],{mala:1,n:'PRI PERINI',tl:[.56,.53,.48],dr:'oljka',su:[BEL,RDEC],me:2,ex:[['zid',-12],['mreze',0],['klopi',11]],pl:[0,3,0,0]}],
 prvic:[138397.6,119073.8,320,11,44,[138369,119098],{mala:1,n:'PADALO',tl:[.66,.63,.56],dr:'oljka',su:[BEL,ORA],me:2,ex:[['padalo',-10,6.5],['klopi',4],['mreze',14]],pl:[15,0,3,0,1]}],
 zlarin:[141061.9,121996.8,120,11,44,[141080,121965],{mala:1,kl:12,n:'RDEČA KORALA',tl:[.80,.78,.72],dr:'palma',su:[RDEC,BEL],me:3,ex:[['korala',-10,6.5],['klopi',3],['zaboji',14]],pl:[3,0,1,3,0]}],
 kaprije:[131075.2,123070.2,325,11,44,[131047,123090],{mala:1,n:'ZALIV KAPER',tl:[.66,.63,.56],dr:'oljka',su:[ZEL,BEL],me:2,ex:[['mreze',-12],['klopi',2],['sidro',13]],pl:[3,3,0,3,0]}]},
dalm:{
 vis:[28311.5,64948.6,148,13,120,[28339,64932],{kl:14,n:'KONOBA VIŠKA PEKA',tl:[.70,.67,.60],dr:'palma',su:[BEL,MOD],me:5,ex:[['sodi',-28],['klopi',16],['mreze',34],['zaboji',42],['topa',-46]],pl:[3,0,3,5,2,3,0]}],
 komiza:[20519,66725.2,30,13,84,[20491,66709],{kl:14,n:'KONOBA FALKUŠA',tl:[.62,.59,.53],dr:'palma',su:[MOD,BEL],me:4,ex:[['suhi',-34],['mreze',-22],['mreze',20],['zaboji',28],['zaboji',36],['macka',2,3]],pl:[15,0,0,2,0,15,2,0,0]}],
 trogir:[33778,14468.5,263,13,120,[33782,14500],{n:'KONOBA OB MOSTU',tl:[.80,.78,.73],dr:'palma',dv:1,su:[BEL,BEL],me:7,ex:[['klopi',-26],['klopi',22],['vaze',44],['sladoled',4]],pl:[4,4,5,4,3,4]}],
 split:[49017.2,15405.3,308,22,132,[48997,15430],{n:'KAVARNA RIVA',tl:[.86,.86,.84],dr:'palma',dv:1,jadra:1,su:[BEL,BEL],me:9,ex:[['sivkaK',-50],['sivkaK',-18],['sivkaK',18],['sivkaK',50],['klopi',-34],['klopi',0],['klopi',34],['sladoled',58]],pl:[1,3,5,4,3,1,3,5]}],
 bmilna:[49765.9,35418.5,355,12,58.8,[49733,35411],{kl:14,n:'KONOBA BELI KAMEN',tl:[.84,.83,.79],dr:'palma',su:[MOD,BEL],me:4,ex:[['bloki',-32],['mreze',22],['zaboji',30],['klopi',6]],pl:[3,0,3,2,3,0]}],
 makarska:[96052.6,38909.7,298,13,120,[96038,38938],{n:'BAR BIOKOVO',tl:[.78,.74,.66],dr:'palma',dv:1,su:[ORA,BEL],me:7,ex:[['kip',0,7],['sladoled',28],['deske',46],['klopi',-22],['stojnica',-42,0,[ORA,ZEL]]],pl:[1,3,4,1,3,1,0]}],
 hvar:[49203.7,52718.8,355,13,120,[49172,52722],{n:'KONOBA SIVKA',tl:[.84,.81,.73],dr:'palma',su:[BEL,VIO],me:7,ex:[['stojnica',-40,0,[VIO,BEL]],['stojnica',-34,0,[VIO,BEL]],['sivkaK',-16],['sivkaK',16],['klopi',34],['vaze',50]],pl:[4,4,5,4,1,3,4]}],
 korcula:[105669.9,75871.7,115,13,84,[105683,75843],{n:'KONOBA POŠIP',tl:[.72,.69,.61],dr:'palma',su:[ZEL,BEL],me:5,ex:[['sodi',-24],['stojnica',24,0,[ZEL,BEL]],['klopi',4],['topa',-44],['zaboji',40]],pl:[3,1,3,0,5,3]}],
 velaluka:[71704.6,75921.2,353,13,120,[71673,75925],{kl:14,n:'RIBARNICA TEREZA',tl:[.70,.67,.61],dr:'palma',su:[TUR,BEL],me:5,ex:[['mozaik',-26,6.5,[[.10,.40,.55],[.85,.55,.10],[.70,.12,.10],[.85,.82,.72]]],['mozaik',14,6.5,[[.12,.35,.20],[.85,.70,.15],[.10,.25,.55],[.85,.82,.72]]],['mreze',34],['zaboji',42],['klopi',-6]],pl:[0,2,0,3,0,2,0]}],
 dubrovnik:[183923,108305.9,337,13,120,[183894,108318],{n:'KONOBA STARI ZID',tl:[.76,.73,.66],dr:'palma',su:[RDEC,BEL],me:5,ex:[['zastave',-40],['stojnica',-20,0,[ORA,ZEL]],['stojnica',-14,0,[RUM,RDEC]],['klopi',20],['sladoled',36]],pl:[4,3,5,4,3,1,4]}],
 // manjsi kraji
 stonca:[28719,64477,205,11,44,[28744,64489],{mala:1,n:'TIHI ZALIV',tl:[.66,.63,.56],dr:'bor',su:[BEL,TUR],me:2,ex:[['klopi',-12],['mreze',3],['kajaki',14]],pl:[0,0,1,0]}],
 grandovac:[30172,63999,25,11,44,[30147,63987],{mala:1,n:'BAR GRANDOVAC',tl:[.74,.66,.52],dr:'bor',su:[TUR,BEL],me:2,ex:[['lezalniki',-12],['lezalniki',2],['klopi',14]],pl:[1,0,3,0]}],
 rogacic:[28223.3,63312.2,45,11,44,[28204,63292],{mala:1,n:'STARA UTRDBA',tl:[.56,.53,.48],dr:'',su:[ZEL,BEL],me:2,ex:[['topa',-10],['mreze',4],['zaboji',14]],pl:[0,2,0,1]}],
 milna:[32333.4,67342.4,245,11,44,[32345,67368],{mala:1,n:'PESEK',tl:[.74,.66,.52],dr:'palma',su:[RUM,BEL],me:2,ex:[['lezalniki',-13],['lezalniki',0],['kajaki',14]],pl:[0,1,0,0]}],
 rukavac:[30586,69198.9,185,11,44,[30614,69201],{mala:1,n:'MALI POMOL',tl:[.66,.63,.56],dr:'oljka',su:[MOD,BEL],me:2,ex:[['mreze',-12],['klopi',2],['zaboji',13]],pl:[0,0,1,0,0]}],
 mezuporat:[14804.2,73626,170,11,44,[14832,73621],{mala:1,n:'MODRA JAMA',tl:[.56,.53,.48],dr:'',su:[MOD,TUR],me:2,ex:[['kajaki',-11],['klopi',3],['zaboji',14]],pl:[1,1,0,1]}],
 porat:[13402.5,73698.3,25,11,44,[13377,73686],{mala:1,n:'BIŠEVSKI PESEK',tl:[.74,.66,.52],dr:'',su:[ORA,BEL],me:2,ex:[['lezalniki',-12],['trta',3],['mreze',15]],pl:[0,1,0,0]}],
 maslinica:[30145.8,27473.5,290,11,44,[30136,27500],{mala:1,kl:16,n:'SEDEM OTOČKOV',tl:[.80,.78,.72],dr:'oljka',su:[BEL,TUR],me:3,ex:[['klopi',-13],['vaze',-3],['zid',12]],pl:[4,3,5,3,1]}],
 stomorska:[42235.7,30278.8,140,11,44,[42257,30261],{mala:1,n:'PRI JAKICI',tl:[.66,.63,.56],dr:'oljka',su:[ZEL,BEL],me:2,ex:[['oljcnik',-11,6.5],['klopi',3],['zaboji',14]],pl:[15,0,3,15,0]}],
 supetar:[58203,28992,95,11,44,[58206,28958],{mala:1,n:'TRAJEKTNA KAVA',tl:[.80,.78,.72],dr:'cipresa',su:[MOD,BEL],me:3,ex:[['zastave',-12],['sladoled',2],['klopi',13]],pl:[1,3,1,2,0]}],
 pucisca:[73051.8,32986.9,250,11,44,[73061,33013],{mala:1,kl:24,n:'PRI KAMNOSEKU',tl:[.80,.78,.72],dr:'',su:[BEL,BEL],me:2,ex:[['bloki',-12],['kip',0,7],['bloki',13]],pl:[2,0,3,0,2]}],
 bol:[66908.4,42708.4,280,11,44,[66903,42736],{mala:1,n:'ZLATI ROG',tl:[.80,.78,.72],dr:'palma',su:[RUM,BEL],me:3,ex:[['deske',-13],['deske',-6],['sladoled',5],['lezalniki',15]],pl:[1,3,1,0,1]}],
 starigrad:[61422.4,51302.8,90,11,44,[61422,51275],{mala:1,kl:14,n:'PRI DINKU',tl:[.66,.63,.56],dr:'palma',su:[VIO,BEL],me:3,ex:[['sivkaK',-13],['klopi',-2],['stojnica',8,0,[VIO,BEL]]],pl:[3,0,3,5,2]}],
 jelsa:[69896.2,53616.3,220,11,44,[69914,53638],{mala:1,kl:16,n:'PRI VODNJAKU',tl:[.80,.78,.72],dr:'palma',su:[ZEL,BEL],me:3,ex:[['vodnjak',-9,6.8],['klopi',4],['mreze',15]],pl:[0,3,0,1,2]}],
 lumbarda:[108733,80047.2,125,11,44,[108749,80024],{mala:1,kl:14,n:'GRK IN PESEK',tl:[.74,.66,.52],dr:'',su:[ZEL,RUM],me:2,ex:[['trta',-12],['sodi',1],['lezalniki',13]],pl:[0,1,3,0]}],
 zaklopatica:[84727.7,96980.9,30,11,44,[84703,96967],{mala:1,kl:24,n:'PRI POKROVU',tl:[.66,.63,.56],dr:'',su:[RDEC,BEL],me:2,ex:[['mreze',-12],['zaboji',-4],['klopi',10]],pl:[3,5,0,3]}],
 skrivena:[85730.5,100904.5,275,11,44,[85728,100935],{mala:1,kl:8,n:'PORTO SKRITO',tl:[.56,.53,.48],dr:'bor',su:[ZEL,BEL],me:2,ex:[['svetilnik',-13,6,RDEC],['sidro',-3],['mreze',11]],pl:[3,0,3,2]}],
 pomena:[123082.1,94823.5,20,11,44,[123056,94814],{mala:1,n:'MED BORI',tl:[.66,.63,.56],dr:'bor',su:[ZEL,BEL],me:3,ex:[['kajaki',-12],['klopi',2],['kolesa',11]],pl:[3,1,3,5,0]}],
 polace:[125855.2,95128,105,11,44,[125862,95101],{mala:1,kl:22,n:'RIMSKI ZID',tl:[.66,.63,.56],dr:'cipresa',su:[BEL,ORA],me:3,ex:[['zid',-11],['klopi',2],['vaze',13]],pl:[3,3,5,0,3]}],
 sobra:[144018.2,100325,65,11,44,[144006,100300],{mala:1,kl:24,n:'ZADNJA ČRPALKA',tl:[.56,.53,.48],dr:'oljka',su:[RDEC,BEL],me:2,ex:[['crpalka',-10,5.5],['klopi',3],['mreze',14]],pl:[2,1,0,3]}],
 sipan:[165486.5,101141.9,115,11,44,[165498,101117],{mala:1,kl:36,n:'DOLGI ZALIV',tl:[.66,.63,.56],dr:'palma',su:[BEL,MOD],me:2,ex:[['klopi',-12],['oljcnik',1,6.5],['zaboji',14]],pl:[0,3,0,0,3]}],
 lopud:[172145.6,105166.1,340,11,44,[172119,105176],{mala:1,kl:24,n:'KAPETANSKA MIZA',tl:[.80,.78,.72],dr:'palma',su:[BEL,TUR],me:3,ex:[['roze',-13],['klopi',-3],['kolesa',8]],pl:[1,0,3,0,4]}],
 cavtat:[194921.6,116825.1,340,11,44,[194895,116835],{mala:1,n:'POD CIPRESAMI',tl:[.80,.78,.72],dr:'cipresa',su:[BEL,VIO],me:3,ex:[['kip',-12,7],['klopi',0],['stojnica',11,0,[ORA,RUM]]],pl:[4,3,4,1,0]}]}};export const RIVE=RIVEV[OBM]||{};
// tocka in smer iz lastnih osi rive (x v notranjost, z ob obali) v svet
export const vSvet=(q,x,z)=>{const a=q[2]*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return[q[0]+x*c-z*s,q[1]+x*s+z*c]},vRivo=(q,X,Z)=>{const a=q[2]*Math.PI/180,c=Math.cos(a),s=Math.sin(a),x=X-q[0],z=Z-q[1];return[x*c+z*s,z*c-x*s]};
const PL=Object.values(RIVE);
// na krajsi rivi se znacilnosti stisnejo skupaj
for(const q of PL){const m=Math.max(...q[6].ex.map(e=>Math.abs(e[1]))),l=q[4]/2-5;if(m>l)for(const e of q[6].ex)e[1]*=l/m}
// visina rive za fiziko; null zunaj nje
export const naRivi=(x,z)=>{for(const q of PL){if(Math.abs(x-q[0])>100||Math.abs(z-q[1])>100)continue;const[a,b]=vRivo(q,x,z);const K=q[3]+(q[6].kl||0);if(a>-.6&&a<K+8&&Math.abs(b)<q[4]/2)return a<K?1.3:1.3-(a-K)*.15}return null};
export const BARVE={BEL,ORA,RDEC,MOD,ZEL,RUM,TUR,VIO,PES,CRN};

// lega vzporedno ob robu rive, najblizja colnu: b = polozaj in smer, o = polovica dolzine, w = polsirina
export const obRivi=(b,o,w,max,h,ug)=>{let n=null;for(const q of PL){if(Math.abs(b.x-q[0])>200||Math.abs(b.z-q[1])>200)continue;const[X,Z]=vRivo(q,b.x,b.z),l=q[4]/2-o-1;if(X>1||-X>max||Math.abs(Z)>q[4]/2+20)continue;const a=q[2]*Math.PI/180,s=Math.sin(a),c=Math.cos(a),z0=l>0?Math.max(-l,Math.min(l,Z)):0;for(let d=w+.7;d<w+26;d+=.8){const p=vSvet(q,-d,z0);if([-1,0,1].some(f=>h(p[0]-s*f*o,p[1]+c*f*o)>-ug))continue;const D=Math.hypot(p[0]-b.x,p[1]-b.z);if(D<max&&(!n||D<n.d)){let k=Math.atan2(-s,-c);if(Math.cos(k-b.h)<0)k+=Math.PI;n={x:p[0],z:p[1],h:(k+Math.PI*2)%(Math.PI*2),d:D,nx:-c,nz:-s}}break}}return n};
