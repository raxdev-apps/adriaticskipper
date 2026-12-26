// Prosta plovba: postanki na mestnih rivah (gorivo, zaloga, popravilo, menjava plovila), zaloga na colnu, tura po Jadranu in ribolov spotoma.
// Vse je v svoji shrambi as-prosta-dn; zgodbe se nikoli ne dotakne.
import {OBM,OBMOCJA,vObmocje} from './obmocje.js';
import {POST,predPostajo} from './postaje.js';
import {potPoVodi,potMimoPomolov} from './kariera.js';
import {risba,VRSTE} from './ribolov.js';
import {P,ikona,besedilo} from './vmesnik.js';
const $=i=>document.getElementById(i),el=(t,c,b)=>{const e=document.createElement(t);if(c)e.className=c;if(b!==undefined)e.textContent=b;return e},NM=1852,KLJ='as-prosta-dn',stev=(v,d=1)=>v.toFixed(d).replace('.',',');
const bi=n=>{const N='http://www.w3.org/2000/svg',a=document.createElementNS(N,'svg'),u=document.createElementNS(N,'use');a.setAttribute('class','bi');a.setAttribute('viewBox','0 0 24 24');a.setAttribute('aria-hidden','true');u.setAttribute('href','#'+n);a.append(u);return a};
// zaloga: ime, polno, hrana, pijaca, plin, znak
const ZAL={voda:['Voda',16,0,25,0,'b-pitna'],pivo:['Pivo',6,4,14,0,'b-pivo'],prsut:['Pršut in sir',6,32,-4,0,'b-prsut'],meso:['Meso na žaru',5,58,0,1,'b-meso'],plin:['Plin',12,0,0,0,'b-plin']};
const prazna=()=>({v:1,ob:[],cilj:null,av:0,nm:0,t0:null,k:{t:'veslo',ribe:[],tel:{h:100,v:100,s:100},zal:{voda:16,pivo:6,prsut:6,meso:5,plin:12},op:{zaboj:1,lucka:1},vr:{n:6,p:[],z:1,iz:{}},alb:{}},z:null});
export function postanki(A){
 let D=null;try{D=JSON.parse(localStorage.getItem(KLJ)||'null')}catch{}{const z=prazna();D={...z,...(D||{}),k:{...z.k,...(D?.k||{})}}}
 const shrani=()=>{try{localStorage.setItem(KLJ,JSON.stringify(D))}catch{}},K=D.k,s=()=>A.jad.s,kar=A.kar,ura=()=>A.nap.ura;
 // vrse stojijo na eni obali: vsaka obala ima svoje
 {const v=K.vrO||={};K.vr=v[OBM]||(v[OBM]={n:6,p:[],z:1,iz:{}})}
 const prosto=()=>!kar.akt&&A.plove()&&!A.uvod()&&!A.test()&&!A.prolog(),tukaj=POST.filter(q=>q.o===OBM),lov=()=>kar.rl.lovi;
 // --- mesto na vodi pred postajo; za velike ladje dlje od roba, kjer je dovolj globoko
 const mr=new Map(),mesto=q=>{const T=A.jad.T,od=T.od||3,ug=T.ug||1,kl=q.k+A.plov();if(mr.has(kl))return mr.get(kl);const h=(x,z)=>q.o===OBM?Math.max(A.karta.h(x,z),A.karta.h0(x,z)):-20;let m=null;const d0=11+(T.kat||1)+od*.55;if(od<14&&!T.vel)m=predPostajo(q,d0);else for(let d=d0;d<700;d+=8){const p=predPostajo(q,d);let ok=true;for(const f of[-1,0,1])if(h(p.x+Math.sin(p.h)*f*od*1.2,p.z-Math.cos(p.h)*f*od*1.2)>-(ug+1))ok=false;m=p;if(ok)break}mr.set(kl,m);if(!A.karta.fino?.(m.x,m.z))setTimeout(()=>mr.delete(kl),4000);return m};
 const razd=q=>{const p=mesto(q);return Math.hypot(p.x-s().x,p.z-s().z)},doseg=()=>32+(A.jad.T.od||3)*1.3;
 // --- pot: dolga najprej na grobo, potem po odsekih natancno
 let R=null,cil=null,S=null,zadR='';
 const cQ=()=>POST.find(q=>q.k===D.cilj);
 // pri postajah je dno poglobljeno do roba rive, zato ga tako vidi tudi pot
 const TOC=tukaj.map(q=>predPostajo(q,14)),h=(x,z)=>{const v=A.karta.h(x,z);if(v>-.1||v<-3.2)return v;for(const p of TOC)if(Math.abs(p.x-x)<430&&Math.abs(p.z-z)<430)return-3.2;return v};
 const naKarto=()=>{const n=A.nk();cil=R?.length?{x:R[0][0],z:R[0][1],i:cQ()?.i}:null;const a=A.avto();n.nastavi(cil);n.crta=R&&S?R.concat(S):R;if(a&&!A.avto()&&cil)A.nastaviAvto(true)};
 const izracunaj=()=>{const q=cQ();if(!q)return false;const T=A.jad.T,ug=T.ug||1,b=s(),c=mesto(q),dl=Math.hypot(c.x-b.x,c.z-b.z),G=Math.max(2.2,ug+1);potPoVodi.g=G;potPoVodi.m=T.od>28?Math.max(10.5,ug+6):0;potPoVodi.c=T.od>42?18:4.5;potPoVodi.gs=T.od>6?ug+.35:.95;
  const sir=(T.kat?T.kat+1:(T.eb||.8)*2.05)+.4,ov=(a,e,d,f,r)=>A.jad.pris.seka(a,e,d,f,r+sir);let t=null;
  if(dl<24000){t=(potMimoPomolov(h,ov,b.x,b.z,c.x,c.z)||potPoVodi(h,b.x,b.z,c.x,c.z))?.t;S=null}
  else{let L=S&&S.length>1?[[b.x,b.z],...S]:null;if(!L){const w=Math.abs(c.x-b.x)+30000,n=Math.abs(c.z-b.z)+30000;L=potPoVodi(h,b.x,b.z,c.x,c.z,Math.max(90,Math.ceil(Math.sqrt(w*n/2.1e6))),14000)?.t}if(!L)return false;
   // tocka 14 do 20 km naprej, na globoki vodi
   let d=0,m=null,i0=0;for(let i=1;i<L.length&&!m;i++){const a=L[i-1],e=L[i],v=Math.hypot(e[0]-a[0],e[1]-a[1]);for(let f=0;f<v;f+=400){if(d+f>14000){const p=[a[0]+(e[0]-a[0])*f/v,a[1]+(e[1]-a[1])*f/v];if(h(...p)<-Math.max(8,G+3)||d+f>30000){m=p;i0=i;break}}}d+=v}
   if(!m)return false;t=potPoVodi(h,b.x,b.z,m[0],m[1])?.t;S=L.slice(i0)}
  if(!t||t.length<2)return false;R=t.slice(1);while(R.length>1&&Math.hypot(R[0][0]-b.x,R[0][1]-b.z)<RR()+2)R.shift();naKarto();return true};
 const RR=()=>(A.jad.T.od||0)>28?80:A.jad.T.vel?48:22;
 // ce coln obtici ob pomolu ali privezanih ladjah, ga posadka odrine na prosto mesto ob poti
 const tuja=(x,z,q)=>(A.jad.pris.ladje||[]).some(w=>{const e=Math.max(0,w.L/2-w.B/2),a=Math.sin(w.h),c=-Math.cos(w.h),X=x-w.x,Z=z-w.z,t=Math.max(-e,Math.min(e,X*a+Z*c));return Math.hypot(X-a*t,Z-c*t)<w.B*.5+q});
 const odrini=()=>{if(!R?.length)return false;const T=A.jad.T,b=s(),VL=(T.od||3)>4.2,o2=T.od||3,e2=(T.eb||.4)*2.05,g=(T.ug||.6)+.25,ov=(...a)=>A.jad.pris.seka(...a);for(const[r0,r1,D0]of VL?[[o2*.8+1,e2+3,110],[o2*.6+1,e2+1.6,60],[e2+1.5,e2+.8,30]]:[[3.2,2.2,60],[2.4,1.7,34],[1.8,1.35,16]])for(let d=0;d<=(VL?190:60);d+=VL?8:3)for(let i=0;i<(d?16:1);i++){const x=b.x+Math.sin(i*Math.PI/8)*d,z=b.z-Math.cos(i*Math.PI/8)*d;if(h(x,z)>-g||ov(x,z,x,z,r0)||tuja(x,z,VL?e2+1.5:2.6))continue;const c=R[0],a=Math.atan2(c[0]-x,-(c[1]-z)),L=Math.min(D0,Math.hypot(c[0]-x,c[1]-z));let ok=!ov(x,z,x+Math.sin(a)*L,z-Math.cos(a)*L,r1);for(let q=3;ok&&q<L;q+=3)if(h(x+Math.sin(a)*q,z-Math.cos(a)*q)>-g+.1||q<45&&tuja(x+Math.sin(a)*q,z-Math.cos(a)*q,VL?e2+.8:1.8))ok=false;if(!ok)continue;b.x=x;b.z=z;b.h=b.hc=(a+Math.PI*2)%(Math.PI*2);b.r=b.v=0;return true}return false};
 const ustaviPot=()=>{R=null;S=null;cil=null;D.av=0;A.nk().crta=null};
 const pelji=(q,tiho)=>{D.cilj=q.k;D.av=1;if(D.t0===null)D.t0=ura();S=null;shrani();A.jad.pris.vez=null;if(A.jad.pris.sid.st){D.av=0;A.sporoci('Najprej dvigni sidro.');return}A.nk().odpri(false);A.vm().zapri();if(!tiho)A.sporoci('Računam pot: '+q.i+' …',3);setTimeout(()=>{if(!izracunaj()){ustaviPot();A.sporoci('Od tu ne najdem poti. Odpluj na odprto vodo in poskusi znova.');return}odrini();A.pelji();if(!tiho)A.sporoci('Kurz: '+q.i+'. Volan lahko kadarkoli prevzameš sam.',5)},60)};
 const skok=q=>{A.nk().odpri(false);A.vm().zapri();const m=mesto(q),b=stanje(),t=A.plov();if(D.t0===null)D.t0=ura();D.cilj=q.k;shrani();ustaviPot();bil=null;if(q.o!==OBM){const[x,z]=vObmocje(q.o,m.x,m.z);return A.preklopi(q.o,{plove:true,tip:t,x,z,h:m.h,s:b})}A.vm().prehod(()=>{A.izplui(t,m.x,m.z,m.h);A.stanje(b);A.ustavi();s().u=.5})};
 const stanje=()=>{const b=s();return{trup:b.trup,jadZ:b.jadZ,vdor:b.vdor,moc:b.moc,gor:b.gor}};
 // --- okno postaje
 let bil=null,na=null,izb=false;const E=$('post'),ob=k=>D.ob.includes(k);
 const dovolj=()=>Object.keys(ZAL).every(k=>K.zal[k]>=ZAL[k][1]);
 const napolni=()=>{for(const k in ZAL)K.zal[k]=ZAL[k][1];K.led=48},okrepcaj=()=>{K.tel.h=K.tel.v=100},tankaj=()=>{const T=A.jad.T;if(T.gor)s().gor=T.gor;s().moc=100},popravi=()=>{const b=s();b.trup=100;b.jadZ=100;b.vdor=0};
 const odpri=q=>{na=q;bil=q.k;izb=false;const b=s(),od=A.jad.T.od||3;A.ustavi();b.u=b.v=b.r=0;if(!A.jad.pris.sid.st){A.jad.pris.cilj=null;A.jad.pris.vez={x:b.x-Math.sin(b.h)*od,z:b.z+Math.cos(b.h)*od,s:b.h,ime:q.i,g:2,kar:1}}if(D.cilj===q.k){D.cilj=null;ustaviPot()}const nov=!ob(q.k);if(nov)D.ob.push(q.k);if(D.t0===null)D.t0=ura();shrani();risi(nov);A.vm().odpri('post')};
 const vr=(ik,i,o,g,f,on=true)=>{const d=el('div','nal'),t=el('div');t.append(el('b',0,i),el('span',0,o));const b=el('button',0,g);b.disabled=!on;b.onclick=()=>{f();shrani();risi()};d.append(bi(ik),t,b);return d};
 const risi=nov=>{const q=na;if(!q)return;const T=A.jad.T,b=s();$('poN2').textContent=q.i;$('poP').textContent=(nov?'Nov postanek! ':'')+`Obiskani postanki: ${D.ob.length} od ${POST.length}.`+(D.t0!==null?` Dan ${dan()}, ${Math.round(D.nm)} NM.`:'');
  const L=$('poL');L.replaceChildren();if(izb){L.append(el('p',0,'Plovilo zamenjaš zastonj. Dobiš ga polnega in celega, zaloga gre s teboj.'));const F=el('div','poF');for(const t of Object.keys(P))if(A.moje(t)){const c=el('button','pl'+(t===A.plov()?' zad2':'')),i=el('img'),d=el('div');i.alt='';i.loading='lazy';i.src=`slike/p_${t}.webp`;d.append(el('b',0,P[t].i),el('span',0,P[t].d+' · '+P[t].vz+' vozlov'));c.append(i,d);c.disabled=t===A.plov();c.onclick=()=>zamenjaj(t);F.append(c)}L.append(F);const n=el('button',0,'Nazaj na postajo');n.onclick=()=>{izb=false;risi()};L.append(n);$('poV').hidden=true;return}
  const g=T.gor?b.gor/T.gor:1,gp=g>.985,zp=dovolj()&&K.tel.h>97&&K.tel.v>97,tp=b.trup>99.4&&b.vdor<1&&(!T.jadra||b.jadZ>99);
  if(T.gor)L.append(vr('b-gorivo','Gorivo',`${Math.round(b.gor)} od ${T.gor} l`,gp?'Polno':'Natoči',tankaj,!gp));
  L.append(vr('b-hrana','Hrana in zaloga',zp?'Sit si, na čolnu je vsega dovolj.':'Voda, pivo, pršut, meso in plin za pot.',zp?'Polno':'Založi',()=>{napolni();okrepcaj()},!zp),
   vr('b-kladivo','Popravilo',tp?'Vse je celo.':`Trup ${Math.round(b.trup)} %`+(T.jadra?`, jadra ${Math.round(b.jadZ)} %`:'')+(b.vdor>=1?`, vode ${Math.round(b.vdor)} l`:''),tp?'Celo':'Popravi',popravi,!tp),
   vr('b-vesla','Plovilo',P[A.plov()].i,'Zamenjaj',()=>{izb=true}));
  const V=$('poV');V.hidden=false;V.disabled=(gp||!T.gor)&&zp&&tp;besedilo('poV',V.disabled?'Pripravljen na pot':'Uredi vse naenkrat');V.onclick=()=>{tankaj();napolni();okrepcaj();popravi();shrani();risi()};
  const n=naslednji();$('poT').hidden=!n;if(n){besedilo('poT','Naprej proti jugu: '+n.i);$('poT').onclick=()=>pelji(n)}};
 const zamenjaj=t=>{const q=na;A.vm().prehod(()=>{ustaviPot();A.jad.pris.vez=null;const m0=mesto(q);A.izplui(t,m0.x,m0.z,m0.h);const m=mesto(q);if(Math.hypot(m.x-m0.x,m.z-m0.z)>4)A.izplui(t,m.x,m.z,m.h);A.ustavi();s().u=0;tankaj();popravi();K.t=t;bil=q.k;A.sporoci('Tvoje plovilo je '+P[t].i+'. Srečno pot!')})};
 const dan=()=>D.t0===null?1:Math.max(1,Math.floor((ura()-D.t0)/24)+1);
 // naslednji neobiskani proti jugu od zadnjega obiskanega
 const naslednji=()=>{if(!D.ob.length&&prosto())return tukaj.slice().sort((a,b)=>razd(a)-razd(b))[0]||null;const z=D.ob.length?Math.max(-1,...[D.ob.at(-1)].map(k=>POST.findIndex(q=>q.k===k))):-1;return POST.find((q,i)=>i>z&&!ob(q.k))||POST.find(q=>!ob(q.k))||null};
 // --- tura: seznam vseh postankov
 let odp=null;const daljava=q=>razd(q)/NM;
 const tura=()=>{const n=naslednji();$('tuP').textContent=D.ob.length?`Obiskano ${D.ob.length} od ${POST.length}. Dan ${dan()}, preplul si ${Math.round(D.nm)} NM.`:'Od Trsta do Cavtata. Na vsakem postanku natočiš, se založiš, popraviš ali zamenjaš plovilo.';$('tuB').style.width=(D.ob.length/POST.length*100)+'%';$('tuN').hidden=!n||!prosto();if(n){besedilo('tuN','Pelji: '+n.i);$('tuN').onclick=()=>pelji(n)}
  zaloga($('tuZ'));const L=$('tuL');L.replaceChildren();let o='';for(const q of POST){if(q.o!==o){o=q.o;L.append(el('h3',0,OBMOCJA[o].ime))}const b=el('button','tuK'+(ob(q.k)?' ob':'')+(n===q?' nas':'')),d=prosto()?daljava(q):null;b.append(ikona(ob(q.k)?'kljukica':'pin'),el('b',0,q.i),el('span',0,d===null?'':d<10?stev(d)+' NM':Math.round(d)+' NM'));b.setAttribute('aria-expanded',odp===q.k);b.onclick=()=>{odp=odp===q.k?null:q.k;const y=$('tura').scrollTop;tura();$('tura').scrollTop=y};L.append(b);if(odp===q.k&&prosto()){const g=el('div','dva'),a=el('button','glavni','Pelji tja'),c=el('button',0,'Postavi me tja');a.onclick=()=>pelji(q);c.onclick=()=>skok(q);g.append(a,c);L.append(g)}}
  const x=$('tuX');x.dataset.p='';x.textContent='Začni turo od začetka';x.hidden=!D.ob.length;x.onclick=()=>{if(!x.dataset.p){x.dataset.p=1;x.textContent='Res? Pritisni še enkrat';return}D.ob=[];D.nm=0;D.t0=null;D.cilj=null;ustaviPot();shrani();tura()}};
 // --- zaloga na colnu: pojes ali popijes z dotikom
 const jej=k=>{const z=ZAL[k];if(!K.zal[k]||z[4]&&K.zal.plin<1)return;K.zal[k]--;K.zal.plin-=z[4];K.tel.h=Math.min(100,K.tel.h+z[2]);K.tel.v=Math.max(0,Math.min(100,K.tel.v+z[3]));shrani()};
 const speci=i=>{if(K.zal.plin<1)return A.sporoci('Zmanjkalo je plina. Dobiš ga na postanku.');const r=K.ribe[i];if(!r)return;K.zal.plin--;const n=Math.min(r.kg,1.2);K.tel.h=Math.min(100,K.tel.h+30+n*40);r.kg=+(r.kg-n).toFixed(2);if(r.kg<.08)K.ribe.splice(i,1);shrani();A.sporoci('Na žaru: '+VRSTE[r.v].i.toLowerCase()+'. Odlično!',4)};
 const zaloga=Q=>{Q.replaceChildren();const g=el('div','zlG');for(const k in ZAL){const z=ZAL[k],b=el('button');b.append(bi(z[5]),el('b',0,z[0]),el('span',0,K.zal[k]?String(K.zal[k]):'ni več'));b.disabled=k==='plin'||!K.zal[k]||z[4]&&!K.zal.plin||!prosto();b.onclick=()=>{jej(k);zaloga(Q)};g.append(b)}Q.append(el('h3',0,'Na čolnu'),el('p',0,`Sitost ${Math.round(K.tel.h)} %, odžejanost ${Math.round(K.tel.v)} %. Z dotikom poješ ali popiješ.`),g);
  if(K.ribe.length){Q.append(el('h3',0,'Tvoj ulov'));const r=el('div','zlR');K.ribe.slice(0,12).forEach((q,i)=>{const b=el('button'),d=el('span');d.append(el('b',0,VRSTE[q.v].e||VRSTE[q.v].i),document.createTextNode(stev(q.kg,2)+' kg · na žar'));b.append(risba(q.v),d);b.disabled=!K.zal.plin||!prosto();b.onclick=()=>{speci(i);zaloga(Q)};r.append(b)});Q.append(r)}};
 const odpriT=()=>{odp=null;tura();A.vm().odpri('tura')};$('mnT').onclick=odpriT;$('bPost').onclick=()=>{const q=blizu();if(q)odpri(q)};$('poZ').onclick=()=>A.vm().zapri();
 // --- telo v prosti plovbi: enak pocasen tek kot v zgodbi, brez kazni razen pocasnejsega casa
 let uP=null;const opz={};const spi=()=>{const u=ura()%24,n=u>18||u<5?((30.5-u)%24||8):8;A.pocakaj(n);telo(n,1);uP=ura();s().moc=100;shrani()};
 const telo=(u,sp)=>{const t=K.tel,o=(k,x)=>t[k]=Math.max(0,Math.min(100,t[k]+x));o('h',-u*(sp?1.6:3.4));o('v',-u*(sp?2.6:6));o('s',sp?u*13:-u*4.4);for(const r of K.ribe)r.st+=u*(K.led>0?.22:.6);K.led=Math.max(0,(K.led||0)-u)};
 for(const[i,f]of[['teH',()=>{const k=K.zal.prsut?'prsut':K.zal.meso&&K.zal.plin?'meso':0;return k?[`${k==='meso'?'Speci meso':'Pojej pršut'} (še ${K.zal[k]})`,K.tel.h<97?()=>jej(k):null]:['Ni hrane. Ujemi kaj ali poišči postanek.',null]}],['teV',()=>K.zal.voda?[`Popij vodo (še ${K.zal.voda})`,K.tel.v<97?()=>jej('voda'):null]:['Ni vode. Dobiš jo na postanku.',null]],['teP',()=>A.vZavetju()?['Prespi',spi]:['Zasidraj se in prespi.',null]]]){const p=A.AKC[i];A.AKC[i]=()=>prosto()?f():kar.akt?p?.():null}
 const teloHud=()=>{const t=K.tel;if(uP!==null){const d=ura()-uP;if(d>0&&d<2)telo(d,0)}uP=ura();A.V('teS',Math.min(t.h,t.v,t.s)/100,Math.round(Math.min(t.h,t.v,t.s))+' %');A.V('teH',t.h/100,Math.round(t.h)+' %');A.V('teV',t.v/100,Math.round(t.v)+' %');A.V('teP',t.s/100,Math.round(t.s)+' %');for(const[k,b]of[['v','Žejen si. V meniju Tura in zaloga popij vodo.'],['h','Lačen si. V meniju Tura in zaloga kaj pojej.'],['s','Zaspan si. Zasidraj se v zalivu in prespi.']]){if(t[k]<20&&!opz[k]){opz[k]=1;A.sporoci(b)}else if(t[k]>40)opz[k]=0}};
 // --- ribolov spotoma
 let gumbi=false;const ribe=(b,v)=>{const l0=!lov()&&!na&&v<1.8&&!A.jad.pris.vez,g=-h(b.x,b.z),l=l0&&g>3&&g<85,t=l&&kar.rl.tukaj(),L=$('bLov'),W=$('bVrs'),p=kar.vr5.blizu(b.x,b.z),n=kar.vr5.prosto(),w=l0&&(!!p||n>0&&g>4&&g<112);gumbi=true;L.hidden=!l;L.classList.toggle('zeleno',!!t&&t[1]<130&&kar.rl.izr(t[0])<kar.rl.kap(t[0])||l&&kar.rl.luc());besedilo('lovT',l&&kar.rl.luc()?'Lovi lignje':'Lovi');W.hidden=!w;if(w){W.classList.toggle('zeleno',!!p||!!kar.vr5.mesto(b.x,b.z,150));besedilo('vrsT',p?'Dvigni vršo':'Postavi vršo ('+n+')')}A.jad.pris.boje=kar.vr5.V().p.filter(q=>Math.hypot(q.x-b.x,q.z-b.z)<700).slice(0,5)};
 const blizu=()=>{let m=null,d0=doseg()*1.25;for(const q of tukaj){const p=mesto(q),d=Math.hypot(p.x-s().x,p.z-s().z);if(d<d0){d0=d;m=q}}return m};
 // vsake cetrt sekunde
 const hud=()=>{const v0=prosto();document.body.classList.toggle('prost',v0);if(!v0){$('bPost').hidden=true;if(gumbi){gumbi=false;$('bLov').hidden=$('bVrs').hidden=true;A.jad.pris.boje=null;if(lov())kar.rl.koncaj()}uP=null;na=null;return}
  K.t=A.plov();const b=s(),v=Math.hypot(b.u,b.v);if(na&&E.hidden){na=null;A.jad.pris.vez=null;shrani()}teloHud();ribe(b,v);D.nm+=v*A.jad.posp*.25/NM;
  // po menjavi obale se pot nadaljuje sama
  if(D.av&&!R&&!zac&&b.u!==undefined){zac=1;const q=cQ();if(q)setTimeout(()=>prosto()&&pelji(q,1),1500);else D.av=0}
  if(R){const n=A.nk();if(n.cilj!==cil){R=S=null;cil=null;D.av=0;n.crta=null;shrani()}else if(R.length>1){/* ladja s sirokim zavojem tocke ne zadene natancno: ko se zacne oddaljevati, gre naprej */const d=Math.hypot(R[0][0]-b.x,R[0][1]-b.z);if(tcT!==R[0]){tcT=R[0];tcM=1e9}tcM=Math.min(tcM,d);if(d<RR()+(A.jad.posp-1)*1.2||tcM<(A.jad.T.od||3)*9+40&&d>tcM+12){R.shift();naKarto()}}
   if(R&&A.avto()&&v<.45&&!(b.gor<=0&&A.jad.T.gor)){if((zast+=.25)>=3){zast=0;b.trup=Math.max(b.trup,trA??0);if(zasN++<4&&odrini())return;zasN=0;A.sporoci('Pot je zaprta. Obrni čoln na prosto vodo in izberi Pelji tja znova.');A.ustavi()}}else{zast=0;if(v>2)zasN=0}}
  // posadka pri samodejni voznji ublazi udarce
  if(R&&A.avto()&&!b.tone){if(trA!==null&&b.trup<trA-1.5){const z=performance.now();if(z<trN)b.trup=trA;else{b.trup=Math.max(b.trup,trA-3);trN=z+15000}}trA=b.trup}else trA=null;
  const q=na?null:blizu();$('bPost').hidden=!q||lov();if(q)besedilo('postT','Postanek: '+q.i);if(bil&&(!q||q.k!==bil)&&razd(POST.find(p=>p.k===bil))>doseg()*2)bil=null;
  if(q&&q.k!==bil&&v<1.7&&razd(q)<doseg()&&!R&&!b.tone&&!A.jad.pris.sid.st&&!A.nk().odprta&&!document.querySelector('.plast:not([hidden])')&&!lov())odpri(q);
  if((shT+=.25)>10){shT=0;shrani()}};let tcT=null,tcM=1e9,zast=0,zasN=0,trA=null,trN=0,shT=0,zac=0;
 // avtopilot je na tocki: true = pot tece naprej ali je postaja ze odprta
 const naprej=()=>{if(!R)return false;if(R.length>1){R.shift();naKarto();return true}if(S){if(izracunaj())return true;ustaviPot();return false}const q=cQ();if(!q)return false;ustaviPot();A.nk().nastavi(null);A.ustavi();const b=s();b.u*=.3;b.v*=.3;odpri(q);return true};
 const naKarti=()=>kar.akt||A.uvod()?[]:POST.map(q=>{const p=mesto(q);return{t:'I',i:q.i,x:p.x,z:p.z,k:0,o:'Gorivo, zaloga, popravilo in menjava plovila.'+(ob(q.k)?' Tu si že bil.':''),g:A.plove()?[['Pelji tja',()=>pelji(q),1],['Postavi me tja',()=>skok(q)]]:[['Izpluj tukaj',()=>skok(q),1]]}});
 let ka=null,kaT=-1e9;return{tocke:()=>TOC,hud,naprej,odpri,pelji,skok,shrani,stanje,tura,odpriT,D,get K(){return prosto()||A.plove()&&!kar.akt?K:null},prosto,vodi:()=>!!R&&!kar.akt,meja:()=>prosto()&&Math.min(K.tel.h,K.tel.v,K.tel.s)<=0?5:99,korak(dt){if(prosto())kar.rl.korak(dt)},kaz(){if(!prosto()||!R?.length||lov())return null;const c=mesto(cQ()||POST[0]),b=s();return{x:R[0][0],z:R[0][1],m:Math.hypot(c.x-b.x,c.z-b.z),t:'t'}},naKarti(){const t=performance.now();if(t-kaT>600){kaT=t;ka=naKarti()}return ka},
  vMeni(){const v=prosto();$('mnT').hidden=!v;if(v){const n=naslednji();$('mnT').querySelector('small').textContent=`Tura po Jadranu · ${D.ob.length} od ${POST.length}`;$('mnT').querySelector('b').textContent='Postanki in zaloga';$('mnT').querySelector('em').textContent=n?'Naslednji: '+n.i:'Obiskal si vse postanke'}},_R:()=>[R,S]}}
