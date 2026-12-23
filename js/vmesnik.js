// Vmesnik: predstran, glavni meni, izbira plovila in kraja, prehod z valom. Vse o igri dobi v A (glej klic v app.js).
import {radio} from './radio.js';
const $=i=>document.getElementById(i),el=(t,c,b)=>{const e=document.createElement(t);if(c)e.className=c;if(b!==undefined)e.textContent=b;return e};
export const ikona=n=>{const N='http://www.w3.org/2000/svg',s=document.createElementNS(N,'svg'),u=document.createElementNS(N,'use');s.setAttribute('class','ik');s.setAttribute('aria-hidden','true');u.setAttribute('href','#i-'+n);s.append(u);return s};
export const zamenjaj=(i,n)=>{const u=$(i).querySelector('use');if(u&&u.getAttribute('href')!=='#i-'+n)u.setAttribute('href','#i-'+n)};
export const besedilo=(i,t)=>{const e=$(i).querySelector('span')||$(i);if(e.textContent!==t)e.textContent=t};
export const IKV={maestral:'veter',jugo:'dez',burja:'val',bonaca:'mirno',nevera:'strela',oluja:'dez',orkan:'orkan'},IKC={poldne:'sonce',zlata:'zahod',noc:'luna'};
// vz = izmerjena najvecja hitrost v igri; mor, vod = ocena od 1 do 5 iz preizkusov
export const P={
 veslo:{i:'Čoln na vesla',k:'r',d:'4 m',g:'Vesla',vz:3,mor:1,vod:4,o:'Lesen čoln za enega ribiča. Paziti moraš na svojo moč in na veter.'},
 pasara:{i:'Pasara',k:'r',d:'6,2 m',g:'Dizel 20 KM',vz:6,mor:2,vod:4,o:'Lesena, počasna, varčna in mirna. Prvi pravi korak od vesel.'},
 ribic:{i:'Ribiški čoln s kabino',k:'r',d:'7,4 m',g:'Dizel 110 KM',vz:14,mor:3,vod:4,o:'Hiter in varnejši na odprtem morju. Kabina te varuje pred valovi.'},
 barka:{i:'Ribiška barka Galeb',k:'r',d:'13 m',g:'Dizel, 24 ton',vz:9,mor:4,vod:3,o:'Prava lesena barka za mreže in odprto morje.'},
 nevera:{i:'Oceanska ladja Nevera',k:'r',d:'23 m',g:'Dizel, 190 ton',vz:10,mor:5,vod:2,o:'Jeklena ribiška ladja za najhujše morje. Potrebuje globok in širok privez.'},
 coln:{i:'Mini čoln',k:'m',d:'4,8 m',g:'15 KM',vz:13,mor:1,vod:5,o:'Hiter v mirnem morju, nevaren v valovih.'},
 gumenjak:{i:'Gumenjak Rak',k:'m',d:'3,9 m',g:'30 KM',vz:25,mor:2,vod:5,o:'Majhen in živahen. Pravi za zalive in plitvine.'},
 strela:{i:'Odprti čoln Strela',k:'m',d:'6,6 m',g:'150 KM',vz:32,mor:2,vod:4,o:'Najhitrejši od vseh. Veliko porabi in v burji hitro zajame vodo.'},
 orka:{i:'Športni čoln Orka',k:'m',d:'9,6 m',g:'Dva motorja',vz:31,mor:4,vod:3,o:'Kabina, dva motorja in veliko moči. Hiter in udoben.'},
 lastovka:{i:'Tradicionalna Lastovka',k:'m',d:'10,8 m',g:'Dizel',vz:15,mor:4,vod:3,o:'Mirna plovba pod modro senco na krmi.'},
 jadrnica:{i:'Regatna jadrnica Maestra',k:'j',d:'13 m',g:'Jadra in motor',vz:9,mor:3,vod:4,o:'Temna jadra in lahek trup. Najhitreje se odzove na veter.'},
 sirena:{i:'Potovalna jadrnica Sirena',k:'j',d:'15 m',g:'Jadra in motor',vz:9,mor:4,vod:3,o:'Mirna, udobna in varna za dolge poti.'},
 kalipso:{i:'Katamaran Kalipso',k:'j',d:'12 m',g:'Jadra in motor',vz:11,mor:4,vod:3,o:'Skoraj se ne nagiba in gre tudi v plitve zalive.'},
 odisej:{i:'Katamaran Odisej',k:'j',d:'18 m',g:'Jadra in motor',vz:10,mor:5,vod:2,o:'Krmariš z zgornjega mosta. Potrebuje širok privez.'}};
