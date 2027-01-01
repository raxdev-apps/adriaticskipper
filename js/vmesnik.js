import {O,OBM,OBMOCJA,izberiObmocje,vDrugo} from './obmocje.js';
import {CENE,PROSTE,UJETI,ZN,odprto,pin,placano,skriti,trg} from './kljuc.js';
// Vmesnik: predstran, glavni meni, izbira plovila in kraja, prehod z valom. Vse o igri dobi v A (glej klic v app.js).
import {radio} from './radio.js';
const $=i=>document.getElementById(i),el=(t,c,b)=>{const e=document.createElement(t);if(c)e.className=c;if(b!==undefined)e.textContent=b;return e};
import {PREIZKUS} from './kariera.js';
import {opisPoti} from './potek.js';
export const ikona=n=>{const N='http://www.w3.org/2000/svg',s=document.createElementNS(N,'svg'),u=document.createElementNS(N,'use');s.setAttribute('class','ik');s.setAttribute('aria-hidden','true');u.setAttribute('href','#i-'+n);s.append(u);return s};
export const zamenjaj=(i,n)=>{const u=$(i).querySelector('use');if(u&&u.getAttribute('href')!=='#i-'+n)u.setAttribute('href','#i-'+n)};
export const besedilo=(i,t)=>{const e=$(i).querySelector('span')||$(i);if(e.textContent!==t)e.textContent=t};
export const IKV={maestral:'veter',jugo:'dez',burja:'val',bonaca:'mirno',nevera:'strela',oluja:'dez',orkan:'orkan'},IKC={poldne:'sonce',zlata:'zahod',noc:'luna'};
// vz = izmerjena najvecja hitrost v igri; mor, vod = ocena od 1 do 5 iz preizkusov
export const P={
 veslo:{i:'Čoln na vesla',k:'r',d:'4 m',g:'Vesla',vz:3,mor:1,vod:4,o:'Lesen čoln za enega ribiča. Paziti moraš na svojo moč in na veter.'},
 veslom:{i:'Stari čoln s Tomosom 4',k:'r',d:'4 m',g:'4 KM',vz:5,mor:1,vod:4,o:'Isti stari čoln, le da ne veslaš več sam. Pazi na gorivo.'},
 pasara:{i:'Pasara',k:'r',d:'6,2 m',g:'Dizel 20 KM',vz:6,mor:2,vod:4,o:'Lesena, počasna, varčna in mirna. Prvi pravi korak od vesel.'},
 ribic:{i:'Ribiški čoln s kabino',k:'r',d:'7,4 m',g:'Dizel 110 KM',vz:14,mor:3,vod:4,o:'Hiter in varnejši na odprtem morju. Kabina te varuje pred valovi.'},
 barka:{i:'Ribiška barka Galeb',k:'r',d:'13 m',g:'Dizel, 24 ton',vz:9,mor:4,vod:3,o:'Prava lesena barka za mreže in odprto morje.'},
 nevera:{i:'Oceanska ladja Nevera',k:'r',d:'23 m',g:'Dizel, 190 ton',vz:10,mor:5,vod:2,o:'Jeklena ribiška ladja za najhujše morje. Potrebuje globok in širok privez.'},
 kamen:{i:'Tovorna ladja Bračanka',k:'r',d:'23 m',g:'Dizel, 230 ton',vz:9,mor:4,vod:2,o:'Vozi beli kamen z Brača. Težka, mirna in nikoli v naglici.'},
 coln:{i:'Mini čoln',k:'m',d:'4,8 m',g:'15 KM',vz:13,mor:1,vod:5,o:'Hiter v mirnem morju, nevaren v valovih.'},
 gumenjak:{i:'Gumenjak Rak',k:'m',d:'3,9 m',g:'30 KM',vz:25,mor:2,vod:5,o:'Majhen in živahen. Pravi za zalive in plitvine.'},
 strela:{i:'Odprti čoln Strela',k:'m',d:'6,6 m',g:'150 KM',vz:32,mor:2,vod:4,o:'Lahek in zelo živahen. Veliko porabi in v burji hitro zajame vodo.'},
 netopir:{i:'Patruljni gliser Netopir',k:'m',d:'14,6 m',g:'3 x 600 KM',vz:65,mor:6,vod:2,o:'Najboljši in najhitrejši na Jadranu. Zaprt je kot podmornica: če ga prevrne, se sam obrne nazaj. Dokler mu ne razbiješ trupa, ne more potoniti.'},
 blisk:{i:'Hitri čoln Blisk',k:'m',d:'12,4 m',g:'3 x 400 KM',vz:60,mor:3,vod:2,o:'Nizek, dolg in zelo hiter. Trije motorji, dolga paluba in 60 vozlov, ko je morje mirno. V valovih popusti plin.'},
 orka:{i:'Športni čoln Orka',k:'m',d:'9,6 m',g:'Dva motorja',vz:31,mor:4,vod:3,o:'Kabina, dva motorja in veliko moči. Hiter in udoben.'},
 lastovka:{i:'Tradicionalna Lastovka',k:'m',d:'10,8 m',g:'Dizel',vz:15,mor:4,vod:3,o:'Mirna plovba pod modro senco na krmi.'},
 tramontana:{i:'Jahta Tramontana',k:'y',d:'16,4 m',g:'2 x 1000 KM',vz:32,mor:4,vod:3,o:'Nizka, temna in zelo hitra. Steklena kupola in lezišče na premcu.'},
 levanda:{i:'Jahta Levanda',k:'y',d:'18,6 m',g:'2 x 1200 KM',vz:28,mor:5,vod:2,o:'Bela jahta z zgornjim mostom. Od tam vidiš vse otoke hkrati.'},
 ostro:{i:'Jahta Ostro',k:'y',d:'24,6 m',g:'2 x 1900 KM',vz:24,mor:5,vod:2,o:'Črno-bela, s širokim zgornjim mostom, barom in mizo za osem. V majhnih krajih ostane na sidru.'},
 aurora:{i:'Jahta Aurora',k:'y',d:'32,4 m',g:'2 x 2600 KM',vz:22,mor:5,vod:1,o:'Srebrna kraljica zaliva. Ponoči sveti voda ob trupu, na kopno greš z gumenjakom.'},
 neptun:{i:'Superjahta Neptun',k:'y',d:'58 m',g:'2 x 4500 KM',vz:18,mor:5,vod:1,o:'Siva orjakinja z ravnim premcem, tremi nadstropji in bazenom na vrhu.'},
 delfin:{i:'Superjahta Delfin',k:'y',d:'72 m',g:'2 x 6500 KM',vz:19,mor:5,vod:1,o:'Bela, gladka kot delfin. Namesto jambora ima plavut, na krovu pa štiri bazene.'},
 volk:{i:'Solarni katamaran Volk X',k:'y',d:'43 m',g:'elektrika in sonce',vz:12,mor:4,vod:1,o:'Tih kot volk. Podnevi ga polni sonce, zato goriva skoraj ne rabi. Počasnejši od drugih velikih.'},
 albatros:{i:'Mega jadrnica Albatros',k:'y',d:'88 m',g:'2400 m² jader',vz:17,mor:5,vod:1,o:'Trije vrtljivi jambori in petnajst jader, ki se sama obrnejo v veter.'},
 severnica:{i:'Mega jadrnica Severnica',k:'y',d:'128 m',g:'3700 m² jader',vz:18,mor:5,vod:1,o:'Srebrna ladja prihodnosti. Največja jadrnica na Jadranu.'},
 kraljica:{i:'Križarka Kraljica Jadrana',k:'y',d:'240 m',g:'3 x 20000 KM',vz:20,mor:5,vod:1,o:'Plavajoče mesto: šest vrst balkonov, bazeni, tobogana in 2400 gostov. V mesta greš s čolnom.'},
 trizob:{i:'Trimaran Trizob',k:'y',d:'96 m',g:'2 x 10000 KM',vz:24,mor:5,vod:1,o:'Trije trupi, steklena kupola in bazena na premcu. Najhitrejši velikan na Jadranu.'},
 perla:{i:'Superjahta Perla',k:'y',d:'92 m',g:'2 x 9000 KM',vz:19,mor:5,vod:1,o:'Bela gospa s štirimi nadstropji, pristajalnim krogom na premcu in dvema čolnoma ob boku.'},
 korzar:{i:'Superjahta Korzar',k:'y',d:'104 m',g:'2 x 12000 KM',vz:18,mor:5,vod:1,o:'Največja od vseh. Črn trup, šest belih teras in balkon za vsako sobo.'},
 jadrnica:{i:'Regatna jadrnica Maestra',k:'j',d:'13 m',g:'Jadra in motor',vz:9,mor:3,vod:4,o:'Temna jadra in lahek trup. Najhitreje se odzove na veter.'},
 sirena:{i:'Potovalna jadrnica Sirena',k:'j',d:'15 m',g:'Jadra in motor',vz:9,mor:4,vod:3,o:'Mirna, udobna in varna za dolge poti.'},
 kalipso:{i:'Katamaran Kalipso',k:'j',d:'12 m',g:'Jadra in motor',vz:11,mor:4,vod:3,o:'Skoraj se ne nagiba in gre tudi v plitve zalive.'},
 odisej:{i:'Katamaran Odisej',k:'j',d:'18 m',g:'Jadra in motor',vz:10,mor:5,vod:2,o:'Krmariš z zgornjega mosta. Potrebuje širok privez.'}};
