import {zabelezi} from './knjiga.js';
// Vreme na poti: kratki viharji in megla ujamejo igralca veckrat skozi celo zgodbo (vih v napovedi), iskanje zavetja in borba na odprtem.
// Meja za coln je v radar.js; moc viharja je po colnu, da je nevaren, a prezivljiv. Zavetje je zaliv, kjer veter nima prostora za valove.
import {VETROVI} from './svet.js';import {PLOVILA} from './jadrnica.js';
import {meja} from './radar.js';
import {HV} from './trg.js';
import {ikona} from './vmesnik.js';
const $=i=>document.getElementById(i),om=(v,a,b)=>Math.max(a,Math.min(b,v)),NM=1852;
const IME={nevera:'Nevihta',oluja:'Južna oluja',burja:'Burja',jugo:'Močno jugo',orkan:'Orkan',maestral:'Močan maestral'},IK={nevera:'strela',oluja:'dez',burja:'val',jugo:'dez',orkan:'orkan',maestral:'veter'};
const REK={nevera:[['pepi','Kraa! Vidiš tisti črni oblak? Jaz ga vidim. Jaz grem.'],['tonci','Mali, tlak je padel naenkrat. Nevihta gre naravnost proti tebi.'],['mare','Motor je dober, nebo pa ne. Poišči zaliv, prosim.']],oluja:[['tonci','Jugo se je razjezil. V zaliv, ki je na jugu zaprt, mali.'],['mare','Valovi so vse daljši. To ni dober znak.'],['tonci','Barometer pada kot kamen. Skrij se za prvi otok.']],burja:[['tonci','Bela kapa na gori! Burja pride v sunkih. Skrij se pod breg.'],['tonci','Zrak je suh in mrzel. Čez nekaj minut bo pihalo z gora.'],['pepi','Kraa! Perje mi obrača narobe. Burja!']],orkan:[['pepi','Kraa! Tlaka sploh ni več. Prihaja ORKAN. V zavetje, takoj!'],['pepi','Kraa! Obzorje je črno. To ni nevihta, to je orkan!']],megla:[['tonci','Megla se spušča. Pojdi počasi in poslušaj.'],['pepi','Kraa. Ne vidim svojega kljuna.'],['mare','Nič ne vidim. Glej mini karto, jaz poslušam motor.']]};
const LJ={pepi:'Pepi',tonci:'Tonči',mare:'Mare'};
export const gostota=n=>{try{if(n)localStorage.setItem('as-vih',n);return localStorage.getItem('as-vih')||'obicajno'}catch{return'obicajno'}};
export function viharji(A,H){
 const K=H.K,b=()=>A.jad.s,ura=()=>A.nap.ura,h=(x,z)=>A.karta.h(x,z),vz=q=>VETROVI[q.v].vozli*q.m;let zav=null,iskT=0,T0=0,skrito='',zadT='';
 const S=()=>K().vih||(K().vih={m:0,p:0,n:0});
 // prosta voda (m) proti vetru: povprecje vec smeri, kot v svet.js
 const razgon=(x,z,smer,do_=6000)=>{let s=0;for(const o of[-.7,-.35,0,.35,.7]){const a=smer/57.2958+o,X=Math.sin(a),Z=-Math.cos(a);let d=40;for(let k=45;d<do_;k*=1.16,d+=k)if(h(x+X*d,z+Z*d)>.4)break;s+=Math.min(d,do_)}return s/5};
 const zaprtost=(x,z)=>{let n=0;for(let i=0;i<12;i++)for(let d=50;d<800;d*=1.35)if(h(x+Math.sin(i*.5236)*d,z+Math.cos(i*.5236)*d)>.4){n++;break}return n};
 // najblizji zaprt zaliv ali kraj z zavetjem pred vetrom v
 const isci=v=>{const q=b(),T=A.jad.T,g=(T.ug||.4)+(T.vel?1.6:1),smer=VETROVI[v].smer,C=[],vid=new Set();
  const dod=(x,z,k)=>{const D=-h(x,z);if(D<g||D>22)return;for(let i=0;i<6;i++)if(h(x+Math.sin(i*1.047)*(T.vel?45:16),z+Math.cos(i*1.047)*(T.vel?45:16))>-g*.8)return;const c=Math.round(x/160)+','+Math.round(z/160);if(vid.has(c))return;vid.add(c);C.push({x,z,k,d:Math.hypot(x-q.x,z-q.z)})};
  for(const k in H.LUKE){const L=H.LUKE[k];if(H.znan(k)&&Math.hypot(L.x-q.x,L.z-q.z)<14000)C.push({x:L.x,z:L.z,k,d:Math.hypot(L.x-q.x,L.z-q.z)-300})}
  for(let r=120;r<8500;r+=r<2500?130:260)for(let a=0,n=Math.min(56,Math.ceil(r*6.283/170));a<n;a++){const x=q.x+Math.sin(a/n*6.283)*r,z=q.z+Math.cos(a/n*6.283)*r;if(h(x,z)<-g)dod(x,z)}
  C.sort((a,c)=>a.d-c.d);let n=null,m=1e9,i=0;for(const c of C){if(c.d>m)break;if(!c.k&&i++>260)continue;const f0=razgon(c.x,c.z,smer,3000),f=c.k?Math.min(f0,350):f0;if(f>900)continue;const e=c.k?11:zaprtost(c.x,c.z);if(e<6)continue;const s=c.d+f*2.2+(12-e)*170;if(s<m){m=s;n={...c,f,e}}}
  if(!n)return null;n.i=n.k?H.LUKE[n.k].i:A.imeKraja?.(n.x,n.z)||'zaliv';n.L=n.d*1.25;const p=H.pot(n.x,n.z);if(p)n.L=p;return n.L<16000?n:null};
 const kosi=()=>K().tov.filter(t=>t.id?.[0]!=='z').reduce((a,t)=>a+(t.e||0),0);
 // izbere vrsto viharja za pokrajino in letni cas
 const vrsta=()=>{const k=K().zg?.k||0,w=A.nap.zimska?.()??0,r=Math.random();let P=K().obm==='sever'?k<9?{nevera:.75,burja:.25}:{burja:.6,nevera:.22,oluja:.18}:K().obm==='zadar'?{megla:.27,burja:.27,nevera:.28,oluja:.18}:{oluja:.36,nevera:.34,burja:.17,megla:.13};P={...P};for(const i in P){P[i]*=i==='nevera'||i==='megla'?1.15-.75*w:.8+.9*w;if(i===S().zad)P[i]*=.35}let s=0;for(const i in P)s+=P[i];let x=r*s;for(const i in P)if((x-=P[i])<=0)return i;return'nevera'};
 const prag=()=>{const k=K().zg?.k||0,o=k<9?[8,15]:k<15?[10,20]:k<29?[12,24]:[14,30],g={mirno:2.4,obicajno:1,pogosto:.24}[gostota()]||1,w=A.nap.zimska?.()??0;return(o[0]+Math.random()*(o[1]-o[0]))*g*(1.12-.45*w)};
 const mozno=()=>{const k=K(),z=k.zg?.k||0;return k.t!=='veslo'&&!H.tu()&&!b().tone&&(z>=4||!k.zg)&&![10,23,24,27,44,57].includes(z)&&H.meja()>=99&&!H.miruj()&&!k.izl&&!nevaren(3)};
 // naslednje ali sedanje nevarno vreme v u urah
 const nevaren=u=>{const V=A.nap.V,M=meja(k_t());for(let i=A.nap.i;i<V.length;i++){const q=V[i];if(q.od>ura()+u)break;const n=V[i+1];if(n&&n.od<=ura()||A.nap.skrit(q))continue;if(q.vih||vz(q)>M[1])return{q,i,do_:n?n.od:q.od+6}}return null},k_t=()=>K().t;
 const sprozi=v=>{const s=S(),M=meja(k_t());v||=vrsta();s.m=0;s.p=prag();s.n++;s.zad=v;zav=null;const p=REK[v].filter(q=>q[0]==='mare'?K().pos?.mare:q[0]==='tonci'?(K().zg?.k||0)>=9:1),o=p[Math.floor(Math.random()*p.length)]||['pepi','Kraa! Vreme se bo pokvarilo.'];
  if(v==='megla'){A.nap.vihar(.13,'bonaca',.9,.8,1);A.sporoci(LJ[o[0]]+': '+o[1]);H.shrani();return}
  zav=isci(v);iskT=8;const e=zav?zav.L/NM/(HV[k_t()]||8):.22,hitro=v!=='orkan'&&Math.random()<.33,c=!zav?(v==='orkan'?.5:.16)+.1*Math.random():hitro?om(e*.75,.12,.4):v==='orkan'?om(e*2.2+.3,.6,1.15):om(e*1.7+.06,.2,.95),cilj=M[1]*(.98+.28*Math.random())*(H.moc?.()||1)*(v==='orkan'?1.3:1);
  A.nap.vihar(c,v,om(cilj/VETROVI[v].vozli,.3,1.12),.42+.22*Math.random(),0);s.ak={izp:0,v,vz:Math.round(cilj)};A.umiri();A.sporoci(LJ[o[0]]+': '+o[1]);navigator.vibrate?.([60,50,60]);H.shrani()};
 const vZav=()=>{const q=b();return!!H.tu()||A.vZavetju()&&razgon(q.x,q.z,A.svet.vetrSmer?.()??VETROVI[A.nap.zdaj.v].smer,3000)<1300};
 const konec=()=>{const s=S(),a=s.ak;s.ak=null;zav=null;if(H.kurz()==='zav')H.nastaviKurz(s.naz&&H.je(s.naz)?s.naz:null);else if(s.naz&&!H.kurz()&&H.je(s.naz)&&!H.tu())H.nastaviKurz(s.naz);s.naz=null;if(!a)return;if(a.izp>75){zabelezi('vih');const e=Math.max(60,Math.round(kosi()*.3/10)*10);H.prejmi(e,a.v);H.ugled();A.sporoci(H.smrt?a.v==='orkan'?'Prebil si orkan! O tem bodo govorili še dolgo.':'Prebil si se skozi vihar!':`Prebil si se skozi vihar! Glas gre od pristana do pristana: +${e} €`)}else{K().tel&&(K().tel.s=Math.min(100,K().tel.s+6));A.sporoci('Vihar je mimo. Pametno si počakal.')}H.shrani()};
 const cas=u=>{const m=Math.max(1,Math.round(u*60));return m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':'')};
 const mil=d=>d<1000?Math.round(d/50)*50+' m':(d/NM).toFixed(1).replace('.',',')+' NM';
 // nasvet med borbo: premec v val, manj plina, voda
 const borba=()=>{if(vvS>0){const q=b(),sm=A.svet.smV,a=Math.atan2(-sm[0],sm[1]),e=Math.atan2(Math.sin(a-q.h),Math.cos(a-q.h))*57.3;return[Math.abs(e)<48?'Velik val! Dobro, drži premec.':e>0?'VELIK VAL! Obrni desno →':'← VELIK VAL! Obrni levo',Math.abs(e)<48?1:2]}const q=b(),T=A.jad.T,sm=A.svet.smV,a=Math.atan2(-sm[0],sm[1]),e=Math.atan2(Math.sin(a-q.h),Math.cos(a-q.h))*57.3,v=Math.hypot(q.u,q.v);if(q.vdor>T.potop*.3)return['Voda v čolnu! Ustavi in črpaj.',2];if(Math.abs(e)<42)return v>2.5&&q.plin>.75?['Premec je prav. Zdaj še manj plina.',1]:['Dobro! Premec drži v val.',0];if(Math.abs(e)>145)return['Val imaš v krmi. Drži smer.',1];return[e>0?'Obrni premec v val: desno →':'← Obrni premec v val: levo',2]};
 // pravi boj: bocni val polni coln in tolce trup, vsake toliko pride velik val, ki ga je treba vzeti s premcem
 let udT=6,vvT=22,vvS=0,vvN=0;const udarci=()=>{const q=b(),T=A.jad.T,sm=A.svet.smV,a=Math.atan2(-sm[0],sm[1]),e=Math.abs(Math.atan2(Math.sin(a-q.h),Math.cos(a-q.h)))*57.3,v=Math.hypot(q.u,q.v),bok=e>45&&e<140,M=meja(k_t()),j=om((S().ak?.vz||M[1])/M[1],.7,1.3),tr=(d,w)=>{if(T.nepot){q.trup=Math.max(Math.min(q.trup,35),q.trup-d*j*.4);A.jad.tres=Math.max(A.jad.tres||0,Math.min(1,.3+d*.05));return}q.trup=Math.max(H.smrt?1:4,q.trup-d*j);q.vdor=Math.min(T.potop*(H.smrt?1.06:.92),q.vdor+T.potop*w*j);if(H.smrt&&q.vdor>T.potop&&!q.tone)q.tone=.01;A.jad.tres=Math.max(A.jad.tres||0,om(d*.13+.15,0,1));navigator.vibrate?.(d>4?[90,40,90]:45)};
  const hc=Math.max(1,A.jad.posp||1);/* pri hitrejsem casu udarci pridejo prej, zato pospesek ni bliznjica */if(hc>1.5)q.vdor=Math.max(0,q.vdor-(T.crp||0)*hc*.12);/* crpalka dela tudi pri hitrejsem casu */if((udT-=.25*hc)<=0){udT=5.5+Math.random()*5;const ork=S().ak?.v==='orkan',hit=q.plin>.55&&v>2;if(bok)tr(1.3,.045);else if(ork)/* orkan tolce tudi v premec: pocasi gre skozi, s polnim plinom ne */tr(hit?1.5:.45,hit?.05:.013);else if(e<=45&&v>2.8&&q.plin>.8)tr(.9,.02);else if(e<=45)q.vdor=Math.min(T.potop*.9,q.vdor+T.potop*.008)}
  if(vvS>0){vvS-=.25;if(vvS<=0){if(e<48){A.sporoci(++vvN%3?'Lepo! Val je šel pod premec.':'Tako se to dela, kapitan!',1)}else{tr(bok?6:3.5,bok?.15:.08);A.sporoci(bok?'Val te je dobil v bok! Premec obrni proti valovom.':'Val je udaril čez krmo.',1)}vvT=26+Math.random()*24}}else if((vvT-=.25*Math.sqrt(hc))<=0){vvS=6;A.sporoci('Velik val! Premec proti njemu!',6)}};
 const gumbi=(L)=>{const G=$('vhG'),t=L.map(q=>q[0]).join('|');if(G.dataset.t===t)return;G.dataset.t=t;G.replaceChildren(...L.map(([n,f,g])=>{const e=document.createElement('button');e.textContent=n;if(g)e.className='glavni';e.onclick=()=>{A.vm().zapri();f()};return e}));G.hidden=!L.length};
 const vZavetje=()=>{if(!zav)return;const s=S();if(H.kurz()!=='zav')s.naz=H.kurz();H.nastaviKurz('zav');A.pelji()};
 const pocakaj=()=>{const n=nevaren(1.5);if(!n)return;const u=n.do_-ura()+.05;H.preskoci(u)};
 const vrzi=()=>{const k=K(),i=k.tov.findLastIndex(t=>t.id?.[0]!=='z');if(i<0)return;const t=k.tov.splice(i,1)[0];b().vdor*=.55;A.sporoci(t.b+' je v morju. Čoln je lažji.');H.shrani()};
 // na zaslonu je med voznjo le klicaj na podatkih zgoraj; besedilo in gumbi so v vremenski postaji (radar.js)
 const risi=(i,n,o,f,g,st,tu=0)=>{const E=$('vih'),H0=$('hud');E.hidden=false;const w=tu&&st?'2':'1';if(H0.dataset.v!==w)H0.dataset.v=w;E.dataset.s=st;if(zadT!==i+n){zadT=i+n;$('vhN').replaceChildren(ikona(i),document.createTextNode(n))}if($('vhO').textContent!==o)$('vhO').textContent=o;$('vhU').style.width=Math.round(om(f,.03,1)*100)+'%';gumbi(g)};
 const skrij=()=>{const E=$('vih');delete $('hud').dataset.v;if(!E.hidden)E.hidden=true;zadT='';$('vhG').dataset.t='-'};
 let svT=0,nmT='';const namig=t=>{if(nmT!==t){nmT=t;A.sporoci(t)}};
 // vsake cetrt sekunde
 const korak=()=>{const s=S(),q=b(),v=Math.hypot(q.u,q.v);if(H.tu()||q.tone){skrij();if(H.tu()&&s.ak&&!nevaren(1.2))konec();return}
  if(!s.p)s.p=prag();if(v>.6)s.m+=v*.25*(A.jad.posp||1)/NM;const n=nevaren(1.2);
  if(!n){skrij();if(s.ak)return konec();if(s.m>=s.p&&mozno())sprozi();return}
  const z=n.q,cez=z.od-ura(),mg=z.meg,D=A.nap.V[n.i+1]?n.do_-z.od:1;
  if(mg){risi('dez',cez>0?'Megla čez '+cas(cez):'Megla, še '+cas(n.do_-ura()),cez>0?'Zmanjšaj plin in preveri pot.':v>3.4?'Prehitro! V megli vozi počasi.':'Vozi počasi in glej mini karto.',cez>0?1-cez/.3:(n.do_-ura())/D,[],cez>0?0:v>3.4?2:1);return}
  if(!zav&&(iskT-=.25)<=0&&!H.tu()){iskT=12;zav=isci(z.v)}
  if(zav&&(iskT-=.25)<=0){iskT=10;const d=Math.hypot(zav.x-q.x,zav.z-q.z);if(H.kurz()!=='zav'&&d>zav.d+900)zav=isci(z.v)}
  const vz2=vZav(),I=IK[z.v]||'val',N=IME[z.v]||VETROVI[z.v].ime,d=zav?Math.hypot(zav.x-q.x,zav.z-q.z):0,G=[];
  if(cez>0){if(vz2)G.push(['Počakaj, da mine',pocakaj,1]);else if(zav&&H.kurz()!=='zav')G.push(['V zavetje, '+mil(d),vZavetje,1]);risi(I,N+' čez '+cas(cez),vz2?'Tukaj si na varnem.':zav?H.kurz()==='zav'?'Proti zavetju: '+zav.i+', '+mil(d):'Najbližje zavetje: '+zav.i:'Daleč od obale si. Pripravi se na borbo.',1-cez/1.0,G,vz2?0:1);T0=0;nmT='';svT=9;return}
  // vihar je tu
  if(!T0){T0=1;vvT=16;vvS=0;udT=6;A.sporoci(vz2?'Zunaj divja, ti si na varnem.':N+' je tu! Premec v val in počasi.');A.jad.posp=Math.min(A.jad.posp,2)}
  if(vz2){namig('Tu si na varnem. Dotakni se podatkov zgoraj, da počakaš.');G.push(['Počakaj, da mine',pocakaj,1]);risi(I,N+', še '+cas(n.do_-ura()),'V zavetju si. Morje je zunaj, ti pa tukaj.',(n.do_-ura())/D,G,0);return}
  const miren=A.svet.hs<.55&&v<1.6;if(s.ak&&A.svet.hs>.6)s.ak.izp+=.25;if(z.vih)udarci();if(miren){namig('Tu je mirno. Dotakni se podatkov zgoraj, da počakaš na sidru.');G.push(['Sidro in počakaj',()=>{A.sidro();setTimeout(pocakaj,900)},1]);risi(I,N+', še '+cas(n.do_-ura()),'Tu je mirno. Spusti sidro in počakaj.',(n.do_-ura())/D,G,0);return}
  const[t,k]=borba();if(k===2&&(svT-=.25)<=0){svT=7;A.sporoci(t,1)}if(q.vdor>A.jad.T.potop*.3&&K().tov.some(t=>t.id?.[0]!=='z'))G.push(['Vrzi paket v morje',vrzi]);if(zav&&d<2500&&H.kurz()!=='zav')G.push(['V zavetje, '+mil(d),vZavetje,1]);risi(I,N+', še '+cas(n.do_-ura()),t,(n.do_-ura())/D,G,k,1)};
 // ali naj cas tece normalno: samo med viharjem, ki ga je sprozila pot, in ne v zavetju
 const divja=()=>{const n=A.nap.zdaj;return!!n?.vih&&!n.meg&&!H.tu()&&A.svet.hs>.55};
 return{korak,sprozi,divja,isci,razgon,zaprtost,skrij,toc:()=>zav?{x:zav.x,z:zav.z,i:'Zavetje'}:null,prisel(){A.sporoci('V zavetju si: '+(zav?.i||'zaliv')+'. Spusti sidro in počakaj.')},get zav(){return zav},nevaren}}

// --- resevanje na morju (Realno in Sprosceno): klic po radiu, pot do colna, pomoc ob njem in vleka v pristan
// kraji s kapetanijo, kjer dezurni pove, kdo v okolici potrebuje pomoc
export const RESP=new Set('trst koper porec pulj cres mlosinj zadar sibenik split makarska vis korcula dubrovnik'.split(' '));
const KLIC={motor:{i:'Čoln brez motorja',o:'Motor je odpovedal in tok ga nosi. Odvleci ga v pristan.',e:70,nm:24},gorivo:{i:'Čoln brez goriva',o:'Ostal je brez goriva. Daj mu 6 litrov svojega.',e:60,nm:9},voda:{i:'Čoln pušča',o:'V čoln vdira voda. Pohiti, izčrpaj ga in ga odvleci v pristan.',e:130,nm:30}},
 LAD={pasara:'Pasara',coln:'Mini čoln',gumenjak:'Gumenjak',ribic:'Ribiški čoln',strela:'Športni čoln',barka:'Lesena barka'};
export function resevanje(A,H){
 const D=()=>H.D(),b=()=>A.jad.s,ura=()=>A.nap.ura,q=()=>D().sos,T=()=>A.jad.T,NMi=d=>(d/NM).toFixed(1).replace('.',',')+' NM';let tr=0,vid=0,crpa=0,gT=0,rac=0;
 const moc=()=>!T().vesla,zaseden=()=>!!D().tov||H.tihi()||H.lov();
 const skrij=()=>{if(vid){A.jad.sidrana(null);vid=0}A.jad.pris.vlec=null;$('bSos').hidden=true};
 const konec=()=>{skrij();D().sos=null;D().sosN=ura()+3+Math.random()*5;H.shrani()};
 // mesto na odprti vodi, do katerega se da pripluti
 const mesto=()=>{const s=b(),g=Math.max(8,(T().ug||1)+5);let pot=0;for(let i=0;i<90&&pot<5;i++){const a=Math.random()*6.283,r=2200+Math.random()*7800,x=s.x+Math.sin(a)*r,z=s.z-Math.cos(a)*r;if(H.h(x,z)>-g)continue;let ok=1;for(let k=0;k<8&&ok;k++)if(H.h(x+Math.sin(k*.785)*170,z-Math.cos(k*.785)*170)>-g*.7)ok=0;if(!ok||H.post.some(p=>{const m=H.mesto(p);return Math.hypot(m.x-x,m.z-z)<900}))continue;pot++;const L=H.pot(s.x,s.z,x,z);if(L&&L<r*2.2)return{x,z,L}}return null};
 // nov klic; vrne true, ce je kdo v tezavah
 const nov=()=>{if(!moc())return false;const m=mesto();if(!m)return false;const[lo,la]=A.karta.vLL(m.x,m.z),w=A.nap.akt?A.nap.polje(ura())(lo,la):{vz:8},r=Math.random(),v=w.vz>19?(r<.6?'voda':'motor'):r<.5?'motor':r<.8&&T().gor?'gorivo':'voda';if(w.vz>meja(H.plov())[1])return false;
  const L=Object.keys(LAD).filter(t=>PLOVILA[t].m<=T().m*2.2),t=L[Math.floor(Math.random()*L.length)]||'pasara';let c=null,cd=1e9;for(const p of H.post){const e=H.mesto(p),d=Math.hypot(e.x-m.x,e.z-m.z)*(RESP.has(p.k)?.65:1);if(d<cd){cd=d;c=p}}const e0=H.mesto(c),k=KLIC[v],hv=HV[H.plov()]||8;
  D().sos={v,t,x:m.x,z:m.z,h:Math.random()*6.283,c:c.k,e:Math.round((k.e+k.nm*(v==='gorivo'?m.L:Math.hypot(e0.x-m.x,e0.z-m.z)*1.2)/NM)*(w.vz>19?1.6:w.vz>13?1.25:1)/5)*5,st:0,pon:ura()+1.5,rok:v==='voda'?+(ura()+Math.max(.5,m.L/NM/hv*2+.35)).toFixed(2):0,o:H.obm};H.shrani();return true};
 const cilj=()=>{const s=q(),o=26+(T().od||3)*1.4;return{x:s.x+Math.cos(s.h)*o,z:s.z+Math.sin(s.h)*o,i:KLIC[s.v].i}};
 const sprejmi=()=>{const s=q();if(!s||s.st)return;s.st=1;$('bSos').hidden=true;H.shrani();H.naTocko(cilj())};
 const ime=s=>LAD[s.t],kje=s=>Math.hypot(s.x-b().x,s.z-b().z);
 const opis=()=>{const s=q(),k=KLIC[s.v];return s.st===3?`Vlečeš: ${ime(s).toLowerCase()}. Cilj je ${H.najdi(s.c).i}.`:`${ime(s)}, ${NMi(kje(s)*1.15)}. ${k.o}`+(s.rok?` Še ${Math.max(1,Math.round((s.rok-ura())*60))} min.`:'')};
 const pokaziC=()=>{const s=q();A.jad.sidrana(s.t,s.x,s.z,s.h);vid=1};
 const placa=()=>{const s=q();zabelezi('resi');H.placaj(s.e);A.fanfara?.();return s.e};
 // vsake cetrt sekunde
 const korakH=(v)=>{const s=q();
  if(!s){if(vid)skrij();const n=D();if(!n.sosN||n.sosN>ura()+30)n.sosN=ura()+1.2+Math.random()*3;if(ura()<n.sosN||v<1||rac)return;n.sosN=ura()+3+Math.random()*6*(1+.6*(A.nap.zimska?.()??0));if(zaseden()||!moc()||A.jad.pris.vez||A.nk().odprta)return;rac=1;setTimeout(()=>{rac=0;if(!H.prosto()||q()||!nov())return;const n=q();gT=30;A.umiri();A.sporoci(`Radio, kanal 16: ${ime(n).toLowerCase()} potrebuje pomoč, ${NMi(kje(n)*1.15)} od tebe.`);navigator.vibrate?.([50,70,50])},30);return}
  if(s.o!==H.obm)return konec();
  if(s.st===0){const B=$('bSos');gT-=.25;const on=gT>0&&!A.jad.pris.vez;if(B.hidden===on)B.hidden=!on;if(on){const t='Pomagaj · '+NMi(kje(s)*1.15);if($('sosT').textContent!==t)$('sosT').textContent=t}if(ura()>s.pon||zaseden())konec();return}
  if(s.rok&&s.st===1&&ura()>s.rok){A.sporoci('Prepozno. Posadko je rešil drug čoln, ljudje so na varnem.');H.ustavi();return konec()}
  const d=kje(s),bl=42+(T().od||3)*1.4;
  if(s.st===1){if(!vid&&d<2600)pokaziC();if(vid&&d>3400){A.jad.sidrana(null);vid=0}if(d>260)tr=0;else if(!tr&&d<220){tr=1;A.umiri();A.sporoci('Vidiš ga? Zapelji ob čoln in ustavi.')}
   if(d<bl&&v<1.6){if(s.v==='gorivo'){if(b().gor<9){if(tr!==2){tr=2;A.sporoci('Tudi ti nimaš dovolj goriva. Potrebuješ vsaj 9 litrov.')}return}b().gor-=6;s.st=4;s.kon=ura()+.4;const e=placa();A.sporoci('Motor spet teče! Hvala, skiper.'+(e&&H.denar()?` Zaslužek: ${H.eur(e)}.`:''));H.ustavi();H.shrani()}
    else if(s.v==='voda'&&crpa<7){if(!crpa)A.sporoci('Črpaš vodo iz čolna. Ostani ob njem.');crpa+=.25}else{crpa=0;s.st=3;s.rok=0;H.shrani();const c=H.najdi(s.c);A.sporoci(`${ime(s)} je privezan. Zdaj počasi proti kraju ${c.i}.`);setTimeout(()=>H.pelji(c),900)}}else if(crpa&&d>bl+12)crpa=0;return}
  if(s.st===3&&!vid){const o=(T().od||4)+13;s.x=b().x-Math.sin(b().h)*o;s.z=b().z+Math.cos(b().h)*o;s.h=b().h;pokaziC()}
  if(s.st===4&&(ura()>s.kon||d>900))konec()};
 // vsako slicico: vleceni coln sledi vrvi, hitrost je omejena, voda med colnoma se pozna
 const korak=dt=>{const s=q();if(!s||s.st!==3||!vid){if(A.jad.pris.vlec)A.jad.pris.vlec=null;return}const p=A.jad.posp||1,B=b(),L=A.jad.druL;if(!L)return;const lv=PLOVILA[s.t].od||3,o=(T().od||4)+lv+9,D0=Math.hypot(B.x-s.x,B.z-s.z),a=Math.atan2(B.x-s.x,-(B.z-s.z));if(D0>o*3){s.x=B.x-Math.sin(B.h)*o;s.z=B.z+Math.cos(B.h)*o}else if(D0>o){const k=D0-o;s.x+=Math.sin(a)*k;s.z-=Math.cos(a)*k}if(D0>o*.8)s.h+=Math.atan2(Math.sin(a-s.h),Math.cos(a-s.h))*Math.min(1,dt*p*.9);L.x=s.x;L.z=s.z;L.h=s.h;
  const m=Math.max(1.6,(HV[H.plov()]||8)*.514*om(1.02-.34*PLOVILA[s.t].m/T().m,.34,.8));if(B.u>m)B.u=Math.max(m,B.u-dt*p*1.1);A.jad.pris.vlec={x:s.x+Math.sin(s.h)*lv*.9,z:s.z-Math.cos(s.h)*lv*.9,t:om((D0/o-.8)*5,0,1)};if(B.tone)konec()};
 // prihod v pristan
 const pristal=()=>{const s=q();if(!s||s.st!==3)return;const e=placa();A.sporoci(`${ime(s)} je na varnem. Vsi so ti hvaležni.`+(H.denar()?` Zaslužek: ${H.eur(e)}.`:''));konec()};
 $('bSos').onclick=()=>sprejmi();
 const this_={korakH,korak,pristal,sprejmi,opis,naslov:()=>KLIC[q().v].i,konec,nov,skrij,ima:()=>!!q(),aktiven:()=>!!q()&&q().st>0&&q().st<4,get s(){return q()},pelji:()=>q().st===3?H.pelji(H.najdi(q().c)):H.naTocko(cilj()),moc,
  opusti(){A.sporoci('Klic je opuščen. Prevzela ga je obalna straža.');H.ustavi();konec()},
  naKarti:()=>{const s=q();return s&&s.st<3?[{t:'H',i:KLIC[s.v].i,x:s.x,z:s.z,k:0,o:opis()+(H.denar()?` Dobiš ${H.eur(s.e)}.`:''),g:s.st?[['Pelji tja',()=>{A.nk().odpri(false);H.naTocko(cilj())},1],['Opusti',()=>{A.nk().kartica(null);this_.opusti()}]]:[['Pomagaj',()=>{A.nk().odpri(false);sprejmi()},1]]}]:[]}};return this_}