const sl=t=>`slike/p_${t}.webp`,kl=k=>'slike/k_'+k.toLowerCase().replace(/ /g,'_').replace(/š/g,'s').replace(/č/g,'c').replace(/ž/g,'z')+'.webp';
const slika=(src,n=true)=>{const i=el('img');i.alt='';i.decoding='async';if(n)i.loading='lazy';i.src=src;return i};
export function vmesnik(A){
 const mirno=matchMedia('(prefers-reduced-motion:reduce)').matches,caka=ms=>new Promise(r=>setTimeout(r,ms));
 let zad=null;try{const q=JSON.parse(localStorage.getItem('as-zadnje')||'null');if(q&&P[q.t]&&isFinite(q.x)&&isFinite(q.z))zad=q}catch{}
 // --- odpiranje plasti: vedno je odprta samo ena
 const PL=[...document.querySelectorAll('.plast:not(.nuj)')],zapri=()=>{for(const p of PL)p.hidden=true},odpri=i=>{zapri();const p=$(i);p.hidden=false;p.scrollTop=0;p.tabIndex=-1;p.focus({preventScroll:true})};
 $('sc').onclick=zapri;for(const b of document.querySelectorAll('.zap'))b.onclick=zapri;addEventListener('keydown',e=>{if(e.key==='Escape')zapri()});
 for(const p of PL)if(p.id!=='meni'&&p.id!=='flota'){const n=p.querySelector('.naz');n.onclick=()=>meni()}
 const nazaj=v=>{for(const p of PL)if(p.id!=='meni'&&p.id!=='flota')p.querySelector('.naz').hidden=!v};
 // --- prehod: val zalije zaslon, pod njim se zamenja prizor
 let vTeku=false;const prehod=async f=>{if(vTeku)return;vTeku=true;zapri();const w=$('wipe');if(mirno){await f();vTeku=false;return}w.className='a';await caka(680);try{await f()}finally{await caka(180);w.className='b';setTimeout(()=>{w.className='';vTeku=false},780)}};
 // --- kraji
 const MOR=A.KRAJI.slice(1,-1),najKraj=(x,z)=>MOR.map(c=>[c,Math.hypot(...A.karta.vXZ(c[6][0],c[6][1]).map((v,i)=>v-(i?z:x)))]).sort((a,b)=>a[1]-b[1])[0][0][0];
 const kartica=(q,f)=>{const b=el('button','kr'),s=el('span',0,q[0]);b.append(slika(kl(q[0])),s);b.dataset.k=q[0];b.onclick=()=>f(q,b);return b},VSI=[A.KRAJI.at(-1),...A.KRAJI.slice(0,-1)];
 VSI.forEach(q=>$('kraji').append(kartica(q,()=>{if(!A.test())A.naKraj(q)})));
 VSI.forEach((q,i)=>{const b=kartica(q,()=>{if(A.test())return;prehod(()=>{if(A.uvod())koncajUvod(false);A.naKraj(q)})});b.style.setProperty('--i',i);$('msL').append(b)});
 // --- izbira plovila: mreza s slikami in podrobnosti
 const F=$('flota'),fN=F.querySelector('.naz'),fT=F.querySelector('h2'),VR={v:'Vsa',r:'Ribiški',m:'Motorni',j:'Jadra'};let izb=null,kraj=null,filt='v';
 const mreza=()=>{izb=null;fN.hidden=true;fT.textContent='Izberi plovilo';$('flF').hidden=$('flM').hidden=false;$('flP').hidden=true;F.scrollTop=0};
 for(const k in VR){const b=el('button',0,VR[k]);b.setAttribute('aria-pressed',k==='v');b.onclick=()=>{filt=k;for(const c of $('flF').children)c.setAttribute('aria-pressed',c===b);narisi()};$('flF').append(b)}
 const narisi=()=>$('flM').replaceChildren(...Object.keys(P).filter(t=>filt==='v'||P[t].k===filt).map((t,i)=>{const q=P[t],b=el('button','pl'+(zad?.t===t?' zad':'')),d=el('div');d.append(el('b',0,q.i),el('span',0,q.d+' · '+q.vz+' vozlov'));b.append(slika(sl(t),i>5),d);b.dataset.t=t;b.style.setProperty('--i',i);b.onclick=()=>podrobno(t);return b}));
 const vrsta=(n,v,t)=>{const d=el('div'),i=el('i'),u=el('u');u.style.width=Math.max(4,Math.min(100,v*100))+'%';i.append(u);d.append(el('dt',0,n),i,el('dd',0,t));return d};
 const OC=['','nizka','manjša','dobra','velika','odlična'];
 const podrobno=t=>{izb=t;const q=P[t];fN.hidden=false;fT.textContent=q.i;$('flF').hidden=$('flM').hidden=true;$('flP').hidden=false;const im=$('flP').querySelector('img');im.src=sl(t);im.style.animation='none';im.offsetWidth;im.style.animation='';$('flO').textContent=q.o+' '+q.d+', '+q.g[0].toLowerCase()+q.g.slice(1)+'.';$('flS').replaceChildren(vrsta('Hitrost',q.vz/32,q.vz+' vozlov'),vrsta('Hudo morje',q.mor/5,OC[q.mor]),vrsta('Okretnost',q.vod/5,OC[q.vod]));
  const tu=!A.uvod()&&!A.plove();kraj=tu?null:(kraj||zad?.k||'Hvar');const K=$('flK');K.replaceChildren(...(tu?[['Tukaj']]:[]).concat(MOR).map(q=>{const b=kartica(q,(q,b)=>{kraj=q[0]==='Tukaj'?null:q[0];for(const c of K.children)c.setAttribute('aria-pressed',c===b)});if(q[0]==='Tukaj')b.querySelector('img').src=kl('Dalmacija');b.setAttribute('aria-pressed',(kraj||'Tukaj')===q[0]);return b}));K.querySelector('[aria-pressed=true]')?.scrollIntoView({inline:'center',block:'nearest'});F.scrollTop=0};
 fN.onclick=mreza;$('flI').onclick=()=>{const t=izb,k=kraj;prehod(()=>zacni(t,k))};
 const plovila=()=>{narisi();mreza();odpri('flota')};
 const zacni=async(t,k,poz)=>{let c;if(poz)c=[poz.x,poz.z];else if(k){const q=MOR.find(q=>q[0]===k);c=A.karta.vXZ(q[6][0],q[6][1])}else c=A.tocka();if(A.uvod())koncajUvod(false);A.izplui(t,c[0],c[1],poz?.h);shrani();await caka(mirno?0:350)};
 // --- shranjevanje zadnje plovbe
 const shrani=()=>{if(!A.plove()||A.uvod()||A.test()||A.jad.s.tone)return;const s=A.jad.s;zad={t:A.plov(),x:Math.round(s.x),z:Math.round(s.z),h:+s.h.toFixed(3),k:najKraj(s.x,s.z)};try{localStorage.setItem('as-zadnje',JSON.stringify(zad))}catch{}};
 setInterval(shrani,8000);document.addEventListener('visibilitychange',()=>document.hidden&&shrani());
 // --- glavni meni
 const meni=()=>{shrani();const v=A.plove()&&!A.uvod(),t=v?A.plov():zad?.t||'veslo';$('mnL').hidden=!v;if(v){$('mnL').querySelector('img').src=sl(t);$('mnL').querySelector('b').textContent=P[t].i;$('mnL').querySelector('span').textContent='Blizu: '+najKraj(A.jad.s.x,A.jad.s.z)+' · trup '+Math.round(A.jad.s.trup)+' %'}nazaj(true);odpri('meni')};
 $('bMeni').onclick=()=>{if(!A.test())meni()};$('mnN').onclick=zapri;$('mnP').onclick=plovila;$('bPluj').onclick=()=>{if(A.test())return;if(A.plove())return A.konec();plovila()};
 $('mnR').onclick=()=>odpri('radio');$('bRad').onclick=()=>{if(A.test())return;nazaj(false);odpri('radio')};$('uvR').onclick=()=>{nazaj(false);odpri('radio')};$('bLogo').onclick=()=>{if(A.test())return;shrani();prehod(zacniUvod)};
 $('mnK').onclick=()=>{zapri();$('bNav').click()};$('mnV').onclick=()=>{odpri('vrem');A.vremeOdpri()};$('bVet').onclick=()=>{if(A.test())return;nazaj(false);odpri('vrem');A.vremeOdpri()};$('mnM').onclick=()=>odpri('mesta');$('bNas').onclick=()=>{if(!A.test())odpri('nast')};
 for(const b of $('nsT').children)b.onclick=()=>{for(const c of $('nsT').children){const v=c===b;c.setAttribute('aria-pressed',v);$('r-'+c.dataset.r).hidden=!v}};
 // --- svetel ali temen videz
 const TM=matchMedia('(prefers-color-scheme:dark)');let tema='svetla';try{tema=localStorage.getItem('as-tema')||'svetla'}catch{}const barve=()=>{document.documentElement.dataset.tema=tema==='auto'?(TM.matches?'temna':'svetla'):tema;for(const b of $('tema').children)b.setAttribute('aria-pressed',b.dataset.m===tema)};for(const b of $('tema').children)b.onclick=()=>{tema=b.dataset.m;try{localStorage.setItem('as-tema',tema)}catch{}barve()};TM.addEventListener?.('change',barve);barve();
 // --- predstran: naslov iz crk in film iz same igre
 {let n=0;const H=document.querySelector('h1');for(const w of['Adriatic','Skipper']){const i=el('i');for(const c of w){const s=el('span',0,c);s.style.setProperty('--i',n++);s.setAttribute('aria-hidden','true');i.append(s)}H.append(i)}}
 // [plovilo, kraj, zemljepisna dolzina, sirina, smer ladje, kamera: smer, nagib, razdalja (x dolzina), ura]
 const FILM=[['sirena','Hvar',16.4300,43.1640,300,58,5,2.3,'zlata'],['strela','Hvar',16.4350,43.1655,250,-128,9,1.9,'zlata'],['odisej','Hvar',16.4400,43.1640,285,132,7,2.3,'zlata'],['barka','Hvar',16.4320,43.1650,240,52,8,2.1,'zlata'],['veslo','Hvar',16.4370,43.1665,60,-120,10,2.4,'zlata']];let fi=0,ft=0;
 const kader=async(n,takoj)=>{const f=FILM[n%FILM.length],B=document.body;if(!takoj){B.classList.add('menja');await caka(720);if(!A.uvod()){B.classList.remove('menja');return}}const[x,z]=A.karta.vXZ(f[2],f[3]);A.film(f,x,z);$('uvI').textContent=P[f[0]].i+' pred krajem '+f[1];if(!takoj)requestAnimationFrame(()=>setTimeout(()=>B.classList.remove('menja'),160))};
 const zacniUvod=()=>{A.nastaviUvod(true);document.body.classList.remove('zac');document.body.classList.add('uvod');const L=$('uvL');L.hidden=!zad;if(zad){L.querySelector('img').src=sl(zad.t);L.querySelector('small').textContent=P[zad.t].i+', '+zad.k}ft=0;kader(fi=0,true)};
 const koncajUvod=(raz=true)=>{A.nastaviUvod(false);document.body.classList.remove('uvod','menja');A.poUvodu();if(raz)A.naKarto()};
 $('uvN').onclick=()=>plovila();$('uvL').onclick=()=>{const q=zad;if(q)prehod(()=>zacni(q.t,null,q))};$('uvP').onclick=plovila;$('uvK').onclick=()=>prehod(()=>koncajUvod());$('uvT').onclick=()=>{nazaj(false);odpri('nast')};
 const rd=radio({zvok:A.zvok,ikona}),zv=()=>{zamenjaj('uvZ',A.zvok()?'zvok':'tiho');rd.uskladi()};$('uvZ').onclick=()=>{$('zvB').click();zv()};$('zvB').addEventListener('click',zv);zv();
 return{zacniUvod,radio:rd,zapri,odpri,prehod,brez(){document.body.classList.remove('zac')},korak(dt){if(!A.uvod()||PL.some(p=>!p.hidden)||mirno)return;if((ft+=dt)>16){ft=0;kader(++fi)}}}}
