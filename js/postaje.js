// Drive-in postaje na mestnih rivah: seznam za ves Jadran, lega na rivi in videz.
import {OBM,vObmocje} from './obmocje.js';
import {RIVEV,vSvet} from './rive.js';
const PI=Math.PI,Y=1.38;
// od severa proti jugu: [obala, kraj, ime]
export const POST=[['sever','trst','Trst'],['sever','koper','Koper'],['sever','izola','Izola'],['sever','piran','Piran'],['sever','portoroz','Portorož'],['sever','umag','Umag'],['sever','novigrad','Novigrad'],['sever','porec','Poreč'],['sever','rovinj','Rovinj'],['sever','pulj','Pulj'],['sever','rabac','Rabac'],['sever','cres','Cres'],
 ['zadar','mlosinj','Mali Lošinj'],['zadar','silba','Silba'],['zadar','zadar','Zadar'],['zadar','sali','Sali'],['zadar','biograd','Biograd'],['zadar','murter','Murter'],['zadar','vodice','Vodice'],['zadar','sibenik','Šibenik'],
 ['dalm','trogir','Trogir'],['dalm','split','Split'],['dalm','bmilna','Milna na Braču'],['dalm','makarska','Makarska'],['dalm','hvar','Hvar'],['dalm','komiza','Komiža'],['dalm','vis','Vis'],['dalm','velaluka','Vela Luka'],['dalm','korcula','Korčula'],['dalm','skrivena','Skrivena Luka'],['dalm','sobra','Sobra'],['dalm','dubrovnik','Dubrovnik'],['dalm','cavtat','Cavtat']]
 .map(([o,k,i],n)=>({o,k,i,n}));
// konobe v malih krajih: rive, mize in napisi ze stojijo (rive.js); ime konobe je z napisa
const LAST='VILIJU ANTETU TONČIJU RITA TOMA ZADROM PERINI JAKICI DINKU GRANDOVAC KAPER'.split(' '),lepo=n=>n.split(' ').map((w,i)=>i&&!LAST.includes(w)?w.toLowerCase():w[0]+w.slice(1).toLowerCase()).join(' ');
export const KON=Object.entries({sever:'ankaran:Ankaran strunjan:Strunjan milje:Milje savudrija:Savudrija vrsar:Vrsar fazana:Fažana medulin:Medulin martinscica:Martinšćica valun:Valun osor:Osor',
 zadar:'osor:Osor nerezine:Nerezine susak:Susak vlosinj:Veli_Lošinj ilovik:Ilovik olib:Olib premuda:Premuda ist:Ist molat:Molat bozava:Božava veliiz:Veli_Iž preko:Preko kukljica:Kukljica vrulje:Vrulje prvic:Prvić_Luka zlarin:Zlarin kaprije:Kaprije',
 dalm:'stonca:Stonca grandovac:Grandovac rogacic:Rogačić milna:Milna_na_Visu rukavac:Rukavac mezuporat:Mezuporat porat:Porat maslinica:Maslinica stomorska:Stomorska supetar:Supetar pucisca:Pučišća bol:Bol starigrad:Stari_Grad jelsa:Jelsa lumbarda:Lumbarda zaklopatica:Zaklopatica pomena:Pomena polace:Polače sipan:Šipanska_Luka lopud:Lopud'})
 .flatMap(([o,t])=>t.split(' ').map(q=>{const[k,i]=q.split(':');return{o,k,i:i.replaceAll('_',' '),n:lepo(RIVEV[o][k][6].n),kon:1}}));