// prosta plovba ima svojo shrambo za ves Jadran; zgodba (as-kariera) se je nikoli ne dotakne. ZS so stare shrambe po obalah.
const ZK='as-prosta',ZS=OBM==='dalm'?'as-zadnje':'as-zadnje-'+OBM;const sl=t=>`slike/p_${t}.webp`,KI='biograd bozava cel_jadran dalmacija dubrovnik elafiti hvar istra_in_kvarner koper korcula kornati krk lastovo mali_losinj mljet murter novalja opatija peljeski_kanal piran porec pulj rabac reka rovinj sali sibenik silba solta split susak trst umag vis vodice zadar zadar_in_kornati zlatni_rat'.split(' '),kl=k=>{const i=Math.max(0,KI.indexOf(k.toLowerCase().replace(/ /g,'_').replace(/š/g,'s').replace(/č/g,'c').replace(/ž/g,'z')));return i%7/6*100+'% '+(i/7|0)/5*100+'%'};// vse slike krajev so v eni datoteki
const slika=(src,n=true)=>{const i=el('img');i.alt='';i.decoding='async';if(n)i.loading='lazy';i.src=src;return i};
export function vmesnik(A){
 const mirno=matchMedia('(prefers-reduced-motion:reduce)').matches,caka=ms=>new Promise(r=>setTimeout(r,ms));
 let zad=null;for(const[k,o]of[[ZK],[ZS,OBM]]){if(zad)break;try{const q=JSON.parse(localStorage.getItem(k)||'null');if(q&&P[q.t]&&isFinite(q.x)&&isFinite(q.z)){q.obm||=o;if(OBMOCJA[q.obm])zad=q}}catch{}}
 // plovilo je v prosti plovbi na voljo: zacetni colni, igralceve ladje iz zgodbe ali vse z lastnikovim PIN
 const moje=t=>{if(A.pst?.()?.jeI()===2)return A.pst().ima(t);const k=A.kar()?.K;return PROSTE.includes(t)||odprto()||placano(t)||t==='netopir'&&!!A.pst?.()?.sluV()||!!k&&(k.t===t&&!k.posoja||k.posoja?.t===t||!!k.flo?.[t]&&t!==k.t)},smem=()=>{if(A.kar()?.akt||moje(A.plov()))return;A.tip('veslo')};
 // --- odpiranje plasti: vedno je odprta samo ena
 const PL=[...document.querySelectorAll('.plast:not(.nuj)')],zapri=()=>{for(const p of PL)p.hidden=true},odpri=i=>{zapri();const p=$(i);p.hidden=false;p.scrollTop=0;p.tabIndex=-1;p.focus({preventScroll:true})};
 $('sc').onclick=zapri;for(const b of document.querySelectorAll('.zap'))b.onclick=zapri;addEventListener('keydown',e=>{if(e.key==='Escape')zapri()});
 for(const p of PL)if(p.id!=='meni'&&p.id!=='flota'){const n=p.querySelector('.naz');n.onclick=()=>meni()}
 const nazaj=v=>{for(const p of PL)if(p.id!=='meni'&&p.id!=='flota')p.querySelector('.naz').hidden=!v};
 // --- prehod: val zalije zaslon, pod njim se zamenja prizor
 let vTeku=false;const prehod=async f=>{if(vTeku)return;vTeku=true;zapri();const w=$('wipe');if(mirno){await f();vTeku=false;return}w.className='a';await caka(680);try{await f()}finally{await caka(180);w.className='b';setTimeout(()=>{w.className='';vTeku=false},780)}};
 // --- kraji
 const MOR=A.KRAJI.slice(1,-1),najKraj=(x,z)=>MOR.map(c=>[c,Math.hypot(...A.karta.vXZ(c[6][0],c[6][1]).map((v,i)=>v-(i?z:x)))]).sort((a,b)=>a[1]-b[1])[0][0][0];
 const kartica=(q,f)=>{const b=el('button','kr'),s=el('span',0,q[0]);{const g=el('i','ks');g.style.backgroundPosition=kl(q[0]);b.append(g,s)}b.dataset.k=q[0];b.onclick=()=>f(q,b);return b},VSI=[[OBM,A.KRAJI.at(-1)],...Object.keys(OBMOCJA).flatMap(k=>OBMOCJA[k].kraji.slice(0,-1).map(q=>[k,q]))];
 // vsi kraji vseh treh obal, od severa proti jugu; druga obala se nalozi sama
 VSI.forEach(([o,q])=>$('kraji').append(kartica(q,()=>{if(!A.test()){shrani();A.kar()?.koncaj();smem();A.naKrajO(o,q)}})));
 // obmocje: podrobna obala, ki je nalozena
 const NAS={},oznaci=k=>{for(const b of $('msO').children)b.setAttribute('aria-pressed',b.dataset.k===k)};for(const k in OBMOCJA){const b=el('button',0,OBMOCJA[k].ime);b.dataset.k=k;b.setAttribute('aria-pressed',k===OBM);b.onclick=()=>{oznaci(k);NAS[k].scrollIntoView({behavior:mirno?'auto':'smooth',block:'start'})};$('msO').append(b)}
 VSI.forEach(([o,q],i)=>{if(i&&!NAS[o])$('msL').append(NAS[o]=el('h3',0,OBMOCJA[o].ime));const b=kartica(q,()=>{if(A.test())return;shrani();if(o!==OBM){A.kar()?.koncaj();zapri();smem();return A.naKrajO(o,q)}prehod(()=>{if(A.uvod())koncajUvod(false);A.kar()?.koncaj();smem();A.naKraj(q)})});b.style.setProperty('--i',i);$('msL').append(b)});
 // --- izbira plovila: mreza s slikami in podrobnosti
 const F=$('flota'),fN=F.querySelector('.naz'),fT=F.querySelector('h2'),VR={v:'Vsa',r:'Ribiški',m:'Motorni',y:'Jahte',j:'Jadra'};let izb=null,kraj=null,filt='v';
 const mreza=()=>{izb=null;fN.hidden=true;fT.textContent='Izberi plovilo';$('flF').hidden=$('flM').hidden=false;$('flP').hidden=true;F.scrollTop=0};
 for(const k in VR){const b=el('button',0,VR[k]);b.setAttribute('aria-pressed',k==='v');b.onclick=()=>{filt=k;for(const c of $('flF').children)c.setAttribute('aria-pressed',c===b);narisi()};$('flF').append(b)}
 const ST=n=>n.toLocaleString('sl'),znak=([n,d])=>{const i=el('img');i.src=ZN+(d?'diamant-mir.webp':'rx-mir.webp');i.alt=d?'diamanti':'RX';i.width=i.height=22;return[i,el('b',0,ST(n))]};
 const narisi=()=>$('flM').replaceChildren(...Object.keys(P).filter(t=>filt==='v'||P[t].k===filt).map((t,i)=>{const q=P[t],b=el('button','pl'+(zad?.t===t?' zad':'')+(moje(t)?'':' zak')),d=el('div');d.append(el('b',0,q.i),el('span',0,q.d+' · '+q.vz+' vozlov'));b.append(slika(sl(t),i>5),d);if(!moje(t)){const c=CENE[t],z=el('i',c?'zk cen':'zk');z.append(...(c?znak(c):[ikona('kljucavnica')]));b.append(z)}b.dataset.t=t;b.style.setProperty('--i',i);b.onclick=()=>podrobno(t);return b}));
 // nakup plovila: cena, stanje v denarnici in en gumb, ki pove naslednji korak
 let potr=0,kupuje=false,spor='';
 const cena=()=>{const t=izb;if(!t)return;const m=moje(t),B=$('flI'),Z=$('flZ'),c=CENE[t],g=(b,i,f)=>{besedilo('flI',b);zamenjaj('flI',i);B.classList.toggle('caka',b.endsWith('...'));B.disabled=!f;B._f=f};Z.hidden=m;$('flK').hidden=$('flK').previousElementSibling.hidden=!m;if(m)return g('Izpluj','ladja',()=>{});if(!c)return g('Zaklenjeno','kljucavnica',null);
  const[n,d]=c,s=trg.stanje(),im=s?(d?s.gems:s.rx):0,e=el('div','flc'),v=k=>d?`${ST(k)} ${k%100===1?'diamant':k%100===2?'diamanta':k%100===3||k%100===4?'diamante':'diamantov'}`:ST(k)+' RX',P2=[];e.append(...znak(c));if(s)e.append(el('span',0,'Imaš '+v(im)));
  const r=A.pst?.()?.cenaR?.(t);P2.push(t==='netopir'?`Dobiš ga tudi brez diamantov: v načinu Realno kot policist ujemi ${UJETI} tihotapcev (zdaj ${A.pst().ujeti()}).`:r?`Gre tudi brez ${d?'diamantov':'RX'}: nakup v načinu Realno za ${r} odklene plovilo tudi tukaj.`:'RX in diamante zaslužiš z igranjem.');
  const kako=el('button','flh','Kako do RX in diamantov?');kako.onclick=trg.kako;Z.replaceChildren(e,...(spor?[el('p','fls',spor)]:[]),...P2.map(q=>el('p',0,q)),...(trg.jeRX()?[kako]:[]));
  if(!trg.jeRX())return g('Nakup ni na voljo','kljucavnica',null);
  const dvoj=(b,b2,f)=>g(potr?b2:b,potr?'kljukica':'diamant',()=>{if(!potr){potr=1;clearTimeout(cena.t);cena.t=setTimeout(()=>{potr=0;cena()},5000);return cena()}clearTimeout(cena.t);potr=0;f()});
  if(kupuje)return g('Shranjujem ...','ladja',null);const zn=()=>{trg.nap=false;trg.nalozi().catch(()=>{});cena()};if(trg.nap&&(!self.RXShop||trg.prijavljen()&&!s))return g('Ni povezave. Poskusi znova','isci',zn);if(!self.RXShop)return g('Nalagam ...','ladja',null);if(!trg.prijavljen())return g('Prijavi se z Googlom','kljucavnica',trg.prijava);if(!s)return g('Nalagam denarnico ...','ladja',null);
  if(im>=n)return dvoj('Odkleni za '+v(n),'Potrdi: '+v(n),async()=>{kupuje=true;spor='';cena();const q=await trg.kupi(t).catch(()=>'error');kupuje=false;spor=q==='bought'||q==='owned'?'':q==='insufficient'?'Premalo v denarnici. Nič ti nismo odšteli.':q==='signin'?'Najprej se prijavi.':'Povezava ni uspela. Poskusi znova, isti nakup se nikoli ne plača dvakrat.';if(q==='bought'||q==='owned'){narisi();A.sporoci('Čestitke! Tvoje je: '+P[t].i+'.',5);navigator.vibrate?.([40,60,120])}if(izb===t)cena()});
  const ma=n-im;if(d&&s.rx>=ma*100)return dvoj(`Zamenjaj ${ST(ma*100)} RX za ${v(ma)}`,'Potrdi menjavo',()=>{spor=trg.menjaj(ma)?'Zamenjano. Zdaj lahko odkleneš.':'Menjava ni uspela. Poskusi znova.';cena()});g('Manjka ti '+v(ma),'kljucavnica',null)};
 trg.naSpr(()=>{if($('flota').hidden)return;if($('flP').hidden)narisi();else cena()});
 const vrsta=(n,v,t)=>{const d=el('div'),i=el('i'),u=el('u');u.style.width=Math.max(4,Math.min(100,v*100))+'%';i.append(u);d.append(el('dt',0,n),i,el('dd',0,t));return d};
 const OC=['','nizka','manjša','dobra','velika','odlična','nepotopljiv'];
 const podrobno=t=>{izb=t;potr=0;spor='';const q=P[t],m=moje(t);$('flI').disabled=!m;cena();fN.hidden=false;fT.textContent=q.i;$('flF').hidden=$('flM').hidden=true;$('flP').hidden=false;const im=$('flP').querySelector('img');im.src=sl(t);im.style.animation='none';im.offsetWidth;im.style.animation='';$('flO').textContent=q.o+' '+q.d+', '+q.g[0].toLowerCase()+q.g.slice(1)+'.';$('flS').replaceChildren(vrsta('Hitrost',q.vz/65,q.vz+' vozlov'),vrsta('Hudo morje',q.mor/5,OC[q.mor]),vrsta('Okretnost',q.vod/5,OC[q.vod]));
  const tu=!A.uvod()&&!A.plove();kraj=tu?null:(kraj||zad?.k||MOR[0][0]);const K=$('flK');K.replaceChildren(...(tu?[['Tukaj']]:[]).concat(MOR).map(q=>{const b=kartica(q,(q,b)=>{kraj=q[0]==='Tukaj'?null:q[0];for(const c of K.children)c.setAttribute('aria-pressed',c===b)});if(q[0]==='Tukaj')b.querySelector('.ks').style.backgroundPosition=kl(A.KRAJI[0][0]);b.setAttribute('aria-pressed',(kraj||'Tukaj')===q[0]);return b}));K.querySelector('[aria-pressed=true]')?.scrollIntoView({inline:'center',block:'nearest'});F.scrollTop=0};
 fN.onclick=mreza;$('flI').onclick=()=>{const t=izb,k=kraj;if(!moje(t))return $('flI')._f?.();prehod(()=>zacni(t,k))};
 const plovila=()=>{if(trg.jeRX())trg.nalozi().catch(()=>{});narisi();mreza();odpri('flota')};
 const zacni=async(t,k,poz)=>{let c;if(!poz)A.pst?.()?.vProsto();if(poz)c=[poz.x,poz.z];else if(k){const q=MOR.find(q=>q[0]===k);c=A.karta.vXZ(q[6][0],q[6][1])}else c=A.tocka();if(A.uvod())koncajUvod(false);A.kar()?.koncaj();A.izplui(t,c[0],c[1],poz?.h);if(poz)A.stanje(poz);shrani();await caka(mirno?0:350)};
 // --- shranjevanje zadnje plovbe
 const shrani=()=>{if(!A.plove()||A.prolog?.()?.tece||A.uvod()||A.test()||A.jad.s.tone)return;if(A.kar()?.akt)return A.kar().shrani();const s=A.jad.s,poI=A.pst?.()?.jeI(),zp=zad;if(poI===1&&!A.pst().izziv())return;zad={v:1,obm:OBM,t:A.plov(),x:Math.round(s.x),z:Math.round(s.z),h:+s.h.toFixed(3),k:najKraj(s.x,s.z),trup:Math.round(s.trup),jadZ:Math.round(s.jadZ),vdor:Math.round(s.vdor),moc:Math.round(s.moc),gor:+(s.gor||0).toFixed(1),nap:A.vreme()};if(poI){const p=zad;zad=zp;A.pst().shraniPoz(p);return}try{localStorage.setItem(ZK,JSON.stringify(zad))}catch{}};
 setInterval(shrani,8000);document.addEventListener('visibilitychange',()=>document.hidden&&shrani());
 // --- glavni meni
 const meni=()=>{shrani();const v=A.plove()&&!A.uvod(),t=v?A.plov():zad?.t||'veslo';$('mnL').hidden=!v;$('mnP').hidden=$('mnM').hidden=!!(v&&(A.kar()?.akt||A.pst?.()?.jeI()===2));if(v){$('mnL').querySelector('img').src=sl(t);$('mnL').querySelector('b').textContent=P[t].i;$('mnL').querySelector('span').textContent=(A.kar()?.akt?'Zgodba · '+Math.round(A.kar().K.den)+' € · ':'')+'Blizu: '+najKraj(A.jad.s.x,A.jad.s.z)+' · trup '+Math.round(A.jad.s.trup)+' %'}{const k=A.kar(),z=v&&k?.akt&&k.K.zg&&k.zg?.potek?k.K.zg:null,e=$('mnZ');e.hidden=!z;if(z){const o=opisPoti(z);e.querySelector('small').textContent=o[0];e.querySelector('b').textContent=o[1];e.querySelector('em').textContent=o[2]}}A.pst?.()?.vMeni();A.knj?.()?.vMeni();{const L=A.log?.()||[],E=$('mnO');E.hidden=!L.length||!v;E.open=false;E.lastElementChild.replaceChildren(...L.map(t=>el('li',0,t)))}nazaj(true);odpri('meni')};$('mnZ').onclick=()=>A.kar().zg.potek.odpri();
 $('bMeni').onclick=()=>{if(!A.test())meni()};$('mnN').onclick=zapri;$('mnP').onclick=plovila;$('bPluj').onclick=()=>{if(A.test())return;if(A.pst?.()?.jeI()===2){shrani();return prehod(zacniUvod)}if(A.plove())return A.konec();plovila()};
 $('mnR').onclick=()=>odpri('radio');$('bRad').onclick=()=>{if(A.test())return;nazaj(false);odpri('radio')};$('uvR').onclick=()=>{nazaj(false);odpri('radio')};$('bLogo').onclick=()=>{if(A.test())return;shrani();prehod(zacniUvod)};
 $('mnK').onclick=()=>{zapri();$('bNav').click()};$('mnV').onclick=()=>{odpri('vrem');A.vremeOdpri()};$('bVet').onclick=()=>{if(A.test())return;nazaj(false);odpri('vrem');A.vremeOdpri()};$('mnM').onclick=()=>odpri('mesta');$('bNas').onclick=()=>{if(!A.test())odpri('nast')};
 for(const b of $('nsT').children)b.onclick=()=>{for(const c of $('nsT').children){const v=c===b;c.setAttribute('aria-pressed',v);const r=$('r-'+c.dataset.r);r.hidden=!v;if(v)r.scrollTop=0}};
 // --- svetel ali temen videz
 const TM=matchMedia('(prefers-color-scheme:dark)');let tema='svetla';try{tema=localStorage.getItem('as-tema')||'svetla'}catch{}const barve=()=>{document.documentElement.dataset.tema=tema==='auto'?(TM.matches?'temna':'svetla'):tema;for(const b of $('tema').children)b.setAttribute('aria-pressed',b.dataset.m===tema)};for(const b of $('tema').children)b.onclick=()=>{tema=b.dataset.m;try{localStorage.setItem('as-tema',tema)}catch{}barve()};TM.addEventListener?.('change',barve);barve();
 // --- predstran: naslov iz crk in film iz same igre
 // [plovilo, kraj, zemljepisna dolzina, sirina, smer ladje, kamera: smer, nagib, razdalja (x dolzina), ura]
 const FILM=O.film;let fi=0,ft=0;
 const kader=async(n,takoj)=>{const f=FILM[n%FILM.length],B=document.body;if(!takoj){B.classList.add('menja');await caka(720);if(!A.uvod()){B.classList.remove('menja');return}}const[x,z]=A.karta.vXZ(f[2],f[3]);A.film(f,x,z);$('uvI').textContent=P[f[0]].i+' pred krajem '+f[1];if(!takoj)requestAnimationFrame(()=>setTimeout(()=>B.classList.remove('menja'),160))};
 // glavna stran: kartica zgodbe, tri razglednice za prosto plovbo, skiper z epoleto. Vse, kar je shranjeno, pise na karticah.
 const naDom=()=>{const kq=A.kar()?.K,p=A.pst?.(),q=p?.stanjeN?.()||[],k=A.knj?.()?.naDom?.();besedilo('uvN',kq?'Nadaljuj':'Začni');$('uvNs').textContent=kq?'':'Nonotova skrivnost, od Kopra do Dubrovnika';$('uvO').textContent=kq?`${P[kq.t].i}, ${Math.round(kq.den).toLocaleString('sl')}\u00a0€${PREIZKUS?' · preizkus':''}`:'';$('uvO').hidden=!kq;$('uvX').hidden=!kq;$('uvX').dataset.p='';$('uvL').hidden=!zad&&!p?.zadnjiR();
  document.querySelectorAll('.rz').forEach((b,i)=>b.querySelector('small').textContent=q[i]||(i===2&&zad?zad.k:['Začni z 200 €','Tri življenja','Vse je zastonj'][i]));if(k){const e=$('uvSk');e.firstElementChild.replaceChildren(k.e);e.querySelector('b').textContent=k.i;e.querySelector('small').textContent=k.o}try{localStorage.setItem('as-pred',JSON.stringify({n:$('uvN').textContent.trim(),s:$('uvNs').textContent,o:$('uvO').hidden?'':$('uvO').textContent,r:[...document.querySelectorAll('.rz small')].map(e=>e.textContent),k:k?$('uvSk').innerHTML:''}))}catch{}};
 $('uvSk').onclick=$('uvJ').onclick=()=>{nazaj(false);A.knj?.()?.odpriD(naDom)};document.querySelectorAll('.rz').forEach(b=>b.onclick=()=>{nazaj(false);A.pst().nacini(+b.dataset.n)});$('uvC').onclick=e=>{if(e.target.closest('#uvN'))return;nazaj(false);A.pst().nacini(0)};
 const zacniUvod=()=>{A.kar()?.koncaj();A.pst?.()?.vProsto();A.nastaviUvod(true);document.body.classList.remove('zac');document.body.classList.add('uvod');naDom();ft=0;kader(fi=0,true)};
 const koncajUvod=(raz=true)=>{A.nastaviUvod(false);document.body.classList.remove('uvod','menja');A.poUvodu();if(raz){smem();A.naKarto()}};
 const vZgodbo=()=>prehod(()=>{const q=A.kar().K,cilj=q?q.obm||'dalm':'sever';if(OBM!==cilj)return izberiObmocje(cilj,true);koncajUvod(false);const g=()=>A.kar().zacni();if(!q&&A.novPrvic())A.prolog().zacni(g);else g()});const nadaljuj=(q,iz)=>prehod(()=>q.obm!==OBM?vDrugo(q.obm,{cas:'poldne',vetr:'maestral',nap:q.nap,plove:true,tip:q.t,x:q.x,z:q.z,h:q.h,s:q,izz:iz||0}):zacni(q.t,null,q));$('uvN').onclick=()=>A.knj?.()?A.knj().profil(vZgodbo):vZgodbo();$('uvIz').onclick=()=>A.pst().nadaljujI();$('uvL').onclick=()=>A.pst().zadnjiR()?A.pst().nadaljujR():$('uvL')._p();$('uvL')._p=()=>{const q=zad;if(!q)return;if(!moje(q.t)){plovila();return podrobno(q.t)}prehod(()=>q.obm!==OBM?vDrugo(q.obm,{cas:'poldne',vetr:'maestral',nap:q.nap,plove:true,tip:q.t,x:q.x,z:q.z,h:q.h,s:q}):zacni(q.t,null,q))};$('uvX').onclick=()=>{const b=$('uvX');if(!b.dataset.p){b.dataset.p=1;b.lastElementChild.textContent='Res od začetka? Pritisni še enkrat';return}prehod(()=>{try{localStorage.removeItem('as-prolog')}catch{}if(PREIZKUS){A.kar().pozabi();return location.reload()}try{const q=localStorage.getItem('as-kariera');if(q)localStorage.setItem('as-kariera-prej',q)}catch{}A.kar().pozabi();izberiObmocje('sever',true)})};$('uvP').onclick=()=>{nazaj(false);A.pst().nacini(1)};$('uvK').onclick=()=>prehod(()=>koncajUvod());$('uvT').onclick=()=>{nazaj(false);odpri('nast')};
 // skriti gumb: pet hitrih dotikov na logotip na zacetni strani ali na naslov Izberi plovilo
 {const o=pin(v=>{narisi();if($('flP').hidden===false&&izb)podrobno(izb);plovila();A.sporoci(v?'Vsa plovila so odklenjena.':'Plovila so spet zaklenjena.',1)}),p=()=>{if(A.test()||A.kar()?.akt)return;o();$('pinD').replaceChildren();nazaj(false);odpri('pin')};skriti($('znak'),p);skriti(fT,p)}
 const rd=radio({zvok:A.zvok,ikona}),zv=()=>{zamenjaj('uvZ',A.zvok()?'zvok':'tiho');rd.uskladi()};$('uvZ').onclick=()=>{$('zvB').click();zv()};$('zvB').addEventListener('click',zv);zv();
 try{if(sessionStorage.getItem('as-zgodba')){sessionStorage.removeItem('as-zgodba');setTimeout(()=>$('uvN').click(),900)}}catch{}
 return{zgodba:()=>$('uvN').click(),novaZg:()=>{$('uvX').dataset.p=1;$('uvX').click()},zadP:()=>zad&&{t:zad.t,k:zad.k},naprejP:()=>$('uvL')._p(),naDom,moje,shrani,plovila,uvodProc:()=>koncajUvod(false),nadaljuj,nadaljujP(){if(zad)nadaljuj(zad)},zacniUvod,radio:rd,zapri,odpri,prehod,brez(){document.body.classList.remove('zac')},korak(dt){if(!A.uvod()||PL.some(p=>!p.hidden)||mirno)return;if((ft+=dt)>16){ft=0;kader(++fi)}}}}
