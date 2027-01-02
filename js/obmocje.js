// Podrobna obmocja karte: naenkrat je nalozeno eno. Vsako ima svoje izhodisce (e0, n1), sirsi svet (svet.webp) je skupen.
// dx, dz: zamik izhodisca glede na Dalmacijo; veckratnik 12800 m, da se mreza terena ujema.
let k='dalm';try{k=new URLSearchParams(location.search).get('obmocje')||self.__zk?.obm||localStorage.getItem('as-obmocje')||'dalm';{const q=new URLSearchParams(location.search).get('preizkus');if(q)k=q==='zacetek'?'sever':q==='jadra'?'zadar':'dalm'}}catch{}
const OB={
 dalm:{ime:'Dalmacija',mapa:'',dx:0,dz:0,test:[1,3,4,6,8,9,11],odprto:[16.45,42.90],kraji:[
 ['Dalmacija',16.95,43.05,150000,0,55,[16.55,43.21,190]],
 ['Split',16.4385,43.5065,2300,8,24,[16.4335,43.5010,25]],
 ['Šolta',16.29,43.375,15000,340,30,[16.33,43.43,200]],
 ['Zlatni rat',16.6345,43.2570,1700,25,32,[16.6290,43.2525,35]],
 ['Hvar',16.4410,43.1715,2000,15,26,[16.4385,43.1675,20]],
 ['Vis',16.13,43.045,17000,30,28,[16.19,43.09,200]],
 ['Pelješki kanal',17.15,42.972,12000,80,20,[17.10,42.978,80]],
 ['Korčula',17.1365,42.9612,1500,200,28,[17.1420,42.9650,225]],
 ['Lastovo',16.87,42.755,15000,10,28,[16.93,42.81,215]],
 ['Mljet',17.38,42.775,14000,120,26,[17.36,42.815,150]],
 ['Elafiti',17.90,42.70,14000,310,24,[17.93,42.675,310]],
 ['Dubrovnik',18.1090,42.6410,1900,335,30,[18.1150,42.6372,325]],
 ['Cel Jadran',16.2,42.75,980000,0,74,[16.0,42.6,330]]],
 film:[['sirena','Hvar',16.4300,43.1640,300,58,5,2.3,'zlata'],['strela','Hvar',16.4350,43.1655,250,-128,9,1.9,'zlata'],['odisej','Hvar',16.4400,43.1640,285,132,7,2.3,'zlata'],['barka','Hvar',16.4320,43.1650,240,52,8,2.1,'zlata'],['veslo','Hvar',16.4370,43.1665,60,-120,10,2.4,'zlata']]},
 sever:{ime:'Istra in Kvarner',mapa:'sever/',dx:192000,dz:243200,test:[1,2,3,6,7,9,10],odprto:[13.35,45.40],kraji:[
 ['Istra in Kvarner',14.05,45.20,140000,0,55,[13.45,45.35,60]],
 ['Trst',13.765,45.648,2600,60,24,[13.745,45.652,80]],
 ['Koper',13.728,45.549,2400,150,26,[13.712,45.556,140]],
 ['Piran',13.568,45.528,1900,120,26,[13.556,45.530,110]],
 ['Umag',13.520,45.435,2200,90,24,[13.505,45.436,90]],
 ['Poreč',13.593,45.227,2200,80,24,[13.580,45.226,80]],
 ['Rovinj',13.633,45.081,2000,70,26,[13.620,45.080,75]],
 ['Pulj',13.838,44.872,2800,110,26,[13.822,44.878,110]],
 ['Rabac',14.158,45.078,2400,330,26,[14.170,45.070,320]],
 ['Opatija',14.306,45.334,2600,320,24,[14.325,45.328,310]],
 ['Reka',14.437,45.326,2800,20,24,[14.425,45.315,20]],
 ['Krk',14.577,45.022,2400,20,26,[14.577,45.012,10]],
 ['Cel Jadran',16.2,42.75,980000,0,74,[13.35,45.40,330]]],
 film:[['sirena','Piran',13.5575,45.5290,20,58,5,2.3,'zlata'],['barka','Rovinj',13.6240,45.0800,30,55,7,2.1,'zlata'],['odisej','Koper',13.7150,45.5560,80,58,7,2.3,'zlata'],['strela','Trst',13.7520,45.6520,210,-128,9,1.9,'zlata'],['veslo','Piran',13.5610,45.5262,170,-120,10,2.4,'zlata']]},
 zadar:{ime:'Zadar in Kornati',mapa:'zadar/',dx:140800,dz:128000,test:[1,3,5,6,8,9,11],odprto:[14.35,44.25],kraji:[
 ['Zadar in Kornati',15.15,44.15,150000,20,55,[14.95,44.22,130]],
 ['Mali Lošinj',14.470,44.533,2400,140,26,[14.449,44.549,140]],
 ['Susak',14.310,44.512,2400,230,26,[14.322,44.522,225]],
 ['Silba',14.700,44.374,2600,250,24,[14.716,44.378,250]],
 ['Božava',14.910,44.139,2200,220,24,[14.918,44.146,215]],
 ['Zadar',15.226,44.114,2300,60,24,[15.212,44.111,75]],
 ['Biograd',15.445,43.937,2400,50,24,[15.432,43.932,60]],
 ['Sali',15.166,43.937,2200,220,24,[15.176,43.941,235]],
 ['Kornati',15.300,43.815,9000,130,28,[15.285,43.811,110]],
 ['Murter',15.592,43.823,2600,200,24,[15.592,43.834,190]],
 ['Vodice',15.778,43.757,2300,350,24,[15.780,43.750,350]],
 ['Šibenik',15.890,43.735,2200,60,24,[15.881,43.735,75]],
 ['Novalja',14.885,44.556,2400,90,24,[14.873,44.556,90]],
 ['Cel Jadran',16.2,42.75,980000,0,74,[14.35,44.25,330]]],
 film:[['sirena','Zadar',15.2120,44.1130,110,58,5,2.3,'zlata'],['barka','Mali Lošinj',14.4490,44.5480,140,55,7,2.1,'zlata'],['odisej','Šibenik',15.8790,43.7360,100,58,7,2.3,'zlata'],['strela','Vodice',15.7780,43.7480,20,-128,9,1.9,'zlata'],['veslo','Kornati',15.2850,43.8110,120,-120,10,2.4,'zlata']]}};
