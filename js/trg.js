// Trg colnov in flota: vsi ze narejeni colni v zgodbi. Skupine: r ribiski, h hitri, g gostje, y jahte. n = kako veliko mora biti mesto (1 do 3).
import {P} from './vmesnik.js';
export const TRG={
 ribic:{c:17500,k:'r',n:1,d:'Izleti z ribiči, 300 do 450 € na izlet'},
 barka:{c:75000,k:'r',n:2,d:'Nočni ulov sardel, do 3 tone'},
 nevera:{c:420000,k:'r',n:3,d:'Velik ulov na odprtem morju, do 20 ton'},
 coln:{c:4200,k:'h',n:1,d:'Nujne dostave na kratke razdalje'},
 gumenjak:{c:9500,k:'h',n:1,d:'Nujne dostave in vodni taksi'},
 strela:{c:34000,k:'h',n:2,d:'Dobro plačane nujne dostave'},
 orka:{c:89000,k:'h',n:3,d:'Najdražji vodni taksi in najdaljše dostave'},
 lastovka:{c:48000,k:'g',n:2,d:'Izleti z gosti in najem'},
 tramontana:{c:950000,k:'y',n:3,d:'Najhitrejši prevozi, dragi izleti in najem'},
 levanda:{c:1250000,k:'y',n:3,d:'Najdražji izleti z gosti in najem'},
 ostro:{c:2400000,k:'y',n:3,d:'Veliki izleti do 12 gostov in najem'},
 aurora:{c:4800000,k:'y',n:3,d:'Najdražji izleti na Jadranu in najem'},
 neptun:{c:14500000,k:'y',n:3,d:'Potovanja za petične goste in najem'},
 delfin:{c:28000000,k:'y',n:3,d:'Vrh Jadrana: največji izleti in najem'},
 volk:{c:36900000,k:'y',n:3,d:'Tiha potovanja na sonce in najem'},
 perla:{c:52000000,k:'y',n:3,d:'Potovanja za najbogatejše goste in najem'},
 korzar:{c:85000000,k:'y',n:3,d:'Kralj Jadrana: križarjenja in najem'},
 albatros:{c:68000000,k:'y',n:3,d:'Velika jadralna potovanja in najem'},
 kraljica:{c:320000000,k:'y',n:3,d:'Križarjenja za tisoče gostov in najem'},
 trizob:{c:98000000,k:'y',n:3,d:'Hitra potovanja za največ gostov in najem'},
 severnica:{c:145000000,k:'y',n:3,d:'Vrh vsega: jadranje za izbrance in najem'},
 jadrnica:{c:160000,k:'g',n:3,d:'Jadralni izleti in najem'},
 sirena:{c:210000,k:'g',n:3,d:'Jadralni izleti z večjo skupino in najem'},
 kalipso:{c:380000,k:'g',n:3,d:'Dragi izleti s katamaranom in najem'},
 odisej:{c:690000,k:'g',n:3,d:'Najbolje plačani izleti in najem'}};