const KOPER=[29262-3.6,28118,0,13,56],LEGA={koper:-25.5,rovinj:-1,izola:-1,umag:-1,zadar:29};
const riva=q=>q.k==='koper'?KOPER:RIVEV[q.o]?.[q.k];
// z postaje vzdolz rive
export const lega=q=>{const g=LEGA[q.k]||1;return Math.abs(g)>1?g:g*(riva(q)[4]/2-7)};
for(const q of POST)if(!riva(q)){console.warn('postaja brez rive',q.k)}
// tocka na vodi pred postajo, d metrov od roba, v koordinatah nalozene obale; h = smer vzdolz rive
export const predPostajo=(q,d=9)=>{const r=riva(q),z=lega(q),[x,Z]=vSvet(r,-d,z),[a,b]=q.o===OBM?[x,Z]:vObmocje(OBM,x,Z,q.o),A=r[2]*PI/180;return{x:a,z:b,h:Math.atan2(-Math.sin(A),-Math.cos(A)),nx:-Math.cos(A),nz:-Math.sin(A)}};
const TU=new Map(POST.filter(q=>q.o===OBM&&riva(q)).map(q=>[q.k,q]));
export const naKraju=k=>TU.get(k);
// na tem delu rive ni prostora za mize, drevesa in druge znacilnosti
export const zasedeno=q=>[[lega(q),6.2]];
const BEL=[.86,.86,.84],TUR=[.03,.42,.46],ORA=[.92,.34,.08],KOV=[.10,.11,.12],MODR=[.05,.10,.24],RDEC=[.62,.05,.06];
const NAP=[[0,0],[1,0],[1,.5],[0,.5]];
// luci: material 5; napis: material 6, vrstica 1 = DRIVE-IN
export function postaja(G,z,X=0,W=13){const{sk,val,crta,kv}=G,a=X+1.1,b=X+6.4,H=Y+4.1;
 // nadstresek z zarecim robom
 for(const v of[-4.4,4.4])for(const x of[a+.5,b-.5])val(x,z+v,.13,Y,H,0,BEL,8);
 sk(a-.5,b,H,H+.55,z-5.4,z+5.4,0,BEL);sk(a-.56,a-.5,H+.02,H+.16,z-5.4,z+5.4,5,[.15,.95,.95]);sk(a-.56,a-.5,H+.42,H+.55,z-5.4,z+5.4,5,[1,.45,.12]);for(const s of[-1,1])sk(a-.5,b,H+.02,H+.16,z+s*5.43-.03,z+s*5.43+.03,5,[.15,.95,.95]);
 for(const v of[-2.7,2.7])sk(a+1.6,b-1.2,H-.05,H-.01,z+v-.5,z+v+.5,5,[1,.96,.86]);
 kv([a-.52,H+.62,z-3.6],[a-.52,H+.62,z+3.6],[a-.52,H+1.52,z+3.6],[a-.52,H+1.52,z-3.6],6,[1,1,1],0,NAP);sk(a-.50,a-.40,H+.55,H+1.58,z-3.7,z+3.7,0,MODR);
 // dve crpalki s cevjo do roba
 for(const v of[-2.4,2.4]){sk(a+.9,a+2,Y,Y+.16,z+v-.75,z+v+.75,3,[.74,.72,.66]);sk(a+1.15,a+1.75,Y+.16,Y+1.95,z+v-.42,z+v+.42,0,v<0?TUR:ORA);sk(a+1.10,a+1.15,Y+1.25,Y+1.72,z+v-.30,z+v+.30,5,[.62,.92,1]);sk(a+1.1,a+1.8,Y+1.95,Y+2.12,z+v-.46,z+v+.46,0,BEL);let p=[a+1.4,Y+1.3,z+v+.44];for(let i=1;i<=7;i++){const t=i/7,q=[a+1.4-t*2.1,Y+1.3-Math.sin(t*PI)*.75-t*.75,z+v+.44+Math.sin(t*PI)*.35];crta(p,q,.035,0,KOV);p=q}}
 // trgovina in kuhinja: velika okna, crtasta tenda, delavnica zadaj
 const x0=Math.max(X+W-5.1,b+.5),x1=X+W-.5;sk(x0,x1,Y,Y+3.3,z-5.2,z+5.2,7,[.90,.84,.72]);sk(x0-.15,x1+.1,Y+3.3,Y+3.55,z-5.4,z+5.4,0,TUR);
 sk(x0-.05,x0,Y+.95,Y+2.35,z-4.6,z-.4,5,[1,.80,.48]);sk(x0-.3,x0,Y+.83,Y+.95,z-4.8,z-.2,1,[.46,.31,.17]);for(const v of[-4.6,-3.2,-1.8,-.4])sk(x0-.10,x0-.02,Y+.95,Y+2.35,z+v-.04,z+v+.04,0,KOV);
 for(let i=0;i<9;i++){const u=z-4.9+i*.54,c=i%2?BEL:ORA;kv([x0-1.5,Y+2.45,u],[x0-1.5,Y+2.45,u+.54],[x0,Y+2.95,u+.54],[x0,Y+2.95,u],0,c,[.35,.35,0,0])}
 sk(x0-.06,x0,Y,Y+2.7,z+1.1,z+4.5,0,[.045,.05,.06]);sk(x0-.12,x0-.04,Y+2.78,Y+2.92,z+1.6,z+4,5,[1,.75,.38]);for(let i=0;i<3;i++)val(x0-.6,z+4.9-i*.02,.33,Y+i*.24,Y+.22+i*.24,0,KOV,12,.30);sk(x0-1.5,x0-.75,Y,Y+.85,z+.35,z+1.0,0,RDEC);val(x0-.9,z+.0,.28,Y,Y+.88,0,[.05,.20,.42],10);
 // kozarec s slamico na strehi: vidi se dalec
 const cx=(x0+x1)/2,cy=Y+3.55;val(cx,z-2.6,.62,cy,cy+1.9,0,RDEC,14,.86);val(cx,z-2.6,.64,cy+.55,cy+1.1,5,[1,.92,.80],14,.75);val(cx,z-2.6,.92,cy+1.9,cy+2.06,0,BEL,14);crta([cx,cy+2,z-2.6],[cx+.25,cy+3.2,z-2.2],.07,5,[1,.5,.2]);
 // steber ob vodi z zarecimi obroci in puscico
 const tz=z+(5.6);val(X+.7,tz,.10,Y,Y+7.2,0,BEL,8);for(let i=0;i<4;i++)val(X+.7,tz,.42-.06*i,Y+4.4+i*.62,Y+4.56+i*.62,5,i%2?[1,.45,.12]:[.15,.95,.95],16);val(X+.7,tz,.36,Y+7.1,Y+7.75,5,[1,.85,.5],10,.12)}