if(!OB[k])k='dalm';
export const OBM=k,O=OB[k],OBMOCJA={sever:OB.sever,zadar:OB.zadar,dalm:OB.dalm},SX=-512000+O.dx,SZ=-409600+O.dz,CX=-10000+O.dx,CZ=90000+O.dz;
export const izberiObmocje=(q,zgodba)=>{try{localStorage.setItem('as-obmocje',q);if(zgodba)sessionStorage.setItem('as-zgodba','1')}catch{}const u=new URL(location.href);u.searchParams.delete('obmocje');u.href===location.href?location.reload():location.replace(u.href)};

// ista tocka v izhodiscu drugega obmocja; katero obmocje tocko najbolje pokriva
export const vObmocje=(q,x,z,iz=OBM)=>[x+OB[q].dx-OB[iz].dx,z+OB[q].dz-OB[iz].dz];
const glob=(q,x,z)=>Math.min(x,204800-x,z,128000-z);
export const boljse=(x,z)=>{const d=glob(OBM,x,z);if(d>2500)return null;let b=null,m=Math.max(d+2500,1500);for(const q in OBMOCJA){if(q===OBM)continue;const v=glob(q,...vObmocje(q,x,z));if(v>m){m=v;b=q}}return b};
export const vDrugo=(q,stanje)=>{try{sessionStorage.setItem('as-stanje',JSON.stringify(stanje))}catch{}izberiObmocje(q)};