export const MESTA={koper:1,izola:1,piran:1,trst:2,umag:1,porec:2,rovinj:2,pulj:3,cres:1,mlosinj:3,zadar:3,biograd:3,murter:2,vodice:2,sibenik:3,vis:1,komiza:1,trogir:2,split:3,bmilna:2,makarska:2,hvar:2,korcula:2,velaluka:2,dubrovnik:3};
// hitrost v vozlih za racun poti in casa
export const HV={veslo:2.2,veslom:4.2,pasara:6,ribic:11,barka:8.5,nevera:9,kamen:8.5,coln:11,gumenjak:18,strela:24,orka:24,blisk:42,netopir:46,lastovka:12,tramontana:24,levanda:21,ostro:19,aurora:18,neptun:15,delfin:15.5,albatros:13,trizob:21,kraljica:18,severnica:14,volk:11.5,perla:15.5,korzar:15,jadrnica:6.5,sirena:7,kalipso:8,odisej:8};
const NUJ=[['Zdravilo za nujni primer',1],['Motorni del za trajekt',2],['Dokumenti za notarja',1],['Kuharjeva pozabljena torba',1],['Rezervni propeler',3],['Vodni taksi: par na poroko',2],['Vodni taksi: igralka na snemanje',2],['Vodni taksi: poslovnež na sestanek',1],['Torta za sto gostov',2],['Zvočniki za koncert',4]];
const FN={coln:.75,gumenjak:1.2,strela:2.6,orka:4.6,blisk:5.4,netopir:6,tramontana:9};
const GO=['Trije bratje iz Maribora','Prijateljice iz Ljubljane','Mladoporočenca iz Dunaja','Fotografinja in ekipa','Zbor upokojencev iz Kranja','Podjetje na izletu','Profesor in njegovi študenti','Slavljenka z najboljšo prijateljico'];
const BG={lastovka:900,jadrnica:2300,sirena:2900,kalipso:5000,odisej:8800,tramontana:11500,levanda:14500,ostro:27000,aurora:52000,neptun:150000,delfin:285000,albatros:640000,trizob:930000,kraljica:2900000,severnica:1350000,volk:375000,perla:510000,korzar:820000};
const $=i=>document.getElementById(i),stev=v=>v.toFixed(1).replace('.',',');
export function trg(A,H){
 const K=H.K,el=(t,c,b)=>{const e=document.createElement(t);if(c)e.className=c;if(b!==undefined)e.textContent=b;return e},gmb=(b,f,c)=>{const e=el('button',c||'',b);e.onclick=f;return e};let zav='r';
 const flo=()=>K().flo||(K().flo={}),imam=t=>K().t===t||!!flo()[t],majhen=()=>['veslo','veslom'].includes(K().t)&&!Object.keys(flo()).length;
 const odkup=(t,tr)=>Math.round((TRG[t]?.c||(t==='pasara'?3200:0))*.62*(.5+tr/200)/10)*10,najem=t=>Math.round((TRG[t]?.c||0)*.0055/5)*5;
 const kap=t=>H.PROSTOR[t],gre=t=>{const z=K().tov.reduce((a,q)=>a+q.p,0),r=K().ribe.reduce((a,q)=>a+q.kg,0);return z>kap(t)[0]?'Najprej dostavi tovor, na ta čoln ne gre ves.':r>kap(t)[1]?'Najprej prodaj ribe, na ta čoln ne gredo vse.':K().izl?'Najprej zaključi izlet.':''};
 // zamenja coln pod nogami; prejsnji ostane v floti (razen prvega colna na vesla)
 const vkrcaj=(t,st,dolg)=>{const k=K(),b=A.jad.s;H.shrani();if(!['veslo','veslom'].includes(k.t))flo()[k.t]={trup:Math.round(b.trup),gor:+(b.gor||0).toFixed(1),n:0};else if(st.nov===undefined)flo();delete flo()[t];H.zamenjaj(t,st,dolg||0)};
 const naj=()=>K().cbo&&!imam(K().cbo)&&TRG[K().cbo]?K().cbo:Object.keys(TRG).filter(t=>!imam(t)&&(TRG[t].k==='r'||t==='gumenjak')).sort((a,b)=>TRG[a].c-TRG[b].c)[0]||null;
 const lastn=t=>{const q=P[t],d=el('div','las');for(const[a,b]of[[q.vz+' vz','hitrost'],[kap(t)[0]+'','mest za pakete'],[kap(t)[1]>=1000?kap(t)[1]/1000+' t':kap(t)[1]+' kg','za ribe']]){const s=el('span');s.append(el('b',0,a),el('small',0,b));d.append(s)}return d};
 const slika=t=>{const i=el('img');i.alt='';i.loading='lazy';i.src=`slike/p_${t}.webp`;return i};
 const kartica=t=>{const pop=K().pop?.[t]||1,q=pop<1?{...TRG[t],c:Math.round(TRG[t].c*pop/1000)*1000}:TRG[t],k=K(),d=el('div','kup trgK'),x=el('div');x.append(el('b',0,P[t].i),el('span',0,P[t].o),el('span','dela','Delo: '+q.d));if(pop<1)x.append(el('span','dela','Znižano za četrtino, ker te lastnik pozna.'));d.append(slika(t),x,lastn(t));const e=H.eur(q.c);if(imam(t)){d.append(el('span','obo','Ta čoln že imaš.'));return d}
  const raven=MESTA[H.tu()]||0,kje=Object.keys(MESTA).filter(m=>H.LUKE[m]&&MESTA[m]>=q.n&&H.znan(m)).map(m=>H.LUKE[m].i),vsa=Object.keys(MESTA).filter(m=>H.LUKE[m]&&MESTA[m]>=q.n).map(m=>H.LUKE[m].i);
  if(raven<q.n||!H.tu())d.append(el('span','obo',e+'. '+((kje.length||vsa.length)?'Naprodaj v: '+(kje.length?kje:vsa).slice(0,4).join(', ')+'.':'Naprodaj v večjih mestih.')));
  else if(majhen())d.append(el('span','obo',e+'. Najprej potrebuješ pasaro.'));else{const n=gre(t),b=gmb(k.den<q.c?`${e}, manjka ${H.eur(Math.ceil(q.c-k.den))}`:'Kupi za '+e,()=>{if(!b.dataset.p){b.dataset.p=1;b.textContent='Potrdi nakup za '+e;return}k.den-=q.c;vkrcaj(t,{trup:100,nov:1})},'glavni pol');b.disabled=k.den<q.c||!!n;d.append(b);
   if(!(k.dolg>0)){const po=Math.ceil(q.c*.3),os=Math.round((q.c-po)*1.08),o=gmb(k.den<po?'Na obroke: potrebuješ '+H.eur(po)+' pologa':'Na obroke: '+H.eur(po)+' zdaj',()=>{if(!o.dataset.p){o.dataset.p=1;o.textContent=`Potrdi: ${H.eur(po)} zdaj, ${H.eur(os)} pozneje`;return}k.den-=po;vkrcaj(t,{trup:100,nov:1},os)},'obr');o.disabled=k.den<po||!!n;d.append(o,el('span','obo','Potem gre 30 % vsakega zaslužka za čoln, dokler ni odplačan.'))}if(n)d.append(el('span','obo',n))}
  d.append(gmb(naj()===t?'Zanj varčuješ':'Varčuj za ta čoln',()=>{k.cbo=t;H.shrani();risi();if(H.tu())H.narisi()},'vsem'));return d};
 const flota=Q=>{const k=K(),b=A.jad.s,m=H.tu()&&H.LUKE[H.tu()].m,L=[k.t,...Object.keys(flo())];for(const t of L){const ak=t===k.t,f=ak?{trup:b.trup,gor:b.gor}:flo()[t],d=el('div','kup trgK'),x=el('div');x.append(el('b',0,P[t].i),el('span',0,(ak?'Na njem si zdaj. ':f.n?'Oddan v najem. ':'Čaka v marini. ')+'Trup '+Math.round(f.trup)+' %.'));if(TRG[t])x.append(el('span','dela','Delo: '+TRG[t].d));d.append(slika(t),x);if(!ak){const n=gre(t),a=gmb('Vkrcaj se',()=>vkrcaj(t,f),'glavni pol');a.disabled=!m||!!n;d.append(a);if(TRG[t]?.c>=9000){const r=gmb(f.n?'Končaj najem':`Oddaj v najem, ${H.eur(najem(t))} na dan`,()=>{f.n=f.n?0:1;H.shrani();risi()},'obr');d.append(r)}
    const p=gmb('Prodaj za '+H.eur(odkup(t,f.trup)),()=>{if(!p.dataset.p){p.dataset.p=1;p.textContent='Res prodaj?';return}delete flo()[t];k.den+=odkup(t,f.trup);H.shrani();risi();H.narisi?.()},'vsem');p.disabled=!m||k.dolg>0;if(t==='nevera'&&k.nonN)d.append(el('span','obo','Nonotova ladja ni naprodaj.'));else d.append(p);if(!m)d.append(el('span','obo','Čoln zamenjaš ali prodaš v mestu.'));else if(n)d.append(el('span','obo',n))}Q.append(d)}
  if(L.length<2)Q.append(el('p',0,'Ko kupiš nov čoln, stari ostane tvoj. Tu ga zamenjaš, oddaš v najem ali prodaš.'));else Q.append(el('p',0,'Najem prinese denar za vsak dan, ko opraviš vsaj eno delo.'))};
 const risi=()=>{const Q=$('tcL');Q.replaceChildren();for(const b of $('tcZ').children)b.setAttribute('aria-pressed',b.dataset.z===zav);if(zav==='f')flota(Q);else for(const t in TRG)if(TRG[t].k===zav)Q.append(kartica(t));$('tcD').textContent='Imaš '+H.eur(K().den)};
 for(const b of $('tcZ').children)b.onclick=()=>{zav=b.dataset.z;risi();$('tcL').scrollTop=0};
 const odpri=z=>{if(z)zav=z;risi();A.vm().odpri('tc')};
 // najem: enkrat na dan, ob prvem opravljenem delu
 const delo=()=>{const d=Math.floor(H.ura()/24),k=K();if(k.najD===d)return 0;k.najD=d;let e=0;for(const t in flo())if(flo()[t].n)e+=najem(t);if(e){H.prejmi(e);setTimeout(()=>A.sporoci('Najem flote: +'+H.eur(e)),2600)}return e};
 // nujne dostave in vodni taksi: samo s hitrim colnom
 const nujne=k=>{const f=FN[K().t];if(!f)return[];const bl=Math.floor(H.ura()/5),r=H.nakl('h'+K().seme+k+bl);r();const M=K().t==='tramontana'?40:K().t==='orka'?34:K().t==='strela'?24:12,C=Object.keys(H.LUKE).filter(q=>q!==k&&H.znan(q)),B=NUJ.slice(),L=[];while(L.length<3&&C.length){const c=C.splice(Math.floor(r()*C.length),1)[0];if(!H.blizuK(k,c,M))continue;const m=H.milje(k,c);if(m<1.5)continue;const b=B.splice(Math.floor(r()*B.length),1)[0];if(b[1]>kap(K().t)[0])continue;L.push({id:'h'+k+bl+'-'+L.length,b:b[0],p:b[1],k:0,z:k,c,m,e:Math.round((55+15*m)*f*(.92+r()*.2)/5)*5,r:+(m/(HV[K().t]*.62)+.4).toFixed(2)})}return L.filter(q=>!K().vzeto.includes(q.id))};
 // izleti z gosti: do lepega kraja in nazaj, mirno in pravocasno
 const kroz=k=>{const e=BG[K().t];if(!e)return[];const u=H.ura()%24,bl=Math.floor(H.ura()/24)*2+(u<13?0:1),r=H.nakl('g'+K().seme+k+bl);r();const C=Object.keys(H.LUKE).filter(q=>q!==k&&H.znan(q)),L=[];while(L.length<2&&C.length){const c=C.splice(Math.floor(r()*C.length),1)[0];if(!H.blizuK(k,c,14))continue;const m=H.milje(k,c);if(m<1.5)continue;L.push({id:'g'+k+bl+'-'+L.length,tip:1,c,m,g:2+Math.floor(r()*({lastovka:5,jadrnica:4,sirena:6,kalipso:8,odisej:10,tramontana:6,levanda:10,ostro:11,aurora:11,neptun:11,delfin:11,albatros:11,trizob:11,kraljica:11,severnica:11,volk:11,perla:11,korzar:11}[K().t])),n:1,ime:GO[Math.floor(r()*GO.length)],e:Math.round(e*(.62+.05*m)*(.94+r()*.12)/10)*10,h:Math.ceil(2*m/HV[K().t]*1.5+2)})}return L.filter(q=>!K().vzeto.includes(q.id))};
 return{odpri,risi,naj,delo,nujne,kroz,imam,flo,hitri:()=>!!FN[K().t],gostje:()=>!!BG[K().t],_vkrcaj:vkrcaj}}