// prave razbitine: kljuc, ime, dolzina, sirina, globina od-do, leto, vrsta slike, zgodba. pr:1 = lega je priblizna
export const RAZB=[
 ['coriolanus','Coriolanus',13.3895,45.3197,15,30,1945,'v','Britanska vojaška ladja. Tik pred koncem vojne je pred Novigradom naletela na mino. Danes na njej živijo jastogi in ugorji.'],
 ['gautsch','Baron Gautsch',13.5778,44.9403,28,40,1914,'p','Avstrijski potniški parnik, dolg 85 metrov. Avgusta 1914 je zaplul na mine lastne vojske. Pokončen stoji na pesku in je spomenik.'],
 ['istvan','Szent István',14.4505,44.2059,45,66,1918,'b','Bojna ladja, dolga 152 metrov. Potopil jo je majhen italijanski čoln s torpedi. Leži obrnjena na glavo.',1],
 ['rimini','Francesca da Rimini',15.695,43.700,40,55,1944,'p','Tovorna ladja, zasidrana ob Kaprijah zaradi okvare motorja. Našla so jo zavezniška letala.',1],
 ['teti','Teti',16.030,43.056,8,31,1930,'p','Parnik, ki je v slabem vremenu nasedel na otoček pred Komižo. Premec je plitvo, zato je primeren tudi za začetnike.',1],
 ['vassilios','Vassilios',16.0664,43.0068,22,53,1939,'p','Grška ladja, dolga 105 metrov. Peljala je premog v Benetke, ko ji je odpovedalo krmilo. Leži na levem boku.'],
 ['b17','Letalo B-17',16.222,43.005,65,72,1944,'l','Ameriški bombnik je po zadetku pristal na morju ob Visu. Na dnu je skoraj cel, s krili in propelerji.',1],
 ['brioni','Brioni',16.243,43.012,45,61,1930,'p','Potniški parnik, ki je februarja 1930 v slabem vremenu zadel otoček Ravnik. Porasel je z rumenimi spužvami.',1],
 ['ssdubrovnik','Dubrovnik',17.0667,43.0833,48,56,1916,'p','Parnik med Hvarom in Pelješcem. Maja 1916 ga je potopila francoska podmornica. Leži v dveh delih.'],
 ['s57','S 57',17.500,42.8533,20,38,1944,'v','Nemški torpedni čoln. Po nočnem boju ga je potopila lastna posadka, 50 metrov od obale Pelješca.'],
 ['taranto','Taranto',18.050,42.652,23,53,1943,'p','Italijanska ladja z moko in traktorji. Pred Dubrovnikom je zadela mino. Traktorji so še vedno v skladišču.',1]]
 .map(([k,i,lo,la,a,b,l,v,o,pr])=>({k:'r:'+k,i,lo,la,a,b,l,v,o,pr,raz:1}));
// razgledi z morja: kljuc, ime, dolzina, sirina znamenitosti, opis
export const RAZG=[
 ['miramar','Grad Miramar',13.7123,45.7025,'Beli grad na skali je dal zgraditi avstrijski nadvojvoda Maksimilijan.'],
 ['strunjan','Strunjanski klif',13.6060,45.5400,'Najvišji klif ob Jadranu, visok do 80 metrov. Pod njim je Mesečev zaliv.'],
 ['punta','Piranska Punta',13.5640,45.5297,'Svetilnik in cerkvica na koncu polotoka. Od tu je Piran najlepši.'],
 ['savudrija','Svetilnik Savudrija',13.4908,45.4903,'Najstarejši delujoči svetilnik na Jadranu, prižgan leta 1818.'],
 ['lim','Limski kanal',13.6250,45.1300,'Ozek zaliv med strmimi bregovi, podoben fjordu. Tu gojijo školjke.'],
 ['ivan','Sveti Ivan na pučini',13.6170,45.0430,'Svetilnik na samotni skali pred Rovinjem.'],
 ['verige','Brijuni, zaliv Verige',13.7780,44.9130,'Ob vodi so ostanki rimske vile izpred dva tisoč let.'],
 ['porer','Svetilnik Porer',13.8920,44.7580,'Stolp na otočku, ki je komaj večji od njega. Znan je po sončnih zahodih.'],
 ['susak','Susak',14.3130,44.5130,'Edini jadranski otok iz peska in puhlice, poln trsov in trstičja.'],
 ['velirat','Svetilnik Veli Rat',14.8210,44.1520,'42 metrov visok stolp. Pravijo, da so v malto zamešali sto tisoč rumenjakov.'],
 ['sakarun','Sakarun',14.8700,44.1290,'Bel pesek in plitva turkizna voda na Dugem otoku.'],
 ['orgle','Morske orgle, Zadar',15.2195,44.1173,'Valovi pihajo skozi cevi v stopnicah in morje igra samo.'],
 ['stene','Stene Telašćice',15.1600,43.8850,'Navpične stene Dugega otoka padajo več kot sto metrov v morje.'],
 ['mana','Otok Mana',15.2650,43.8030,'Kornatske stene in razvaline, ki so jih postavili za film leta 1959.'],
 ['nikola','Trdnjava svetega Nikole',15.8545,43.7215,'Beneška trdnjava v obliki trikotnika varuje vhod v Šibenik.'],
 ['jabuka','Jabuka',15.4600,43.0920,'Črna vulkanska skala sredi odprtega morja. Kompas ob njej zmede železo v kamnu.'],
 ['modra','Modra špilja, Biševo',16.0220,42.9820,'Sonce sveti skozi vodo in jama se obarva modro. Najlepša je okoli poldneva.'],
 ['stiniva','Stiniva',16.1715,43.0200,'Zaliv, skrit za skalnimi vrati, širokimi le nekaj metrov.'],
 ['zlatnirat','Zlatni rat, Bol',16.6340,43.2560,'Prodnat rt, ki ga valovi in tok vsako zimo malo premaknejo.'],
 ['palaca','Dioklecijanova palača',16.4390,43.5070,'Rimski cesar si je tu zgradil dom za starost. V njem še vedno živijo ljudje.'],
 ['struga','Svetilnik Struga, Lastovo',16.8880,42.7240,'Bel svetilnik na robu previsne stene na jugu Lastova.'],
 ['susac','Sušac',16.4950,42.7550,'Samoten otok s svetilnikom, daleč od vseh poti.'],
 ['palagruza','Palagruža',16.2590,42.3920,'Najbolj oddaljen hrvaški otok, skoraj na sredi Jadrana.'],
 ['odisej','Odisejeva jama, Mljet',17.5250,42.7230,'Zgodba pravi, da se je Odisej tu rešil iz viharja in ostal sedem let.'],
 ['rimpolace','Rimska palača, Polače',17.3760,42.7890,'Visoki zidovi iz petega stoletja stojijo tik ob vodi.'],
 ['lokrum','Lokrum',18.1210,42.6260,'Otok pavov in botaničnega vrta. Legenda pravi, da je preklet.'],
 ['obzidje','Dubrovniško obzidje',18.1110,42.6395,'Skoraj dva kilometra zidov nad morjem. Cilj vsakega skiperja.']]
 .map(([k,i,lo,la,o])=>({k:'g:'+k,i,lo,la,o,rag:1}));
// mesta s pravo ribarnico, odprta zjutraj
export const RIBAR=new Set('trst koper izola umag porec rovinj pulj cres mlosinj zadar sibenik trogir split makarska hvar dubrovnik'.split(' '));
